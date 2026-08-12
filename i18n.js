window.I18N = {
  ja: {
    appTitle: "PhonePicker — あなたに最適な中国スマホ",
    eyebrow: "スマホ診断",
    landingTitle: "質問に答えるだけで、\nあなたの1台を。",
    landingSub: "Vivo・OPPO・OnePlus・Huawei・Realme・Xiaomi・Honor の主要機種から、具体的な使い方に合わせて提案します。",
    statPhones: "機種",
    statBrands: "ブランド",
    statTime: "分",
    start: "診断を始める",

    hint: "数字キー 1–6 で選択",
    back: "戻る",
    skip: "こだわらない",
    questionN: "質問",
    alreadyPicked: "選択済み",

    resultsEyebrow: "診断結果",
    resultsTitle: "あなたにはこの1台",
    topPick: "ベストマッチ",
    match: "マッチ度",
    release: "発売",
    screen: "画面",
    battery: "電池",
    chipset: "SoC",
    camera: "カメラ",
    viewOfficial: "公式サイトで見る",
    otherOptions: "次点の候補",
    redo: "もう一度診断",
    lastUpdated: "データ更新",
    dataNote: "価格は発売時の概算",
    reviewsXhs: "小红书でレビュー",
    reviewsCoolapk: "酷安でレビュー",
    reviewsOn: "レビューを探す",
  },
  zh: {
    appTitle: "PhonePicker — 帮你找到最适合的中国手机",
    eyebrow: "智能推荐",
    landingTitle: "回答几个问题，\n找到你的那台手机。",
    landingSub: "从 Vivo、OPPO、一加、华为、Realme、小米、荣耀 主流机型中，根据具体使用习惯为你推荐。",
    statPhones: "款",
    statBrands: "品牌",
    statTime: "分",
    start: "开始推荐",

    hint: "按 1–6 快速选择",
    back: "返回",
    skip: "不限",
    questionN: "问题",
    alreadyPicked: "已选",

    resultsEyebrow: "推荐结果",
    resultsTitle: "为你推荐这一台",
    topPick: "最佳匹配",
    match: "匹配度",
    release: "发售",
    screen: "屏幕",
    battery: "电池",
    chipset: "处理器",
    camera: "主摄",
    viewOfficial: "查看官网",
    otherOptions: "备选推荐",
    redo: "重新推荐",
    lastUpdated: "数据更新",
    dataNote: "价格为发售时参考",
    reviewsXhs: "小红书查评测",
    reviewsCoolapk: "酷安查评测",
    reviewsOn: "查看评测",
  },
  en: {
    appTitle: "PhonePicker — Find your best-fit Chinese smartphone",
    eyebrow: "Smart picker",
    landingTitle: "Answer a few questions.\nMeet your phone.",
    landingSub: "Curated picks from Vivo, OPPO, OnePlus, Huawei, Realme, Xiaomi, Honor — matched to how you really use your phone.",
    statPhones: "phones",
    statBrands: "brands",
    statTime: "min",
    start: "Start",

    hint: "Press 1–6 to select",
    back: "Back",
    skip: "No preference",
    questionN: "Question",
    alreadyPicked: "Already picked",

    resultsEyebrow: "Your match",
    resultsTitle: "This is your phone",
    topPick: "Top pick",
    match: "Match",
    release: "Released",
    screen: "Display",
    battery: "Battery",
    chipset: "SoC",
    camera: "Main cam",
    viewOfficial: "View on official site",
    otherOptions: "Also consider",
    redo: "Retake",
    lastUpdated: "Data updated",
    dataNote: "Prices are launch approximations",
    reviewsXhs: "Reviews on Xiaohongshu",
    reviewsCoolapk: "Reviews on Coolapk",
    reviewsOn: "Find reviews",
  }
};

// ============================================================
// Branching survey tree.
// - Each question has: id, label, title, options[]
// - Each option can have:
//     weights: additive boost to trait weights (gaming, camera, battery, business, daily, foldable)
//     maxPrice: hard price ceiling (the minimum across all answers wins)
//     size: size preference (compact | standard | large | fold)
//     brandFilter: optional - restrict to certain brands
//     next: id of next question (or null = end of survey)
// - Start question id is always 'budget'.
// ============================================================

