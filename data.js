// 技術分析影音課程 — 完整課程、12 週學習計畫、速查手冊與 44 題複習測驗題庫
// 採用全域常數掛載，確保直接雙擊 index.html (file://) 與本機伺服器皆可零障礙執行

window.COURSE_DATA = {
  driveRootId: "1SmlPPoNDK4xZdBlEaax2v8clIF-E8hKi",
  handoutPdf: {
    id: "1wJXwftWn5PX8nql7_MCeG0WmTz1ELfux",
    title: "技術分析進階班講義.pdf（385 頁）"
  },
  modules: [
    {
      id: "basic1",
      name: "基礎班(上)",
      subtitle: "趨勢結構、轉折波與八大支撐壓力",
      folderId: "1ngeehajFgarEkOVhtyh95xWkoTgPZjvQ",
      tocPdfId: "16M6m0HHrlbYuNkaNqdHJcwkDK5X8dhfQ",
      weeks: "W1 ～ W3",
      color: "#1E4E79",
      badge: "階段一"
    },
    {
      id: "basic2",
      name: "基礎班(下)",
      subtitle: "K 線位置、均線扣抵糾結、切線與價量",
      folderId: "1eOsXCr4xF4AZtm0EFdRSeX2GAkd1hwHX",
      tocPdfId: null,
      weeks: "W4 ～ W7",
      color: "#2C6E63",
      badge: "階段二"
    },
    {
      id: "advanced",
      name: "進階實戰班",
      subtitle: "選股鎖股、短長線戰法、指標共振、口訣與資金紀律",
      folderId: "1zFshRzCTpvQ55kKGVsUTqjSx1aegE-61",
      tocPdfId: "1oT3g-WPjqBFqQpKSvVmaEmCGJId_a6yW",
      weeks: "W8 ～ W12",
      color: "#A83B32",
      badge: "階段三～四"
    }
  ],

  lessons: [
    // ==================== 基礎班(上) 13 堂 ====================
    {
      id: "b1-01",
      moduleId: "basic1",
      num: 1,
      week: 1,
      dayLabel: "W1 Day 1",
      title: "為什麼要學技術分析？",
      files: [{ name: "1.mp4", id: "1f7THXVKRWha0nPOh2Ne_OrKe9z83ttqW", sizeMB: 201 }],
      heavy: false,
      slides: null,
      summary: "對齊技術分析的核心前提：以線圖呈現的客觀價格與供需結果為依據，避免被消息面與情緒牽著走。",
      keyPoints: [
        "價格與走勢圖已反映市場資金的真實態度，不靠小道消息猜漲跌。",
        "技術分析是為了尋找『高勝率位置』並建立可複製的進出紀律。",
        "已有基礎者可用 1.25x 倍速校準本套課程的核心思維框架。"
      ]
    },
    {
      id: "b1-02",
      moduleId: "basic1",
      num: 2,
      week: 1,
      dayLabel: "W1 Day 1-2",
      title: "贏家法則",
      files: [{ name: "2.mp4", id: "1ab_2G7ZKBImdi4iy1u0aLaS6ApmL67ES", sizeMB: 393 }],
      heavy: true,
      slides: null,
      summary: "份量較重的核心觀念課。建立長期穩定獲利的交易邏輯：順勢、紀律、停損優先與高勝率選股原則。",
      keyPoints: [
        "市場沒有 100% 穩賺的方法，重點在提升『勝率』與控管『賠率』。",
        "操作必須有明確規則（選股、進場、停損、停利），絕不憑感覺下單。",
        "此堂檔案達 393 MB，建議拆成兩天細看並寫下最打中自己的 3 條紀律。"
      ]
    },
    {
      id: "b1-03",
      moduleId: "basic1",
      num: 3,
      week: 1,
      dayLabel: "W1 Day 3",
      title: "畫轉折波",
      files: [{ name: "3.mp4", id: "1dsLPLwAkIHcpDo-PpoMiLveUnXcMDWNW", sizeMB: 202 }],
      heavy: false,
      slides: null,
      summary: "技術分析系統的根基！學會客觀定義『轉折高點』與『轉折低點』，後續所有多空趨勢、支撐壓力與停損都建立在這一課。",
      keyPoints: [
        "轉折波用來把雜亂的 K 線簡化成清晰的『波峰（頭）』與『波谷（底）』。",
        "務必統一自己認定轉折高低點的標準，避免事後看圖自我欺騙。",
        "課後請在看盤軟體親手畫出 3 檔個股近半年的轉折波。"
      ]
    },
    {
      id: "b1-04",
      moduleId: "basic1",
      num: 4,
      week: 1,
      dayLabel: "W1 Day 4",
      title: "多頭趨勢低買高賣操作獲利法(上)",
      files: [{ name: "4.mp4", id: "11qExeuupApW-DxImU4pLMa8PkHSfQKN2", sizeMB: 202 }],
      heavy: false,
      slides: null,
      summary: "掌握多頭趨勢的嚴格定義『頭頭高、底底高』，以及如何在多頭結構中規劃順勢做多的切入位置。",
      keyPoints: [
        "多頭定義：波段高點越來越高（頭頭高）、低點越來越高（底底高）。",
        "多頭操作原則：只做多、不做空，利用回檔止跌或突破前高順勢介入。",
        "確認趨勢尚未破壞前，不隨便猜頭摸頂。"
      ]
    },
    {
      id: "b1-05",
      moduleId: "basic1",
      num: 5,
      week: 1,
      dayLabel: "W1 Day 4",
      title: "多頭趨勢低買高賣操作獲利法(下)",
      files: [{ name: "5.mp4", id: "1a2QW49Y_-zy0N1MszWtw0snggQc8_wve", sizeMB: 235 }],
      heavy: false,
      slides: null,
      summary: "延續多頭實戰案例，深化回檔買點、抱單續抱條件與多頭波段停利出場的節奏掌握。",
      keyPoints: [
        "分辨多頭中的『正常回檔』與『結構破壞』，避免被洗盤出場。",
        "結合轉折低點設定防守（停損）位置，做到風險可控。",
        "對照實際線圖練習標註多頭各波段的『進場點』與『防守點』。"
      ]
    },
    {
      id: "b1-06",
      moduleId: "basic1",
      num: 6,
      week: 2,
      dayLabel: "W2 Day 1",
      title: "精通空頭趨勢高賣低補操作獲利法(上)",
      files: [{ name: "6.mp4", id: "19rzw8UR4ML5xrRBmjQCpq8WA19sIKxS7", sizeMB: 170 }],
      heavy: false,
      slides: null,
      summary: "掌握空頭趨勢『頭頭低、底底低』的結構特徵。即使平常只做多，懂空頭才能徹底避開接刀套牢。",
      keyPoints: [
        "空頭定義：反彈高點越來越低（頭頭低）、下跌低點越來越低（底底低）。",
        "空頭市場反彈不過前高就是風險，切忌因為『跌很深、看起來便宜』就逆勢接刀。",
        "順勢做空著重在反彈結束轉弱與跌破前低的確認點。"
      ]
    },
    {
      id: "b1-07",
      moduleId: "basic1",
      num: 7,
      week: 2,
      dayLabel: "W2 Day 2",
      title: "精通空頭趨勢高賣低補操作獲利法(下)",
      files: [{ name: "7.mp4", id: "1Gx9-XIWEj5RZZvCoFMPqY1CVbUXfNnKC", sizeMB: 174 }],
      heavy: false,
      slides: null,
      summary: "空頭實戰走勢拆解：認識空頭反彈的力道界限、做空停損點與低檔回補的紀律。",
      keyPoints: [
        "與多頭結構完全鏡像對照，強化多空雙向看圖的對稱邏輯。",
        "空單防守點設於反彈轉折高點，結構被突破立刻止損不硬凹。",
        "只做多者也務必熟記空頭特徵，用來檢視持股是否已步入空頭。"
      ]
    },
    {
      id: "b1-08",
      moduleId: "basic1",
      num: 8,
      week: 2,
      dayLabel: "W2 Day 3",
      title: "盤整是準備獲利的機會",
      files: [{ name: "8.mp4", id: "1iUnAbXsp78nmtc_Y_YXSiFjZR2cMyQqG", sizeMB: 147 }],
      heavy: false,
      slides: null,
      summary: "股價約有大部分時間處於盤整。學會辨識盤整區間、盤整中『不出手只等待』，並鎖定突破或跌破後的噴出行情。",
      keyPoints: [
        "盤整代表多空勢均力敵（無明顯頭頭高或底底低），區間內操作勝率低。",
        "正確心態：『盤整時鎖股追蹤，突破上緣做多、跌破下緣做空』。",
        "為進階班口訣『久盤突破必漲、久盤跌破必跌』打好基礎。"
      ]
    },
    {
      id: "b1-09",
      moduleId: "basic1",
      num: 9,
      week: 2,
      dayLabel: "W2 Day 4",
      title: "先知多頭趨勢改變的訊號，鎖股做空",
      files: [{ name: "9.mp4", id: "1gpZL8Sjia5IcV-9u6zK3cn8ZO3L0XDND", sizeMB: 85 }],
      heavy: false,
      slides: null,
      summary: "精簡關鍵課！提早辨識多頭結構鬆動（不過前高、跌破前低）的轉弱順序，既是多單逃命訊號也是做空鎖股起點。",
      keyPoints: [
        "多頭轉空的標準演進：高檔不創高（頭頭低）→ 跌破前波支撐低點（底底低）確認空頭。",
        "看懂多頭轉弱的第一時間，能避免從大賺抱到套牢。",
        "對應進階班第 3 課『多頭高檔等做頭＋均線空排』。"
      ]
    },
    {
      id: "b1-10",
      moduleId: "basic1",
      num: 10,
      week: 2,
      dayLabel: "W2 Day 4",
      title: "先知空頭趨勢改變的訊號，鎖股做多",
      files: [{ name: "10.mp4", id: "1zI4TX7uJRCqCgPfy4igt8t0Sx86hVl7B", sizeMB: 217 }],
      heavy: false,
      slides: null,
      summary: "抓到大波段起漲點的必修課！辨識空頭止跌打底、不再破低並突破前高的『空轉多』確認訊號。",
      keyPoints: [
        "空頭轉多的關鍵：下跌不再破前低（底底高）→ 帶量突破前波反彈高點（頭頭高）確認多頭。",
        "不在空頭下跌半山腰猜底，而是等『底部多頭確認』才出擊。",
        "課後將第 9、10 課畫成一張『多空轉換流程圖』加深印象。"
      ]
    },
    {
      id: "b1-11",
      moduleId: "basic1",
      num: 11,
      week: 3,
      dayLabel: "W3 Day 1",
      title: "走勢圖八大支撐壓力(上)",
      files: [{ name: "11.mp4", id: "1s6HKQX0CxKU5peO6a7olRVqmYNuG6G-i", sizeMB: 250 }],
      heavy: false,
      slides: null,
      summary: "系統化盤點走勢圖上最具參考價值的支撐與壓力來源，看懂籌碼解套與成本防守背後的市場心理。",
      keyPoints: [
        "支撐與壓力本質是『過去大量成交與套牢／獲利成本的集結區』。",
        "建立統一的支撐壓力檢核清單，進場前先看上方壓力空間是否夠大。",
        "壓力有效突破後常轉為支撐，支撐跌破後常轉為壓力（角色互換）。"
      ]
    },
    {
      id: "b1-12",
      moduleId: "basic1",
      num: 12,
      week: 3,
      dayLabel: "W3 Day 2",
      title: "走勢圖八大支撐壓力(下)",
      files: [{ name: "12.mp4", id: "1ALz9N0PkDcxUx3gaARLR8GY_Digyq380", sizeMB: 183 }],
      heavy: false,
      slides: null,
      summary: "補足後半部支撐壓力類型（含均線、切線、缺口、大量 K 線等），讓看圖視角更立體完整。",
      keyPoints: [
        "比較靜態支撐壓力（前高前低、盤整區、缺口）與動態支撐壓力（均線、切線）。",
        "當多項支撐或壓力重疊在同一價位帶時，該位置的防守或反壓效力更強。",
        "為進階班『遇壓大量不漲要回檔』的實戰口訣鋪路。"
      ]
    },
    {
      id: "b1-13",
      moduleId: "basic1",
      num: 13,
      week: 3,
      dayLabel: "W3 Day 3",
      title: "支撐壓力總論",
      files: [{ name: "13.mp4", id: "1Vs6SMPf0IOO5hWZ_M84XQMvxMq1RszDS", sizeMB: 202 }],
      heavy: false,
      slides: null,
      summary: "基礎班(上) 總結收尾！將轉折波、多空趨勢與八大支撐壓力融會貫通，學會用支撐壓力制定進場與停損位置。",
      keyPoints: [
        "完整複習八大支撐壓力在實戰中的優先順序與判斷邏輯。",
        "操作原則：買在支撐附近（風險小、空間大），不在重壓區盲目追高。",
        "完成本課後建議整理一張『基礎班(上) 一頁系統總表』。"
      ]
    },

    // ==================== 基礎班(下) 19 堂 ====================
    {
      id: "b2-01",
      moduleId: "basic2",
      num: 1,
      week: 4,
      dayLabel: "W4 Day 1",
      title: "紅K黑K怎麼出來的",
      files: [{ name: "1.mp4", id: "15RmcDeOGyVnh7FubNjHnkQ7SKDgT1EYN", sizeMB: 158 }],
      heavy: false,
      slides: null,
      summary: "理解開盤、最高、最低、收盤四價背後的多空力道交鋒，已有基礎者可 1.25x–1.5x 倍速快速校準觀念。",
      keyPoints: [
        "K 線不只是形狀，而是當日多空雙方從開盤到收盤的『戰果紀錄』。",
        "實體大小代表推升／打壓決心，上下影線代表遇壓或遇撐的反擊力道。",
        "收盤價是多空勝負的最終定案，後續戰法多以『收盤確認』為準。"
      ]
    },
    {
      id: "b2-02",
      moduleId: "basic2",
      num: 2,
      week: 4,
      dayLabel: "W4 Day 1",
      title: "長紅K線7個位置的解讀",
      files: [{ name: "2.mp4", id: "1jeRAF6f65pMFFRXilBDvE-0VXZNlFn-D", sizeMB: 208 }],
      heavy: false,
      slides: null,
      summary: "已有基礎者必看重點！同樣一根長紅 K，出現在起漲突破、多頭續漲、高檔末升段或空頭下跌中，意義天差地遠。",
      keyPoints: [
        "核心心法：『位置決定 K 線的意義』，切忌見紅就追。",
        "對照多頭突破長紅（真轉強）與空頭下跌中長紅（常為誘多或短線反彈）。",
        "高檔急漲後再出長紅若爆巨量，反而要提防主力拉高出貨。"
      ]
    },
    {
      id: "b2-03",
      moduleId: "basic2",
      num: 3,
      week: 4,
      dayLabel: "W4 Day 2",
      title: "長黑K線7個位置的解讀",
      files: [{ name: "3.mp4", id: "1JgRVl3y1L959vsBeg1sZlVHMJ2R1Qua-", sizeMB: 227 }],
      heavy: false,
      slides: null,
      summary: "與第 2 課鏡像對照！學會辨別高檔出貨長黑、起跌長黑、盤整洗盤長黑與低檔趕底長黑的不同處置方式。",
      keyPoints: [
        "高檔爆量長黑是強烈警訊（對應進階班短線獲利 20% 遇長黑先停利 1/2）。",
        "多頭中出現大量黑 K 若後續不跌反被紅 K 突破，反成強勢『該回不回』買點。",
        "課後請製作『長紅 vs. 長黑 7 大位置對照表』強化辨識速度。"
      ]
    },
    {
      id: "b2-04",
      moduleId: "basic2",
      num: 4,
      week: 4,
      dayLabel: "W4 Day 3",
      title: "上漲高檔轉折向下的變盤線",
      files: [{ name: "4.mp4", id: "1s3PYbwUPNA-_mg0fqT5VHR-6Hhsr4tq5", sizeMB: 193 }],
      heavy: false,
      slides: null,
      summary: "認識十字線、墓碑線、長 T 線、紡錘線、倒鎚線等高檔止漲變盤徵兆，提前為多單做好停利準備。",
      keyPoints: [
        "高檔變盤線是『止漲徵兆』，尤其搭配爆大量或遇壓力位時警戒度最高。",
        "重點不只看當日 K 棒，更要盯緊『次日走勢強弱』做確認。",
        "為進階班第 6 課《高檔 K 線轉折向下訊號》奠定基礎。"
      ]
    },
    {
      id: "b2-05",
      moduleId: "basic2",
      num: 5,
      week: 4,
      dayLabel: "W4 Day 4",
      title: "下跌低檔轉折向上的變盤線",
      files: [{ name: "5.mp4", id: "1YNTncnd30uTtw1pQ9dpehpF77GfsYLXJ", sizeMB: 185 }],
      heavy: false,
      slides: null,
      summary: "辨識下跌低檔或回檔支撐區的止跌變盤線（鎚子線、蜻蜓線、十字線等），搭配成交量觀察轉折契機。",
      keyPoints: [
        "低檔變盤線代表殺盤力道竭盡或買盤進場承接，是空單回補與多頭觀察訊號。",
        "若同時出現支撐位、爆大量或窒息量，反轉向上機率更高。",
        "同樣需等次日紅 K 確認，不提前盲目重倉接刀。"
      ]
    },
    {
      id: "b2-06",
      moduleId: "basic2",
      num: 6,
      week: 5,
      dayLabel: "W5 Day 1",
      title: "K線操盤賺錢法",
      files: [{ name: "6.mp4", id: "1bxuV1Y04_nHJAmwwv3ScLzcMQY0BJRor", sizeMB: 191 }],
      heavy: false,
      slides: null,
      summary: "把前面學過的單根與組合 K 線整合進實際操作流程，串聯進場訊號、防守停損與出場紀律。",
      keyPoints: [
        "K 線操盤必須放在『趨勢方向＋相對位置』下解讀，不能見圖猜圖。",
        "學會用關鍵 K 棒的高低點作為明確的風險防守線。",
        "檢視自己過去常犯的 K 線誤判習慣（如追在乖離過大處）。"
      ]
    },
    {
      id: "b2-07",
      moduleId: "basic2",
      num: 7,
      week: 5,
      dayLabel: "W5 Day 2",
      title: "V型反轉急跌搶反彈交易法",
      files: [{ name: "7.mp4", id: "1npHpv0UMudJYqP63To-WiQuTeIxKtn3a", sizeMB: 138 }],
      heavy: false,
      slides: null,
      summary: "了解非典型打底的『急跌 V 轉』特徵與逆勢搶反彈的嚴格條件、風險控管與快進快出紀律。",
      keyPoints: [
        "搶急跌反彈屬於逆勢短線操作，對進場訊號與停損紀律要求極高。",
        "進場必須嚴設停損（破低即出），且反彈遇壓就要懂得獲利了結。",
        "與第 12 課進階練習階段『掌握逆勢搶反彈條件』前後呼應。"
      ]
    },
    {
      id: "b2-08",
      moduleId: "basic2",
      num: 8,
      week: 5,
      dayLabel: "W5 Day 2",
      title: "V型反轉急漲搶回檔交易法",
      files: [{ name: "8.mp4", id: "1DZXh1XpYsdGzrjU8E8uZ1ccoqJMKEwnA", sizeMB: 97 }],
      heavy: false,
      slides: null,
      summary: "篇幅精巧的對應戰法！認識急漲乖離過大後的 V 型急殺風險，幫助多單及時保利、空單抓準轉弱點。",
      keyPoints: [
        "連續急漲後乖離過大，一旦出現高檔爆量長黑或轉弱，回檔速度往往極快。",
        "提醒自己：『大漲準備賣出』，不因市場狂熱而忘記停利紀律。",
        "與第 7 課一起比較『急跌 V 轉 vs. 急漲反殺』的量價特徵。"
      ]
    },
    {
      id: "b2-09",
      moduleId: "basic2",
      num: 9,
      week: 5,
      dayLabel: "W5 Day 3",
      title: "移動扣抵與趨勢改變的關係",
      files: [{ name: "9.mp4", id: "1X_RTCNxrinYd4sVugwOfLERh4OKnxXo5", sizeMB: 166 }],
      heavy: false,
      slides: null,
      summary: "極具實戰價值的關鍵技巧！用『扣抵值』提早預判均線（尤其是 20MA 月線）即將走平、上彎或下彎的轉折時機。",
      keyPoints: [
        "當『今日收盤價 > N 日前扣抵價』時，均線將往上揚；反之則往下彎。",
        "均線扣抵低值時最容易形成助漲支撐；扣抵高值區時股價若不續強，均線極易下彎成壓。",
        "這週復盤日務必在看盤軟體練習預判 20MA 未來 3～5 天的方向。"
      ]
    },
    {
      id: "b2-10",
      moduleId: "basic2",
      num: 10,
      week: 5,
      dayLabel: "W5 Day 4",
      title: "均線平均成本應用",
      files: [{ name: "10.mp4", id: "1VU1ytZ-ty-0GDecCKjyl5mSTPiV1Xane", sizeMB: 255 }],
      heavy: false,
      slides: null,
      summary: "從『市場投資人平均持倉成本』的角度看懂 MA5、MA10、MA20、MA60，明白為何均線具有支撐、壓力與助漲助跌效應。",
      keyPoints: [
        "股價站上均線代表該週期買進者普遍獲利，回測易有買盤支撐。",
        "股價跌破均線代表平均成本轉為套牢，反彈靠近時易遇解套賣壓。",
        "配合乖離率觀念，避免在遠離平均成本處追高。"
      ]
    },
    {
      id: "b2-11",
      moduleId: "basic2",
      num: 11,
      week: 6,
      dayLabel: "W6 Day 1",
      title: "均線的排列",
      files: [{ name: "11.mp4", id: "1OMDmOgY1Oauxxr-ad20wXnJ19roDbjfs", sizeMB: 230 }],
      heavy: false,
      slides: null,
      summary: "掌握『均線多頭排列』與『空頭排列』的標準結構，進階班選股幾乎都以均線多排（如 4 線多排）作為強勢濾網。",
      keyPoints: [
        "多頭排列：短中長期均線由上而下依序為 MA5 > MA10 > MA20 > MA60 且同步向上。",
        "空頭排列則完全相反，短線反彈遇均線層層蓋頭壓力大。",
        "確認『趨勢多頭＋均線多排』能大幅濾掉弱勢雜訊股。"
      ]
    },
    {
      id: "b2-12",
      moduleId: "basic2",
      num: 12,
      week: 6,
      dayLabel: "W6 Day 1",
      title: "均線的交叉",
      files: [{ name: "12.mp4", id: "1Vr7glqzT4myvl0jE5cMOmLhfXVVcEQd5", sizeMB: 99 }],
      heavy: false,
      slides: null,
      summary: "短小精悍！分辨『真黃金交叉／死亡交叉』與『盤整騙線交叉』的差別，避免被反覆交叉巴來巴去。",
      keyPoints: [
        "黃金交叉需搭配長均線走平或上彎＋趨勢轉多，才具波段效力。",
        "若長均線仍陡峭向下，短均線黃金交叉往往只是空頭反彈。",
        "盤整區間均線頻繁交叉無參考價值，須等突破方向表態。"
      ]
    },
    {
      id: "b2-13",
      moduleId: "basic2",
      num: 13,
      week: 6,
      dayLabel: "W6 Day 2",
      title: "均線糾結的機會",
      files: [{ name: "13.mp4", id: "1q2C1Y6iNAhyFDQRB3L1qVjbJL1CBEJvf", sizeMB: 313 }],
      heavy: true,
      slides: null,
      summary: "強勢股發動前最經典的籌碼特徵！本課 313 MB 份量較重，深入拆解均線糾結壓縮後的發散噴出行情。",
      keyPoints: [
        "均線糾結代表短中長期市場成本趨於一致，籌碼經過充分換手沉澱。",
        "糾結後帶量長紅向上突破（四線發散多排），往往是主升段起點。",
        "反之若糾結後帶量長黑向下跌破，則容易展開急跌空頭。"
      ]
    },
    {
      id: "b2-14",
      moduleId: "basic2",
      num: 14,
      week: 6,
      dayLabel: "W6 Day 3",
      title: "均線交易可長可短",
      files: [{ name: "14.mp4", id: "1V_k-n2Gtxk8gwy-pGeiLi7EPy9MoBybi", sizeMB: 154 }],
      heavy: false,
      slides: null,
      summary: "銜接進階班『定期而為、定法而為』的關鍵橋樑！學會依自己的看盤時間選擇短線 MA5、中線 MA20 或長線週 MA20。",
      keyPoints: [
        "短線依 5 日均線操作（週期快、獲利效率高）；中長線依 20 日／60 日均線抱波段。",
        "核心原則：『用哪一條均線進場，就用同一套紀律出場』，不可短線做錯變長期投資。",
        "為進階班第 4、5 課建立清晰的操作週期定位。"
      ]
    },
    {
      id: "b2-15",
      moduleId: "basic2",
      num: 15,
      week: 6,
      dayLabel: "W6 Day 4",
      title: "切線畫法與4大功能",
      files: [{ name: "15.mp4", id: "14FgYxa-pfYNuepRQpm__Zyj6QCv786N4", sizeMB: 222 }],
      heavy: false,
      slides: null,
      summary: "精通上升切線與下降切線的正確畫法，並掌握切線在判斷趨勢斜率、支撐壓力、轉折突破與目標測距的四大功能。",
      keyPoints: [
        "上升切線連接『起漲低點與後續不破前低的轉折低點』；下降切線連接『轉折高點』。",
        "進階班第 5 課長線選股條件之一即是『月線紅 K 突破長期下降切線』。",
        "切線有效跌破／突破往往比均線更早發出趨勢轉向警訊。"
      ]
    },
    {
      id: "b2-16",
      moduleId: "basic2",
      num: 16,
      week: 7,
      dayLabel: "W7 Day 1",
      title: "行進的價量背離與趨勢的價量背離",
      files: [{ name: "16.mp4", id: "1HpjntctVoSSVsNVwAnf9CUes_XB3-dOM", sizeMB: 257 }],
      heavy: false,
      slides: null,
      summary: "釐清許多投資人最常混淆的『價量背離』兩大層次：單波段行進中的背離 vs. 整體大趨勢波峰間的背離。",
      keyPoints: [
        "健康多頭講究『上漲量增、回檔量縮』；價漲量縮代表追價意願不足。",
        "區分『短線行進背離（可能只是整理或籌碼鎖定）』與『高檔趨勢背離（反轉風險大增）』。",
        "背離是警戒訊號，實際出場仍需搭配 K 線或均線破線確認。"
      ]
    },
    {
      id: "b2-17",
      moduleId: "basic2",
      num: 17,
      week: 7,
      dayLabel: "W7 Day 2",
      title: "進貨量、出貨量的研判",
      files: [{ name: "17.mp4", id: "1pYAN7WuVwdbtr0HhWwAgfvOQeRAr7QvO", sizeMB: 303 }],
      heavy: true,
      slides: null,
      summary: "成交量判讀的重頭戲（303 MB）！學會從位置與 K 棒型態透視主力是在低檔默默吃貨，還是在高檔爆量倒貨。",
      keyPoints: [
        "同樣是放量：出現在低檔打底／突破起漲點多屬『進貨量』；出現在大漲高檔長黑或長上影線多屬『出貨量』。",
        "留意爆量後的次日與後續 3 日價格方向：『大量不漲要回檔、大量不跌要反彈』。",
        "建議把進貨量與出貨量的特徵整理成實戰檢核表。"
      ]
    },
    {
      id: "b2-18",
      moduleId: "basic2",
      num: 18,
      week: 7,
      dayLabel: "W7 Day 3",
      title: "換手量止跌量壓力量的研判",
      files: [{ name: "18.mp4", id: "1Iptur3PdmFu8wdLqV2wBSnPeDd0Ljv3T", sizeMB: 197 }],
      heavy: false,
      slides: null,
      summary: "補足另外三種關鍵量能型態——中繼換手量、低檔止跌量（爆量/窒息量）與遇前高套牢區的壓力量。",
      keyPoints: [
        "換手量：多頭行進中洗出獲利籌碼、新資金接手，後續過高即續漲。",
        "止跌量：下跌低檔爆量不跌或量縮至窒息量，顯示賣壓枯竭。",
        "壓力量：上漲碰前高壓力帶出大量卻無法收過壓力，極易遇壓拉回。"
      ]
    },
    {
      id: "b2-19",
      moduleId: "basic2",
      num: 19,
      week: 7,
      dayLabel: "W7 Day 4",
      title: "短線操作多空如何停利",
      files: [{ name: "19.mp4", id: "1lWf0Kdog5ON0x2oYG4B92O8UfKVyrJEA", sizeMB: 194 }],
      heavy: false,
      slides: null,
      summary: "基礎班壓軸課！學會買只是徒弟，會賣才是師父。掌握短線多單停利與空單回補的具體標準，將紙上富貴落袋為安。",
      keyPoints: [
        "先訂好停利機制，避免獲利大幅回吐甚至由賺轉賠。",
        "整合基礎班上、下全部 32 堂工具：趨勢、支撐壓力、K 線、均線、量價。",
        "完成後請於 Day 5 進行『基礎班 4 維度看圖整合復盤』，再進入進階班！"
      ]
    },

    // ==================== 進階實戰班 13 堂 (附 385 頁講義精準頁碼與摘要) ====================
    {
      id: "adv-01",
      moduleId: "advanced",
      num: 1,
      week: 8,
      dayLabel: "W8 Day 1",
      title: "影響台股漲跌的秘密",
      files: [{ name: "1.mp4", id: "14GPYRpgsBPrHhc9WefMHiF9JGsRSaSUs", sizeMB: 387 }],
      heavy: false,
      slides: "1-1 ~ 1-38",
      summary: "建立每日開盤前與盤後的『大盤全局觀』：從美股 4 大指數、韓股 8:40 連動，到三大法人現貨買賣超、期指留倉與權值指標股。",
      keyPoints: [
        "美股大漲 ≥1.5% 台股易開高走低（開盤勿追買）；美股大跌 ≥1.5% 台股易開低走高（開盤勿急賣）。",
        "韓國綜合指數上午 8:00 開盤，台指期開盤與韓股 8:40~8:45 連動約 8 成。",
        "三大法人以外資買賣超主導台股方向最明顯；內外資不同步時容易盤整。",
        "觀察外資期指淨部位變化與權值指標股（如台積電、聯發科、金融/傳產龍頭）。"
      ]
    },
    {
      id: "adv-02",
      moduleId: "advanced",
      num: 2,
      week: 8,
      dayLabel: "W8 Day 2",
      title: "選股擒王 建立資料庫",
      files: [{ name: "2.mp4", id: "1HYHiNQ71GzfjmC2c7KAtVOrvmekzdh62", sizeMB: 324 }],
      heavy: false,
      slides: "2-1 ~ 2-26",
      summary: "把選股流程系統化！建立『順勢、定期、定法』三原則與每日收盤後的『特別報價選股法』，打造動態汰弱留強的鎖股資料庫。",
      keyPoints: [
        "基本操作 3 原則：①順勢而為（盤中/個股/類股/台股/國際）②定期而為（當沖～長線）③定法而為（短線日K+5均+MACD+KD、中線日K+20均、長線週K+20均）。",
        "特別報價選股法：收盤看強勢前 100 檔 → 剔除成交量 < 1,000 張與股價 < 5 元 → 看日線初選＋留意類股群聚 → 再看週/月線、均線與量能綜合研判。",
        "建立『鎖股資料夾』並按強弱排序、每日汰換；收盤前 1 小時觀察發動股，符合條件快收盤前進場。"
      ]
    },
    {
      id: "adv-03",
      moduleId: "advanced",
      num: 3,
      week: 8,
      dayLabel: "W8 Day 3",
      title: "守株待兔等進場",
      files: [{ name: "3.mp4", id: "1thewnJ5NdTr8kZUqNM13f4JhjXCAUu8u", sizeMB: 296 }],
      heavy: false,
      slides: "3-1 ~ 3-15",
      summary: "改變『看到大漲才亂追』的散戶習慣！熟記做多鎖股 6 位置與做空鎖股 6 位置，先鎖股、等位置到才扣板機。",
      keyPoints: [
        "做多鎖股 6 位置：①空頭低檔等打底+均線多排 ②多頭上漲等回檔 ③多頭回檔等上漲（不破月線/前低） ④多頭盤整等突破 ⑤型態出現等確認 ⑥多頭大量黑K不跌等被紅K突破。",
        "做空鎖股 6 位置：①多頭高檔等做頭+均線空排 ②空頭下跌等反彈 ③空頭反彈等下跌（不上月線/不過前高） ④空頭盤整等跌破 ⑤型態出現等確認 ⑥空頭大量紅K不漲等被黑K跌破。",
        "講義範例（南帝、盛達、大學光、玉晶光、元翎、雙鴻）非常適合遮住標註自我練習！"
      ]
    },
    {
      id: "adv-04",
      moduleId: "advanced",
      num: 4,
      week: 9,
      dayLabel: "W9 Day 1-2",
      title: "股市短線操作（MA5 短線戰法）",
      files: [
        { name: "4.mp4", id: "1IQFqTH8zfqAUXSO7gRQvNymVPTSKL3oT", sizeMB: 1099 },
        { name: "4-1.mp4", id: "1pyxeJWIhm9JIZTd-LOmy4gNJ2OT_5-FF", sizeMB: 1100 }
      ],
      heavy: true,
      slides: "4-1 ~ 4-25",
      summary: "全系列份量最重的實戰核心課！提供如機械般精確的 MA5 短線做多與做空 7 大進出、停損與停利守則。（※資料夾含 4.mp4 與 4-1.mp4 兩支約 1.1GB 檔案，可依內容分兩天觀看）",
      keyPoints: [
        "MA5 做多進場：多頭趨勢不變、股價在 MA20 之上且 MA20 向上，收盤突破 MA5 ＋ 突破前一日最高點。",
        "停損規則：紅 K 低點不到 5% 守進場轉折低點；超過 5% 守紅 K 低點。",
        "停利規則：計算上漲 10% 價位——超過 10% 回檔收盤破 MA5 停利；未達 10% 破 MA5 續抱（但進入盤整頭頭低即出場）。",
        "急漲減碼：獲利達 20% 以上或急漲 3 天以上中長紅，遇高檔爆量長黑（開高走低 >5%）或爆量倒鎚，當日收盤停利 1/2、次日下跌全部停利。"
      ]
    },
    {
      id: "adv-05",
      moduleId: "advanced",
      num: 5,
      week: 9,
      dayLabel: "W9 Day 3",
      title: "股市中做多長線操作（MA20 波段戰法）",
      files: [{ name: "5.mp4", id: "1ImYXF203zp74ZkOyOLshGafuuBfh-zlj", sizeMB: 724 }],
      heavy: true,
      slides: "5-1 ~ 5-18",
      summary: "適合上班族不必頻繁進出的波段戰法！以日、週、月三週期共振選股，用『日線先獲利 → 守 MA20 抱大波段』拉開獲利空間。",
      keyPoints: [
        "長線選股 3 條件：①日線多頭確認且 MA10/20/60 多排向上 ②週線大量反彈紅 K 破週 MA20 或週多頭站上 MA20 ③月線大量紅 K 反彈或突破下降切線（並參考基本面）。",
        "操作核心：先在日線符合短線條件進場並嚴格停損 → 已有獲利且日 4 線多排、週 3 線多排時改守日線 MA20 操作（MA60 判長期趨勢）。",
        "保護獲利：波段獲利 >20% 且與 MA20 乖離 >20% 時，收盤跌破 MA5 停利；或日線高檔爆量空頭確認時不等破 MA20 即先停利。"
      ]
    },
    {
      id: "adv-06",
      moduleId: "advanced",
      num: 6,
      week: 10,
      dayLabel: "W10 Day 1-2",
      title: "高檔K線轉折向下訊號",
      files: [{ name: "6.mp4", id: "1Q78Do90Qc5JPqN9rCLp5XGfsaEj_syrm", sizeMB: 769 }],
      heavy: true,
      slides: "6-1 ~ 6-39",
      summary: "精修高檔逃命與空頭反彈結束的 3 組高勝率 K 線組合：高檔爆量變盤線、高檔中長紅＋中長黑、夜星轉折及其 6 種變化型。",
      keyPoints: [
        "高檔轉折向下 3 訊號：①高檔爆量變盤線（墓碑/長T/十字/地劍/天劍/蜻蜓/紡錘/反鎚/鎚子/跌停/長黑）②高檔中長紅(≥3%)＋次日中長黑(≥3%) ③夜星轉折（基本/孤島/母子/雙星/雙鴉/群星/漸跌夜星）。",
        "多頭起攻區遇『中長紅＋中長黑』要小心假突破騙線。",
        "結構破壞法則：夜星出現在多頭回檔時，若後續上漲紅 K 突破下跌中長黑高點，夜星結構被破壞、多頭續漲！"
      ]
    },
    {
      id: "adv-07",
      moduleId: "advanced",
      num: 7,
      week: 10,
      dayLabel: "W10 Day 3-4",
      title: "低檔K線轉折向上訊號",
      files: [{ name: "7.mp4", id: "1DhkBc9pyZHp1Uc_npdLh8fddRaycHpMb", sizeMB: 627 }],
      heavy: true,
      slides: "7-1 ~ 7-43",
      summary: "與第 6 課完美對稱！掌握低檔止跌與多頭回檔結束的 3 組轉折訊號：低檔爆量/窒息量變盤線、低檔中長黑＋中長紅、晨星轉折。",
      keyPoints: [
        "低檔轉折向上 3 訊號：①低檔變盤線（逢凶化吉，搭爆大量或窒息量更佳）②低檔中長黑(≥3%)＋中長紅(≥3%) ③晨星轉折（基本/孤島/母子/雙星/雙肩/群星/漸漲晨星）。",
        "晨星右邊中長紅量越大、且收盤突破左邊長黑最高點，反彈力道越強。",
        "結構破壞法則：晨星出現在空頭反彈時，若中長紅低點被下跌黑 K 跌破，晨星結構被破壞、空頭續跌！"
      ]
    },
    {
      id: "adv-08",
      moduleId: "advanced",
      num: 8,
      week: 11,
      dayLabel: "W11 Day 1-2",
      title: "MACD 指標應用",
      files: [{ name: "8.mp4", id: "1aUESLze6uLMt-h1SCZyyYQGlsovOWK7C", sizeMB: 560 }],
      heavy: false,
      slides: "8-1 ~ 8-29",
      summary: "學會正確使用趨勢指標 MACD：課程建議將參數微調至 10-20-9，以 0 軸區分多空大格局、用紅綠柱縮短與背離抓轉折。",
      keyPoints: [
        "參數實戰微調：標準 12-26-9 較慢，調整為『10-20-9』較貼合台股走勢反應。",
        "MACD 4 大應用口訣：①0 軸之上多頭格局只做多不做空 ②0 軸之下空頭格局只做空不做多 ③多頭紅柱縮短要回檔、綠柱縮短要上漲 ④空頭綠柱縮短要反彈、紅柱縮短要下跌。",
        "高勝率 3 位置做多：底部多頭確認站上 0 軸、多頭盤整突破黃金交叉、多頭回檔再漲黃金交叉。",
        "禁忌：MACD 屬長線趨勢參考且交叉常落後，不可單獨當短線進出依據，需搭配趨勢、均線、支撐壓力與 KD。"
      ]
    },
    {
      id: "adv-09",
      moduleId: "advanced",
      num: 9,
      week: 11,
      dayLabel: "W11 Day 3-4",
      title: "KD 指標應用",
      files: [{ name: "9.mp4", id: "1vZcNm_kMbAB2RBHi4FXYSdy08rV1C2xW", sizeMB: 536 }],
      heavy: false,
      slides: "9-1 ~ 9-40",
      summary: "掌握擺盪指標 KD 的正確用法，破解『KD > 80 就賣／< 20 就買』的散戶迷思，學會分辨鈍化、趨勢交叉與 20~80 區間背離。",
      keyPoints: [
        "超買(≥80)與超賣(≤20)若未立即轉折即進入『鈍化』——股價容易急漲或急跌！鈍化區 KD 失去參考價值，應回歸走勢、量價與個人停利紀律。",
        "交叉判別必先看趨勢：多頭看黃金交叉買點（尤其在 50 以下金叉向上最具波段參考）、空頭看死亡交叉空點、盤整區金叉死叉皆不能進場！",
        "多週期配合：短線看日 KD、中期看週 KD、長期看月 KD；指標背離須在 20~80 區間內才正常有效。",
        "綜合架構：技術分析為主軸，MACD 看長方向、KD 找短線進場時機。"
      ]
    },
    {
      id: "adv-10",
      moduleId: "advanced",
      num: 10,
      week: 12,
      dayLabel: "W12 Day 1",
      title: "背口訣學經驗 (上)",
      files: [{ name: "10.mp4", id: "1T77EFRSdAETyFU2JT0QuRTDGWxNxNtzg", sizeMB: 495 }],
      heavy: false,
      slides: "10-1 ~ 10-25",
      summary: "將多年實戰看盤經驗濃縮成前 6 條朗朗上口的實戰口訣，涵蓋爆量反應、消息面背離與強弱表態。",
      keyPoints: [
        "口訣 1：多頭高檔大量不漲，股價要回檔（當日或後數日）。",
        "口訣 2：上漲遇壓大量不漲，股價要回檔。",
        "口訣 3：空頭低檔大量不跌，股價要反彈。",
        "口訣 4：多頭利多不漲，主力出貨做頭；空頭利空不跌，主力進場築底。",
        "口訣 5：多頭黑 K 該回不回，過高要大漲。",
        "口訣 6：空頭紅 K 該彈不彈，破低要大跌。"
      ]
    },
    {
      id: "adv-11",
      moduleId: "advanced",
      num: 11,
      week: 12,
      dayLabel: "W12 Day 2",
      title: "背口訣學經驗 (下)",
      files: [{ name: "11.mp4", id: "1x-8pw1TGftdSk5Y04FwwipdSx3IbA087", sizeMB: 324 }],
      heavy: false,
      slides: "11-1 ~ 11-25",
      summary: "延續實戰經驗精華，掌握第 7～11 條口訣：反轉失敗的反向爆發力、晨夜星主控、假突破/假跌破與久盤表態。",
      keyPoints: [
        "口訣 7：底部多頭完成，反轉成空下跌威力大。",
        "口訣 8：頭部空頭完成，反轉成多上漲威力大。",
        "口訣 9：晨星多方主控，夜星空方主控。",
        "口訣 10：假跌破、真穿頭要大漲；假突破、真破底要大跌。",
        "口訣 11：久盤跌破必跌，久盤突破必漲。"
      ]
    },
    {
      id: "adv-12",
      moduleId: "advanced",
      num: 12,
      week: 12,
      dayLabel: "W12 Day 3",
      title: "目標管理與資金管理",
      files: [{ name: "12.mp4", id: "15EU0u-Qeh8N813TLrL-CVH_1PAYiRyfP", sizeMB: 532 }],
      heavy: false,
      slides: "12-1 ~ 12-43",
      summary: "從散戶走向系統贏家的核心轉折！用數學化的『勝率模組』與三階段固定資金練習，把投資當事業經營。",
      keyPoints: [
        "達成目標 4 大觀念：停利更重要、短線比長線重視獲利效率、強勢比漲勢重視時間成本、紀律操作更重要。",
        "年獲利 21% 勝率模組（上班族參考）：全年僅需交易 14 次（月均 1.17 次）、勝率 50%、每次停損 5%、每次停利 8% → (7×8%) - (7×5%) = +21%。",
        "三階段練習：初步（固定小額、1~2 檔、6 個月定出個人方法）→ 進階（1~3 檔、練情緒與雙向）→ 穩定（固定模式、長短波段搭配）。",
        "個人交易方法必寫 3 項目：選股條件、進場條件、不同大盤環境的交易策略。"
      ]
    },
    {
      id: "adv-13",
      moduleId: "advanced",
      num: 13,
      week: 12,
      dayLabel: "W12 Day 4",
      title: "贏家必勝策略與心法",
      files: [{ name: "13.mp4", id: "1OyqRigppMiZ8F0xcQs-ImZr4kFX9Mc2t", sizeMB: 456 }],
      heavy: false,
      slides: "13-1 ~ 13-18",
      summary: "全套課程終極總結！將 45 堂技術工具收斂成『5 大策略、10 大心法、資金控管 6 秘訣』與『等、忍、穩』三大操盤修行。",
      keyPoints: [
        "堅持 5 策略：控制風險、集中火力操作 1~5 檔、汰弱換強、只做高勝率型態、相信技術分析與紀律操作。",
        "資金控管 2 大鐵律：①手上絕對不留套牢股票 ②絕不滿倉（至少保留 10% 現金），當賠損超過 10% 時立即暫停操作、清倉檢討原因！",
        "操作要簡單：做對 2 件事（順勢＋高勝率位置）、設定 2 件事（停損＋戰法）、處理 2 件事（做錯怎麼辦＋做對怎麼辦）。",
        "贏家 3 大修行：『等』（賺錢是等來的不是追來的）、『忍』（忍住/忍捨/忍等/忍痛/忍抱）、『穩』（資金/數量/情緒/獲利穩）。"
      ]
    }
  ],

  // 12 週系統化課表（含每週 Day 5 復盤任務）
  weeks: [
    {
      week: 1,
      stage: "階段一｜基礎班(上)",
      title: "對齊思維、畫轉折波與多頭操作",
      lessonIds: ["b1-01", "b1-02", "b1-03", "b1-04", "b1-05"],
      quizModuleId: "basic1",
      reviewTask: "Day 5 復盤作業：找 3 檔台股日線圖，親手畫出近半年『轉折波』，標註頭頭高、底底高位置與防守低點。"
    },
    {
      week: 2,
      stage: "階段一｜基礎班(上)",
      title: "空頭操作、盤整與趨勢改變訊號",
      lessonIds: ["b1-06", "b1-07", "b1-08", "b1-09", "b1-10"],
      quizModuleId: "basic1",
      reviewTask: "Day 5 復盤作業：畫一張『多頭 ↔ 盤整 ↔ 空頭』狀態轉換圖，並找出 2 檔真實歷史空轉多／多轉空確認 K 棒。"
    },
    {
      week: 3,
      stage: "階段一｜基礎班(上)",
      title: "八大支撐壓力總整理與階段驗收",
      lessonIds: ["b1-11", "b1-12", "b1-13"],
      quizModuleId: "basic1",
      reviewTask: "Day 4-5 階段總結：整理『基礎班(上) 1 頁系統總表』，並在 3 檔個股線圖上畫出所有關鍵支撐壓力線。"
    },
    {
      week: 4,
      stage: "階段二｜基礎班(下)",
      title: "單根 K 線 7 位置解讀與高低檔變盤線",
      lessonIds: ["b2-01", "b2-02", "b2-03", "b2-04", "b2-05"],
      quizModuleId: "basic2",
      reviewTask: "Day 5 復盤作業：完成『長紅 K vs. 長黑 K 7 大位置對照表』，並在台股走勢中截圖 2 個高低檔變盤線範例。"
    },
    {
      week: 5,
      stage: "階段二｜基礎班(下)",
      title: "K 線操盤、V 型反轉與均線扣抵成本",
      lessonIds: ["b2-06", "b2-07", "b2-08", "b2-09", "b2-10"],
      quizModuleId: "basic2",
      reviewTask: "Day 5 復盤作業：在看盤軟體設好 MA5/10/20/60，練習用『扣抵值』推算 20MA 未來 3～5 天的翻揚或下彎方向。"
    },
    {
      week: 6,
      stage: "階段二｜基礎班(下)",
      title: "均線排列、交叉、糾結與切線四大功能",
      lessonIds: ["b2-11", "b2-12", "b2-13", "b2-14", "b2-15"],
      quizModuleId: "basic2",
      reviewTask: "Day 5 復盤作業：找 2 檔『均線糾結發散』與 2 檔『有效上升/下降切線』個股，整合練習均線與切線判讀。"
    },
    {
      week: 7,
      stage: "階段二｜基礎班(下)",
      title: "價量背離、五大量型與短線停利總整",
      lessonIds: ["b2-16", "b2-17", "b2-18", "b2-19"],
      quizModuleId: "basic2",
      reviewTask: "Day 5 基礎班結業驗收：用『①趨勢轉折 ②支撐壓力 ③均線扣抵 ④K線量價』4 維度順序，實測判讀 3 檔陌生個股。"
    },
    {
      week: 8,
      stage: "階段三｜進階班(前段)",
      title: "大盤連動、特別報價選股與鎖股 6 位置",
      lessonIds: ["adv-01", "adv-02", "adv-03"],
      quizModuleId: "adv1",
      reviewTask: "Day 4-5 實戰演練：建立自己的『做多／做空鎖股資料夾』，並遮住講義 3-6~3-15 標註自我練習判讀 6 種鎖股位置。"
    },
    {
      week: 9,
      stage: "階段三｜進階班(前段)",
      title: "MA5 短線戰法與 MA20 中長線波段戰法",
      lessonIds: ["adv-04", "adv-05"],
      quizModuleId: "adv1",
      reviewTask: "Day 4-5 實戰演練：整理『MA5 短線 vs. MA20 長線守則對照卡』，拿 2 檔鎖股回測近 3 個月進出點與停損停利。"
    },
    {
      week: 10,
      stage: "階段三｜進階班(前段)",
      title: "高檔轉折向下與低檔轉折向上 K 線精修",
      lessonIds: ["adv-06", "adv-07"],
      quizModuleId: "adv2",
      reviewTask: "Day 5 復盤作業：整理『高檔 3 訊號 vs. 低檔 3 訊號』對照表，特別記熟夜星與晨星『結構被破壞』的判別條件。"
    },
    {
      week: 11,
      stage: "階段四｜進階班(後段)",
      title: "MACD 與 KD 雙指標共振與背離判讀",
      lessonIds: ["adv-08", "adv-09"],
      quizModuleId: "adv2",
      reviewTask: "Day 5 復盤作業：對照講義 9-33 聯發科範例，挑 3 檔鎖股練習『趨勢為主、MACD 定方向、KD 抓進場』綜合研判。"
    },
    {
      week: 12,
      stage: "階段四｜進階班(後段)",
      title: "11 大實戰口訣、資金紀律與贏家心法",
      lessonIds: ["adv-10", "adv-11", "adv-12", "adv-13"],
      quizModuleId: "adv2",
      reviewTask: "Day 5 結業里程碑：撰寫《個人交易方法 SOP v1.0》（選股條件、1~2 個高勝率進場位置、停損停利與 10% 風控上限）。"
    }
  ],

  // ==================== 複習測驗題庫（共 44 題，分 4 大考區） ====================
  quizCategories: [
    { id: "basic1", name: "基礎班(上)｜趨勢與支撐壓力", desc: "轉折波、多空趨勢定義、盤整與八大支撐壓力（10 題）" },
    { id: "basic2", name: "基礎班(下)｜K線、均線與價量", desc: "長紅黑K位置、變盤線、均線扣抵糾結、切線與量價（10 題）" },
    { id: "adv1", name: "進階班(上)｜大盤、選股與短長線戰法", desc: "國際盤籌碼、鎖股 6 位置、MA5 短線與 MA20 長線守則（12 題）" },
    { id: "adv2", name: "進階班(下)｜轉折K、指標、口訣與紀律", desc: "晨夜星、MACD/KD、11 大實戰口訣、勝率與資金控管（12 題）" }
  ],

  quizzes: [
    // ---------- 基礎班(上) 10 題 ----------
    {
      id: "q-b1-01",
      category: "basic1",
      lessonRef: "基礎班(上) 第 4 課",
      question: "在技術分析趨勢系統中，確認一檔個股處於『多頭趨勢』最核心的結構定義為何？",
      options: [
        "連續三天收紅 K 且成交量放大",
        "波段轉折呈現『頭頭高、底底高』",
        "股價高於過去一年的最低價 20% 以上",
        "新聞媒體與法人報告一致看多"
      ],
      answer: 1,
      explanation: "趨勢判斷以轉折波為核心：多頭必須符合『頭頭高、底底高』；空頭則為『頭頭低、底底低』，不以單純幾天漲跌或新聞面判定。"
    },
    {
      id: "q-b1-02",
      category: "basic1",
      lessonRef: "基礎班(上) 第 6 課",
      question: "當一檔股票明顯處於『頭頭低、底底低』的空頭趨勢時，下列哪種做法最符合課程贏家法則？",
      options: [
        "因為股價已經腰斬很便宜，開始分批向下攤平買進",
        "看到新聞宣布實施庫藏股就立刻重倉抄底",
        "不逆勢做多，順勢做空或空手觀望等待底部多頭確認",
        "只要出現單根長紅 K 就認定空頭結束直接買進"
      ],
      answer: 2,
      explanation: "空頭下跌中逆勢做多勝率極低（進階班亦以宏達電為例警示），應遵守順勢原則：空頭順勢做空或觀望，待打底完成確認轉多再做多。"
    },
    {
      id: "q-b1-03",
      category: "basic1",
      lessonRef: "基礎班(上) 第 8 課",
      question: "面對股價進入水平箱型『盤整』區間時，最正確的操作態度為何？",
      options: [
        "在盤整區間內天天用 KD 交叉來回搶短",
        "將該股完全刪除不再關注",
        "鎖股追蹤但先不出手，耐心等待帶量突破上緣或跌破下緣確認方向",
        "提前壓寶一半資金賭它一定會往上突破"
      ],
      answer: 2,
      explanation: "盤整是『準備獲利的機會』而非區間內頻繁交易的時機。正確做法是先列入鎖股觀察，等有效突破或跌破表態後再順勢出擊。"
    },
    {
      id: "q-b1-04",
      category: "basic1",
      lessonRef: "基礎班(上) 第 9 課",
      question: "原本走多頭的股票，出現哪種結構演變時，代表『多頭趨勢已正式反轉確認成空頭』？",
      options: [
        "上漲後出現一根小黑 K 休息",
        "反彈不再過前高（頭頭低），且下跌收盤跌破前波轉折低點（底底低）",
        "單日盤中一度跌破平盤但尾盤拉回紅盤",
        "成交量較前一日縮小 30%"
      ],
      answer: 1,
      explanation: "多頭改變的標準確認順序：先出現無法過前高的頭頭低，接著收盤跌破前低形成底底低，此時空頭結構正式確認。"
    },
    {
      id: "q-b1-05",
      category: "basic1",
      lessonRef: "基礎班(上) 第 10 課",
      question: "空頭股票出現『空轉多』確認訊號的關鍵順序為何？",
      options: [
        "下跌破新低後隔天開低走高",
        "下跌不再破前低（底底高），接著上漲突破前波轉折高點（頭頭高）",
        "連續五天小幅盤整橫盤不動",
        "外資單日由賣轉買 100 張"
      ],
      answer: 1,
      explanation: "空頭轉多必須看到不再破底（底底高）且帶量向上過前高（頭頭高），完成底部多頭確認後再介入，勝率遠高於猜底。"
    },
    {
      id: "q-b1-06",
      category: "basic1",
      lessonRef: "基礎班(上) 第 3 課",
      question: "學習技術分析時，為什麼課程把『畫轉折波』排在非常前面的基礎階段？",
      options: [
        "只是為了讓走勢圖看起來比較美觀",
        "用來計算公司的每股盈餘（EPS）",
        "能客觀定位波峰與波谷，作為判斷多空趨勢、支撐壓力與停損防守點的依據",
        "為了取代 K 線與成交量，學會畫波就不用看量價"
      ],
      answer: 2,
      explanation: "轉折波是整套趨勢系統的骨架：沒有客觀的轉折高點與低點，就無法嚴格定義頭頭高/底底高、畫切線或設定轉折低點停損。"
    },
    {
      id: "q-b1-07",
      category: "basic1",
      lessonRef: "基礎班(上) 第 11-12 課",
      question: "關於『支撐與壓力互換』的實戰原理，下列敘述何者正確？",
      options: [
        "壓力線一旦被突破就會永遠消失，不再有任何意義",
        "原本的前高壓力區被有效帶量突破後，回測時常會轉化為新的支撐區",
        "支撐線跌破後，股價通常會立刻反彈並更強勢",
        "支撐壓力只看整數關卡，與歷史成交量無關"
      ],
      answer: 1,
      explanation: "壓力突破代表原套牢賣壓已被消化，該區轉為新買盤成本區，因此回測時常形成『壓力轉支撐』；反之支撐跌破後常轉為反彈壓力。"
    },
    {
      id: "q-b1-08",
      category: "basic1",
      lessonRef: "基礎班(上) 第 13 課",
      question: "在多頭趨勢中準備進場做多時，考量支撐與壓力的最佳風報比位置通常在何處？",
      options: [
        "股價已經急漲遠離支撐、正頂著前方龐大套牢壓力線下方",
        "回檔測試支撐線／月線不破並轉強起漲，或帶量有效突破壓力線的起攻點",
        "股價剛跌破長期頸線支撐的當天收盤",
        "隨機在盤中漲幅達 8% 以上時市價追買"
      ],
      answer: 1,
      explanation: "在支撐附近轉強或剛有效突破壓力時進場，停損距離近（風險小）、上方獲利空間大，符合高勝率與高賺賠比原則。"
    },
    {
      id: "q-b1-09",
      category: "basic1",
      lessonRef: "基礎班(上) 第 2 課",
      question: "下列哪一項最容易讓投資人在股市中『看對方向卻依然虧損』？",
      options: [
        "進場前就先設定好停損價位",
        "只鎖定 1～5 檔強勢股操作",
        "缺乏紀律：到達停損捨不得砍、獲利未達規則卻提前被洗出或死抱回吐",
        "固定資金比例並保留部分現金"
      ],
      answer: 2,
      explanation: "贏家法則強調『相信技術分析＋紀律操作』，若不執行停損停利紀律，再好的進場眼光也會因人性貪婪與恐懼而虧損。"
    },
    {
      id: "q-b1-10",
      category: "basic1",
      lessonRef: "基礎班(上) 第 11-13 課",
      question: "當股價回檔同時落在『前波高點頸線』與『向上 20 日均線』重疊的位置時，代表什麼意義？",
      options: [
        "這兩條線互相抵銷，沒有任何支撐力道",
        "形成雙重支撐共振區，若止跌轉強則反彈或續漲的成功率更高",
        "代表該股必然要跌停",
        "只看頸線即可，均線完全不需參考"
      ],
      answer: 1,
      explanation: "八大支撐壓力中，當多項支撐（如前高轉支撐＋均線＋切線）重疊於同一價位區時，防守共識更強，回測不破轉強更具參考價值。"
    },

    // ---------- 基礎班(下) 10 題 ----------
    {
      id: "q-b2-01",
      category: "basic2",
      lessonRef: "基礎班(下) 第 2 課",
      question: "關於『長紅 K 線在不同位置的解讀』，下列敘述何者最正確？",
      options: [
        "只要出現長紅 K 就是強烈買訊，不管在什麼位置都應該追進",
        "長紅 K 出現在『空頭下跌走勢中』多半容易失敗，必須結合趨勢與相對位置解讀",
        "長紅 K 實體越長、且在已經大漲 50% 的高檔爆天量，代表最安全",
        "長紅 K 不需要看成交量"
      ],
      answer: 1,
      explanation: "位置決定 K 線意義！多頭起漲突破或回檔結束的長紅 K 勝率高；但在空頭下跌中的長紅 K 往往只是反彈誘多，極易失敗。"
    },
    {
      id: "q-b2-02",
      category: "basic2",
      lessonRef: "基礎班(下) 第 4-5 課",
      question: "股價上漲到高檔區出現十字線、墓碑線或長上影線等『變盤線』時，下一步最重要的動作是什麼？",
      options: [
        "完全無視，因為收盤可能還是紅的",
        "高度警戒止漲徵兆（若伴隨爆量或遇壓更險），並密切觀察『次日走勢強弱』決定停利或出場",
        "當天立刻加碼一倍攤平成本",
        "把看盤軟體關掉一個月不看"
      ],
      answer: 1,
      explanation: "高檔變盤線是止漲與可能反轉的警訊，尤其遇壓力位與爆大量時更需提高警覺，重點在觀察次日 K 線是否轉弱確認。"
    },
    {
      id: "q-b2-03",
      category: "basic2",
      lessonRef: "基礎班(下) 第 9 課",
      question: "利用『移動扣抵』預判 20 日均線（月線）方向時，若接下來幾天即將扣抵的 20 天前價位『遠低於目前股價』，20 日均線將會如何變化？",
      options: [
        "20 日均線容易維持向上翻揚，形成助漲支撐",
        "20 日均線會立刻陡峭下彎",
        "移動扣抵只影響 5 日均線，不影響 20 日均線",
        "與目前股價高低無關"
      ],
      answer: 0,
      explanation: "均線扣抵原理：只要新加入的收盤價高於被扣除的 N 日前扣抵價，平均值就會上升，因此扣抵低值區時均線極易翻揚助漲。"
    },
    {
      id: "q-b2-04",
      category: "basic2",
      lessonRef: "基礎班(下) 第 11 課",
      question: "標準的短中長期『均線多頭排列』由上而下的順序為何？",
      options: [
        "MA60 > MA20 > MA10 > MA5",
        "MA5 > MA10 > MA20 > MA60 且同步向上",
        "MA20 > MA5 > MA60 > MA10",
        "只要收盤價大於 MA5 就算四線多排"
      ],
      answer: 1,
      explanation: "均線多排代表短、中、長期買進者的平均成本依序墊高且全員獲利（MA5 > MA10 > MA20 > MA60），是最具推升動能的結構。"
    },
    {
      id: "q-b2-05",
      category: "basic2",
      lessonRef: "基礎班(下) 第 13 課",
      question: "為什麼『均線糾結後帶量向上發散』被視為重要的波段起漲機會？",
      options: [
        "因為均線糾結代表該股成交量一定很大",
        "代表短中長期市場持有成本趨於一致、籌碼沉澱充分，一旦帶量向上表態阻力較小",
        "因為均線糾結時股票保證不會下跌",
        "均線糾結只出現在剛上市的新股"
      ],
      answer: 1,
      explanation: "長期整理讓各週期均線收斂糾結，代表浮額洗清、平均成本一致；此時若帶量紅 K 向上發散成多排，往往展開強力波段。"
    },
    {
      id: "q-b2-06",
      category: "basic2",
      lessonRef: "基礎班(下) 第 14 課",
      question: "關於『均線交易可長可短』的紀律原則，下列何者正確？",
      options: [
        "用 5 日均線買進短線股，如果套牢跌破 5 日線，就自動改成看 60 日線長期投資",
        "進場前就先決定操作週期與依據的均線（如短線守 MA5、長線守 MA20），進出場邏輯一致",
        "一定要同時跌破 MA5、MA10、MA20、MA60 四條線才可以停損",
        "長線投資完全不需要看週線或月線"
      ],
      answer: 1,
      explanation: "切忌『短線套牢變長抱』！進場前必須定期、定法：設定好是做短線還是中長線，就嚴格照該週期均線紀律進出。"
    },
    {
      id: "q-b2-07",
      category: "basic2",
      lessonRef: "基礎班(下) 第 15 課",
      question: "畫『上升切線』時，最基本的連線依據是連接哪兩個點？",
      options: [
        "任選兩個順眼的最高價",
        "起漲低點與後續回檔不破前低的轉折低點",
        "開盤價與收盤價的連線",
        "前一日收盤價與今日最高價"
      ],
      answer: 1,
      explanation: "上升切線連接多頭底底高的轉折低點，提供動態支撐與趨勢斜率觀察；一旦有效跌破原始上升切線，須警戒趨勢減弱或轉向。"
    },
    {
      id: "q-b2-08",
      category: "basic2",
      lessonRef: "基礎班(下) 第 16 課",
      question: "多頭上漲過程中，股價屢創波段新高，但成交量卻一波比一波明顯萎縮，此現象稱為？",
      options: [
        "低檔窒息量止跌",
        "趨勢的價量背離（須提防追價動能不足與反轉風險）",
        "主力標準進貨量",
        "均線黃金交叉"
      ],
      answer: 1,
      explanation: "價格頭頭高而量能頭頭低屬於『趨勢的價量背離』，顯示高檔追價力道遞減，後續若出現轉弱黑 K 或跌破均線極易反轉。"
    },
    {
      id: "q-b2-09",
      category: "basic2",
      lessonRef: "基礎班(下) 第 17-18 課",
      question: "上漲到前方套牢高點附近時，突然爆出大量但 K 線收長上影線或黑 K、無法收過壓力線，這種量能最接近哪一類？",
      options: [
        "止跌量",
        "壓力量（遇壓大量不漲，容易拉回整理）",
        "低檔進貨量",
        "窒息量"
      ],
      answer: 1,
      explanation: "上漲遇壓爆大量卻過不去，代表解套賣壓與獲利盤湧出，屬於『壓力量』，呼應口訣『上漲遇壓大量不漲，股價要回檔』。"
    },
    {
      id: "q-b2-10",
      category: "basic2",
      lessonRef: "基礎班(下) 第 7 課",
      question: "操作『V 型反轉急跌搶反彈』交易法時，下列心態何者正確？",
      options: [
        "這屬於順勢操作，可以放心重倉並放寬停損至 20%",
        "屬於逆勢短線搶反彈，必須等止跌訊號確認、嚴設停損並見好就收",
        "只要連跌三天就閉眼市價買進",
        "搶反彈套牢時直接放著領股息"
      ],
      answer: 1,
      explanation: "空頭急跌搶反彈本質是逆勢操作，風險高於順勢交易，因此必須嚴格控制進場條件、停損點與反彈遇壓停利紀律。"
    },

    // ---------- 進階班(上) 12 題（精準對應講義 1-1 ~ 5-18） ----------
    {
      id: "q-a1-01",
      category: "adv1",
      lessonRef: "進階班第 1 課（講義 1-12, 1-14）",
      question: "根據進階班講義統計，前一夜美股大漲或大跌超過多少幅度時，隔日台股容易出現『開高走低（勿追買）』或『開低走高（勿急賣）』？",
      options: [
        "0.3% 以上",
        "1.5% 以上",
        "5.0% 以上",
        "10.0% 以上"
      ],
      answer: 1,
      explanation: "講義 1-12 & 1-14 明確指出：美股大漲 1.5% 以上台股易開高走低（開盤勿追買）；美股大跌 1.5% 以上台股易開低走高（開盤勿急賣）。"
    },
    {
      id: "q-a1-02",
      category: "adv1",
      lessonRef: "進階班第 1 課（講義 1-19 ~ 1-20）",
      question: "關於韓國綜合指數與台股的連動關係，下列敘述何者正確？",
      options: [
        "韓股與台股同時 9:00 開盤，幾乎無連動性",
        "韓股上午 8:00 開盤，台指期開盤位置與韓股 8:40~8:45 漲跌幅連動約 8 成",
        "台股走勢永遠與韓股完全相反",
        "只有金融股與韓股有關"
      ],
      answer: 1,
      explanation: "講義 1-19 ~ 1-20：韓股上午 8 點開盤，台指期開盤位置與韓股 8:40~8:45 漲跌幅相近（連動約 8 成）；若台指期開盤比韓股弱，當日台股易走弱。"
    },
    {
      id: "q-a1-03",
      category: "adv1",
      lessonRef: "進階班第 1 課（講義 1-25 ~ 1-26）",
      question: "研判三大法人買賣超對台股的影響時，下列敘述何者正確？",
      options: [
        "自營商主導台股中長線方向最明顯",
        "內資與外資操作方向不同步時，台股容易呈現盤整；外資買賣超主導方向最明顯",
        "三大法人一致賣超代表即將大漲",
        "期指多單持續減少代表看大漲"
      ],
      answer: 1,
      explanation: "講義 1-26 & 1-31：外資買賣超主導台股方向最明顯；內外資不同步易盤整；外資期指多單持續減少看回檔修正。"
    },
    {
      id: "q-a1-04",
      category: "adv1",
      lessonRef: "進階班第 2 課（講義 2-8 ~ 2-9）",
      question: "在『定法而為』原則中，短線、中線、長線所對應的均線與 K 線週期設定為何？",
      options: [
        "短線：日 K＋5 均；中線：日 K＋20 均；長線：週 K＋20 均（皆配 MACD＋KD）",
        "短線：5 分 K＋60 均；中線：月 K＋5 均；長線：日 K＋10 均",
        "短中長線全部只看日 K＋60 均",
        "長線只需要看 5 分 K＋RSI"
      ],
      answer: 0,
      explanation: "講義 2-9 明確列出：短線用『日 K＋5 均＋MACD＋KD』；中線用『日 K＋20 均＋MACD＋KD』；長線用『週 K＋20 均＋MACD＋KD』。"
    },
    {
      id: "q-a1-05",
      category: "adv1",
      lessonRef: "進階班第 2 課（講義 2-11 ~ 2-15）",
      question: "執行『特別報價選股法』篩選當日前 100 檔強勢上漲股時，應優先剔除哪些標的？",
      options: [
        "股價高於 100 元的股票",
        "成交量少於 1,000 張與股價低於 5 元的股票",
        "電子類股與半導體股",
        "過去一週曾經上漲超過 3% 的股票"
      ],
      answer: 1,
      explanation: "講義 2-11：特別報價選股法先去除成交量 < 1,000 張（流動性不足）與股價 < 5 元（低價風險股），再從日線、類股群聚與週/月線篩選建立鎖股資料夾。"
    },
    {
      id: "q-a1-06",
      category: "adv1",
      lessonRef: "進階班第 3 課（講義 3-3 ~ 3-4）",
      question: "下列哪一項『不屬於』進階班第 3 課所列的『做多鎖股 6 位置』？",
      options: [
        "多頭回檔等上漲（回檔不破月線、不破前低）",
        "多頭盤整等突破",
        "多頭大量黑 K 不跌等被紅 K 突破",
        "空頭急跌破底當天直接抄底"
      ],
      answer: 3,
      explanation: "做多鎖股 6 位置皆建立在打底多排、多頭回檔、多頭盤整、型態確認或大量黑 K 不跌被突破之上，絕不在空頭破底時盲目抄底。"
    },
    {
      id: "q-a1-07",
      category: "adv1",
      lessonRef: "進階班第 4 課（講義 4-7）",
      question: "『MA5 均線短線做多』的標準進場條件為何？",
      options: [
        "股價在 MA20 之下但盤中站上 MA5",
        "多頭趨勢不變、股價位於 MA20 之上且 MA20 向上，收盤突破 MA5 ＋ 收盤突破前一日最高點",
        "只要開盤跳空開高 2% 即可市價買進",
        "收盤跌破 MA5 但未跌破 MA60"
      ],
      answer: 1,
      explanation: "講義 4-7：MA5 短線做多進場須滿足『多頭趨勢不變、股價在 MA20 之上、MA20 向上、收盤突破 MA5＋收盤突破前一日最高點』。"
    },
    {
      id: "q-a1-08",
      category: "adv1",
      lessonRef: "進階班第 4 課（講義 4-8）",
      question: "依照『MA5 短線做多』停損守則，進場紅 K 低點距離進場價『不到 5%』與『超過 5%』時，分別應如何設停損？",
      options: [
        "不到 5% 守進場轉折低點；超過 5% 守紅 K 低點",
        "一律固定跌 15% 才停損",
        "不到 5% 不設停損；超過 5% 守月線",
        "一律守前一日開盤價"
      ],
      answer: 0,
      explanation: "講義 4-8 明確規定：『紅 K 低點不到 5%，守進場轉折低點；紅 K 低點超過 5%，守紅 K 低點』，確保單筆風險受控。"
    },
    {
      id: "q-a1-09",
      category: "adv1",
      lessonRef: "進階班第 4 課（講義 4-9 ~ 4-10）",
      question: "在『MA5 短線做多』操作守則中，關於 10% 價位與回檔跌破 MA5 的處理方式何者正確？",
      options: [
        "不管漲多少，只要一跌破 MA5 就立刻賣出",
        "上漲超過 10% 價位，回檔收盤跌破 MA5 停利；未達 10% 價位破 MA5 先續抱（但若進入盤整頭頭低即賣出）",
        "未達 10% 破 MA5 要加碼攤平",
        "上漲超過 10% 後就不再看 MA5"
      ],
      answer: 1,
      explanation: "講義 4-9 ~ 4-10：進場先算好 +10% 價位；過 10% 破 MA5 停利保利潤，未到 10% 破 MA5 續抱避免短震洗出，但若上漲未過前高且破 MA5＋破前日低點（進入頭頭低盤整）則小賠/小賺出場。"
    },
    {
      id: "q-a1-10",
      category: "adv1",
      lessonRef: "進階班第 4 課（講義 4-11 ~ 4-12）",
      question: "MA5 短線做多獲利達 20% 以上（或急漲 3 天以上中長紅 K），高檔突現爆量長黑（開高走低 >5%）或爆量長上影線（倒鎚），應如何處理？",
      options: [
        "繼續全數抱著，等跌破月線再說",
        "當日收盤先停利 1/2，次日若下跌則全部停利",
        "隔日開盤立刻反向放空",
        "趁回檔再加碼買進 1/2"
      ],
      answer: 1,
      explanation: "講義 4-11 ~ 4-12：急漲或大賺 20% 以上遇高檔爆量長黑（>5%）或爆量倒鎚，執行『當日收盤停利 1/2，次日下跌全部停利』。"
    },
    {
      id: "q-a1-11",
      category: "adv1",
      lessonRef: "進階班第 5 課（講義 5-4, 5-9）",
      question: "關於『長線做多操作（MA20 戰法）』的進階心法，下列何者正確？",
      options: [
        "只要看月線就好，完全不必管日線進場點",
        "先在日線符合短線條件進場獲利，當日 4 線多排、週 3 線多排時改守日線 MA20 操作（MA60 輔助判長期轉折）",
        "長線買進後絕對不能停損",
        "只要日線跌破 MA5 就代表長線結束"
      ],
      answer: 1,
      explanation: "講義 5-8 ~ 5-9：長線操作要先在日線獲利並嚴格執行停損，待短線上漲一波、日均線 4 線多排且週線多頭 3 線多排後，改守日線 MA20 抱大波段。"
    },
    {
      id: "q-a1-12",
      category: "adv1",
      lessonRef: "進階班第 5 課（講義 5-10 ~ 5-11）",
      question: "執行長線 MA20 做多操作時，出現哪種狀況即使股價『尚未跌破 MA20』，也應先停利出場？",
      options: [
        "上漲波段獲利超過 20% 且股價與 MA20 乖離 >20% 後收盤破 MA5，或日線高檔爆量趨勢空頭確認",
        "股價只漲了 3% 就在月線上橫盤整理一天",
        "當日外資小幅賣超 50 張",
        "新聞報導同業財報普通"
      ],
      answer: 0,
      explanation: "講義 5-10 ~ 5-11：長線抱單也要靈活保利——①波段獲利 >20% 且與 MA20 乖離 >20% 時收盤破 MA5 先停利；②高檔爆量趨勢空頭確認時不等破 MA20 先出場，後續符合日線多頭再進場。"
    },

    // ---------- 進階班(下) 12 題（精準對應講義 6-1 ~ 13-18） ----------
    {
      id: "q-a2-01",
      category: "adv2",
      lessonRef: "進階班第 6 課（講義 6-15, 6-33）",
      question: "關於『高檔中長紅＋中長黑』與『夜星轉折』的實戰判讀，下列何者正確？",
      options: [
        "中長紅＋中長黑是指兩根實體跌幅／漲幅各達 3% 以上；夜星若出現在多頭回檔，其下跌長黑高點被後續紅 K 突破則結構破壞、多頭續漲",
        "只要出現夜星，未來三個月股價必定腰斬，不可能被破壞",
        "夜星中間夾雜的變盤線越多，空方控盤時間越短",
        "高檔中長紅＋中長黑代表多頭洗盤完畢，可安心重壓"
      ],
      answer: 0,
      explanation: "講義 6-15, 6-31, 6-33：高檔中長紅＋中長黑為各達 3% 以上實體棒；夜星中間變盤線越多空方控盤越長，但若黑 K 高點被紅 K 突破，空方結構即被破壞。"
    },
    {
      id: "q-a2-02",
      category: "adv2",
      lessonRef: "進階班第 7 課（講義 7-35, 7-37）",
      question: "關於低檔『晨星轉折』組合，下列敘述何者正確？",
      options: [
        "右邊上漲中長紅量越小越好",
        "右邊上漲中長紅量越大、且收盤突破左邊長黑最高點時反彈力道強；若中長紅低點被黑 K 跌破則結構破壞、空頭續跌",
        "晨星只看中間那根十字線，不用管左右兩根 K 棒",
        "晨星出現在高檔時代表還會再飆漲一倍"
      ],
      answer: 1,
      explanation: "講義 7-35 & 7-37：晨星右邊中長紅量增且突破左邊長黑高點代表多方強勢反攻；反之若中長紅低點被跌破，結構破壞空頭續跌。"
    },
    {
      id: "q-a2-03",
      category: "adv2",
      lessonRef: "進階班第 8 課（講義 8-7, 8-17 ~ 8-18）",
      question: "進階班中對 MACD 指標的參數微調與 0 軸口訣為何？",
      options: [
        "建議由 12-26-9 調整為 10-20-9 較貼合走勢；兩線在 0 軸之上多頭格局只做多不做空，在 0 軸之下只做空不做多",
        "建議調整為 5-10-3，且只要黃金交叉就能單獨做當沖",
        "0 軸之上黃金交叉是強烈放空訊號",
        "多頭趨勢紅柱縮短代表即將暴漲"
      ],
      answer: 0,
      explanation: "講義 8-7 & 8-17 ~ 8-18：10-20-9 反應較貼合；0 軸之上只做多、0 軸之下只做空；多頭紅柱縮短要回檔、綠柱縮短要上漲。"
    },
    {
      id: "q-a2-04",
      category: "adv2",
      lessonRef: "進階班第 8 課（講義 8-19, 8-27 ~ 8-29）",
      question: "關於 MACD 指標的背離與注意事項，下列何者正確？",
      options: [
        "MACD 是領先指標，非常適合單獨用來做短線當沖進出",
        "趨勢頭頭高、紅柱頭頭低屬『趨勢背離』須注意反轉；MACD 屬長線趨勢參考且交叉常落後，須搭配趨勢、均線、支撐壓力與 KD",
        "只要看到 MACD 紅柱變長就可以忽略空頭趨勢直接做多",
        "MACD 指標完全不需要觀察 0 軸位置"
      ],
      answer: 1,
      explanation: "講義 8-19 & 8-27 ~ 8-29：MACD 黃金／死亡交叉經常落後，不適合單獨做短線進出，必須作為長方向趨勢輔助並配合技術分析主軸。"
    },
    {
      id: "q-a2-05",
      category: "adv2",
      lessonRef: "進階班第 9 課（講義 9-11 ~ 9-15）",
      question: "當 KD 指標上升到達 80 以上（超買區），卻沒有短期向下轉折而是進入 80~100 區間『高檔鈍化』時，應如何解讀與處置？",
      options: [
        "立刻進場放空，因為已經超買必然馬上崩盤",
        "股價容易開始急漲！鈍化區 KD 失去參考價值，應回歸看股價走勢、量價並依個人紀律停利出場",
        "把 KD 參數改成 99 天繼續看",
        "高檔鈍化代表股價已經進入空頭"
      ],
      answer: 1,
      explanation: "講義 9-11 ~ 9-15 & 9-32：KD 到 80 短期未向下轉折容易急漲進入鈍化，此時不可只因超買就急賣或亂空，須回歸走勢量價並依個人紀律停利。"
    },
    {
      id: "q-a2-06",
      category: "adv2",
      lessonRef: "進階班第 9 課（講義 9-20 ~ 9-21, 9-36）",
      question: "關於 KD 交叉與背離的正確應用原則，下列敘述何者正確？",
      options: [
        "股價在盤整區時，KD 黃金交叉與死亡交叉最準確，應該積極進出",
        "多頭走勢中在 50 以下 KD 黃金交叉向上極具參考價值；股價盤整時 KD 交叉不能進場；背離須在 20~80 之間才正常有效",
        "KD 背離在 95 以上才最有效",
        "空頭走勢中只要 KD 黃金交叉就可以重倉抄底"
      ],
      answer: 1,
      explanation: "講義 9-21 & 9-36：股價盤整時 KD 金叉死叉都不能進場；多頭中 50 以下金叉向上常是波段起漲點；指標背離要在 20~80 之間才正常有效。"
    },
    {
      id: "q-a2-07",
      category: "adv2",
      lessonRef: "進階班第 10 課（講義 10-14, 10-19）",
      question: "根據進階班第 10 課實戰口訣：『多頭利多不漲，主力出貨做頭』與『多頭黑 K 該回不回，＿＿』，空格應填入？",
      options: [
        "過高要大漲",
        "破低要大漲",
        "一定會盤整半年",
        "趕快全面放空"
      ],
      answer: 0,
      explanation: "講義 10-19 口訣五：『多頭黑 K 該回不回，過高要大漲』！代表原本該回檔的賣壓被強大買盤吃掉，一旦紅 K 過高往往展開強勢噴出。"
    },
    {
      id: "q-a2-08",
      category: "adv2",
      lessonRef: "進階班第 11 課（講義 11-2, 11-16, 11-21）",
      question: "下列哪一組進階班第 11 課的實戰口訣完全正確？",
      options: [
        "假跌破、真穿頭要大跌；久盤突破必跌",
        "假跌破、真穿頭要大漲；假突破、真破底要大跌；久盤突破必漲、久盤跌破必跌",
        "底部多頭完成反轉成空，上漲威力大",
        "頭部空頭完成反轉成多，下跌威力大"
      ],
      answer: 1,
      explanation: "講義 11-16 & 11-21：假跌破洗盤後真穿頭往往大漲，假突破誘多後真破底往往大跌；久盤籌碼壓縮後一旦突破必漲、跌破必跌。"
    },
    {
      id: "q-a2-09",
      category: "adv2",
      lessonRef: "進階班第 12 課（講義 12-39 ~ 12-43）",
      question: "進階班『打造年獲利 21% 的勝率模組』中，設計給一般上班族的數學參數為何？",
      options: [
        "每天交易 5 次、勝率 90%、停損 20%、停利 5%",
        "全年交易 14 次（月均 1.17 次）、勝率 50%、每次停損 5%、每次停利 8%",
        "全年交易 100 次、不設停損、停利 30%",
        "全年只買 1 次、靠運氣翻倍"
      ],
      answer: 1,
      explanation: "講義 12-39 ~ 12-41：14 次交易中 7 勝 7 敗，(7×8%) - (7×5%) = 56% - 35% = 年獲利 21%。證明不需頻繁交易、勝率只需一半，關鍵在嚴守 5% 停損與讓停利 ≥ 8%。"
    },
    {
      id: "q-a2-10",
      category: "adv2",
      lessonRef: "進階班第 12 課（講義 12-10 ~ 12-13）",
      question: "在『達成目標的 4 大重要觀念』中，若手上持有多頭股票但走勢牛步、1～2 週上上下下漲不到 5%，課程建議的觀念是？",
      options: [
        "強勢比漲勢重要（考量時間成本），應汰弱換強換成強勢股操作",
        "繼續死抱三年不動",
        "開槓桿融資加碼這檔牛步股",
        "直接放空這檔多頭牛步股"
      ],
      answer: 0,
      explanation: "講義 12-12 & 13-3：『強勢比漲勢重要（時間成本）』與『汰弱換強，只留強勢上漲的股票』，提升資金運用效率。"
    },
    {
      id: "q-a2-11",
      category: "adv2",
      lessonRef: "進階班第 13 課（講義 13-8 ~ 13-9）",
      question: "根據第 13 課『管理資金的 6 大秘訣』，關於現金保留與總資金虧損紅線的鐵律為何？",
      options: [
        "行情好時全額融資滿倉，賠損 30% 再開始檢討",
        "絕不滿倉（最少保留 10% 現金）；手上絕不留套牢股票；當賠損超過 10% 時暫停操作、清倉檢討原因",
        "保留 50% 現金即可，套牢股票放著等解套",
        "賠損超過 10% 時應該加倍投入把虧損一次賺回來"
      ],
      answer: 1,
      explanation: "講義 13-8 ~ 13-9：絕不滿倉、最少保留 10% 現金；堅守兩大原則——『手上絕對不留套牢股票』與『賠損超過 10% 時暫停操作，清倉檢討原因，重新整理後再操作』。"
    },
    {
      id: "q-a2-12",
      category: "adv2",
      lessonRef: "進階班第 13 課（講義 13-14 ~ 13-16）",
      question: "股市贏家三大修行『等、忍、穩』中，下列關於『忍』的五項修煉何者正確？",
      options: [
        "套牢要忍住不砍、虧損要忍到解套",
        "行情不好要忍住、圖形不好要忍捨、機會未到要忍等、停損到達要忍痛、停利未到要忍抱",
        "每天都要忍住不看任何 K 線圖",
        "只要看到長紅就要忍住不設停損"
      ],
      answer: 1,
      explanation: "講義 13-15：『忍』不是忍耐套牢！而是行情差忍住、圖差忍捨、未到點忍等、到停損點忍痛執行、未到停利點忍住抱牢。"
    }
  ],

  // ==================== 實戰速查手冊（基礎班 6 大圖文重點卡 ＋ 進階班 6 大速查卡） ====================
  cheatSheets: [
    // ---------- 基礎班圖文重點卡（6 張，含 SVG 示意圖） ----------
    {
      id: "cs-basic-wave",
      tier: "basic",
      title: "基礎一、畫轉折波與多空趨勢轉換",
      slides: "基礎班(上) 第 1～10 課",
      lessonRange: ["b1-01", "b1-02", "b1-03", "b1-04", "b1-05", "b1-06", "b1-07", "b1-08", "b1-09", "b1-10"],
      svg: `<svg viewBox="0 0 420 138" class="cheat-svg" role="img" aria-label="轉折波與多空趨勢轉換示意圖">
        <line x1="16" y1="118" x2="404" y2="118" stroke="var(--border)" stroke-width="1"/>
        <!-- 空頭波 -->
        <polyline points="24,38 56,82 82,62 114,104" fill="none" stroke="var(--success)" stroke-width="2.5" stroke-linejoin="round"/>
        <text x="24" y="28" fill="var(--success)" font-size="10" font-weight="700">空頭：頭頭低、底底低</text>
        <!-- 空轉多確認線 -->
        <line x1="82" y1="62" x2="188" y2="62" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="4 3"/>
        <polyline points="114,104 142,76 164,92 204,46 232,68 278,24" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="164" cy="92" r="3.5" fill="var(--accent)"/>
        <text x="148" y="109" fill="var(--accent)" font-size="9.5" font-weight="700">底底高</text>
        <circle cx="190" cy="62" r="4" fill="var(--primary)"/>
        <text x="172" y="55" fill="var(--primary)" font-size="9.5" font-weight="700">過前高=轉多確認</text>
        <text x="218" y="18" fill="var(--accent)" font-size="10" font-weight="700">多頭：頭頭高、底底高</text>
        <!-- 多轉空確認 -->
        <line x1="232" y1="68" x2="368" y2="68" stroke="var(--success)" stroke-width="1.2" stroke-dasharray="4 3"/>
        <polyline points="278,24 312,68 336,44 388,100" fill="none" stroke="var(--success)" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="336" cy="44" r="3.5" fill="var(--success)"/>
        <text x="342" y="42" fill="var(--success)" font-size="9.5" font-weight="700">頭頭低</text>
        <circle cx="358" cy="68" r="4" fill="var(--primary)"/>
        <text x="314" y="84" fill="var(--primary)" font-size="9.5" font-weight="700">破前低=轉空確認</text>
      </svg>`,
      items: [
        { label: "畫轉折波核心", text: "把每日 K 線簡化成清晰的『波峰（轉折高點）』與『波谷（轉折低點）』，作為趨勢與停損防守點的唯一客觀依據。" },
        { label: "三種走勢定義", text: "【多頭】頭頭高、底底高（只做多）；【空頭】頭頭低、底底低（只做空或觀望）；【盤整】高不過高、低不破低（鎖股等待表態，區間內不出手）。" },
        { label: "趨勢改變兩步確認", text: "【空轉多】先出現不破前低（底底高）→ 再帶量收盤突破前高（頭頭高）確認；【多轉空】先出現不過前高（頭頭低）→ 再跌破前低（底底低）確認。" }
      ]
    },
    {
      id: "cs-basic-sr",
      tier: "basic",
      title: "基礎二、走勢圖八大支撐與壓力",
      slides: "基礎班(上) 第 11～13 課",
      lessonRange: ["b1-11", "b1-12", "b1-13"],
      svg: `<svg viewBox="0 0 420 138" class="cheat-svg" role="img" aria-label="壓力轉支撐與多維支撐壓力示意圖">
        <!-- 水平頸線 / 壓力轉支撐 -->
        <line x1="20" y1="68" x2="395" y2="68" stroke="var(--primary)" stroke-width="1.8" stroke-dasharray="5 3"/>
        <text x="24" y="61" fill="var(--primary)" font-size="10" font-weight="700">原前高壓力線（突破後轉為支撐）</text>
        <!-- 上升切線 -->
        <line x1="92" y1="114" x2="386" y2="54" stroke="var(--accent)" stroke-width="1.5"/>
        <text x="312" y="106" fill="var(--accent)" font-size="9.5" font-weight="700">上升切線／均線支撐</text>
        <!-- 走勢折線 -->
        <polyline points="28,104 68,70 96,110 144,70 176,96 226,40 258,68 320,24 378,34" fill="none" stroke="var(--text)" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- 突破與回測點 -->
        <circle cx="198" cy="68" r="4" fill="var(--accent)"/>
        <text x="180" y="54" fill="var(--accent)" font-size="9.5" font-weight="700">帶量突破</text>
        <circle cx="258" cy="68" r="4.5" fill="var(--success)"/>
        <text x="242" y="88" fill="var(--success)" font-size="9.5" font-weight="700">回測不破（共振買點）</text>
        <!-- 缺口方塊 -->
        <rect x="206" y="47" width="16" height="10" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1"/>
        <text x="227" y="55" fill="var(--warn)" font-size="9" font-weight="700">跳空缺口</text>
      </svg>`,
      items: [
        { label: "靜態支撐壓力（1～4）", text: "①前波高點／低點 ②盤整箱型上緣／下緣 ③型態頸線（M頭、W底、頭肩） ④跳空缺口邊緣（向上缺口下緣有撐、向下缺口上緣有壓）。" },
        { label: "動態與籌碼支撐壓力（5～8）", text: "⑤移動平均線（MA5/10/20/60） ⑥上升／下降切線 ⑦爆大量關鍵 K 線的高低點（主力成本線） ⑧整數關卡與歷史密集成交區。" },
        { label: "實戰兩大定律", text: "【角色互換】有效突破壓力後轉為支撐、跌破支撐後轉為壓力；【多重共振】若前高頸線＋月線＋切線重疊在同一價位，防守力道最強，進場風報比最佳。" }
      ]
    },
    {
      id: "cs-basic-kline",
      tier: "basic",
      title: "基礎三、長紅／長黑 K 的 7 大位置與變盤線",
      slides: "基礎班(下) 第 1～8 課",
      lessonRange: ["b2-01", "b2-02", "b2-03", "b2-04", "b2-05", "b2-06", "b2-07", "b2-08"],
      svg: `<svg viewBox="0 0 420 138" class="cheat-svg" role="img" aria-label="紅黑K線結構與高檔低檔變盤線示意圖">
        <!-- 紅K結構 -->
        <line x1="48" y1="22" x2="48" y2="112" stroke="var(--accent)" stroke-width="2"/>
        <rect x="37" y="40" width="22" height="52" fill="var(--accent)" rx="2"/>
        <text x="66" y="44" fill="var(--text-muted)" font-size="9">收盤</text>
        <text x="66" y="92" fill="var(--text-muted)" font-size="9">開盤</text>
        <text x="34" y="128" fill="var(--accent)" font-size="9.5" font-weight="700">長紅K</text>
        <!-- 黑K結構 -->
        <line x1="122" y1="22" x2="122" y2="112" stroke="var(--success)" stroke-width="2"/>
        <rect x="111" y="40" width="22" height="52" fill="var(--success)" rx="2"/>
        <text x="140" y="44" fill="var(--text-muted)" font-size="9">開盤</text>
        <text x="140" y="92" fill="var(--text-muted)" font-size="9">收盤</text>
        <text x="108" y="128" fill="var(--success)" font-size="9.5" font-weight="700">長黑K</text>
        <!-- 分隔線 -->
        <line x1="176" y1="16" x2="176" y2="126" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3"/>
        <!-- 常見變盤線 -->
        <text x="192" y="22" fill="var(--primary)" font-size="10" font-weight="700">常見高低檔變盤線（重點看次日確認）</text>
        <!-- 十字 -->
        <line x1="210" y1="40" x2="210" y2="96" stroke="var(--text)" stroke-width="2"/>
        <line x1="199" y1="68" x2="221" y2="68" stroke="var(--text)" stroke-width="2.5"/>
        <text x="194" y="114" fill="var(--text-muted)" font-size="9.5">十字線</text>
        <!-- 墓碑/倒鎚 -->
        <line x1="272" y1="38" x2="272" y2="92" stroke="var(--accent)" stroke-width="2"/>
        <rect x="262" y="84" width="20" height="9" fill="var(--accent)"/>
        <text x="252" y="114" fill="var(--text-muted)" font-size="9.5">墓碑/倒鎚</text>
        <!-- 長T/鎚子 -->
        <line x1="334" y1="42" x2="334" y2="98" stroke="var(--success)" stroke-width="2"/>
        <rect x="324" y="42" width="20" height="9" fill="var(--success)"/>
        <text x="314" y="114" fill="var(--text-muted)" font-size="9.5">長T/鎚子</text>
        <!-- 紡錘 -->
        <line x1="390" y1="38" x2="390" y2="98" stroke="var(--text)" stroke-width="2"/>
        <rect x="382" y="58" width="16" height="20" fill="var(--text)"/>
        <text x="374" y="114" fill="var(--text-muted)" font-size="9.5">紡錘線</text>
      </svg>`,
      items: [
        { label: "核心鐵律：位置決定意義", text: "切忌見紅就追、見黑就殺！同一根長紅或長黑，出現在低檔起漲、中繼整理、高檔急漲或空頭下跌中，操作策略完全不同。" },
        { label: "長紅 K 7 大位置速查", text: "①低檔打底轉強 ②盤整上緣突破（買點） ③多頭回檔結束（買點） ④多頭中繼推進 ⑤急漲高檔爆天量（警戒出貨） ⑥空頭反彈中（易失敗勿追） ⑦過關鍵壓力線（真突破）。" },
        { label: "長黑 K 7 大位置速查", text: "①高檔爆量長黑（強烈逃命） ②多頭破線起跌 ③盤整下緣跌破（空點） ④多頭中繼洗盤（看後續是否該回不回） ⑤空頭反彈結束 ⑥空頭急殺趕底 ⑦遇壓長黑吞噬。" },
        { label: "變盤線與 V 轉提醒", text: "十字/墓碑/長T/鎚子/紡錘線皆屬『止漲或止跌徵兆』，必須看【次日走勢確認】；V 型反轉急跌搶反彈屬逆勢短線，務必嚴守破低停損並見好就收。" }
      ]
    },
    {
      id: "cs-basic-ma",
      tier: "basic",
      title: "基礎四、均線扣抵、排列、交叉與糾結",
      slides: "基礎班(下) 第 9～14 課",
      lessonRange: ["b2-09", "b2-10", "b2-11", "b2-12", "b2-13", "b2-14"],
      svg: `<svg viewBox="0 0 420 138" class="cheat-svg" role="img" aria-label="均線糾結發散與多頭排列示意圖">
        <!-- 糾結區背景 -->
        <rect x="24" y="66" width="136" height="28" rx="6" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1" stroke-dasharray="4 2"/>
        <text x="40" y="58" fill="var(--warn)" font-size="10" font-weight="700">均線糾結壓縮（成本一致）</text>
        <!-- MA60 -->
        <path d="M 24,84 C 80,82 140,84 190,82 C 260,79 330,72 396,62" fill="none" stroke="#D97706" stroke-width="1.8"/>
        <!-- MA20 -->
        <path d="M 24,80 C 80,79 140,80 185,76 C 250,68 320,54 396,42" fill="none" stroke="#C026D3" stroke-width="2"/>
        <!-- MA10 -->
        <path d="M 24,78 C 80,82 140,77 180,70 C 245,56 315,38 396,26" fill="none" stroke="#0891B2" stroke-width="2"/>
        <!-- MA5 -->
        <path d="M 24,75 C 80,74 140,76 176,62 C 240,42 310,24 396,14" fill="none" stroke="var(--accent)" stroke-width="2.2"/>
        <!-- 發散標記 -->
        <circle cx="176" cy="64" r="4" fill="var(--accent)"/>
        <text x="166" y="108" fill="var(--primary)" font-size="9.5" font-weight="700">帶量長紅發散 → 四線多排</text>
        <text x="352" y="18" fill="var(--accent)" font-size="9" font-weight="700">MA5</text>
        <text x="352" y="34" fill="#0891B2" font-size="9" font-weight="700">MA10</text>
        <text x="352" y="50" fill="#C026D3" font-size="9" font-weight="700">MA20</text>
        <text x="352" y="72" fill="#D97706" font-size="9" font-weight="700">MA60</text>
        <text x="24" y="126" fill="var(--text-muted)" font-size="9.5">扣抵法則：今日收盤 &gt; N 日前扣抵價 → 均線上彎助漲；反之則下彎成壓</text>
      </svg>`,
      items: [
        { label: "移動扣抵預判轉折", text: "N 日均線＝近 N 天收盤平均。比較『今日收盤價 vs. N 天前扣抵價』：扣抵低值區時均線易翻揚助漲；進入扣抵高值區若股價不續強，均線極易下彎反壓。" },
        { label: "平均成本與均線排列", text: "股價站上均線＝持股人平均獲利（回測有撐）。標準多排為『MA5 > MA10 > MA20 > MA60 且同步向上』；空排則完全相反。" },
        { label: "真假交叉與糾結爆發", text: "盤整區的金叉／死叉常為騙線；長均線仍陡峭向下時短金叉多屬反彈。唯有『長期均線糾結後帶量長紅發散成多排』，才是最具爆發力的起漲結構。" },
        { label: "可長可短紀律", text: "短線依 MA5、中長線依 MA20/60，進場前就決定週期，絕不把『短線套牢』硬拗成『長線投資』。" }
      ]
    },
    {
      id: "cs-basic-trendline",
      tier: "basic",
      title: "基礎五、切線畫法與 4 大實戰功能",
      slides: "基礎班(下) 第 15 課",
      lessonRange: ["b2-15"],
      svg: `<svg viewBox="0 0 420 138" class="cheat-svg" role="img" aria-label="上升切線與下降切線畫法示意圖">
        <!-- 左半：上升切線 -->
        <text x="20" y="18" fill="var(--accent)" font-size="10" font-weight="700">上升切線（連底底高轉折低點）</text>
        <polyline points="26,108 62,70 84,90 128,44 150,64 176,34 196,76" fill="none" stroke="var(--text)" stroke-width="2" stroke-linejoin="round"/>
        <line x1="20" y1="112" x2="198" y2="48" stroke="var(--accent)" stroke-width="2"/>
        <circle cx="26" cy="108" r="3.5" fill="var(--accent)"/>
        <circle cx="84" cy="90" r="3.5" fill="var(--accent)"/>
        <circle cx="150" cy="64" r="3.5" fill="var(--accent)"/>
        <circle cx="187" cy="52" r="4" fill="var(--success)"/>
        <text x="148" y="106" fill="var(--success)" font-size="9.5" font-weight="700">跌破切線=轉弱警訊</text>
        <!-- 中線 -->
        <line x1="214" y1="14" x2="214" y2="128" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3"/>
        <!-- 右半：下降切線 -->
        <text x="228" y="18" fill="var(--success)" font-size="10" font-weight="700">下降切線（連頭頭低轉折高點）</text>
        <polyline points="232,34 264,76 286,52 322,96 344,72 368,104 398,56" fill="none" stroke="var(--text)" stroke-width="2" stroke-linejoin="round"/>
        <line x1="226" y1="30" x2="402" y2="92" stroke="var(--success)" stroke-width="2"/>
        <circle cx="232" cy="34" r="3.5" fill="var(--success)"/>
        <circle cx="286" cy="52" r="3.5" fill="var(--success)"/>
        <circle cx="344" cy="72" r="3.5" fill="var(--success)"/>
        <circle cx="384" cy="84" r="4" fill="var(--accent)"/>
        <text x="316" y="116" fill="var(--accent)" font-size="9.5" font-weight="700">帶量突破=轉強訊號</text>
      </svg>`,
      items: [
        { label: "標準畫法", text: "【上升切線】連接起漲低點與後續不破前低的轉折低點；【下降切線】連接起跌高點與後續不過前高的轉折高點；觸點越多、時間越長，效力越強。" },
        { label: "功能 1 & 2（方向與支撐壓力）", text: "一眼辨識趨勢方向與上漲斜率；多頭回測上升切線不破是低風險買點，空頭反彈碰下降切線不過是反壓賣點。" },
        { label: "功能 3 & 4（提早預警與長線選股）", text: "有效跌破上升切線／帶量突破下降切線，常早於均線交叉發出轉折警訊；進階長線選股中，『月線紅 K 突破長期下降切線』即是大波段關鍵條件。" }
      ]
    },
    {
      id: "cs-basic-volume",
      tier: "basic",
      title: "基礎六、價量背離、五大量型與停利檢核",
      slides: "基礎班(下) 第 16～19 課",
      lessonRange: ["b2-16", "b2-17", "b2-18", "b2-19"],
      svg: `<svg viewBox="0 0 420 138" class="cheat-svg" role="img" aria-label="健康量價與高檔價量背離示意圖">
        <!-- 價格曲線（高點墊高） -->
        <text x="18" y="16" fill="var(--primary)" font-size="10" font-weight="700">價格頭頭高 vs. 成交量頭頭低（趨勢價量背離警戒）</text>
        <polyline points="26,76 74,48 106,62 162,36 196,52 258,26 300,48 346,34 390,74" fill="none" stroke="var(--text)" stroke-width="2" stroke-linejoin="round"/>
        <line x1="74" y1="45" x2="258" y2="23" stroke="var(--accent)" stroke-width="1.3" stroke-dasharray="4 2"/>
        <text x="128" y="29" fill="var(--accent)" font-size="9" font-weight="700">價創高 ↗</text>
        <!-- 分隔 -->
        <line x1="18" y1="84" x2="402" y2="84" stroke="var(--border)" stroke-width="1"/>
        <!-- 量柱：健康放量 → 漸縮背離 → 高檔爆黑出貨 -->
        <rect x="64" y="90" width="12" height="36" fill="var(--accent)" rx="1"/>
        <rect x="82" y="102" width="12" height="24" fill="var(--accent)" rx="1"/>
        <rect x="100" y="114" width="12" height="12" fill="var(--success)" rx="1"/>
        <rect x="154" y="96" width="12" height="30" fill="var(--accent)" rx="1"/>
        <rect x="190" y="115" width="12" height="11" fill="var(--success)" rx="1"/>
        <rect x="250" y="104" width="12" height="22" fill="var(--accent)" rx="1"/>
        <rect x="294" y="112" width="12" height="14" fill="var(--success)" rx="1"/>
        <rect x="342" y="88" width="12" height="38" fill="var(--success)" rx="1"/>
        <line x1="70" y1="88" x2="256" y2="102" stroke="var(--success)" stroke-width="1.4" stroke-dasharray="4 2"/>
        <text x="158" y="94" fill="var(--success)" font-size="9" font-weight="700">量遞減 ↘（背離）</text>
        <text x="322" y="135" fill="var(--success)" font-size="9" font-weight="700">高檔爆黑出貨量</text>
        <text x="36" y="135" fill="var(--accent)" font-size="9" font-weight="700">進貨量/量縮回檔</text>
      </svg>`,
      items: [
        { label: "進貨量 vs. 出貨量", text: "【進貨量】低檔打底或剛突破盤整時的紅 K 放量（主力吃貨）；【出貨量】大漲高檔爆巨量卻收長黑、長上影或變盤線（主力倒貨）。" },
        { label: "換手・止跌・壓力量", text: "【換手量】多頭中繼爆量震盪不破撐且後續過高；【止跌量】空頭低檔爆巨量不跌或縮至窒息量；【壓力量】上漲碰前高爆量卻過不去，易拉回整理。" },
        { label: "兩種價量背離", text: "【行進背離】單波上漲中量縮（留意短線震盪）；【趨勢背離】波段頭頭高但量峰頭頭低（追價無力，提防反轉，搭配破線出場）。" },
        { label: "基礎班 4 維度看圖順序", text: "打開任何走勢圖依序檢核：①趨勢與轉折波 → ②支撐壓力與切線 → ③均線排列與扣抵 → ④K 線位置與量價，最後嚴守停損與停利紀律。" }
      ]
    },

    // ---------- 進階班實戰速查卡（6 張，對應 385 頁講義） ----------
    {
      id: "cs-principles",
      tier: "advanced",
      title: "進階一、基本操作 3 原則（順勢・定期・定法）",
      slides: "講義 2-2 ~ 2-9",
      items: [
        { label: "順勢而為（5 層次）", text: "順盤中氛圍 → 順個股趨勢 → 順類股趨勢 → 順台股趨勢 → 順國際趨勢（多頭做多、空頭做空）。" },
        { label: "短線定法（3~5 日）", text: "日 K 線 ＋ 5 日均線 ＋ MACD 指標 ＋ KD 指標。" },
        { label: "中線定法（3~5 週）", text: "日 K 線 ＋ 20 日均線（月線）＋ MACD 指標 ＋ KD 指標。" },
        { label: "長線定法（3~5 月）", text: "週 K 線 ＋ 20 週均線 ＋ MACD 指標 ＋ KD 指標（並一併考量基本面）。" }
      ]
    },
    {
      id: "cs-lock",
      tier: "advanced",
      title: "進階二、守株待兔：做多 vs. 做空鎖股 6 位置",
      slides: "講義 3-2 ~ 3-11",
      items: [
        { label: "做多 6 位置", text: "①空頭低檔等打底＋均線多排 ②多頭上漲等回檔 ③多頭回檔等上漲（不破月線、不破前低） ④多頭盤整等突破 ⑤型態出現等確認 ⑥多頭大量黑K不跌等被紅K突破。" },
        { label: "做空 6 位置", text: "①多頭高檔等做頭＋均線空排 ②空頭下跌等反彈 ③空頭反彈等下跌（不上月線、不過前高） ④空頭盤整等跌破 ⑤型態出現等確認 ⑥空頭大量紅K不漲等被黑K跌破。" },
        { label: "特別報價選股", text: "收盤看強勢前 100 檔 → 剔除量 < 1,000 張與股價 < 5 元 → 日線初選＋類股群聚 → 週/月線確認 → 建立鎖股資料夾每日汰弱留強。" }
      ]
    },
    {
      id: "cs-ma5",
      tier: "advanced",
      title: "進階三、MA5 短線做多 7 大操作守則",
      slides: "講義 4-6 ~ 4-12",
      items: [
        { label: "進場條件", text: "多頭趨勢不變、股價在 MA20 之上且 MA20 向上，收盤突破 MA5 ＋ 收盤突破前一日最高點。" },
        { label: "停損紀律", text: "進場紅 K 低點不到 5% → 守進場轉折低點；超過 5% → 守紅 K 低點。" },
        { label: "10% 停利線", text: "上漲超過 10% 價位，回檔收盤破 MA5 停利；未達 10% 破 MA5 續抱（若上漲未過前高＋破 MA5＋破前日低點進入盤整即出場）。" },
        { label: "20% / 急漲減碼", text: "獲利 ≥ 20% 或急漲 3 天以上中長紅，遇高檔爆量長黑（開高走低 >5%）或爆量倒鎚 → 當日收盤停利 1/2，次日下跌全數停利。" }
      ]
    },
    {
      id: "cs-indicators",
      tier: "advanced",
      title: "進階四、MACD 與 KD 指標共振口訣",
      slides: "講義 8-7 ~ 9-36",
      items: [
        { label: "MACD（長方向）", text: "建議參數 10-20-9。0 軸之上只做多、0 軸之下只做空；多頭紅柱縮短要回檔、綠柱縮短要上漲。交叉常落後，不單獨做短線進出。" },
        { label: "KD（短進場）", text: "必先看趨勢！多頭 50 以下金叉向上具參考性；空頭看死叉；盤整區金叉死叉皆不做。進入 80~100／0~20 鈍化區時回歸走勢與量價，背離須在 20~80 間有效。" },
        { label: "正確層級", text: "技術分析（趨勢＋均線＋支撐壓力＋量價）為主軸，MACD 定長方向，KD 輔助抓短線進場，停利以個人紀律出場。" }
      ]
    },
    {
      id: "cs-mantras",
      tier: "advanced",
      title: "進階五、11 大實戰經驗口訣總覽",
      slides: "講義 10-1 ~ 11-25",
      items: [
        { label: "量價與消息（1~4）", text: "①多頭高檔大量不漲要回檔 ②上漲遇壓大量不漲要回檔 ③空頭低檔大量不跌要反彈 ④多頭利多不漲主力出貨做頭；空頭利空不跌主力進場築底。" },
        { label: "強弱表態（5~6）", text: "⑤多頭黑 K 該回不回，過高要大漲 ⑥空頭紅 K 該彈不彈，破低要大跌。" },
        { label: "反轉與型態（7~11）", text: "⑦底部多頭完成反轉成空下跌威力大 ⑧頭部空頭完成反轉成多上漲威力大 ⑨晨星多方主控、夜星空方主控 ⑩假跌破真穿頭要大漲；假突破真破底要大跌 ⑪久盤跌破必跌、久盤突破必漲。" }
      ]
    },
    {
      id: "cs-mindset",
      tier: "advanced",
      title: "進階六、資金控管鐵律與『等・忍・穩』修行",
      slides: "講義 12-38 ~ 13-16",
      items: [
        { label: "21% 勝率模組", text: "全年 14 次（月均 1.17 次）× 50% 勝率 × 停損 5% × 停利 8% ＝ 年獲利 21%（不需頻繁交易，關鍵在紀律）。" },
        { label: "資金 6 秘訣", text: "固定資金操作、固定分配、隨大盤強弱調持股比、絕不滿倉（最少留 10% 現金）、獲利按比例回收、絕不留套牢股、賠損 >10% 清倉檢討。" },
        { label: "贏家 3 大修行", text: "【等】賺錢是等來的不是追來的；【忍】行情差忍住、圖差忍捨、未到忍等、停損忍痛、停利忍抱；【穩】資金/數量/情緒/獲利穩。" }
      ]
    }
  ]
};
