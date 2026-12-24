(() => {
  "use strict";

  const DATA = window.COURSE_DATA;
  const STORAGE_KEY = "ta_study_hub_v1";
  const SYNC_STORAGE_KEY = "ta_study_hub_sync_v1";
  const GIST_FILENAME = "ta-study-progress.json";
  const GIST_DESCRIPTION = "Tech Analysis Study Hub - Private Cloud Progress Sync";

  const defaultState = () => ({
    completedLessons: {}, // { lessonId: isoDate }
    completedReviews: {}, // { weekNum: isoDate }
    starredLessons: {},   // { lessonId: true }
    notes: {},            // { lessonId: "string" }
    quizStats: {
      bestByCategory: {}, // { catId: { correct, total, pct } }
      wrongIds: [],       // ["q-b1-01", ...]
      totalAnswered: 0,
      totalCorrect: 0
    },
    studyLogs: {},        // { "YYYY-MM-DD": minutes }
    theme: "light",
    openWeeks: [1],       // expanded weeks in accordion
    updatedAt: null       // ISO timestamp for cross-device sync
  });

  const defaultSyncConfig = () => ({
    token: "",
    gistId: "",
    gistUrl: "",
    username: "",
    autoSync: true,
    lastSyncedAt: null
  });

  let state = loadState();
  let syncConfig = loadSyncConfig();
  let syncUiState = { status: syncConfig.token ? "synced" : "idle", message: "" };
  let autoPushTimer = null;
  let syncInFlight = false;
  let lastAutoPullMs = 0;
  let currentView = "dashboard";
  let weekFilter = "all";
  let handbookFilter = "all";
  let courseFilters = { module: "all", status: "all", query: "" };
  let activeModalLessonId = null;
  let activeModalFileIndex = 0;

  // Timer state
  let timerPresetMins = 45;
  let timerSecondsLeft = 45 * 60;
  let timerRunning = false;
  let timerInterval = null;
  let timerElapsedBucket = 0;

  // Quiz session state
  let quizSession = null;

  // ==================== Helpers ====================
  const $ = (id) => document.getElementById(id);

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        quizStats: {
          ...defaultState().quizStats,
          ...(parsed.quizStats || {})
        }
      };
    } catch {
      return defaultState();
    }
  }

  function loadSyncConfig() {
    try {
      const raw = localStorage.getItem(SYNC_STORAGE_KEY);
      if (!raw) return defaultSyncConfig();
      return { ...defaultSyncConfig(), ...JSON.parse(raw) };
    } catch {
      return defaultSyncConfig();
    }
  }

  function saveSyncConfig() {
    try {
      localStorage.setItem(SYNC_STORAGE_KEY, JSON.stringify(syncConfig));
    } catch {
      // ignore storage error
    }
  }

  function saveState(opts = {}) {
    const { triggerSync = true, touchTimestamp = true } = opts;
    if (touchTimestamp) {
      state.updatedAt = new Date().toISOString();
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast("本機儲存空間已滿，建議先匯出備份。");
    }
    if (triggerSync && syncConfig.token && syncConfig.autoSync) {
      scheduleAutoPush();
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2400);
  }

  function getLessonById(id) {
    return DATA.lessons.find((l) => l.id === id);
  }

  function getModuleById(id) {
    return DATA.modules.find((m) => m.id === id);
  }

  function driveViewUrl(fileId) {
    return `https://drive.google.com/file/d/${fileId}/view`;
  }

  function drivePreviewUrl(fileId) {
    return `https://drive.google.com/file/d/${fileId}/preview`;
  }

  function driveFolderUrl(folderId) {
    return `https://drive.google.com/drive/folders/${folderId}`;
  }

  function getNextUncompletedLesson() {
    return DATA.lessons.find((l) => !state.completedLessons[l.id]) || DATA.lessons[0];
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // ==================== Theme & Navigation ====================
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const label = state.theme === "dark" ? "☀️ 淺色模式" : "🌙 夜間模式";
    $("themeToggleBtn").textContent = label;
    $("mobileThemeBtn").textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  }

  function switchView(viewName) {
    currentView = viewName;
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    const target = $(`view-${viewName}`);
    if (target) target.classList.add("active");
    $("sidebar").classList.remove("open");

    if (viewName === "dashboard") renderDashboard();
    if (viewName === "courses") renderCourses();
    if (viewName === "quiz") renderQuizLobby();
    if (viewName === "handbook") renderHandbook();
  }

  // ==================== Global Progress UI ====================
  function renderGlobalStats() {
    const total = DATA.lessons.length;
    const done = DATA.lessons.filter((l) => state.completedLessons[l.id]).length;
    const pct = Math.round((done / total) * 100);

    $("sidebarProgressPct").textContent = `${pct}%`;
    $("sidebarProgressBar").style.width = `${pct}%`;
    $("sidebarProgressCount").textContent = `${done} / ${total} 堂已完成`;

    const wrongCount = state.quizStats.wrongIds.length;
    const badge = $("wrongCountBadge");
    badge.textContent = String(wrongCount);
    badge.hidden = wrongCount === 0;
  }

  // ==================== View 1: Dashboard & 12-Week Plan ====================
  function renderDashboard() {
    renderGlobalStats();

    const totalLessons = DATA.lessons.length;
    const doneLessons = DATA.lessons.filter((l) => state.completedLessons[l.id]).length;
    const pct = Math.round((doneLessons / totalLessons) * 100);

    $("kpiLessons").textContent = `${doneLessons} / ${totalLessons}`;
    $("kpiLessonsPct").textContent = `總進度 ${pct}%`;

    const doneReviews = DATA.weeks.filter((w) => state.completedReviews[w.week]).length;
    $("kpiReviews").textContent = `${doneReviews} / ${DATA.weeks.length}`;

    const { totalAnswered, totalCorrect, wrongIds } = state.quizStats;
    if (totalAnswered > 0) {
      const acc = Math.round((totalCorrect / totalAnswered) * 100);
      $("kpiQuizScore").textContent = `${acc}%`;
      $("kpiQuizMeta").textContent = `累計作答 ${totalAnswered} 題・錯題本 ${wrongIds.length} 題`;
    } else {
      $("kpiQuizScore").textContent = "—";
      $("kpiQuizMeta").textContent = `尚無作答紀錄（共 ${DATA.quizzes.length} 題）`;
    }

    const totalMins = Object.values(state.studyLogs).reduce((a, b) => a + b, 0);
    const todayMins = state.studyLogs[todayStr()] || 0;
    const hrs = Math.floor(totalMins / 60);
    const remMins = totalMins % 60;
    $("kpiStudyMins").textContent = hrs > 0 ? `${hrs} 小時 ${remMins} 分` : `${totalMins} 分鐘`;
    $("kpiStudyToday").textContent = `今日已學 ${todayMins} 分鐘（每日上限 60 分）`;

    renderNextLessonCard();
    renderModuleProgressGrid();
    renderWeeksList();
  }

  function renderNextLessonCard() {
    const next = getNextUncompletedLesson();
    const mod = getModuleById(next.moduleId);
    const allDone = DATA.lessons.every((l) => state.completedLessons[l.id]);
    const card = $("nextLessonCard");

    if (allDone) {
      card.innerHTML = `
        <div>
          <div class="eyebrow">🎉 全部課程已完成</div>
          <div class="next-lesson-title">恭喜完成全部 45 堂技術分析課程！</div>
          <p class="next-lesson-summary">現在可以透過「複習測驗中心」進行綜合模擬考與錯題重練，並定期檢視速查手冊強化紀律。</p>
        </div>
        <div class="next-lesson-actions">
          <button class="btn-primary" id="heroGoQuizBtn">📝 前往綜合模擬考</button>
          <button class="btn-secondary" id="heroGoHandbookBtn">📚 檢視速查手冊</button>
        </div>
      `;
      $("heroGoQuizBtn").addEventListener("click", () => {
        switchView("quiz");
        startQuiz("mixed");
      });
      $("heroGoHandbookBtn").addEventListener("click", () => switchView("handbook"));
      return;
    }

    const totalSize = next.files.reduce((s, f) => s + f.sizeMB, 0);
    card.innerHTML = `
      <div>
        <div class="eyebrow">接下來要學・${escapeHtml(next.dayLabel)}</div>
        <div class="next-lesson-title">${escapeHtml(mod.name)} 第 ${next.num} 課｜${escapeHtml(next.title)}</div>
        <p class="next-lesson-summary">${escapeHtml(next.summary)}</p>
      </div>
      <div class="next-lesson-actions">
        <button class="btn-primary" id="heroPlayNextBtn">▶ 開始看課與記筆記</button>
        <a class="btn-secondary btn-sm" href="${driveViewUrl(next.files[0].id)}" target="_blank" rel="noopener">↗ Google Drive 開啟</a>
        <span class="pill pill-outline">約 ${totalSize} MB</span>
        ${next.slides ? `<span class="pill">講義 ${escapeHtml(next.slides)}</span>` : ""}
      </div>
    `;
    $("heroPlayNextBtn").addEventListener("click", () => openLessonModal(next.id));
  }

  function renderModuleProgressGrid() {
    const container = $("moduleProgressGrid");
    container.innerHTML = DATA.modules
      .map((mod) => {
        const lessons = DATA.lessons.filter((l) => l.moduleId === mod.id);
        const done = lessons.filter((l) => state.completedLessons[l.id]).length;
        const pct = Math.round((done / lessons.length) * 100);
        return `
          <div class="mod-card" data-jump-module="${mod.id}">
            <div class="mod-card-head">
              <strong>${escapeHtml(mod.name)}</strong>
              <span class="pill">${escapeHtml(mod.weeks)}</span>
            </div>
            <div class="mod-card-sub">${escapeHtml(mod.subtitle)}</div>
            <div class="progress-bar thin">
              <div class="progress-fill" style="width:${pct}%; background:${mod.color}"></div>
            </div>
            <div class="sidebar-progress-meta">${done} / ${lessons.length} 堂（${pct}%）</div>
          </div>
        `;
      })
      .join("");

    container.querySelectorAll(".mod-card").forEach((el) => {
      el.addEventListener("click", () => {
        courseFilters.module = el.dataset.jumpModule;
        switchView("courses");
        syncCourseFilterUI();
      });
    });
  }

  function renderWeeksList() {
    const container = $("weeksList");
    const openSet = new Set(state.openWeeks || [1]);

    const weeksHtml = DATA.weeks
      .filter((w) => {
        if (weekFilter !== "pending") return true;
        const allLessonsDone = w.lessonIds.every((id) => state.completedLessons[id]);
        const reviewDone = !!state.completedReviews[w.week];
        return !(allLessonsDone && reviewDone);
      })
      .map((w) => {
        const lessons = w.lessonIds.map(getLessonById);
        const doneCount = lessons.filter((l) => state.completedLessons[l.id]).length;
        const reviewDone = !!state.completedReviews[w.week];
        const isComplete = doneCount === lessons.length && reviewDone;
        const isOpen = openSet.has(w.week);

        const rowsHtml = lessons
          .map((l) => {
            const done = !!state.completedLessons[l.id];
            const hasNote = !!(state.notes[l.id] && state.notes[l.id].trim());
            const totalSize = l.files.reduce((s, f) => s + f.sizeMB, 0);
            return `
              <div class="week-lesson-row">
                <div class="week-lesson-left">
                  <input type="checkbox" class="check-box" data-toggle-lesson="${l.id}" ${done ? "checked" : ""} aria-label="標記已完成 ${escapeHtml(l.title)}" />
                  <button class="lesson-link-btn" data-open-lesson="${l.id}">
                    <div class="lesson-row-title ${done ? "done" : ""}">第 ${l.num} 課｜${escapeHtml(l.title)}</div>
                    <div class="lesson-row-meta">
                      <span>${escapeHtml(l.dayLabel)}</span>
                      <span>・${totalSize} MB</span>
                      ${l.slides ? `<span>・📄 講義 ${escapeHtml(l.slides)}</span>` : ""}
                      ${l.heavy ? `<span style="color:var(--warn);font-weight:700;">・★份量較重</span>` : ""}
                      ${hasNote ? `<span style="color:var(--primary);font-weight:600;">・✎ 有筆記</span>` : ""}
                    </div>
                  </button>
                </div>
                <button class="btn-secondary btn-xs" data-open-lesson="${l.id}">▶ 看課</button>
              </div>
            `;
          })
          .join("");

        return `
          <div class="week-card ${isOpen ? "open" : ""} ${isComplete ? "week-complete" : ""}" data-week-card="${w.week}">
            <div class="week-header" data-toggle-week="${w.week}">
              <div class="week-header-left">
                <div class="week-num-badge">W${w.week}</div>
                <div>
                  <div class="week-title">${escapeHtml(w.title)}</div>
                  <div class="week-stage">${escapeHtml(w.stage)}</div>
                </div>
              </div>
              <div class="week-header-right">
                ${isComplete ? `<span class="pill pill-done">✓ 已完成</span>` : `<span class="week-stat">${doneCount}/${lessons.length} 堂${reviewDone ? "・復盤✓" : ""}</span>`}
                <span class="week-chevron">▼</span>
              </div>
            </div>
            <div class="week-body">
              ${rowsHtml}
              <div class="week-review-box">
                <label class="week-review-label">
                  <input type="checkbox" class="check-box" data-toggle-review="${w.week}" ${reviewDone ? "checked" : ""} />
                  <span><strong>${escapeHtml(w.reviewTask)}</strong></span>
                </label>
                <button class="btn-primary btn-xs" data-jump-quiz="${w.quizModuleId}">📝 做本階段測驗</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    container.innerHTML = weeksHtml || `<div class="empty-state">太棒了！全部 12 週課程與復盤都已完成 🎉</div>`;

    container.querySelectorAll("[data-toggle-week]").forEach((el) => {
      el.addEventListener("click", () => {
        const wk = Number(el.dataset.toggleWeek);
        const set = new Set(state.openWeeks || []);
        if (set.has(wk)) set.delete(wk);
        else set.add(wk);
        state.openWeeks = Array.from(set);
        saveState();
        renderWeeksList();
      });
    });

    container.querySelectorAll("[data-toggle-lesson]").forEach((cb) => {
      cb.addEventListener("change", () => toggleLessonComplete(cb.dataset.toggleLesson));
    });

    container.querySelectorAll("[data-toggle-review]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const wk = Number(cb.dataset.toggleReview);
        if (cb.checked) {
          state.completedReviews[wk] = new Date().toISOString();
          showToast(`已完成第 ${wk} 週 Day 5 復盤！`);
        } else {
          delete state.completedReviews[wk];
        }
        saveState();
        renderDashboard();
      });
    });

    container.querySelectorAll("[data-open-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => openLessonModal(btn.dataset.openLesson));
    });

    container.querySelectorAll("[data-jump-quiz]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchView("quiz");
        startQuiz(btn.dataset.jumpQuiz);
      });
    });
  }

  // ==================== View 2: Courses Grid ====================
  function syncCourseFilterUI() {
    $("courseModuleFilter").querySelectorAll(".chip").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.module === courseFilters.module);
    });
    $("courseStatusFilter").value = courseFilters.status;
    $("courseSearchInput").value = courseFilters.query;
  }

  function renderCourses() {
    renderGlobalStats();
    const q = courseFilters.query.trim().toLowerCase();

    const filtered = DATA.lessons.filter((l) => {
      if (courseFilters.module !== "all" && l.moduleId !== courseFilters.module) return false;
      const done = !!state.completedLessons[l.id];
      const starred = !!state.starredLessons[l.id];
      const noted = !!(state.notes[l.id] && state.notes[l.id].trim());
      if (courseFilters.status === "done" && !done) return false;
      if (courseFilters.status === "todo" && done) return false;
      if (courseFilters.status === "starred" && !starred) return false;
      if (courseFilters.status === "noted" && !noted) return false;
      if (q) {
        const hay = `${l.title} ${l.summary} ${l.keyPoints.join(" ")} ${state.notes[l.id] || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const grid = $("coursesGrid");
    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">找不到符合條件的課程，試試調整篩選或關鍵字。</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((l) => {
        const mod = getModuleById(l.moduleId);
        const done = !!state.completedLessons[l.id];
        const starred = !!state.starredLessons[l.id];
        const noted = !!(state.notes[l.id] && state.notes[l.id].trim());
        const sizeMB = l.files.reduce((s, f) => s + f.sizeMB, 0);
        return `
          <article class="course-card ${done ? "is-done" : ""}">
            <div class="course-card-top">
              <div class="course-card-badges">
                <span class="pill">${escapeHtml(mod.name)}</span>
                <span class="pill pill-outline">W${l.week}</span>
                ${l.heavy ? `<span class="pill pill-heavy">份量較重</span>` : ""}
              </div>
              <div style="display:flex;gap:6px;align-items:center;">
                <button class="icon-btn ${starred ? "starred" : ""}" data-star-lesson="${l.id}" title="收藏重點">${starred ? "★" : "☆"}</button>
                <input type="checkbox" class="check-box" data-toggle-lesson="${l.id}" ${done ? "checked" : ""} title="標記完成" />
              </div>
            </div>
            <div class="course-card-title">第 ${l.num} 課｜${escapeHtml(l.title)}</div>
            <p class="course-card-summary">${escapeHtml(l.summary)}</p>
            <div class="course-card-footer">
              <div class="course-card-meta">
                ${sizeMB} MB${l.slides ? `・講義 ${escapeHtml(l.slides)}` : ""}${noted ? "・✎ 有筆記" : ""}
              </div>
              <button class="btn-primary btn-xs" data-open-lesson="${l.id}">▶ 觀看課程</button>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-open-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => openLessonModal(btn.dataset.openLesson));
    });
    grid.querySelectorAll("[data-toggle-lesson]").forEach((cb) => {
      cb.addEventListener("change", () => toggleLessonComplete(cb.dataset.toggleLesson));
    });
    grid.querySelectorAll("[data-star-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => toggleLessonStar(btn.dataset.starLesson));
    });
  }

  function toggleLessonComplete(lessonId) {
    if (state.completedLessons[lessonId]) {
      delete state.completedLessons[lessonId];
      showToast("已取消完成標記");
    } else {
      state.completedLessons[lessonId] = new Date().toISOString();
      const l = getLessonById(lessonId);
      showToast(`已完成：第 ${l.num} 課《${l.title}》`);
    }
    saveState();
    renderGlobalStats();
    if (currentView === "dashboard") renderDashboard();
    if (currentView === "courses") renderCourses();
    if (activeModalLessonId === lessonId) syncModalActionButtons();
  }

  function toggleLessonStar(lessonId) {
    if (state.starredLessons[lessonId]) {
      delete state.starredLessons[lessonId];
      showToast("已取消收藏");
    } else {
      state.starredLessons[lessonId] = true;
      showToast("已加入重點收藏 ★");
    }
    saveState();
    if (currentView === "courses") renderCourses();
    if (activeModalLessonId === lessonId) syncModalActionButtons();
  }

  // ==================== Course Theater Modal ====================
  function openLessonModal(lessonId, fileIdx = 0) {
    const lesson = getLessonById(lessonId);
    if (!lesson) return;

    activeModalLessonId = lessonId;
    activeModalFileIndex = fileIdx;
    const mod = getModuleById(lesson.moduleId);
    const activeFile = lesson.files[fileIdx] || lesson.files[0];

    $("modalModuleBadge").textContent = mod.name;
    $("modalWeekBadge").textContent = lesson.dayLabel;
    $("modalLessonTitle").textContent = `第 ${lesson.num} 課｜${lesson.title}`;

    // Multi-file switcher (e.g., Advanced Lesson 4: 4.mp4 & 4-1.mp4)
    const fileTabs = $("modalFileTabs");
    if (lesson.files.length > 1) {
      fileTabs.innerHTML = lesson.files
        .map(
          (f, idx) =>
            `<button class="chip ${idx === fileIdx ? "active" : ""}" data-file-idx="${idx}">影片 ${idx + 1} (${escapeHtml(f.name)}・${f.sizeMB}MB)</button>`
        )
        .join("");
      fileTabs.querySelectorAll("[data-file-idx]").forEach((btn) => {
        btn.addEventListener("click", () => openLessonModal(lessonId, Number(btn.dataset.fileIdx)));
      });
    } else {
      fileTabs.innerHTML = `<span class="pill pill-outline">${escapeHtml(activeFile.name)}・${activeFile.sizeMB} MB</span>`;
    }

    $("modalDriveOpenLink").href = driveViewUrl(activeFile.id);
    $("modalVideoFrame").src = drivePreviewUrl(activeFile.id);

    const handoutLink = $("modalHandoutLink");
    const basicHandoutBtn = $("modalBasicHandoutBtn");
    const slideBadge = $("modalSlideBadge");
    const matchedBasicSheet = DATA.cheatSheets.find(
      (cs) => cs.tier === "basic" && Array.isArray(cs.lessonRange) && cs.lessonRange.includes(lessonId)
    );

    if (lesson.slides) {
      handoutLink.hidden = false;
      handoutLink.href = driveViewUrl(DATA.handoutPdf.id);
      handoutLink.textContent = `📄 開啟講義 PDF（${lesson.slides}）`;
      basicHandoutBtn.hidden = true;
      slideBadge.hidden = false;
      slideBadge.textContent = `講義頁碼 ${lesson.slides}`;
    } else if (matchedBasicSheet) {
      handoutLink.hidden = true;
      basicHandoutBtn.hidden = false;
      basicHandoutBtn.dataset.sheetId = matchedBasicSheet.id;
      basicHandoutBtn.textContent = `📘 圖文重點卡：${matchedBasicSheet.title.split("、")[0]}`;
      slideBadge.hidden = false;
      slideBadge.textContent = "含自製圖文講義";
    } else {
      handoutLink.hidden = true;
      basicHandoutBtn.hidden = true;
      slideBadge.hidden = true;
    }

    $("modalLessonSummary").textContent = lesson.summary;
    $("modalKeyPoints").innerHTML = lesson.keyPoints.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("");

    $("modalNoteInput").value = state.notes[lessonId] || "";
    $("noteSaveStatus").textContent = "自動儲存";

    const idx = DATA.lessons.findIndex((l) => l.id === lessonId);
    $("modalPrevBtn").disabled = idx <= 0;
    $("modalNextBtn").disabled = idx >= DATA.lessons.length - 1;

    syncModalActionButtons();
    $("lessonModal").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function syncModalActionButtons() {
    if (!activeModalLessonId) return;
    const done = !!state.completedLessons[activeModalLessonId];
    const starred = !!state.starredLessons[activeModalLessonId];

    const doneBtn = $("modalToggleDoneBtn");
    doneBtn.classList.toggle("is-done", done);
    doneBtn.textContent = done ? "✓ 已完成" : "○ 標記已完成";

    const starBtn = $("modalStarBtn");
    starBtn.classList.toggle("starred", starred);
    starBtn.textContent = starred ? "★" : "☆";
  }

  function closeLessonModal() {
    $("lessonModal").hidden = true;
    $("modalVideoFrame").src = "about:blank";
    activeModalLessonId = null;
    document.body.style.overflow = "";
    if (currentView === "handbook") renderHandbook();
  }

  // ==================== 60-Min Focus Timer ====================
  function renderTimer() {
    const mins = Math.floor(timerSecondsLeft / 60);
    const secs = timerSecondsLeft % 60;
    $("timerDisplay").textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    $("timerStartBtn").textContent = timerRunning ? "暫停計時" : "開始計時";
  }

  function logStudyMinutes(mins) {
    if (mins <= 0) return;
    const key = todayStr();
    state.studyLogs[key] = (state.studyLogs[key] || 0) + mins;
    saveState();
    if (currentView === "dashboard") {
      const totalMins = Object.values(state.studyLogs).reduce((a, b) => a + b, 0);
      const todayMins = state.studyLogs[key] || 0;
      const hrs = Math.floor(totalMins / 60);
      const rem = totalMins % 60;
      $("kpiStudyMins").textContent = hrs > 0 ? `${hrs} 小時 ${rem} 分` : `${totalMins} 分鐘`;
      $("kpiStudyToday").textContent = `今日已學 ${todayMins} 分鐘（每日上限 60 分）`;
    }
  }

  function toggleTimer() {
    if (timerRunning) {
      clearInterval(timerInterval);
      timerRunning = false;
      renderTimer();
      return;
    }
    timerRunning = true;
    renderTimer();
    timerInterval = setInterval(() => {
      if (timerSecondsLeft > 0) {
        timerSecondsLeft--;
        timerElapsedBucket++;
        if (timerElapsedBucket >= 60) {
          timerElapsedBucket = 0;
          logStudyMinutes(1);
        }
        renderTimer();
      } else {
        clearInterval(timerInterval);
        timerRunning = false;
        renderTimer();
        showToast("⏰ 本次專注學習時間到！記得休息並留給大腦消化。");
      }
    }, 1000);
  }

  function resetTimer(newMins = timerPresetMins) {
    clearInterval(timerInterval);
    timerRunning = false;
    timerPresetMins = newMins;
    timerSecondsLeft = newMins * 60;
    timerElapsedBucket = 0;
    renderTimer();
  }

  // ==================== View 3: Review Quiz Center ====================
  function renderQuizLobby() {
    renderGlobalStats();
    $("quizLobby").hidden = false;
    $("quizRunner").hidden = true;
    $("quizResult").hidden = true;

    const wrongCount = state.quizStats.wrongIds.length;
    $("wrongBankCount").textContent = String(wrongCount);
    $("startWrongQuizBtn").disabled = wrongCount === 0;
    $("startWrongQuizBtn").textContent = wrongCount > 0 ? `開始錯題重練（${wrongCount} 題）` : "目前沒有錯題 🎉";

    const grid = $("quizCategoryGrid");
    grid.innerHTML = DATA.quizCategories
      .map((cat) => {
        const count = DATA.quizzes.filter((q) => q.category === cat.id).length;
        const best = state.quizStats.bestByCategory[cat.id];
        return `
          <div class="card quiz-cat-card">
            <h3>${escapeHtml(cat.name)}</h3>
            <p class="subtitle">${escapeHtml(cat.desc)}</p>
            <div class="quiz-cat-foot">
              <span class="pill ${best && best.pct >= 80 ? "pill-done" : "pill-outline"}">
                ${best ? `最高紀錄：${best.pct}% (${best.correct}/${best.total})` : `共 ${count} 題・尚未測驗`}
              </span>
              <button class="btn-primary btn-sm" data-start-cat="${cat.id}">開始練習</button>
            </div>
          </div>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-start-cat]").forEach((btn) => {
      btn.addEventListener("click", () => startQuiz(btn.dataset.startCat));
    });
  }

  function startQuiz(mode) {
    let questions = [];
    let title = "";

    if (mode === "mixed") {
      questions = shuffle(DATA.quizzes).slice(0, 15);
      title = "全套綜合模擬考（15 題）";
    } else if (mode === "wrong") {
      const wrongSet = new Set(state.quizStats.wrongIds);
      questions = shuffle(DATA.quizzes.filter((q) => wrongSet.has(q.id)));
      title = `錯題重練模式（${questions.length} 題）`;
      if (!questions.length) {
        showToast("目前沒有錯題需要重練！");
        return;
      }
    } else {
      const cat = DATA.quizCategories.find((c) => c.id === mode);
      questions = shuffle(DATA.quizzes.filter((q) => q.category === mode));
      title = cat ? cat.name : "階段測驗";
    }

    quizSession = {
      mode,
      title,
      questions,
      index: 0,
      records: []
    };

    $("quizLobby").hidden = true;
    $("quizResult").hidden = true;
    $("quizRunner").hidden = false;
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const q = quizSession.questions[quizSession.index];
    const total = quizSession.questions.length;
    const num = quizSession.index + 1;

    $("quizRunnerTitle").textContent = quizSession.title;
    $("quizProgressText").textContent = `第 ${num} / ${total} 題`;
    $("quizProgressBar").style.width = `${Math.round(((num - 1) / total) * 100)}%`;
    $("quizLessonRef").textContent = `出處：${q.lessonRef}`;
    $("quizQuestionText").textContent = q.question;

    $("quizFeedback").hidden = true;
    $("quizNextBtn").hidden = true;

    const letters = ["A", "B", "C", "D"];
    const optsEl = $("quizOptions");
    optsEl.innerHTML = q.options
      .map(
        (opt, i) => `
          <button class="quiz-option" data-opt-index="${i}">
            <span class="quiz-option-letter">${letters[i]}.</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `
      )
      .join("");

    optsEl.querySelectorAll(".quiz-option").forEach((btn) => {
      btn.addEventListener("click", () => submitQuizAnswer(Number(btn.dataset.optIndex)));
    });
  }

  function submitQuizAnswer(selectedIndex) {
    const q = quizSession.questions[quizSession.index];
    const isCorrect = selectedIndex === q.answer;
    const opts = $("quizOptions").querySelectorAll(".quiz-option");

    opts.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answer) btn.classList.add("correct");
      else if (idx === selectedIndex && !isCorrect) btn.classList.add("wrong");
    });

    // Update persistent quiz stats & wrong bank
    state.quizStats.totalAnswered += 1;
    if (isCorrect) {
      state.quizStats.totalCorrect += 1;
      state.quizStats.wrongIds = state.quizStats.wrongIds.filter((id) => id !== q.id);
    } else if (!state.quizStats.wrongIds.includes(q.id)) {
      state.quizStats.wrongIds.push(q.id);
    }
    saveState();
    renderGlobalStats();

    quizSession.records.push({ question: q, selectedIndex, isCorrect });

    const fb = $("quizFeedback");
    fb.hidden = false;
    fb.className = `quiz-feedback ${isCorrect ? "is-correct" : "is-wrong"}`;
    $("quizFeedbackTitle").textContent = isCorrect
      ? "✓ 答對了！觀念非常紮實"
      : "✕ 答錯了（已自動收入錯題本，方便日後重練）";
    $("quizFeedbackExp").textContent = q.explanation;

    const nextBtn = $("quizNextBtn");
    nextBtn.hidden = false;
    nextBtn.textContent = quizSession.index === quizSession.questions.length - 1 ? "查看測驗結果 →" : "下一題 →";
  }

  function finishQuiz() {
    const total = quizSession.records.length;
    const correct = quizSession.records.filter((r) => r.isCorrect).length;
    const pct = Math.round((correct / total) * 100);

    if (quizSession.mode !== "wrong" && quizSession.mode !== "mixed") {
      const prev = state.quizStats.bestByCategory[quizSession.mode];
      if (!prev || pct >= prev.pct) {
        state.quizStats.bestByCategory[quizSession.mode] = { correct, total, pct };
        saveState();
      }
    }

    $("quizRunner").hidden = true;
    $("quizResult").hidden = false;
    $("resultScoreBig").textContent = `${pct}%`;
    $("resultSummary").textContent = `${quizSession.title}：答對 ${correct} / ${total} 題。${
      pct >= 90 ? "表現超群，系統觀念非常穩固！" : pct >= 70 ? "基礎良好，把答錯的觀念再複習一次就能完全掌握！" : "建議對照下方解析與講義重點重看一次，再用錯題重練加強印象！"
    }`;

    $("resultReviewList").innerHTML = quizSession.records
      .map(
        (r, i) => `
          <div class="result-review-item">
            <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:4px;">
              <strong>${r.isCorrect ? "✅" : "❌"} 第 ${i + 1} 題（${escapeHtml(r.question.lessonRef)}）</strong>
            </div>
            <div style="margin-bottom:4px;">${escapeHtml(r.question.question)}</div>
            <div style="color:var(--success);font-weight:600;margin-bottom:4px;">正確答案：${escapeHtml(r.question.options[r.question.answer])}</div>
            <div style="color:var(--text-muted);">${escapeHtml(r.question.explanation)}</div>
          </div>
        `
      )
      .join("");
  }

  // ==================== View 4: Handbook, Notes & Backup ====================
  function renderHandbook(highlightSheetId = null) {
    renderGlobalStats();

    $("handbookTierFilter").querySelectorAll(".chip").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tier === handbookFilter);
    });

    const filteredSheets = DATA.cheatSheets.filter(
      (cs) => handbookFilter === "all" || cs.tier === handbookFilter
    );

    $("cheatSheetGrid").innerHTML = filteredSheets
      .map(
        (cs) => `
          <div class="card cheat-card ${highlightSheetId === cs.id ? "highlight-flash" : ""}" id="${escapeHtml(cs.id)}">
            <div class="cheat-head">
              <div>
                <span class="pill ${cs.tier === "basic" ? "" : "pill-heavy"}" style="margin-bottom:6px;">
                  ${cs.tier === "basic" ? "📘 基礎班圖文講義" : "📕 進階班實戰速查"}
                </span>
                <h3>${escapeHtml(cs.title)}</h3>
              </div>
              <span class="pill pill-outline">${escapeHtml(cs.slides)}</span>
            </div>
            ${cs.svg ? `<div class="cheat-svg-wrap">${cs.svg}</div>` : ""}
            ${cs.items
              .map(
                (it) => `
                  <div class="cheat-item">
                    <strong>${escapeHtml(it.label)}</strong>
                    <span>${escapeHtml(it.text)}</span>
                  </div>
                `
              )
              .join("")}
          </div>
        `
      )
      .join("");

    if (highlightSheetId) {
      requestAnimationFrame(() => {
        const target = $(highlightSheetId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
          setTimeout(() => target.classList.remove("highlight-flash"), 2600);
        }
      });
    }

    const notedLessons = DATA.lessons.filter((l) => state.notes[l.id] && state.notes[l.id].trim());
    const notesEl = $("notesOverview");
    if (!notedLessons.length) {
      notesEl.innerHTML = `<div class="empty-state">目前還沒有課堂筆記。點開任何一堂課即可在右側寫下筆記，系統會自動彙整到這裡！</div>`;
    } else {
      notesEl.innerHTML = notedLessons
        .map((l) => {
          const mod = getModuleById(l.moduleId);
          return `
            <div class="note-overview-item">
              <div class="note-overview-head">
                <strong>${escapeHtml(mod.name)} 第 ${l.num} 課｜${escapeHtml(l.title)}</strong>
                <button class="btn-ghost btn-xs" data-edit-note="${l.id}">✎ 編輯 / 看課</button>
              </div>
              <p class="note-overview-body">${escapeHtml(state.notes[l.id])}</p>
            </div>
          `;
        })
        .join("");

      notesEl.querySelectorAll("[data-edit-note]").forEach((btn) => {
        btn.addEventListener("click", () => openLessonModal(btn.dataset.editNote));
      });
    }
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportNotesMarkdown() {
    const notedLessons = DATA.lessons.filter((l) => state.notes[l.id] && state.notes[l.id].trim());
    if (!notedLessons.length) {
      showToast("目前沒有筆記可匯出");
      return;
    }
    const lines = ["# 技術分析｜個人學習筆記", `> 匯出日期：${todayStr()}`, ""];
    notedLessons.forEach((l) => {
      const mod = getModuleById(l.moduleId);
      lines.push(`## ${mod.name} 第 ${l.num} 課｜${l.title}`);
      if (l.slides) lines.push(`- 講義頁碼：${l.slides}`);
      lines.push("", state.notes[l.id].trim(), "");
    });
    downloadFile(`技術分析學習筆記_${todayStr()}.md`, lines.join("\n"), "text/markdown;charset=utf-8");
    showToast("已匯出 Markdown 筆記！");
  }

  function exportBackupJson() {
    downloadFile(`學習進度備份_${todayStr()}.json`, JSON.stringify(state, null, 2), "application/json;charset=utf-8");
    showToast("已下載進度備份 JSON！");
  }

  function importBackupJson(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== "object" || !parsed.completedLessons) {
          throw new Error("Invalid backup");
        }
        state = {
          ...defaultState(),
          ...parsed,
          quizStats: { ...defaultState().quizStats, ...(parsed.quizStats || {}) }
        };
        saveState();
        applyTheme();
        switchView(currentView);
        showToast("已成功還原學習進度與筆記！");
      } catch {
        showToast("備份檔格式錯誤，無法還原。");
      }
    };
    reader.readAsText(file);
  }

  // ==================== GitHub Private Gist Cloud Sync ====================
  function formatTimeShort(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
  }

  function hasUserProgress(st) {
    if (!st) return false;
    return (
      Object.keys(st.completedLessons || {}).length > 0 ||
      Object.keys(st.completedReviews || {}).length > 0 ||
      Object.keys(st.starredLessons || {}).length > 0 ||
      Object.values(st.notes || {}).some((v) => String(v || "").trim().length > 0) ||
      (st.quizStats && st.quizStats.totalAnswered > 0) ||
      Object.keys(st.studyLogs || {}).length > 0
    );
  }

  function normalizeState(raw) {
    return {
      ...defaultState(),
      ...(raw || {}),
      quizStats: {
        ...defaultState().quizStats,
        ...((raw && raw.quizStats) || {})
      }
    };
  }

  function mergeStates(localSt, cloudSt) {
    const localHas = hasUserProgress(localSt);
    const cloudHas = hasUserProgress(cloudSt);
    if (!localHas && cloudHas) return normalizeState(cloudSt);
    if (localHas && !cloudHas) return normalizeState(localSt);

    const localTime = localSt.updatedAt ? Date.parse(localSt.updatedAt) : 0;
    const cloudTime = cloudSt.updatedAt ? Date.parse(cloudSt.updatedAt) : 0;
    const primary = cloudTime >= localTime ? cloudSt : localSt;
    const secondary = cloudTime >= localTime ? localSt : cloudSt;

    const mergedNotes = { ...(secondary.notes || {}), ...(primary.notes || {}) };
    Object.keys(secondary.notes || {}).forEach((k) => {
      const pVal = String((primary.notes && primary.notes[k]) || "").trim();
      const sVal = String((secondary.notes && secondary.notes[k]) || "").trim();
      if (!pVal && sVal) mergedNotes[k] = secondary.notes[k];
    });

    const mergedBest = { ...(secondary.quizStats.bestByCategory || {}) };
    Object.entries(primary.quizStats.bestByCategory || {}).forEach(([k, val]) => {
      if (!mergedBest[k] || val.pct >= mergedBest[k].pct) mergedBest[k] = val;
    });

    const mergedLogs = { ...(secondary.studyLogs || {}) };
    Object.entries(primary.studyLogs || {}).forEach(([day, mins]) => {
      mergedLogs[day] = Math.max(Number(mergedLogs[day] || 0), Number(mins || 0));
    });

    return normalizeState({
      completedLessons: { ...(secondary.completedLessons || {}), ...(primary.completedLessons || {}) },
      completedReviews: { ...(secondary.completedReviews || {}), ...(primary.completedReviews || {}) },
      starredLessons: { ...(secondary.starredLessons || {}), ...(primary.starredLessons || {}) },
      notes: mergedNotes,
      quizStats: {
        bestByCategory: mergedBest,
        wrongIds: Array.from(new Set([...(primary.quizStats.wrongIds || [])])),
        totalAnswered: Math.max(primary.quizStats.totalAnswered || 0, secondary.quizStats.totalAnswered || 0),
        totalCorrect: Math.max(primary.quizStats.totalCorrect || 0, secondary.quizStats.totalCorrect || 0)
      },
      studyLogs: mergedLogs,
      theme: localSt.theme || primary.theme || "light",
      openWeeks: localSt.openWeeks || primary.openWeeks || [1],
      updatedAt: new Date().toISOString()
    });
  }

  async function githubFetch(url, options, token) {
    const res = await fetch(url, {
      ...options,
      cache: "no-store",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
        ...(options && options.body ? { "Content-Type": "application/json" } : {}),
        ...((options && options.headers) || {})
      }
    });
    if (res.status === 401) {
      throw new Error("Token 無效或已過期，請重新產生並貼入。");
    }
    if (res.status === 403) {
      throw new Error("權限不足或超過 API 頻率限制，請確認 Token 已勾選 gist 權限。");
    }
    if (!res.ok) {
      let detail = "";
      try {
        const errJson = await res.json();
        detail = errJson && errJson.message ? `：${errJson.message}` : "";
      } catch {
        // ignore
      }
      throw new Error(`GitHub 同步失敗 (${res.status})${detail}`);
    }
    return res.json();
  }

  async function verifyGitHubUser(token) {
    const user = await githubFetch("https://api.github.com/user", { method: "GET" }, token);
    return user && user.login ? user.login : "";
  }

  async function findExistingGist(token) {
    if (syncConfig.gistId) {
      try {
        const direct = await githubFetch(`https://api.github.com/gists/${syncConfig.gistId}`, { method: "GET" }, token);
        if (direct && direct.files && direct.files[GIST_FILENAME]) {
          return direct;
        }
      } catch {
        // fall through to search
      }
    }

    const list = await githubFetch("https://api.github.com/gists?per_page=100", { method: "GET" }, token);
    if (Array.isArray(list)) {
      const match = list.find((g) => g && g.files && g.files[GIST_FILENAME]);
      if (match) {
        return githubFetch(`https://api.github.com/gists/${match.id}`, { method: "GET" }, token);
      }
    }
    return null;
  }

  async function createPrivateGist(token, payloadObj) {
    return githubFetch(
      "https://api.github.com/gists",
      {
        method: "POST",
        body: JSON.stringify({
          description: GIST_DESCRIPTION,
          public: false,
          files: {
            [GIST_FILENAME]: {
              content: JSON.stringify(payloadObj, null, 2)
            }
          }
        })
      },
      token
    );
  }

  async function updatePrivateGist(token, gistId, payloadObj) {
    return githubFetch(
      `https://api.github.com/gists/${gistId}`,
      {
        method: "PATCH",
        body: JSON.stringify({
          description: GIST_DESCRIPTION,
          files: {
            [GIST_FILENAME]: {
              content: JSON.stringify(payloadObj, null, 2)
            }
          }
        })
      },
      token
    );
  }

  function parseGistState(gist) {
    const file = gist && gist.files && gist.files[GIST_FILENAME];
    if (!file || !file.content) return null;
    try {
      return normalizeState(JSON.parse(file.content));
    } catch {
      return null;
    }
  }

  function setSyncUi(status, message = "") {
    syncUiState = { status, message };
    renderSyncUI();
  }

  function renderSyncUI() {
    const dot = $("sidebarSyncDot");
    const label = $("sidebarSyncLabel");
    const dashBtn = $("dashSyncBtn");
    const mobileBtn = $("mobileSyncBtn");

    const connected = Boolean(syncConfig.token && syncConfig.gistId);
    const timeTxt = formatTimeShort(syncConfig.lastSyncedAt);

    dot.className = "sync-dot";
    if (!syncConfig.token) {
      label.textContent = "設定雲端同步";
      dashBtn.textContent = "☁️ 設定雲端同步";
      mobileBtn.title = "設定雲端同步";
    } else if (syncUiState.status === "syncing") {
      dot.classList.add("syncing");
      label.textContent = "雲端同步中...";
      dashBtn.textContent = "☁️ 同步中...";
    } else if (syncUiState.status === "error") {
      dot.classList.add("error");
      label.textContent = "同步失敗（點此檢視）";
      dashBtn.textContent = "⚠️ 同步失敗";
    } else if (connected) {
      dot.classList.add("synced");
      label.textContent = timeTxt ? `已雲端同步（${timeTxt}）` : "已連結雲端同步";
      dashBtn.textContent = timeTxt ? `☁️ 已同步 ${timeTxt}` : "☁️ 已雲端同步";
    } else {
      label.textContent = "設定雲端同步";
      dashBtn.textContent = "☁️ 設定雲端同步";
    }

    // Update modal content if open or ready
    const banner = $("syncStatusBanner");
    const titleEl = $("syncBannerTitle");
    const descEl = $("syncBannerDesc");
    const gistLink = $("syncGistLink");
    const setupActions = $("syncSetupActions");
    const connectedActions = $("syncConnectedActions");
    const guideBox = $("syncGuideBox");

    banner.className = "sync-banner";
    if (syncUiState.status === "error") {
      banner.classList.add("is-error");
      titleEl.textContent = "⚠️ 雲端同步發生錯誤";
      descEl.textContent = syncUiState.message || "請檢查網路或 GitHub Token 權限。";
    } else if (connected) {
      banner.classList.add("is-synced");
      titleEl.textContent = `✓ 已連結 GitHub 私人存檔${syncConfig.username ? `（@${syncConfig.username}）` : ""}`;
      descEl.textContent = syncConfig.lastSyncedAt
        ? `上次同步時間：${new Date(syncConfig.lastSyncedAt).toLocaleString("zh-TW")}。在其他裝置貼入同一把 Token 即可自動同步。`
        : "已連結你的私人 Secret Gist。";
    } else {
      titleEl.textContent = "尚未連結雲端存檔";
      descEl.textContent = "設定一次後，每次打勾完成、寫筆記或作測驗都會自動存入你的 GitHub 私人（Secret）Gist，換手機或別台電腦也能自動同步。";
    }

    if (connected && syncConfig.gistUrl) {
      gistLink.href = syncConfig.gistUrl;
      gistLink.hidden = false;
    } else {
      gistLink.hidden = true;
    }

    setupActions.hidden = connected;
    connectedActions.hidden = !connected;
    guideBox.hidden = connected;
    $("syncAutoCheckbox").checked = syncConfig.autoSync !== false;
  }

  function openSyncModal() {
    $("syncTokenInput").value = syncConfig.token || "";
    $("syncTokenInput").type = "password";
    $("syncToggleTokenVisBtn").textContent = "顯示";
    renderSyncUI();
    $("syncModal").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeSyncModal() {
    $("syncModal").hidden = true;
    if ($("lessonModal").hidden) {
      document.body.style.overflow = "";
    }
  }

  function applyCloudStateToUI(nextState) {
    state = normalizeState(nextState);
    saveState({ triggerSync: false, touchTimestamp: false });
    applyTheme();
    switchView(currentView);
  }

  function scheduleAutoPush() {
    clearTimeout(autoPushTimer);
    autoPushTimer = setTimeout(() => {
      pushToCloud({ silent: true });
    }, 1200);
  }

  async function connectAndSync(rawToken) {
    const token = String(rawToken || "").trim();
    if (!token) {
      showToast("請先貼入 GitHub Personal Access Token");
      return;
    }
    if (syncInFlight) return;
    syncInFlight = true;
    setSyncUi("syncing");

    try {
      const username = await verifyGitHubUser(token);
      syncConfig.token = token;
      syncConfig.username = username;

      let gist = await findExistingGist(token);
      if (gist) {
        const cloudSt = parseGistState(gist);
        syncConfig.gistId = gist.id;
        syncConfig.gistUrl = gist.html_url || `https://gist.github.com/${gist.id}`;
        if (cloudSt) {
          const merged = mergeStates(state, cloudSt);
          state = merged;
          saveState({ triggerSync: false, touchTimestamp: false });
          await updatePrivateGist(token, gist.id, state);
          applyTheme();
          switchView(currentView);
        } else {
          await updatePrivateGist(token, gist.id, state);
        }
        showToast("☁️ 已找到既有私人存檔並完成智慧同步！");
      } else {
        if (!state.updatedAt) state.updatedAt = new Date().toISOString();
        gist = await createPrivateGist(token, state);
        syncConfig.gistId = gist.id;
        syncConfig.gistUrl = gist.html_url || `https://gist.github.com/${gist.id}`;
        showToast("☁️ 已建立私人雲端 Gist 並完成首次備份！");
      }

      syncConfig.lastSyncedAt = new Date().toISOString();
      saveSyncConfig();
      setSyncUi("synced");
    } catch (err) {
      setSyncUi("error", err.message || "連線失敗");
      showToast(err.message || "雲端連線失敗");
    } finally {
      syncInFlight = false;
    }
  }

  async function pushToCloud(opts = {}) {
    const { silent = false } = opts;
    if (!syncConfig.token) return;
    if (syncInFlight) return;
    syncInFlight = true;
    setSyncUi("syncing");

    try {
      if (!syncConfig.gistId) {
        const existing = await findExistingGist(syncConfig.token);
        if (existing) {
          syncConfig.gistId = existing.id;
          syncConfig.gistUrl = existing.html_url || `https://gist.github.com/${existing.id}`;
        } else {
          const created = await createPrivateGist(syncConfig.token, state);
          syncConfig.gistId = created.id;
          syncConfig.gistUrl = created.html_url || `https://gist.github.com/${created.id}`;
        }
      }
      await updatePrivateGist(syncConfig.token, syncConfig.gistId, state);
      syncConfig.lastSyncedAt = new Date().toISOString();
      saveSyncConfig();
      setSyncUi("synced");
      if (!silent) showToast("☁️ 已將本機進度推送至雲端！");
    } catch (err) {
      setSyncUi("error", err.message || "推送失敗");
      if (!silent) showToast(err.message || "雲端推送失敗");
    } finally {
      syncInFlight = false;
    }
  }

  async function pullFromCloud(opts = {}) {
    const { forceOverwrite = false, silent = false } = opts;
    if (!syncConfig.token) return;
    if (syncInFlight) return;
    syncInFlight = true;
    setSyncUi("syncing");

    try {
      const gist = await findExistingGist(syncConfig.token);
      if (!gist) {
        if (!silent) showToast("雲端尚未找到存檔，請先推送本機進度。");
        setSyncUi("idle");
        return;
      }
      syncConfig.gistId = gist.id;
      syncConfig.gistUrl = gist.html_url || `https://gist.github.com/${gist.id}`;
      const cloudSt = parseGistState(gist);

      if (!cloudSt) {
        if (!silent) showToast("雲端存檔內容為空。");
        setSyncUi("synced");
        return;
      }

      const localTime = state.updatedAt ? Date.parse(state.updatedAt) : 0;
      const cloudTime = cloudSt.updatedAt ? Date.parse(cloudSt.updatedAt) : 0;

      if (forceOverwrite || !hasUserProgress(state) || cloudTime > localTime) {
        applyCloudStateToUI(cloudSt);
        if (!silent) showToast("☁️ 已從雲端同步最新進度！");
      } else if (localTime > cloudTime && hasUserProgress(state)) {
        await updatePrivateGist(syncConfig.token, syncConfig.gistId, state);
        if (!silent) showToast("☁️ 本機較新，已自動推送更新至雲端！");
      } else if (!silent) {
        showToast("☁️ 本機與雲端已經是最新同步狀態！");
      }

      syncConfig.lastSyncedAt = new Date().toISOString();
      lastAutoPullMs = Date.now();
      saveSyncConfig();
      setSyncUi("synced");
    } catch (err) {
      setSyncUi("error", err.message || "拉取失敗");
      if (!silent) showToast(err.message || "雲端拉取失敗");
    } finally {
      syncInFlight = false;
    }
  }

  async function smartSyncNow() {
    if (!syncConfig.token) return;
    if (syncInFlight) return;
    syncInFlight = true;
    setSyncUi("syncing");

    try {
      let gist = await findExistingGist(syncConfig.token);
      if (gist) {
        const cloudSt = parseGistState(gist);
        syncConfig.gistId = gist.id;
        syncConfig.gistUrl = gist.html_url || `https://gist.github.com/${gist.id}`;
        if (cloudSt) {
          state = mergeStates(state, cloudSt);
          saveState({ triggerSync: false, touchTimestamp: false });
          applyTheme();
          switchView(currentView);
        }
        await updatePrivateGist(syncConfig.token, gist.id, state);
      } else {
        gist = await createPrivateGist(syncConfig.token, state);
        syncConfig.gistId = gist.id;
        syncConfig.gistUrl = gist.html_url || `https://gist.github.com/${gist.id}`;
      }
      syncConfig.lastSyncedAt = new Date().toISOString();
      lastAutoPullMs = Date.now();
      saveSyncConfig();
      setSyncUi("synced");
      showToast("☁️ 智慧合併同步完成！");
    } catch (err) {
      setSyncUi("error", err.message || "同步失敗");
      showToast(err.message || "智慧同步失敗");
    } finally {
      syncInFlight = false;
    }
  }

  function disconnectCloudSync() {
    if (!window.confirm("確定要解除這台裝置的雲端連結嗎？（不會刪除 GitHub 雲端上的私人存檔，本機進度也會保留）")) {
      return;
    }
    clearTimeout(autoPushTimer);
    syncConfig = defaultSyncConfig();
    saveSyncConfig();
    $("syncTokenInput").value = "";
    setSyncUi("idle");
    showToast("已解除此裝置的雲端同步連結");
  }

  // ==================== Event Wiring & Init ====================
  function init() {
    // External Drive links
    $("driveRootLink").href = driveFolderUrl(DATA.driveRootId);
    $("handoutPdfLink").href = driveViewUrl(DATA.handoutPdf.id);

    applyTheme();
    renderTimer();

    // Navigation
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    $("mobileMenuBtn").addEventListener("click", () => $("sidebar").classList.toggle("open"));
    $("themeToggleBtn").addEventListener("click", toggleTheme);
    $("mobileThemeBtn").addEventListener("click", toggleTheme);

    // Dashboard controls
    $("continueNextBtn").addEventListener("click", () => {
      const next = getNextUncompletedLesson();
      openLessonModal(next.id);
    });

    document.querySelectorAll("[data-week-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        weekFilter = btn.dataset.weekFilter;
        document.querySelectorAll("[data-week-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderWeeksList();
      });
    });

    // Timer controls
    document.querySelectorAll(".timer-presets .chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".timer-presets .chip").forEach((b) => b.classList.toggle("active", b === btn));
        resetTimer(Number(btn.dataset.mins));
      });
    });
    $("timerStartBtn").addEventListener("click", toggleTimer);
    $("timerResetBtn").addEventListener("click", () => resetTimer(timerPresetMins));
    $("logQuickTimeBtn").addEventListener("click", () => {
      logStudyMinutes(30);
      showToast("已手動記錄 30 分鐘學習時間 ✓");
    });

    // Courses filters
    $("courseModuleFilter").querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        courseFilters.module = btn.dataset.module;
        syncCourseFilterUI();
        renderCourses();
      });
    });
    $("courseStatusFilter").addEventListener("change", (e) => {
      courseFilters.status = e.target.value;
      renderCourses();
    });
    $("courseSearchInput").addEventListener("input", (e) => {
      courseFilters.query = e.target.value;
      renderCourses();
    });

    // Modal controls
    $("modalCloseBtn").addEventListener("click", closeLessonModal);
    $("lessonModal").addEventListener("click", (e) => {
      if (e.target === $("lessonModal")) closeLessonModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!$("syncModal").hidden) closeSyncModal();
        else if (!$("lessonModal").hidden) closeLessonModal();
      }
    });
    $("modalToggleDoneBtn").addEventListener("click", () => {
      if (activeModalLessonId) toggleLessonComplete(activeModalLessonId);
    });
    $("modalStarBtn").addEventListener("click", () => {
      if (activeModalLessonId) toggleLessonStar(activeModalLessonId);
    });
    $("modalPrevBtn").addEventListener("click", () => {
      const idx = DATA.lessons.findIndex((l) => l.id === activeModalLessonId);
      if (idx > 0) openLessonModal(DATA.lessons[idx - 1].id);
    });
    $("modalNextBtn").addEventListener("click", () => {
      const idx = DATA.lessons.findIndex((l) => l.id === activeModalLessonId);
      if (idx >= 0 && idx < DATA.lessons.length - 1) openLessonModal(DATA.lessons[idx + 1].id);
    });
    $("modalQuizJumpBtn").addEventListener("click", () => {
      const l = getLessonById(activeModalLessonId);
      let cat = "basic1";
      if (l.moduleId === "basic2") cat = "basic2";
      else if (l.moduleId === "advanced") cat = l.num <= 5 ? "adv1" : "adv2";
      closeLessonModal();
      switchView("quiz");
      startQuiz(cat);
    });
    $("modalBasicHandoutBtn").addEventListener("click", () => {
      const sheetId = $("modalBasicHandoutBtn").dataset.sheetId;
      closeLessonModal();
      handbookFilter = "basic";
      switchView("handbook");
      renderHandbook(sheetId);
    });

    let noteSaveTimeout = null;
    $("modalNoteInput").addEventListener("input", (e) => {
      if (!activeModalLessonId) return;
      state.notes[activeModalLessonId] = e.target.value;
      $("noteSaveStatus").textContent = "儲存中...";
      clearTimeout(noteSaveTimeout);
      noteSaveTimeout = setTimeout(() => {
        saveState();
        $("noteSaveStatus").textContent = "已儲存 ✓";
      }, 280);
    });

    // Quiz controls
    $("startMixedQuizBtn").addEventListener("click", () => startQuiz("mixed"));
    $("startWrongQuizBtn").addEventListener("click", () => startQuiz("wrong"));
    $("exitQuizBtn").addEventListener("click", renderQuizLobby);
    $("backToLobbyBtn").addEventListener("click", renderQuizLobby);
    $("retrySameQuizBtn").addEventListener("click", () => {
      if (quizSession) startQuiz(quizSession.mode);
    });
    $("quizNextBtn").addEventListener("click", () => {
      if (!quizSession) return;
      if (quizSession.index < quizSession.questions.length - 1) {
        quizSession.index += 1;
        renderQuizQuestion();
      } else {
        finishQuiz();
      }
    });

    // Handbook & backup controls
    $("handbookTierFilter").querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        handbookFilter = btn.dataset.tier;
        renderHandbook();
      });
    });
    $("exportNotesMdBtn").addEventListener("click", exportNotesMarkdown);
    $("exportBackupBtn").addEventListener("click", exportBackupJson);
    $("importBackupInput").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) importBackupJson(file);
      e.target.value = "";
    });
    $("resetProgressBtn").addEventListener("click", () => {
      if (window.confirm("確定要清空所有完成進度、筆記、測驗成績與計時紀錄嗎？此動作無法復原。")) {
        state = defaultState();
        saveState();
        applyTheme();
        switchView("dashboard");
        showToast("已重置全部學習紀錄");
      }
    });

    // Cloud sync controls
    $("sidebarSyncBtn").addEventListener("click", openSyncModal);
    $("mobileSyncBtn").addEventListener("click", openSyncModal);
    $("dashSyncBtn").addEventListener("click", openSyncModal);
    $("handbookSyncBtn").addEventListener("click", openSyncModal);
    $("syncCloseBtn").addEventListener("click", closeSyncModal);
    $("syncModal").addEventListener("click", (e) => {
      if (e.target === $("syncModal")) closeSyncModal();
    });
    $("syncToggleTokenVisBtn").addEventListener("click", () => {
      const inp = $("syncTokenInput");
      const show = inp.type === "password";
      inp.type = show ? "text" : "password";
      $("syncToggleTokenVisBtn").textContent = show ? "隱藏" : "顯示";
    });
    $("syncAutoCheckbox").addEventListener("change", (e) => {
      syncConfig.autoSync = e.target.checked;
      saveSyncConfig();
      showToast(syncConfig.autoSync ? "已開啟自動雲端同步" : "已改為手動雲端同步");
    });
    $("syncConnectBtn").addEventListener("click", () => {
      connectAndSync($("syncTokenInput").value);
    });
    $("syncNowBtn").addEventListener("click", () => {
      const inpVal = $("syncTokenInput").value.trim();
      if (inpVal && inpVal !== syncConfig.token) {
        connectAndSync(inpVal);
      } else {
        smartSyncNow();
      }
    });
    $("syncPullBtn").addEventListener("click", () => {
      if (window.confirm("確定要從雲端拉取並覆蓋這台裝置目前的進度嗎？")) {
        pullFromCloud({ forceOverwrite: true, silent: false });
      }
    });
    $("syncPushBtn").addEventListener("click", () => {
      if (window.confirm("確定要用這台裝置目前的進度覆蓋雲端存檔嗎？")) {
        pushToCloud({ silent: false });
      }
    });
    $("syncDisconnectBtn").addEventListener("click", disconnectCloudSync);

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && syncConfig.token && syncConfig.autoSync) {
        if (Date.now() - lastAutoPullMs > 30000) {
          pullFromCloud({ forceOverwrite: false, silent: true });
        }
      }
    });

    // Initial render
    renderSyncUI();
    renderDashboard();
    if (syncConfig.token && syncConfig.autoSync) {
      pullFromCloud({ forceOverwrite: false, silent: true });
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