window.SURVEY = {
  budget: {
    id: "budget",
    label: { ja: "予算", zh: "预算", en: "Budget" },
    title: {
      ja: "いくらまで出せますか？",
      zh: "预算上限是多少？",
      en: "What's your budget?"
    },
    options: [
      {
        key: "a",
        label: { ja: "〜¥2,500", zh: "〜¥2,500", en: "Up to ¥2,500" },
        sub: { ja: "お手頃価格", zh: "入门", en: "Entry" },
        maxPrice: 2500, next: "usage"
      },
      {
        key: "b",
        label: { ja: "〜¥4,000", zh: "〜¥4,000", en: "Up to ¥4,000" },
        sub: { ja: "ミドル", zh: "中端", en: "Mid-range" },
        maxPrice: 4000, next: "usage"
      },
      {
        key: "c",
        label: { ja: "〜¥6,500", zh: "〜¥6,500", en: "Up to ¥6,500" },
        sub: { ja: "上位", zh: "高端", en: "Premium" },
        maxPrice: 6500, next: "usage"
      },
      {
        key: "d",
        label: { ja: "上限なし", zh: "不限", en: "No limit" },
        sub: { ja: "最高峰", zh: "旗舰", en: "Flagship" },
        maxPrice: 99999, next: "usage"
      }
    ]
  },

  usage: {
    id: "usage",
    label: { ja: "主な用途", zh: "主要用途", en: "Primary use" },
    title: {
      ja: "スマホで一番よくすることは？",
      zh: "日常最常用的场景是？",
      en: "What do you do most on your phone?"
    },
    options: [
      {
        key: "a",
        label: { ja: "ゲーム", zh: "打游戏", en: "Gaming" },
        sub: { ja: "性能・発熱が気になる", zh: "重性能和散热", en: "Performance & cooling matter" },
        weights: { gaming: 3 }, next: "gameDetail"
      },
      {
        key: "b",
        label: { ja: "写真・動画撮影", zh: "拍照拍视频", en: "Photo & video" },
        sub: { ja: "カメラ第一", zh: "影像第一", en: "Camera first" },
        weights: { camera: 3 }, next: "photoDetail"
      },
      {
        key: "c",
        label: { ja: "動画・配信視聴", zh: "看视频·直播", en: "Streaming & video" },
        sub: { ja: "画質・音・電池", zh: "画质·音质·续航", en: "Screen, sound, battery" },
        weights: { daily: 2, battery: 2 }, next: "watchDetail"
      },
      {
        key: "d",
        label: { ja: "SNS・通話・連絡", zh: "社交·通讯", en: "Social & chat" },
        sub: { ja: "WeChat・通話が中心", zh: "微信·通话为主", en: "WeChat & calls" },
        weights: { daily: 3 }, next: "socialDetail"
      },
      {
        key: "e",
        label: { ja: "仕事・勉強", zh: "办公·学习", en: "Work & study" },
        sub: { ja: "効率・セキュリティ", zh: "效率·安全", en: "Productivity & security" },
        weights: { business: 3 }, next: "workDetail"
      }
    ]
  },

  // === Gaming branch ===
  gameDetail: {
    id: "gameDetail",
    label: { ja: "ゲーム", zh: "游戏", en: "Gaming" },
    title: {
      ja: "主にどのゲームをプレイしますか？",
      zh: "主要玩什么游戏？",
      en: "Which games do you play most?"
    },
    options: [
      {
        key: "a",
        label: { ja: "王者荣耀", zh: "王者荣耀", en: "Honor of Kings" },
        sub: { ja: "MOBA・120fps", zh: "MOBA·120帧", en: "MOBA · 120fps" },
        weights: { gaming: 6, daily: 2 }, next: "morePriorities"
      },
      {
        key: "b",
        label: { ja: "原神・崩壊", zh: "原神·崩坏", en: "Genshin / Honkai" },
        sub: { ja: "重量級3D・発熱厳しめ", zh: "重度3D·散热吃紧", en: "Heavy 3D · thermals critical" },
        weights: { gaming: 10, battery: 4 }, next: "morePriorities"
      },
      {
        key: "c",
        label: { ja: "和平精英・PUBG", zh: "和平精英·PUBG", en: "Peacekeeper Elite / PUBG" },
        sub: { ja: "FPS・長時間プレイ", zh: "射击·长时间", en: "FPS · long sessions" },
        weights: { gaming: 8, battery: 5 }, next: "morePriorities"
      },
      {
        key: "d",
        label: { ja: "カジュアル・ソシャゲ", zh: "休闲·手游", en: "Casual & idle" },
        sub: { ja: "軽めのゲーム", zh: "轻度游戏", en: "Lighter games" },
        weights: { daily: 4, battery: 3 }, next: "morePriorities"
      },
      {
        key: "e",
        label: { ja: "プレイしない", zh: "不玩游戏", en: "I don't game" },
        sub: { ja: "時々だけ", zh: "偶尔玩", en: "Only occasionally" },
        weights: { daily: 2 }, next: "morePriorities"
      }
    ]
  },

  // === Photo branch ===
  photoDetail: {
    id: "photoDetail",
    label: { ja: "撮影", zh: "拍摄", en: "Shooting" },
    title: {
      ja: "主に何を撮りますか？",
      zh: "主要拍什么？",
      en: "What do you shoot most?"
    },
    options: [
      {
        key: "a",
        label: { ja: "人物・ポートレート", zh: "人像", en: "Portraits" },
        sub: { ja: "自然なボケ・肌色", zh: "虚化·肤色", en: "Bokeh & skin tones" },
        weights: { camera: 10, daily: 2 }, next: "brandLean"
      },
      {
        key: "b",
        label: { ja: "風景・旅行", zh: "风景·旅行", en: "Landscape & travel" },
        sub: { ja: "超広角・望遠", zh: "超广角·长焦", en: "Ultrawide & telephoto" },
        weights: { camera: 9, battery: 3 }, next: "morePriorities"
      },
      {
        key: "c",
        label: { ja: "夜景・暗所", zh: "夜景·暗光", en: "Night & low-light" },
        sub: { ja: "大型センサー必須", zh: "大底必需", en: "Large sensor required" },
        weights: { camera: 12 }, next: "morePriorities"
      },
      {
        key: "d",
        label: { ja: "動画・Vlog", zh: "视频·Vlog", en: "Video & vlog" },
        sub: { ja: "手ブレ補正・音", zh: "防抖·收音", en: "Stabilization & audio" },
        weights: { camera: 7, battery: 6 }, next: "morePriorities"
      },
      {
        key: "e",
        label: { ja: "料理・日常", zh: "美食·日常", en: "Food & daily" },
        sub: { ja: "AI補正重視", zh: "AI美化", en: "AI enhancement" },
        weights: { camera: 5, daily: 4 }, next: "morePriorities"
      }
    ]
  },

  brandLean: {
    id: "brandLean",
    label: { ja: "画作り", zh: "影像风格", en: "Image style" },
    title: {
      ja: "好みの絵作りは？",
      zh: "喜欢的影像调性？",
      en: "Which color signature do you prefer?"
    },
    options: [
      {
        key: "a",
        label: { ja: "ZEISS（自然派）", zh: "蔡司（自然）", en: "ZEISS (natural)" },
        sub: { ja: "vivoの写り", zh: "vivo系", en: "vivo's look" },
        weights: { camera: 3 }, brandLean: ["Vivo"], next: "morePriorities"
      },
      {
        key: "b",
        label: { ja: "Leica（ドラマチック）", zh: "徕卡（电影感）", en: "Leica (cinematic)" },
        sub: { ja: "Xiaomiの写り", zh: "小米系", en: "Xiaomi's look" },
        weights: { camera: 3 }, brandLean: ["Xiaomi"], next: "morePriorities"
      },
      {
        key: "c",
        label: { ja: "HASSELBLAD（鮮やか）", zh: "哈苏（艳丽）", en: "Hasselblad (vivid)" },
        sub: { ja: "OPPO/OnePlusの写り", zh: "OPPO/一加系", en: "OPPO/OnePlus's look" },
        weights: { camera: 3 }, brandLean: ["OPPO", "OnePlus"], next: "morePriorities"
      },
      {
        key: "d",
        label: { ja: "XMAGE/鷹眼（濃厚）", zh: "XMAGE/鹰眼（浓郁）", en: "XMAGE/Eagle Eye (rich)" },
        sub: { ja: "Huawei/Honorの写り", zh: "华为/荣耀系", en: "Huawei/Honor's look" },
        weights: { camera: 3 }, brandLean: ["Huawei", "Honor"], next: "morePriorities"
      },
      {
        key: "e",
        label: { ja: "こだわらない", zh: "不限", en: "No preference" },
        sub: { ja: "", zh: "", en: "" },
        weights: {}, next: "morePriorities"
      }
    ]
  },

  // === Watch branch ===
  watchDetail: {
    id: "watchDetail",
    label: { ja: "視聴", zh: "观看", en: "Watching" },
    title: {
      ja: "どこで見ることが多いですか？",
      zh: "主要在哪里观看？",
      en: "Where do you usually watch?"
    },
    options: [
      {
        key: "a",
        label: { ja: "家でゆっくり", zh: "在家观看", en: "At home" },
        sub: { ja: "スピーカー・画質", zh: "音质·画质", en: "Speakers & screen" },
        weights: { daily: 4 }, next: "morePriorities"
      },
      {
        key: "b",
        label: { ja: "通勤・移動中", zh: "通勤·外出", en: "Commuting" },
        sub: { ja: "電池持ち最重視", zh: "续航第一", en: "Battery first" },
        weights: { battery: 10, daily: 3 }, next: "morePriorities"
      },
      {
        key: "c",
        label: { ja: "Bilibili・YouTube", zh: "B站·YouTube", en: "Bilibili / YouTube" },
        sub: { ja: "AMOLED画質", zh: "AMOLED画质", en: "AMOLED display" },
        weights: { daily: 5, camera: 2 }, next: "morePriorities"
      },
      {
        key: "d",
        label: { ja: "Douyin・配信", zh: "抖音·直播", en: "Douyin / live streams" },
        sub: { ja: "スクロール快適さ", zh: "滑动流畅", en: "Smooth scrolling" },
        weights: { daily: 5, gaming: 2 }, next: "morePriorities"
      },
      {
        key: "e",
        label: { ja: "映画・ドラマ", zh: "电影·剧集", en: "Movies & dramas" },
        sub: { ja: "大画面推奨", zh: "推荐大屏", en: "Prefer large screen" },
        weights: { daily: 5, battery: 4, foldable: 3 }, next: "morePriorities"
      }
    ]
  },

  // === Social branch ===
  socialDetail: {
    id: "socialDetail",
    label: { ja: "連絡", zh: "沟通", en: "Chat" },
    title: {
      ja: "主にどう使いますか？",
      zh: "主要怎么用？",
      en: "How do you typically use it?"
    },
    options: [
      {
        key: "a",
        label: { ja: "WeChat・LINE中心", zh: "微信为主", en: "WeChat mostly" },
        sub: { ja: "通話・メッセージ", zh: "通话·消息", en: "Calls & messages" },
        weights: { daily: 8, battery: 4 }, next: "morePriorities"
      },
      {
        key: "b",
        label: { ja: "小红书・Douyin配信", zh: "小红书·抖音创作", en: "Xiaohongshu / Douyin creator" },
        sub: { ja: "カメラ・美顔重視", zh: "美颜·拍摄", en: "Beauty cam focus" },
        weights: { camera: 7, daily: 4 }, next: "morePriorities"
      },
      {
        key: "c",
        label: { ja: "ビデオ通話が多い", zh: "视频通话多", en: "Lots of video calls" },
        sub: { ja: "カメラ・電池", zh: "摄像头·续航", en: "Camera & battery" },
        weights: { camera: 5, battery: 6 }, next: "morePriorities"
      },
      {
        key: "d",
        label: { ja: "通知確認がメイン", zh: "只看通知", en: "Mostly notifications" },
        sub: { ja: "電池持ち重視", zh: "续航优先", en: "Battery priority" },
        weights: { battery: 8, daily: 3 }, next: "morePriorities"
      }
    ]
  },

  // === Work branch ===
  workDetail: {
    id: "workDetail",
    label: { ja: "仕事", zh: "办公", en: "Work" },
    title: {
      ja: "仕事で最も重要なのは？",
      zh: "工作上最重要的是？",
      en: "What's most critical for work?"
    },
    options: [
      {
        key: "a",
        label: { ja: "情報セキュリティ", zh: "信息安全", en: "Info security" },
        sub: { ja: "国産OS・暗号化", zh: "国产OS·加密", en: "Domestic OS / encryption" },
        weights: { business: 10 }, brandLean: ["Huawei", "Honor"], next: "morePriorities"
      },
      {
        key: "b",
        label: { ja: "マルチタスク", zh: "多任务", en: "Multitasking" },
        sub: { ja: "大画面・分割操作", zh: "大屏·分屏", en: "Big screen / split view" },
        weights: { business: 8, foldable: 8 }, next: "morePriorities"
      },
      {
        key: "c",
        label: { ja: "長時間会議・出張", zh: "长会议·出差", en: "Long meetings & travel" },
        sub: { ja: "電池持ち最優先", zh: "续航第一", en: "Battery first" },
        weights: { battery: 10, business: 6 }, next: "morePriorities"
      },
      {
        key: "d",
        label: { ja: "資料作成・学習", zh: "做文档·学习", en: "Docs & learning" },
        sub: { ja: "画面・処理性能", zh: "屏幕·性能", en: "Screen & perf" },
        weights: { business: 7, daily: 4 }, next: "morePriorities"
      }
    ]
  },

  // === "Anything else to prioritize?" hub ===
  // Appears after every detail question. User can add secondary usage concerns
  // or proceed to size. app.js filters out already-visited details automatically,
  // and dampens weights for 2nd/3rd selections.
  morePriorities: {
    id: "morePriorities",
    label: {
      ja: "追加の優先事項",
      zh: "其他重视",
      en: "Other priorities"
    },
    title: {
      ja: "他にも気になる用途はありますか？",
      zh: "还有其他重视的场景吗？",
      en: "Anything else you care about?"
    },
    options: [
      {
        key: "a",
        label: { ja: "ゲームも大事", zh: "也重视游戏", en: "Gaming too" },
        sub: { ja: "性能・発熱", zh: "性能·散热", en: "Performance & cooling" },
        weights: { gaming: 3 }, next: "gameDetail"
      },
      {
        key: "b",
        label: { ja: "写真も大事", zh: "也重视拍照", en: "Camera too" },
        sub: { ja: "カメラを追加", zh: "增加影像权重", en: "Add camera weight" },
        weights: { camera: 3 }, next: "photoDetail"
      },
      {
        key: "c",
        label: { ja: "視聴・娯楽も大事", zh: "也看视频", en: "Streaming too" },
        sub: { ja: "画質・電池", zh: "画质·续航", en: "Screen & battery" },
        weights: { daily: 2, battery: 2 }, next: "watchDetail"
      },
      {
        key: "d",
        label: { ja: "SNS・連絡も大事", zh: "也重视社交", en: "Social too" },
        sub: { ja: "WeChat・通話", zh: "微信·通话", en: "WeChat & calls" },
        weights: { daily: 3 }, next: "socialDetail"
      },
      {
        key: "e",
        label: { ja: "仕事も大事", zh: "也用来办公", en: "Work too" },
        sub: { ja: "効率・セキュリティ", zh: "效率·安全", en: "Productivity & security" },
        weights: { business: 3 }, next: "workDetail"
      },
      {
        key: "f",
        label: { ja: "もう十分、結果へ", zh: "够了，看结果", en: "Enough — see results" },
        sub: { ja: "サイズを選んで完了", zh: "选好尺寸即可", en: "Pick a size and finish" },
        weights: {}, next: "size"
      }
    ]
  },

  // === Size ===
  size: {
    id: "size",
    label: { ja: "サイズ", zh: "尺寸", en: "Size" },
    title: {
      ja: "どんな形が好みですか？",
      zh: "喜欢什么样的外形？",
      en: "What form factor do you prefer?"
    },
    options: [
      {
        key: "a",
        label: { ja: "コンパクト", zh: "小屏", en: "Compact" },
        sub: { ja: "〜6.5インチ", zh: "〜6.5英寸", en: "Up to 6.5\"" },
        size: "compact", next: null
      },
      {
        key: "b",
        label: { ja: "標準", zh: "标准", en: "Standard" },
        sub: { ja: "6.5〜6.9インチ", zh: "6.5〜6.9英寸", en: "6.5–6.9\"" },
        size: "standard", next: null
      },
      {
        key: "c",
        label: { ja: "大画面", zh: "大屏", en: "Large" },
        sub: { ja: "7インチ以上", zh: "7英寸以上", en: "7\" or more" },
        size: "large", next: null
      },
      {
        key: "d",
        label: { ja: "折りたたみ", zh: "折叠屏", en: "Foldable" },
        sub: { ja: "未来派", zh: "未来派", en: "Futuristic" },
        size: "fold", weights: { foldable: 10 }, next: null
      },
      {
        key: "e",
        label: { ja: "こだわらない", zh: "不限", en: "No preference" },
        sub: { ja: "", zh: "", en: "" },
        size: "any", next: null
      }
    ]
  }
};
