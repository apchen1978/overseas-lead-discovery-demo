// Wording for the first-visit guide: what this page answers and how to read it in under a minute.
// The page owns the layout. {engage} {verify} {hold} {exclude} {total} are filled from the live summary.
export const GUIDE_COPY = {
  zh: {
    open: "第一次來？30 秒看懂這頁",
    kicker: "使用導覽",
    title: "30 秒看懂這頁",
    answer: "假設你是一家在亞洲生產壁材、窗簾布和地板的出口商，想把貨賣到歐美和中東。手上有 {total} 家海外買家名單，這頁幫你決定：先聯絡誰、誰要先查清楚、誰先別花時間。每家買家背後是兩步功課：背景調查（公開網頁證據與出處），以及合理性分析（為什麼值得談、哪裡要小心）。付款條件的試算，接在最下面的「實際能賺多少」。最後要聯絡誰、給不給帳期，仍由你決定。",
    stepsTitle: "照這 4 步看",
    steps: [
      "看最上面的四個數字：{engage} 家先開發、{verify} 家先查證、{hold} 家暫緩、{exclude} 家排除。這就是結論。",
      "往下滑，每張卡片是一家買家。第一個彩色標籤是判斷，「關鍵支持線索」是值得談的理由，「要注意／矛盾之處」是風險。",
      "卡片上的小標籤是五道檢查：是不是對的買家、產品對不對、有沒有在進口、有沒有向亞洲買、好不好打進去。",
      "頁面最下面有一筆中東飯店的示範單，可以接著看「這筆單能不能接」和「實際能賺多少」。",
    ],
    labelsTitle: "標籤怎麼讀",
    tiers: [
      { tier: "ENGAGE_FIRST", name: "先開發", means: "五道檢查都過，可以準備聯絡" },
      { tier: "VERIFY_FIRST", name: "先查證", means: "有關鍵資訊查不到，先補資料再決定" },
      { tier: "HOLD", name: "暫緩", means: "現在不值得花時間，卡片上寫了原因" },
      { tier: "EXCLUDE", name: "排除", means: "不是買家，或碰到合規問題" },
    ],
    badges: "「高」「強」「有」「已確認」代表有利；「中」「部分」代表普通；「查不到」代表沒有公開資料；「低」「弱」「沒有」代表不利。只有「進場難度」反過來看：「高」是很難打進去，「低」是容易。",
    demo: "這是示範：公司名稱都已匿名或虛構，資料是事先整理好的。頁面不會上網搜尋，也不會寄出任何信。",
    close: "開始看",
    closeLabel: "關閉導覽",
  },
  en: {
    open: "New here? Read this page in 30 seconds",
    kicker: "Quick guide",
    title: "Read this page in 30 seconds",
    answer: "Imagine you export wallcoverings, curtain fabric and flooring made in Asia, and you want to sell into Europe, North America and the Middle East. You have {total} overseas buyers on a list. This page tells you who to contact first, who to check first, and who is not worth your time yet. Behind each buyer are two pieces of homework: a background check (public-web evidence, with sources) and a reasonableness analysis (why it is worth a talk, where to be careful). A what-if on payment terms follows at the bottom, in \"what it really makes\". Whom to approach, and whether to offer credit terms, stays your call.",
    stepsTitle: "Read it in 4 steps",
    steps: [
      "Start with the four numbers at the top: {engage} engage first, {verify} verify first, {hold} on hold, {exclude} excluded. That is the answer.",
      "Scroll down: each card is one buyer. The first coloured tag is the verdict, \"Key supporting clue\" is why it is worth a talk, and \"Friction / contradiction\" is the risk.",
      "The small tags on each card are five checks: right kind of buyer, right product, already importing, buys from Asia, and how hard it is to get in.",
      "At the bottom is one Middle East hotel deal. Follow it to see whether the order can be taken and what it really makes.",
    ],
    labelsTitle: "What the tags mean",
    tiers: [
      { tier: "ENGAGE_FIRST", name: "Engage first", means: "Passes all five checks; prepare the approach" },
      { tier: "VERIFY_FIRST", name: "Verify first", means: "Something important is unknown; check before deciding" },
      { tier: "HOLD", name: "Hold", means: "Not worth the time now; the card says why" },
      { tier: "EXCLUDE", name: "Exclude", means: "Not a buyer, or a compliance problem" },
    ],
    badges: "HIGH, STRONG, YES and CONFIRMED are good signs; MEDIUM and PARTIAL are in between; UNKNOWN means nothing public was found; LOW, WEAK and NO are bad signs. Entry barrier reads the other way: HIGH means hard to get in, LOW means easy.",
    demo: "This is a demo: company names are anonymized or made up, and the data was prepared in advance. The page does not search the web and sends no email.",
    close: "Start reading",
    closeLabel: "Close guide",
  },
};
