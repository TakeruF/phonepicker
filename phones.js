// Phone database snapshot. Update to refresh listings.
// Prices are approximate launch MSRP in CNY; verify on official sites.
// scores are 1-5 on each trait; 0 means N/A.
// Traits: gaming, camera, battery, business, daily, foldable

window.PHONES = [
  // ============ Vivo ============
  {
    id: "vivo-x200-ultra",
    brand: "Vivo",
    model: "vivo X200 Ultra",
    price_cny: 6499,
    release: "2025-04",
    screen_in: 6.82,
    battery_mah: 6000,
    chipset: "Snapdragon 8 Elite",
    camera_mp: 200,
    categories: ["flagship", "camera"],
    scores: { gaming: 5, camera: 5, battery: 5, business: 4, daily: 5, foldable: 0 },
    official_url: "https://www.vivo.com.cn/",
    summary: {
      zh: "X系列影像巅峰，蔡司200MP长焦，专业摄影套件。",
      ja: "Xシリーズ映像の頂点、ZEISS 200MP望遠、プロ撮影向け。",
      en: "X-series imaging peak, ZEISS 200MP telephoto, pro photo kit."
    }
  },
  {
    id: "vivo-x200-pro",
    brand: "Vivo",
    model: "vivo X200 Pro",
    price_cny: 5299,
    release: "2024-10",
    screen_in: 6.78,
    battery_mah: 6000,
    chipset: "MediaTek Dimensity 9400",
    camera_mp: 200,
    categories: ["flagship", "camera"],
    scores: { gaming: 4, camera: 5, battery: 5, business: 4, daily: 5, foldable: 0 },
    official_url: "https://www.vivo.com.cn/product/x200pro",
    summary: {
      zh: "蔡司200MP长焦，天玑9400旗舰，6000mAh大电池。",
      ja: "ZEISS 200MP望遠、Dimensity 9400、6000mAh大容量。",
      en: "ZEISS 200MP telephoto, Dimensity 9400, 6000mAh battery."
    }
  },
  {
    id: "vivo-x200",
    brand: "Vivo",
    model: "vivo X200",
    price_cny: 4299,
    release: "2024-10",
    screen_in: 6.67,
    battery_mah: 5800,
    chipset: "MediaTek Dimensity 9400",
    camera_mp: 50,
    categories: ["flagship", "camera"],
    scores: { gaming: 4, camera: 4, battery: 5, business: 4, daily: 5, foldable: 0 },
    official_url: "https://www.vivo.com.cn/",
    summary: {
      zh: "蔡司T*三摄，小直屏旗舰，天玑9400性能怪兽。",
      ja: "ZEISS T*三眼、小型直画面旗艦、Dimensity 9400。",
      en: "ZEISS T* triple cam, compact flat screen, Dimensity 9400."
    }
  },
  {
    id: "vivo-x100-pro",
    brand: "Vivo",
    model: "vivo X100 Pro",
    price_cny: 4299,
    release: "2023-11",
    screen_in: 6.78,
    battery_mah: 5400,
    chipset: "MediaTek Dimensity 9300",
    camera_mp: 50,
    categories: ["camera"],
    scores: { gaming: 4, camera: 5, battery: 4, business: 4, daily: 4, foldable: 0 },
    official_url: "https://www.vivo.com.cn/",
    summary: {
      zh: "蔡司APO超级长焦，1英寸主摄，影像经典。",
      ja: "ZEISS APO超望遠、1インチメイン、定番映像機。",
      en: "ZEISS APO super tele, 1-inch main, classic imaging."
    }
  },
  {
    id: "iqoo-13",
    brand: "Vivo",
    model: "iQOO 13",
    price_cny: 3999,
    release: "2024-11",
    screen_in: 6.82,
    battery_mah: 6150,
    chipset: "Snapdragon 8 Elite",
    camera_mp: 50,
    categories: ["gaming", "flagship"],
    scores: { gaming: 5, camera: 3, battery: 5, business: 3, daily: 5, foldable: 0 },
    official_url: "https://www.vivo.com.cn/",
    summary: {
      zh: "2K直屏+骁龙8 Elite，电竞旗舰，120W快充。",
      ja: "2Kフラット+Snapdragon 8 Elite、ゲーミング特化、120W。",
      en: "2K flat + SD 8 Elite, esports flagship, 120W charging."
    }
  },
  {
    id: "iqoo-12",
    brand: "Vivo",
    model: "iQOO 12",
    price_cny: 3499,
    release: "2023-11",
    screen_in: 6.78,
    battery_mah: 5000,
    chipset: "Snapdragon 8 Gen 3",
    camera_mp: 50,
    categories: ["gaming"],
    scores: { gaming: 5, camera: 3, battery: 4, business: 3, daily: 4, foldable: 0 },
    official_url: "https://www.vivo.com.cn/",
    summary: {
      zh: "骁龙8 Gen 3电竞旗舰，自研Q1芯片提升帧率。",
      ja: "SD 8 Gen 3ゲーミング旗艦、自社Q1チップでフレーム向上。",
      en: "SD 8 Gen 3 esports flagship, in-house Q1 chip for fps."
    }
  },
  {
    id: "iqoo-neo10",
    brand: "Vivo",
    model: "iQOO Neo 10",
    price_cny: 2299,
    release: "2024-11",
    screen_in: 6.78,
    battery_mah: 6400,
    chipset: "Snapdragon 8s Gen 3",
    camera_mp: 50,
    categories: ["gaming", "mid-range", "budget"],
    scores: { gaming: 5, camera: 3, battery: 5, business: 3, daily: 5, foldable: 0 },
    official_url: "https://www.vivo.com.cn/",
    summary: {
      zh: "游戏性价比之王，6400mAh大电池，120W快充。",
      ja: "ゲーミングコスパ王、6400mAh大容量、120W急速。",
      en: "Gaming value king, 6400mAh battery, 120W charging."
    }
  },
  {
    id: "iqoo-z9-turbo",
    brand: "Vivo",
    model: "iQOO Z9 Turbo",
    price_cny: 1799,
    release: "2024-04",
    screen_in: 6.78,
    battery_mah: 6000,
    chipset: "Snapdragon 8s Gen 3",
    camera_mp: 50,
    categories: ["budget", "gaming"],
    scores: { gaming: 4, camera: 3, battery: 5, business: 3, daily: 4, foldable: 0 },
    official_url: "https://www.vivo.com.cn/",
    summary: {
      zh: "千元档性能王，6000mAh长续航。",
      ja: "1000元台の性能王、6000mAh長時間。",
      en: "Budget performance king, 6000mAh battery."
    }
  },
  {
    id: "vivo-s19-pro",
    brand: "Vivo",
    model: "vivo S19 Pro",
    price_cny: 2999,
    release: "2024-07",
    screen_in: 6.78,
    battery_mah: 5500,
    chipset: "MediaTek Dimensity 9200+",
    camera_mp: 50,
    categories: ["mid-range", "camera"],
    scores: { gaming: 4, camera: 4, battery: 4, business: 3, daily: 5, foldable: 0 },
    official_url: "https://www.vivo.com.cn/",
    summary: {
      zh: "人像拍摄专家，轻薄机身，柔光环。",
      ja: "ポートレート専門、薄型軽量、ソフトライトリング。",
      en: "Portrait specialist, slim body, soft-light ring."
    }
  },

  // ============ OPPO ============
  {
    id: "oppo-find-x8-ultra",
    brand: "OPPO",
    model: "OPPO Find X8 Ultra",
    price_cny: 6499,
    release: "2025-04",
    screen_in: 6.82,
    battery_mah: 6100,
    chipset: "Snapdragon 8 Elite",
    camera_mp: 50,
    categories: ["flagship", "camera"],
    scores: { gaming: 5, camera: 5, battery: 5, business: 5, daily: 5, foldable: 0 },
    official_url: "https://www.oppo.com/cn/",
    summary: {
      zh: "哈苏六摄，1英寸主摄，超大底双潜望。",
      ja: "HASSELBLAD六眼、1インチメイン、大型デュアル潜望。",
      en: "Hasselblad six-lens, 1-inch main, dual periscope."
    }
  },
  {
    id: "oppo-find-x8-pro",
    brand: "OPPO",
    model: "OPPO Find X8 Pro",
    price_cny: 6099,
    release: "2024-10",
    screen_in: 6.78,
    battery_mah: 5910,
    chipset: "MediaTek Dimensity 9400",
    camera_mp: 50,
    categories: ["flagship", "camera"],
    scores: { gaming: 4, camera: 5, battery: 5, business: 5, daily: 5, foldable: 0 },
    official_url: "https://www.oppo.com/cn/smartphones/series-find-x/find-x8-pro/",
    summary: {
      zh: "哈苏四摄，双潜望，独立快门键，AI影像全能。",
      ja: "HASSELBLAD四眼、デュアル潜望、独立シャッター、AI撮影。",
      en: "Hasselblad quad, dual periscope, shutter key, AI imaging."
    }
  },
  {
    id: "oppo-find-x8",
    brand: "OPPO",
    model: "OPPO Find X8",
    price_cny: 4299,
    release: "2024-10",
    screen_in: 6.59,
    battery_mah: 5630,
    chipset: "MediaTek Dimensity 9400",
    camera_mp: 50,
    categories: ["flagship", "camera"],
    scores: { gaming: 4, camera: 4, battery: 4, business: 4, daily: 5, foldable: 0 },
    official_url: "https://www.oppo.com/cn/",
    summary: {
      zh: "哈苏三摄小屏旗舰，轻薄设计。",
      ja: "HASSELBLAD三眼の小型旗艦、薄型軽量デザイン。",
      en: "Hasselblad triple-cam compact flagship, slim design."
    }
  },
  {
    id: "oppo-find-x7-ultra",
    brand: "OPPO",
    model: "OPPO Find X7 Ultra",
    price_cny: 5999,
    release: "2024-01",
    screen_in: 6.82,
    battery_mah: 5000,
    chipset: "Snapdragon 8 Gen 3",
    camera_mp: 50,
    categories: ["camera", "flagship"],
    scores: { gaming: 5, camera: 5, battery: 4, business: 5, daily: 5, foldable: 0 },
    official_url: "https://www.oppo.com/cn/",
    summary: {
      zh: "双潜望哈苏影像，1英寸主摄。",
      ja: "デュアル潜望HASSELBLAD映像、1インチメイン。",
      en: "Dual periscope Hasselblad imaging, 1-inch main."
    }
  },
  {
    id: "oppo-find-n5",
    brand: "OPPO",
    model: "OPPO Find N5",
    price_cny: 9999,
    release: "2025-02",
    screen_in: 8.12,
    battery_mah: 5600,
    chipset: "Snapdragon 8 Elite",
    camera_mp: 50,
    categories: ["foldable", "flagship", "business"],
    scores: { gaming: 4, camera: 4, battery: 4, business: 5, daily: 4, foldable: 5 },
    official_url: "https://www.oppo.com/cn/",
    summary: {
      zh: "全球最薄折叠屏，展开8.12英寸，哈苏影像。",
      ja: "世界最薄折りたたみ、展開8.12インチ、HASSELBLAD。",
      en: "World's thinnest foldable, 8.12\" unfolded, Hasselblad."
    }
  },
  {
    id: "oppo-reno13-pro",
    brand: "OPPO",
    model: "OPPO Reno 13 Pro",
    price_cny: 3499,
    release: "2024-11",
    screen_in: 6.83,
    battery_mah: 5800,
    chipset: "MediaTek Dimensity 8350",
    camera_mp: 50,
    categories: ["mid-range", "camera"],
    scores: { gaming: 3, camera: 4, battery: 4, business: 4, daily: 5, foldable: 0 },
    official_url: "https://www.oppo.com/cn/",
    summary: {
      zh: "人像潜望长焦，IP69防水，时尚轻薄。",
      ja: "ポートレート潜望、IP69防水、ファッショナブル薄型。",
      en: "Portrait periscope, IP69, slim & stylish."
    }
  },
  {
    id: "oppo-a5-pro",
    brand: "OPPO",
    model: "OPPO A5 Pro",
    price_cny: 1599,
    release: "2024-10",
    screen_in: 6.67,
    battery_mah: 5800,
    chipset: "MediaTek Dimensity 6300",
    camera_mp: 50,
    categories: ["budget"],
    scores: { gaming: 2, camera: 3, battery: 5, business: 3, daily: 4, foldable: 0 },
    official_url: "https://www.oppo.com/cn/",
    summary: {
      zh: "硬核抗摔耐用，千元长续航神机。",
      ja: "タフネス耐衝撃、1000元台の長時間神機。",
      en: "Rugged & durable, budget long-life champ."
    }
  },

  // ============ OnePlus ============
  {
    id: "oneplus-13",
    brand: "OnePlus",
    model: "OnePlus 13",
    price_cny: 4499,
    release: "2024-10",
    screen_in: 6.82,
    battery_mah: 6000,
    chipset: "Snapdragon 8 Elite",
    camera_mp: 50,
    categories: ["flagship", "gaming"],
    scores: { gaming: 5, camera: 4, battery: 5, business: 4, daily: 5, foldable: 0 },
    official_url: "https://www.oneplus.com/cn/oneplus-13",
    summary: {
      zh: "2K东方屏，哈苏三摄，100W快充+50W无线。",
      ja: "2K東方、HASSELBLAD三眼、100W有線+50W無線。",
      en: "2K Oriental display, Hasselblad triple, 100W + 50W wireless."
    }
  },
  {
    id: "oneplus-12",
    brand: "OnePlus",
    model: "OnePlus 12",
    price_cny: 4299,
    release: "2024-01",
    screen_in: 6.82,
    battery_mah: 5400,
    chipset: "Snapdragon 8 Gen 3",
    camera_mp: 50,
    categories: ["flagship"],
    scores: { gaming: 5, camera: 4, battery: 4, business: 4, daily: 5, foldable: 0 },
    official_url: "https://www.oneplus.com/cn/",
    summary: {
      zh: "2K+哈苏三摄+100W，骁龙8 Gen 3全面旗舰。",
      ja: "2K+HASSELBLAD+100W、SD 8 Gen 3フル旗艦。",
      en: "2K + Hasselblad + 100W, SD 8 Gen 3 full flagship."
    }
  },
  {
    id: "oneplus-ace-5-pro",
    brand: "OnePlus",
    model: "OnePlus Ace 5 Pro",
    price_cny: 3299,
    release: "2024-12",
    screen_in: 6.78,
    battery_mah: 6100,
    chipset: "Snapdragon 8 Elite",
    camera_mp: 50,
    categories: ["gaming", "mid-range"],
    scores: { gaming: 5, camera: 3, battery: 5, business: 3, daily: 5, foldable: 0 },
    official_url: "https://www.oneplus.com/cn",
    summary: {
      zh: "电竞调校旗舰，王者/原神120fps拉满。",
      ja: "ゲーミングチューニング旗艦、王者/原神120fps余裕。",
      en: "Esports-tuned flagship, smooth 120fps in Honor of Kings/Genshin."
    }
  },
  {
    id: "oneplus-ace-3-pro",
    brand: "OnePlus",
    model: "OnePlus Ace 3 Pro",
    price_cny: 3199,
    release: "2024-06",
    screen_in: 6.78,
    battery_mah: 6100,
    chipset: "Snapdragon 8 Gen 3",
    camera_mp: 50,
    categories: ["gaming", "mid-range"],
    scores: { gaming: 5, camera: 3, battery: 5, business: 3, daily: 5, foldable: 0 },
    official_url: "https://www.oneplus.com/cn",
    summary: {
      zh: "骁龙8 Gen 3+6100mAh，游戏续航兼顾。",
      ja: "SD 8 Gen 3+6100mAh、ゲーム×電池両立。",
      en: "SD 8 Gen 3 + 6100mAh, gaming × battery combined."
    }
  },

  // ============ Huawei (Vmall) ============
  {
    id: "huawei-mate-70-rs",
    brand: "Huawei",
    model: "HUAWEI Mate 70 RS 非凡大师",
    price_cny: 11999,
    release: "2024-12",
    screen_in: 6.82,
    battery_mah: 5700,
    chipset: "Kirin 9020",
    camera_mp: 50,
    categories: ["flagship", "business", "camera"],
    scores: { gaming: 4, camera: 5, battery: 4, business: 5, daily: 5, foldable: 0 },
    official_url: "https://www.vmall.com/",
    summary: {
      zh: "非凡大师顶配，红枫影像旗舰，鸿蒙NEXT。",
      ja: "非凡大師最上位、紅楓映像旗艦、HarmonyOS NEXT。",
      en: "Ultimate edition, Red Maple imaging, HarmonyOS NEXT."
    }
  },
  {
    id: "huawei-mate-70-pro-plus",
    brand: "Huawei",
    model: "HUAWEI Mate 70 Pro+",
    price_cny: 8499,
    release: "2024-11",
    screen_in: 6.8,
    battery_mah: 5500,
    chipset: "Kirin 9020",
    camera_mp: 50,
    categories: ["flagship", "business", "camera"],
    scores: { gaming: 4, camera: 5, battery: 4, business: 5, daily: 5, foldable: 0 },
    official_url: "https://www.vmall.com/",
    summary: {
      zh: "商务旗舰顶配，长焦双摄，卫星通信。",
      ja: "ビジネス旗艦上位、望遠デュアル、衛星通信。",
      en: "Top business flagship, dual tele, satellite comm."
    }
  },
  {
    id: "huawei-mate-70-pro",
    brand: "Huawei",
    model: "HUAWEI Mate 70 Pro",
    price_cny: 6499,
    release: "2024-11",
    screen_in: 6.8,
    battery_mah: 5500,
    chipset: "Kirin 9020",
    camera_mp: 50,
    categories: ["flagship", "business", "camera"],
    scores: { gaming: 4, camera: 5, battery: 4, business: 5, daily: 5, foldable: 0 },
    official_url: "https://www.vmall.com/",
    summary: {
      zh: "鸿蒙NEXT首发，红枫原色相机，商务旗舰。",
      ja: "HarmonyOS NEXT初搭載、紅楓原色、ビジネス旗艦。",
      en: "HarmonyOS NEXT debut, Red Maple color, business flagship."
    }
  },
  {
    id: "huawei-mate-70",
    brand: "Huawei",
    model: "HUAWEI Mate 70",
    price_cny: 5499,
    release: "2024-11",
    screen_in: 6.7,
    battery_mah: 5300,
    chipset: "Kirin 9020",
    camera_mp: 50,
    categories: ["flagship", "business"],
    scores: { gaming: 3, camera: 4, battery: 4, business: 5, daily: 5, foldable: 0 },
    official_url: "https://www.vmall.com/",
    summary: {
      zh: "标准版Mate 70，商务必备鸿蒙NEXT。",
      ja: "標準版Mate 70、ビジネス必携HarmonyOS NEXT。",
      en: "Mate 70 standard, business-ready HarmonyOS NEXT."
    }
  },
  {
    id: "huawei-mate-xt",
    brand: "Huawei",
    model: "HUAWEI Mate XT 非凡大师",
    price_cny: 19999,
    release: "2024-09",
    screen_in: 10.2,
    battery_mah: 5600,
    chipset: "Kirin 9010",
    camera_mp: 50,
    categories: ["foldable", "flagship", "business"],
    scores: { gaming: 3, camera: 5, battery: 3, business: 5, daily: 3, foldable: 5 },
    official_url: "https://www.vmall.com/",
    summary: {
      zh: "全球首款三折叠，展开10.2英寸，奢华旗舰。",
      ja: "世界初の三つ折り、展開10.2インチ、ラグジュアリー。",
      en: "World's first tri-fold, 10.2\" unfolded, luxury flagship."
    }
  },
  {
    id: "huawei-mate-x6",
    brand: "Huawei",
    model: "HUAWEI Mate X6",
    price_cny: 12999,
    release: "2024-11",
    screen_in: 7.93,
    battery_mah: 5110,
    chipset: "Kirin 9020",
    camera_mp: 50,
    categories: ["foldable", "flagship", "business"],
    scores: { gaming: 3, camera: 5, battery: 4, business: 5, daily: 4, foldable: 5 },
    official_url: "https://www.vmall.com/",
    summary: {
      zh: "横向折叠旗舰，红枫影像，鸿蒙NEXT。",
      ja: "ブック型折りたたみ旗艦、紅楓映像、HarmonyOS NEXT。",
      en: "Book-style fold flagship, Red Maple imaging, HarmonyOS NEXT."
    }
  },
  {
    id: "huawei-pura-70-ultra",
    brand: "Huawei",
    model: "HUAWEI Pura 70 Ultra",
    price_cny: 9999,
    release: "2024-04",
    screen_in: 6.8,
    battery_mah: 5200,
    chipset: "Kirin 9010",
    camera_mp: 50,
    categories: ["flagship", "camera"],
    scores: { gaming: 3, camera: 5, battery: 4, business: 5, daily: 4, foldable: 0 },
    official_url: "https://www.vmall.com/",
    summary: {
      zh: "伸缩式主摄，1英寸超感光，影像美学。",
      ja: "伸縮式メイン、1インチセンサー、映像美学。",
      en: "Retractable main cam, 1-inch sensor, imaging aesthetics."
    }
  },
  {
    id: "huawei-pura-70-pro",
    brand: "Huawei",
    model: "HUAWEI Pura 70 Pro",
    price_cny: 6499,
    release: "2024-04",
    screen_in: 6.8,
    battery_mah: 5050,
    chipset: "Kirin 9010",
    camera_mp: 50,
    categories: ["camera", "flagship"],
    scores: { gaming: 3, camera: 5, battery: 4, business: 5, daily: 4, foldable: 0 },
    official_url: "https://www.vmall.com/",
    summary: {
      zh: "超聚光XMAGE主摄，人像利器。",
      ja: "超集光XMAGEメイン、ポートレート向け。",
      en: "Ultra-lit XMAGE main, portrait powerhouse."
    }
  },
  {
    id: "huawei-nova-13-pro",
    brand: "Huawei",
    model: "HUAWEI nova 13 Pro",
    price_cny: 3499,
    release: "2024-10",
    screen_in: 6.76,
    battery_mah: 5000,
    chipset: "Kirin 8000",
    camera_mp: 50,
    categories: ["mid-range", "camera"],
    scores: { gaming: 3, camera: 4, battery: 4, business: 4, daily: 5, foldable: 0 },
    official_url: "https://www.vmall.com/",
    summary: {
      zh: "前后双人像，时尚潮流中端。",
      ja: "前後デュアルポートレート、ファッションミドル。",
      en: "Dual portrait cams, stylish mid-range."
    }
  },

  // ============ Realme ============
  {
    id: "realme-gt7-pro",
    brand: "Realme",
    model: "Realme GT 7 Pro",
    price_cny: 3599,
    release: "2024-11",
    screen_in: 6.78,
    battery_mah: 6500,
    chipset: "Snapdragon 8 Elite",
    camera_mp: 50,
    categories: ["gaming", "flagship", "budget"],
    scores: { gaming: 5, camera: 4, battery: 5, business: 3, daily: 5, foldable: 0 },
    official_url: "https://www.realme.com/cn/realme-gt7-pro",
    summary: {
      zh: "骁龙8 Elite+6500mAh，性价比旗舰标杆。",
      ja: "SD 8 Elite+6500mAh、コスパ旗艦の指標。",
      en: "SD 8 Elite + 6500mAh, price-performance benchmark."
    }
  },
  {
    id: "realme-neo7",
    brand: "Realme",
    model: "Realme Neo 7",
    price_cny: 2099,
    release: "2024-12",
    screen_in: 6.78,
    battery_mah: 7000,
    chipset: "MediaTek Dimensity 9300+",
    camera_mp: 50,
    categories: ["gaming", "budget"],
    scores: { gaming: 5, camera: 3, battery: 5, business: 3, daily: 5, foldable: 0 },
    official_url: "https://www.realme.com/cn/",
    summary: {
      zh: "7000mAh超大电池，天玑9300+，续航怪兽。",
      ja: "7000mAh超大容量、Dimensity 9300+、電池モンスター。",
      en: "7000mAh mega battery, Dimensity 9300+, endurance beast."
    }
  },
  {
    id: "realme-gt-neo6-se",
    brand: "Realme",
    model: "Realme GT Neo 6 SE",
    price_cny: 1799,
    release: "2024-05",
    screen_in: 6.78,
    battery_mah: 5500,
    chipset: "Snapdragon 7+ Gen 3",
    camera_mp: 50,
    categories: ["budget", "gaming"],
    scores: { gaming: 4, camera: 3, battery: 4, business: 3, daily: 4, foldable: 0 },
    official_url: "https://www.realme.com/cn/",
    summary: {
      zh: "千元亮度王，6000尼特峰值。",
      ja: "1000元輝度王、ピーク6000nit。",
      en: "Budget brightness king, 6000-nit peak."
    }
  },
  {
    id: "realme-13-pro-plus",
    brand: "Realme",
    model: "Realme 13 Pro+",
    price_cny: 1999,
    release: "2024-08",
    screen_in: 6.7,
    battery_mah: 5200,
    chipset: "Snapdragon 7s Gen 2",
    camera_mp: 50,
    categories: ["budget", "camera"],
    scores: { gaming: 3, camera: 4, battery: 4, business: 3, daily: 4, foldable: 0 },
    official_url: "https://www.realme.com/cn/",
    summary: {
      zh: "潜望长焦进入千元价位。",
      ja: "潜望望遠が1000元台に。",
      en: "Periscope tele at budget price."
    }
  },

  // ============ Xiaomi ============
  {
    id: "xiaomi-15-ultra",
    brand: "Xiaomi",
    model: "Xiaomi 15 Ultra",
    price_cny: 6499,
    release: "2025-02",
    screen_in: 6.73,
    battery_mah: 6000,
    chipset: "Snapdragon 8 Elite",
    camera_mp: 50,
    categories: ["flagship", "camera"],
    scores: { gaming: 5, camera: 5, battery: 5, business: 5, daily: 5, foldable: 0 },
    official_url: "https://www.mi.com/",
    summary: {
      zh: "徕卡光学四摄，1英寸主摄，专业影像旗舰。",
      ja: "Leica光学四眼、1インチメイン、プロ映像旗艦。",
      en: "Leica optical quad, 1-inch main, pro imaging flagship."
    }
  },
  {
    id: "xiaomi-15-pro",
    brand: "Xiaomi",
    model: "Xiaomi 15 Pro",
    price_cny: 5299,
    release: "2024-10",
    screen_in: 6.73,
    battery_mah: 6100,
    chipset: "Snapdragon 8 Elite",
    camera_mp: 50,
    categories: ["flagship", "camera"],
    scores: { gaming: 5, camera: 5, battery: 5, business: 4, daily: 5, foldable: 0 },
    official_url: "https://www.mi.com/",
    summary: {
      zh: "徕卡长焦升级，6100mAh大电池，全能旗舰。",
      ja: "Leica望遠UP、6100mAh、万能旗艦。",
      en: "Leica telephoto upgrade, 6100mAh, all-round flagship."
    }
  },
  {
    id: "xiaomi-15",
    brand: "Xiaomi",
    model: "Xiaomi 15",
    price_cny: 4499,
    release: "2024-10",
    screen_in: 6.36,
    battery_mah: 5400,
    chipset: "Snapdragon 8 Elite",
    camera_mp: 50,
    categories: ["flagship", "compact"],
    scores: { gaming: 5, camera: 4, battery: 4, business: 4, daily: 5, foldable: 0 },
    official_url: "https://www.mi.com/",
    summary: {
      zh: "小屏旗舰，徕卡三摄，单手畅享。",
      ja: "小型旗艦、Leica三眼、片手で快適。",
      en: "Compact flagship, Leica triple cam, one-hand use."
    }
  },
  {
    id: "xiaomi-14-ultra",
    brand: "Xiaomi",
    model: "Xiaomi 14 Ultra",
    price_cny: 5999,
    release: "2024-02",
    screen_in: 6.73,
    battery_mah: 5300,
    chipset: "Snapdragon 8 Gen 3",
    camera_mp: 50,
    categories: ["camera", "flagship"],
    scores: { gaming: 5, camera: 5, battery: 4, business: 4, daily: 4, foldable: 0 },
    official_url: "https://www.mi.com/",
    summary: {
      zh: "徕卡四摄+可变光圈，经典影像旗舰。",
      ja: "Leica四眼+可変絞り、定番映像旗艦。",
      en: "Leica quad + variable aperture, classic imaging flagship."
    }
  },
  {
    id: "redmi-k80-pro",
    brand: "Xiaomi",
    model: "Redmi K80 Pro",
    price_cny: 3299,
    release: "2024-11",
    screen_in: 6.67,
    battery_mah: 6000,
    chipset: "Snapdragon 8 Elite",
    camera_mp: 50,
    categories: ["gaming", "flagship", "budget"],
    scores: { gaming: 5, camera: 4, battery: 5, business: 3, daily: 5, foldable: 0 },
    official_url: "https://www.mi.com/",
    summary: {
      zh: "骁龙8 Elite+2K屏+120W快充，性价比之王。",
      ja: "SD 8 Elite+2K+120W、コスパ王者。",
      en: "SD 8 Elite + 2K + 120W, value king."
    }
  },
  {
    id: "redmi-k80",
    brand: "Xiaomi",
    model: "Redmi K80",
    price_cny: 2499,
    release: "2024-11",
    screen_in: 6.67,
    battery_mah: 6550,
    chipset: "Snapdragon 8 Gen 3",
    camera_mp: 50,
    categories: ["gaming", "mid-range", "budget"],
    scores: { gaming: 5, camera: 3, battery: 5, business: 3, daily: 5, foldable: 0 },
    official_url: "https://www.mi.com/",
    summary: {
      zh: "2500元档性能续航双王，6550mAh。",
      ja: "2500元級性能×電池二冠、6550mAh。",
      en: "2500 CNY dual-king (perf & battery), 6550mAh."
    }
  },
  {
    id: "redmi-turbo-4",
    brand: "Xiaomi",
    model: "Redmi Turbo 4",
    price_cny: 1999,
    release: "2025-01",
    screen_in: 6.67,
    battery_mah: 6550,
    chipset: "MediaTek Dimensity 8400",
    camera_mp: 50,
    categories: ["budget", "gaming"],
    scores: { gaming: 4, camera: 3, battery: 5, business: 3, daily: 5, foldable: 0 },
    official_url: "https://www.mi.com/",
    summary: {
      zh: "天玑8400大电池，千元性能新选择。",
      ja: "Dimensity 8400大容量、1000元台の新選択。",
      en: "Dimensity 8400 + big battery, new budget choice."
    }
  },
  {
    id: "redmi-note-14-pro-plus",
    brand: "Xiaomi",
    model: "Redmi Note 14 Pro+",
    price_cny: 1999,
    release: "2024-09",
    screen_in: 6.67,
    battery_mah: 6200,
    chipset: "Snapdragon 7s Gen 3",
    camera_mp: 200,
    categories: ["budget", "camera"],
    scores: { gaming: 3, camera: 4, battery: 5, business: 3, daily: 4, foldable: 0 },
    official_url: "https://www.mi.com/",
    summary: {
      zh: "200MP主摄+IP68，千元价位全能。",
      ja: "200MPメイン+IP68、1000元台の万能機。",
      en: "200MP main + IP68, budget all-rounder."
    }
  },
  {
    id: "xiaomi-mix-fold-4",
    brand: "Xiaomi",
    model: "Xiaomi MIX Fold 4",
    price_cny: 8999,
    release: "2024-07",
    screen_in: 7.98,
    battery_mah: 5100,
    chipset: "Snapdragon 8 Gen 3",
    camera_mp: 50,
    categories: ["foldable", "flagship", "business"],
    scores: { gaming: 4, camera: 4, battery: 4, business: 5, daily: 4, foldable: 5 },
    official_url: "https://www.mi.com/",
    summary: {
      zh: "徕卡四摄横向折叠，商务大屏旗舰。",
      ja: "Leica四眼ブック型、ビジネス大画面旗艦。",
      en: "Leica quad book-style fold, business big-screen flagship."
    }
  },
  {
    id: "xiaomi-mix-flip-2",
    brand: "Xiaomi",
    model: "Xiaomi MIX Flip 2",
    price_cny: 6999,
    release: "2025-03",
    screen_in: 6.86,
    battery_mah: 4800,
    chipset: "Snapdragon 8 Elite",
    camera_mp: 50,
    categories: ["foldable", "flagship"],
    scores: { gaming: 4, camera: 4, battery: 3, business: 4, daily: 4, foldable: 5 },
    official_url: "https://www.mi.com/",
    summary: {
      zh: "超大外屏翻盖折叠，徕卡双摄。",
      ja: "超大型外画面クラムシェル、Leicaデュアル。",
      en: "Large cover screen clamshell, Leica dual cam."
    }
  },

  // ============ Honor ============
  {
    id: "honor-magic-7-rsr",
    brand: "Honor",
    model: "HONOR Magic 7 RSR Porsche",
    price_cny: 9999,
    release: "2025-01",
    screen_in: 6.8,
    battery_mah: 5850,
    chipset: "Snapdragon 8 Elite",
    camera_mp: 200,
    categories: ["flagship", "camera", "business"],
    scores: { gaming: 5, camera: 5, battery: 5, business: 5, daily: 5, foldable: 0 },
    official_url: "https://www.honor.com/cn/",
    summary: {
      zh: "保时捷设计，200MP长焦，奢华顶配。",
      ja: "ポルシェデザイン、200MP望遠、ラグジュアリー最上位。",
      en: "Porsche Design, 200MP telephoto, luxury top-tier."
    }
  },
  {
    id: "honor-magic-7-pro",
    brand: "Honor",
    model: "HONOR Magic 7 Pro",
    price_cny: 5699,
    release: "2024-10",
    screen_in: 6.8,
    battery_mah: 5850,
    chipset: "Snapdragon 8 Elite",
    camera_mp: 50,
    categories: ["flagship", "camera", "business"],
    scores: { gaming: 4, camera: 5, battery: 5, business: 5, daily: 5, foldable: 0 },
    official_url: "https://www.honor.com/cn/",
    summary: {
      zh: "鹰眼相机长焦，AI通话翻译，全场景旗舰。",
      ja: "鷹眼望遠、AI通話翻訳、オールシーン旗艦。",
      en: "Eagle Eye telephoto, AI call translation, all-scene flagship."
    }
  },
  {
    id: "honor-magic-7",
    brand: "Honor",
    model: "HONOR Magic 7",
    price_cny: 4499,
    release: "2024-10",
    screen_in: 6.78,
    battery_mah: 5850,
    chipset: "Snapdragon 8 Elite",
    camera_mp: 50,
    categories: ["flagship"],
    scores: { gaming: 4, camera: 4, battery: 5, business: 4, daily: 5, foldable: 0 },
    official_url: "https://www.honor.com/cn/",
    summary: {
      zh: "标准版Magic 7，AI旗舰。",
      ja: "標準版Magic 7、AI旗艦。",
      en: "Magic 7 standard, AI flagship."
    }
  },
  {
    id: "honor-magic-v3",
    brand: "Honor",
    model: "HONOR Magic V3",
    price_cny: 8999,
    release: "2024-07",
    screen_in: 7.92,
    battery_mah: 5150,
    chipset: "Snapdragon 8 Gen 3",
    camera_mp: 50,
    categories: ["foldable", "flagship", "business"],
    scores: { gaming: 4, camera: 4, battery: 4, business: 5, daily: 4, foldable: 5 },
    official_url: "https://www.honor.com/cn/",
    summary: {
      zh: "最薄横向折叠屏，商务旗舰，7.92英寸大屏。",
      ja: "最薄ブック型、ビジネス旗艦、7.92インチ。",
      en: "Thinnest book-fold, business flagship, 7.92\" screen."
    }
  },
  {
    id: "honor-magic-v-flip",
    brand: "Honor",
    model: "HONOR Magic V Flip",
    price_cny: 6699,
    release: "2024-07",
    screen_in: 6.8,
    battery_mah: 4800,
    chipset: "Snapdragon 8 Gen 3",
    camera_mp: 50,
    categories: ["foldable", "flagship"],
    scores: { gaming: 4, camera: 4, battery: 3, business: 4, daily: 4, foldable: 5 },
    official_url: "https://www.honor.com/cn/",
    summary: {
      zh: "大外屏翻盖折叠，时尚潮流之选。",
      ja: "大型外画面クラムシェル、ファッション派。",
      en: "Large cover screen clamshell, fashion pick."
    }
  },
  {
    id: "honor-200-pro",
    brand: "Honor",
    model: "HONOR 200 Pro",
    price_cny: 3499,
    release: "2024-05",
    screen_in: 6.78,
    battery_mah: 5200,
    chipset: "Snapdragon 8s Gen 3",
    camera_mp: 50,
    categories: ["mid-range", "camera"],
    scores: { gaming: 4, camera: 4, battery: 4, business: 4, daily: 5, foldable: 0 },
    official_url: "https://www.honor.com/cn/",
    summary: {
      zh: "雅顾大师人像，轻薄中端。",
      ja: "Studio Harcourt大師ポートレート、薄型ミドル。",
      en: "Studio Harcourt portraits, slim mid-ranger."
    }
  },
  {
    id: "honor-x60-pro",
    brand: "Honor",
    model: "HONOR X60 Pro",
    price_cny: 1799,
    release: "2024-11",
    screen_in: 6.78,
    battery_mah: 6300,
    chipset: "MediaTek Dimensity 8300-Ultra",
    camera_mp: 108,
    categories: ["budget"],
    scores: { gaming: 3, camera: 3, battery: 5, business: 3, daily: 4, foldable: 0 },
    official_url: "https://www.honor.com/cn/",
    summary: {
      zh: "千元抗摔，6300mAh超长续航。",
      ja: "1000元耐衝撃、6300mAh超長時間。",
      en: "Budget tough phone, 6300mAh mega battery."
    }
  }
];

window.BRAND_COLORS = {
  "Vivo": "#415fff",
  "OPPO": "#1b7c1b",
  "OnePlus": "#eb0028",
  "Huawei": "#c8102e",
  "Realme": "#ffc915",
  "Xiaomi": "#ff6900",
  "Honor": "#00a3e0"
};

window.BRAND_SITES = {
  "Vivo": "https://www.vivo.com.cn/",
  "OPPO": "https://www.oppo.com/cn/",
  "OnePlus": "https://www.oneplus.com/cn",
  "Huawei": "https://www.vmall.com/",
  "Realme": "https://www.realme.com/cn/",
  "Xiaomi": "https://www.mi.com/index.html",
  "Honor": "https://www.honor.com/cn/"
};

window.DATA_UPDATED = "2026-04-21";
