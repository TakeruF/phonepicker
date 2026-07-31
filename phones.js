// China-market device snapshot, refreshed 2026-08-01.
// price_cny is approximate launch MSRP. AnTuTu figures below are SoC-level
// reference estimates: cooling, memory, firmware and benchmark builds vary.

const makePhone = ([
  id, brand, model, price_cny, release, screen_in, battery_mah, chipset,
  camera_mp, categories, ratings, official_url, summary
]) => ({
  id, brand, model, price_cny, release, screen_in, battery_mah, chipset,
  camera_mp, categories,
  scores: {
    gaming: ratings[0], camera: ratings[1], battery: ratings[2],
    business: ratings[3], daily: ratings[4], foldable: ratings[5]
  },
  official_url,
  summary
});

window.PHONES = [
  // vivo / iQOO
  makePhone(["vivo-x300-ultra", "Vivo", "vivo X300 Ultra", 6999, "2026-03", 6.82, 7000, "Snapdragon 8 Elite Gen 5", 200, ["flagship", "camera"], [5,5,5,4,5,0], "https://m.vivo.com.cn/vivo/param/x300ultra", { zh:"双2亿影像旗舰，兼顾超长焦与顶级性能。", ja:"デュアル2億画素を核にした、撮影性能最優先の最上位機。", en:"Dual-200MP imaging flagship with top-tier performance." }]),
  makePhone(["vivo-x300s", "Vivo", "vivo X300s", 4999, "2026-03", 6.78, 6500, "MediaTek Dimensity 9500+", 200, ["flagship", "camera"], [5,5,5,4,5,0], "https://m.vivo.com.cn/vivo/param/x300s", { zh:"天玑9500+直屏旗舰，长焦与续航均衡。", ja:"Dimensity 9500+搭載。望遠・電池・性能のバランス型。", en:"Dimensity 9500+ flagship balancing telephoto and endurance." }]),
  makePhone(["vivo-x300-pro", "Vivo", "vivo X300 Pro", 5599, "2025-10", 6.78, 6510, "MediaTek Dimensity 9500", 200, ["flagship", "camera"], [5,5,5,4,5,0], "https://m.vivo.com.cn/vivo/param/x300pro", { zh:"蔡司2亿长焦，适合演唱会与人像拍摄。", ja:"ZEISS 2億画素望遠で、ライブや人物撮影に強い。", en:"ZEISS 200MP telephoto tuned for concerts and portraits." }]),
  makePhone(["vivo-x300", "Vivo", "vivo X300", 4399, "2025-10", 6.31, 6040, "MediaTek Dimensity 9500", 200, ["flagship", "camera"], [5,5,4,4,5,0], "https://www.vivo.com.cn/vivo/x300/", { zh:"小直屏影像旗舰，轻巧机身也有2亿长焦。", ja:"コンパクトな直画面に2億画素望遠を載せた旗艦機。", en:"Compact flat-screen flagship with a 200MP telephoto." }]),
  makePhone(["iqoo-15-ultra", "Vivo", "iQOO 15 Ultra", 6199, "2026-02", 6.85, 7400, "Snapdragon 8 Elite Gen 5", 50, ["flagship", "gaming"], [5,3,5,3,5,0], "https://m.vivo.com.cn/vivo/param/iqoo15ultra", { zh:"主动散热电竞旗舰，7400mAh与高帧游戏取向。", ja:"アクティブ冷却と7400mAhを備える本格ゲーミング旗艦。", en:"Active-cooled gaming flagship with a 7400mAh battery." }]),
  makePhone(["iqoo-15", "Vivo", "iQOO 15", 4199, "2025-10", 6.85, 7000, "Snapdragon 8 Elite Gen 5", 50, ["flagship", "gaming"], [5,3,5,3,5,0], "https://www.vivo.com.cn/vivo/iqoo15/", { zh:"2K直屏性能旗舰，兼顾大电池与高帧游戏。", ja:"2K直画面・大容量電池の高性能ゲーミング機。", en:"2K flat-screen performance flagship built for high frame rates." }]),
  makePhone(["vivo-s50-pro-mini", "Vivo", "vivo S50 Pro mini", 3699, "2025-12", 6.31, 6500, "Snapdragon 8 Gen 5", 50, ["camera", "compact"], [5,4,5,4,5,0], "https://m.vivo.com.cn/vivo/param/s50promini", { zh:"小屏人像旗舰，轻巧尺寸兼顾高性能。", ja:"小型ボディで人物撮影と高性能を両立。", en:"Compact portrait phone combining portability and flagship speed." }]),

  // OPPO
  makePhone(["oppo-find-x9-ultra", "OPPO", "OPPO Find X9 Ultra", 6999, "2026-03", 6.82, 7050, "Snapdragon 8 Elite Gen 5", 200, ["flagship", "camera"], [5,5,5,5,5,0], "https://www.oppo.com/cn/smartphones/series-find-x/find-x9-ultra/", { zh:"双2亿哈苏影像旗舰，覆盖主摄与长焦。", ja:"デュアル2億画素のHASSELBLAD最上位カメラ機。", en:"Dual-200MP Hasselblad flagship covering wide and telephoto." }]),
  makePhone(["oppo-find-x9s-pro", "OPPO", "OPPO Find X9s Pro", 5499, "2026-06", 6.78, 7500, "MediaTek Dimensity 9500+", 200, ["flagship", "camera"], [5,5,5,5,5,0], "https://www.oppo.com/cn/smartphones/series-find-x/find-x9s-pro/", { zh:"天玑9500+与2亿长焦，续航向全能旗舰。", ja:"Dimensity 9500+、2億画素望遠、大容量電池の万能機。", en:"Dimensity 9500+, 200MP telephoto and long flagship endurance." }]),
  makePhone(["oppo-find-x9-pro", "OPPO", "OPPO Find X9 Pro", 5299, "2025-10", 6.78, 7500, "MediaTek Dimensity 9500", 200, ["flagship", "camera"], [5,5,5,5,5,0], "https://www.oppo.com/cn/smartphones/series-find-x/find-x9-pro/", { zh:"哈苏2亿长焦，7500mAh大电池的全能旗舰。", ja:"HASSELBLAD 2億画素望遠と7500mAhの万能旗艦。", en:"Hasselblad 200MP telephoto flagship with a 7500mAh battery." }]),
  makePhone(["oppo-find-x9", "OPPO", "OPPO Find X9", 4399, "2025-10", 6.59, 7025, "MediaTek Dimensity 9500", 50, ["flagship", "camera"], [5,4,5,5,5,0], "https://www.oppo.com/cn/smartphones/series-find-x/find-x9/", { zh:"尺寸适中的哈苏旗舰，性能和续航没有短板。", ja:"扱いやすいサイズで性能・撮影・電池を揃えた旗艦機。", en:"Manageable Hasselblad flagship with balanced speed and battery." }]),
  makePhone(["oppo-find-n6", "OPPO", "OPPO Find N6", 9999, "2026-03", 8.12, 6000, "Snapdragon 8 Elite Gen 5", 200, ["flagship", "foldable", "business"], [5,5,5,5,5,5], "https://www.oppo.com/cn/smartphones/series-find-n/find-n6/", { zh:"轻薄大折叠，2亿影像与6000mAh兼顾办公。", ja:"薄型大画面折りたたみ。2億画素と6000mAhで仕事にも強い。", en:"Slim book-style foldable with 200MP imaging and 6000mAh." }]),
  makePhone(["oppo-reno16-pro", "OPPO", "OPPO Reno16 Pro", 3699, "2026-05", 6.78, 6200, "MediaTek Dimensity 9500s", 200, ["camera", "mid-range"], [5,5,4,4,5,0], "https://www.oppo.com/cn/smartphones/series-reno/reno16-pro/", { zh:"2亿人像主摄，性能跨入旗舰区间的轻薄机。", ja:"2億画素ポートレートと旗艦級性能を備える薄型機。", en:"Slim portrait phone with a 200MP camera and flagship-class speed." }]),
  makePhone(["oppo-k15-pro", "OPPO", "OPPO K15 Pro", 2299, "2026-04", 6.59, 7500, "MediaTek Dimensity 8500 SUPER", 50, ["gaming", "mid-range", "budget"], [4,3,5,3,5,0], "https://www.oppo.com/cn/smartphones/series-k/k15-pro/", { zh:"天玑8500 SUPER、144Hz直屏与7500mAh。", ja:"Dimensity 8500 SUPER、144Hz直画面、7500mAhの高コスパ機。", en:"Dimensity 8500 SUPER value phone with 144Hz and 7500mAh." }]),

  // OnePlus
  makePhone(["oneplus-15", "OnePlus", "OnePlus 15", 3999, "2025-10", 6.78, 7300, "Snapdragon 8 Elite Gen 5", 50, ["flagship", "gaming"], [5,4,5,4,5,0], "https://www.oneplus.com/cn/15", { zh:"165Hz电竞屏与7300mAh，性能释放激进。", ja:"165Hzと7300mAhを備え、持続性能を重視。", en:"Aggressive sustained performance with 165Hz and 7300mAh." }]),
  makePhone(["oneplus-15t", "OnePlus", "OnePlus 15T", 3699, "2026-04", 6.32, 7000, "Snapdragon 8 Elite Gen 5", 50, ["flagship", "compact"], [5,4,5,4,5,0], "https://www.oneplus.com/cn/15t", { zh:"小屏满血旗舰，兼顾单手尺寸与大电池。", ja:"片手サイズと大容量電池を両立する小型フルスペック機。", en:"Compact full-power flagship with an unusually large battery." }]),
  makePhone(["oneplus-ace-6", "OnePlus", "OnePlus Ace 6", 2599, "2025-10", 6.83, 7800, "Snapdragon 8 Elite", 50, ["gaming", "high-end", "budget"], [5,3,5,3,5,0], "https://www.oneplus.com/cn/ace-6", { zh:"骁龙8至尊版下放，7800mAh性能性价比路线。", ja:"Snapdragon 8 Eliteと7800mAhを低価格帯へ投入。", en:"Snapdragon 8 Elite value model backed by a 7800mAh battery." }]),
  makePhone(["oneplus-turbo-6", "OnePlus", "OnePlus Turbo 6", 2299, "2026-01", 6.78, 9000, "Snapdragon 8s Gen 4", 50, ["gaming", "mid-range", "budget"], [5,3,5,3,5,0], "https://www.oneplus.com/cn/turbo-6", { zh:"第四代骁龙8s与9000mAh，重度续航游戏机。", ja:"Snapdragon 8s Gen 4と9000mAhの長時間ゲーミング機。", en:"Snapdragon 8s Gen 4 gaming phone with a massive 9000mAh battery." }]),
  makePhone(["oneplus-turbo-6x", "OnePlus", "OnePlus Turbo 6X", 1499, "2026-06", 6.72, 7000, "MediaTek Dimensity 7360 SUPER", 50, ["budget", "battery"], [3,3,5,3,4,0], "https://www.oneplus.com/cn/turbo-6x", { zh:"7000mAh入门长续航，适合日常与备用机。", ja:"7000mAhを備える日常・サブ用途向けの入門機。", en:"7000mAh entry phone for daily use and secondary-device duty." }]),
  makePhone(["oneplus-ace-6t", "OnePlus", "OnePlus Ace 6T", 2899, "2025-12", 6.83, 8300, "Snapdragon 8 Gen 5", 50, ["gaming", "high-end"], [5,3,5,3,5,0], "https://www.oneplus.com/cn/ace-6t", { zh:"第五代骁龙8与8300mAh，强调帧率和续航。", ja:"Snapdragon 8 Gen 5と8300mAhでゲーム性能を重視。", en:"Snapdragon 8 Gen 5 performance phone focused on frames and battery." }]),

  // Huawei
  makePhone(["huawei-pura90-pro-max", "Huawei", "Huawei Pura 90 Pro Max", 6499, "2026-05", 6.90, 6000, "Kirin 9030S", 200, ["flagship", "camera"], [3,5,5,5,5,0], "https://consumer.huawei.com/cn/phones/pura90-pro-max/", { zh:"2亿长焦影像旗舰，鸿蒙生态与卫星通信取向。", ja:"2億画素望遠、HarmonyOS連携、衛星通信を重視する撮影機。", en:"200MP telephoto flagship centered on HarmonyOS and satellite features." }]),
  makePhone(["huawei-pura90", "Huawei", "Huawei Pura 90", 4999, "2026-05", 6.70, 6500, "Kirin 9030", 50, ["camera", "business"], [3,5,5,5,5,0], "https://consumer.huawei.com/cn/phones/pura90/", { zh:"新一代鸿蒙影像旗舰，6500mAh兼顾日常续航。", ja:"新世代HarmonyOSカメラ機。6500mAhで日常性能も安定。", en:"Next-generation HarmonyOS camera flagship with 6500mAh." }]),
  makePhone(["huawei-mate80-pro-max", "Huawei", "Huawei Mate 80 Pro Max", 7999, "2025-11", 6.90, 6000, "Kirin 9030 Pro", 50, ["flagship", "business", "camera"], [4,5,5,5,5,0], "https://consumer.huawei.com/cn/phones/mate80-pro-max/", { zh:"Mate顶级商务旗舰，通信、影像与鸿蒙协同完整。", ja:"通信・撮影・HarmonyOS連携を揃えたMate最上位機。", en:"Top Mate business flagship with complete imaging and connectivity." }]),
  makePhone(["huawei-mate80-pro", "Huawei", "Huawei Mate 80 Pro", 6499, "2025-11", 6.75, 5750, "Kirin 9030 Pro", 50, ["flagship", "business", "camera"], [4,5,4,5,5,0], "https://consumer.huawei.com/cn/phones/mate80-pro/", { zh:"商务与影像均衡，支持鸿蒙多设备协同。", ja:"ビジネスと撮影を両立するHarmonyOS連携機。", en:"Balanced business and camera flagship for the HarmonyOS ecosystem." }]),
  makePhone(["huawei-mate80", "Huawei", "Huawei Mate 80", 4699, "2025-11", 6.75, 5750, "Kirin 9030", 50, ["business", "camera"], [3,4,4,5,5,0], "https://consumer.huawei.com/cn/phones/mate80/", { zh:"Mate系列主流款，通信与跨设备办公能力突出。", ja:"通信と複数端末連携に強いMateの標準モデル。", en:"Mainstream Mate model emphasizing connectivity and cross-device work." }]),
  makePhone(["huawei-mate-x7", "Huawei", "Huawei Mate X7", 12999, "2025-11", 8.00, 5525, "Kirin 9030 Pro", 50, ["flagship", "foldable", "business"], [4,5,4,5,5,5], "https://consumer.huawei.com/cn/phones/mate-x7/", { zh:"8英寸鸿蒙大折叠，面向高端商务与多任务。", ja:"8インチのHarmonyOS大画面折りたたみ。仕事と並行作業向け。", en:"8-inch HarmonyOS foldable designed for premium multitasking." }]),
  makePhone(["huawei-nova16", "Huawei", "Huawei nova 16", 2999, "2026-06", 6.68, 7000, "Kirin 9010S", 50, ["mid-range", "camera"], [3,4,5,4,5,0], "https://consumer.huawei.com/cn/phones/nova16/", { zh:"7000mAh轻薄人像机，鸿蒙生态入门选择。", ja:"7000mAhの薄型ポートレート機。HarmonyOSの入門候補。", en:"Slim 7000mAh portrait phone and accessible HarmonyOS choice." }]),

  // realme
  makePhone(["realme-gt8-pro", "Realme", "realme GT8 Pro", 3999, "2025-10", 6.79, 7000, "Snapdragon 8 Elite Gen 5", 200, ["flagship", "gaming", "camera"], [5,5,5,3,5,0], "https://www.realme.com/cn/realme-gt-8-pro", { zh:"2亿潜望长焦与顶级芯片，性能影像双旗舰。", ja:"2億画素潜望望遠と最上位SoCを備える性能・撮影両立機。", en:"Performance-camera flagship with 200MP periscope and top-tier silicon." }]),
  makePhone(["realme-gt8", "Realme", "realme GT8", 2899, "2025-10", 6.79, 7000, "Snapdragon 8 Elite", 50, ["gaming", "high-end", "budget"], [5,4,5,3,5,0], "https://www.realme.com/cn/realme-gt-8", { zh:"骁龙8至尊版与7000mAh，高性能性价比旗舰。", ja:"Snapdragon 8 Eliteと7000mAhの高性能コスパ機。", en:"High-performance value flagship with Snapdragon 8 Elite and 7000mAh." }]),
  makePhone(["realme-neo8", "Realme", "realme Neo8", 2599, "2026-01", 6.78, 8000, "Snapdragon 8 Gen 5", 50, ["gaming", "high-end", "budget"], [5,3,5,3,5,0], "https://www.realme.com/cn/realme-neo-8", { zh:"165Hz高帧与8000mAh，主打长时间游戏。", ja:"165Hzと8000mAhで長時間ゲームに強い。", en:"165Hz gaming specialist with an 8000mAh battery." }]),
  makePhone(["realme-neo7-turbo", "Realme", "realme Neo7 Turbo", 1999, "2025-05", 6.80, 7200, "MediaTek Dimensity 9400e", 50, ["gaming", "mid-range", "budget"], [5,3,5,3,4,0], "https://www.realme.com/cn/realme-neo-7-turbo", { zh:"天玑9400e性能下放，7200mAh适合重度用户。", ja:"Dimensity 9400eと7200mAhを手頃な価格で提供。", en:"Affordable Dimensity 9400e performance with a 7200mAh battery." }]),
  makePhone(["realme-15-pro", "Realme", "realme 15 Pro", 2499, "2025-09", 6.80, 7000, "Snapdragon 7 Gen 4", 50, ["mid-range", "camera"], [4,4,5,3,5,0], "https://www.realme.com/cn/realme-15-pro", { zh:"轻薄人像与7000mAh，面向主流日常用户。", ja:"薄型ポートレートと7000mAhを両立する主流機。", en:"Mainstream portrait phone pairing a slim body with 7000mAh." }]),
  makePhone(["realme-v70", "Realme", "realme V70", 1199, "2026-04", 6.72, 7000, "MediaTek Dimensity 7360", 50, ["entry", "budget", "battery"], [3,3,5,3,4,0], "https://www.realme.com/cn/realme-phones", { zh:"千元档大电池5G，适合基础日常与备用机。", ja:"大容量電池を備える1000元級5G日常・サブ機。", en:"Entry 5G phone with a large battery for basics and backup use." }]),

  // Xiaomi / REDMI
  makePhone(["xiaomi-17-ultra", "Xiaomi", "Xiaomi 17 Ultra", 6999, "2026-02", 6.90, 6000, "Snapdragon 8 Elite Gen 5", 200, ["flagship", "camera"], [5,5,5,4,5,0], "https://www.mi.com/prod/xiaomi-17-ultra", { zh:"徕卡2亿长焦影像旗舰，面向专业创作。", ja:"Leica 2億画素望遠を核にしたプロ撮影向け最上位機。", en:"Leica 200MP telephoto flagship for serious mobile imaging." }]),
  makePhone(["xiaomi-17-pro-max", "Xiaomi", "Xiaomi 17 Pro Max", 5999, "2025-09", 6.90, 7500, "Snapdragon 8 Elite Gen 5", 50, ["flagship", "camera"], [5,5,5,4,5,0], "https://www.mi.com/prod/xiaomi-17-pro-max", { zh:"大屏徕卡旗舰，副屏设计与7500mAh兼顾。", ja:"大型Leica旗艦。背面ディスプレイと7500mAhを搭載。", en:"Large Leica flagship with rear display and 7500mAh." }]),
  makePhone(["xiaomi-17", "Xiaomi", "Xiaomi 17", 4499, "2025-09", 6.30, 7000, "Snapdragon 8 Elite Gen 5", 50, ["flagship", "compact", "camera"], [5,4,5,4,5,0], "https://www.mi.com/prod/xiaomi-17", { zh:"小尺寸徕卡旗舰，性能与7000mAh兼得。", ja:"小型Leica旗艦ながら最上位性能と7000mAhを両立。", en:"Compact Leica flagship combining top performance and 7000mAh." }]),
  makePhone(["xiaomi-17t-pro", "Xiaomi", "Xiaomi 17T Pro", 3999, "2026-06", 6.83, 6500, "MediaTek Dimensity 9500+", 50, ["flagship", "camera"], [5,4,5,4,5,0], "https://www.mi.com/prod/xiaomi-17t-pro", { zh:"天玑9500+性能旗舰，徕卡影像与快充均衡。", ja:"Dimensity 9500+、Leica撮影、急速充電を揃える性能機。", en:"Dimensity 9500+ performance flagship with Leica imaging." }]),
  makePhone(["redmi-k90-ultra", "Xiaomi", "REDMI K90 Ultra", 2999, "2026-06", 6.83, 8500, "MediaTek Dimensity 9500+", 50, ["flagship", "gaming", "budget"], [5,3,5,3,5,0], "https://www.mi.com/prod/redmi-k90-ultra", { zh:"天玑9500+与8500mAh，极致性能价格比。", ja:"Dimensity 9500+と8500mAhで性能単価を追求。", en:"Extreme performance value with Dimensity 9500+ and 8500mAh." }]),
  makePhone(["redmi-k90-pro-max", "Xiaomi", "REDMI K90 Pro Max", 4199, "2025-10", 6.90, 7560, "Snapdragon 8 Elite Gen 5", 50, ["flagship", "gaming"], [5,4,5,3,5,0], "https://www.mi.com/prod/redmi-k90-pro-max", { zh:"至尊芯片、7560mAh与大屏，偏重影音游戏。", ja:"最上位SoC・7560mAh・大画面で動画とゲームに強い。", en:"Large-screen gaming flagship with top silicon and 7560mAh." }]),
  makePhone(["redmi-turbo5-max", "Xiaomi", "REDMI Turbo 5 MAX", 2499, "2026-01", 6.83, 9000, "MediaTek Dimensity 9500s", 50, ["gaming", "mid-range", "budget"], [5,3,5,3,5,0], "https://www.mi.com/prod/redmi-turbo5-max", { zh:"9000mAh超长续航，性能跨级的价格杀手。", ja:"9000mAhと上位性能を低価格で実現するコスパ機。", en:"9000mAh value phone delivering performance above its price." }]),
  makePhone(["redmi-note17-pro", "Xiaomi", "REDMI Note 17 Pro", 1599, "2026-07", 6.67, 7000, "MediaTek Dimensity 7400-Ultra", 200, ["mid-range", "budget", "camera"], [3,4,5,3,4,0], "https://www.mi.com/prod/redmi-note-17-pro", { zh:"2亿主摄与7000mAh，主流价位重视耐用。", ja:"2億画素と7000mAhを備える耐久重視の主流機。", en:"Durable mainstream phone with 200MP imaging and 7000mAh." }]),

  // HONOR
  makePhone(["honor-magic8-rsr", "Honor", "HONOR Magic8 RSR Porsche Design", 7999, "2026-01", 6.71, 7200, "Snapdragon 8 Elite Gen 5", 200, ["flagship", "camera", "business"], [5,5,5,5,5,0], "https://www.honor.com/cn/phones/honor-magic8-rsr-porsche-design/", { zh:"保时捷设计顶级旗舰，2亿长焦与高端材质。", ja:"Porsche Design、2億画素望遠、高級素材の最上位機。", en:"Porsche Design flagship with 200MP telephoto and premium materials." }]),
  makePhone(["honor-magic8-pro-air", "Honor", "HONOR Magic8 Pro Air", 4999, "2026-01", 6.31, 6500, "MediaTek Dimensity 9500", 50, ["flagship", "compact", "camera"], [5,5,5,5,5,0], "https://www.honor.com/cn/phones/honor-magic8-pro-air/", { zh:"轻薄小屏旗舰，兼顾长焦、性能与商务体验。", ja:"薄型小画面ながら望遠・性能・仕事機能を妥協しない。", en:"Slim compact flagship retaining telephoto and business features." }]),
  makePhone(["honor-magic8-pro", "Honor", "HONOR Magic8 Pro", 5699, "2025-10", 6.71, 7200, "Snapdragon 8 Elite Gen 5", 200, ["flagship", "camera", "business"], [5,5,5,5,5,0], "https://www.honor.com/cn/phones/honor-magic8-pro/", { zh:"2亿夜神长焦，AI与护眼体验完整。", ja:"2億画素夜景望遠、AI、アイケアを揃えた万能旗艦。", en:"All-round flagship with 200MP night telephoto, AI and eye care." }]),
  makePhone(["honor-magic8", "Honor", "HONOR Magic8", 4499, "2025-10", 6.58, 7000, "Snapdragon 8 Elite Gen 5", 50, ["flagship", "business"], [5,4,5,5,5,0], "https://www.honor.com/cn/phones/honor-magic8/", { zh:"7000mAh标准旗舰，AI办公与护眼屏突出。", ja:"7000mAh、AI仕事機能、アイケア画面が強みの標準旗艦。", en:"Standard flagship highlighting 7000mAh, AI productivity and eye care." }]),
  makePhone(["honor-magic-v6", "Honor", "HONOR Magic V6", 11999, "2026-03", 7.95, 6850, "Snapdragon 8 Elite Gen 5", 64, ["flagship", "foldable", "business"], [5,4,5,5,5,5], "https://www.honor.com/cn/phones/honor-magic-v6/", { zh:"约219克大折叠，6850mAh兼顾轻薄与续航。", ja:"約219gの大画面折りたたみ。薄さと6850mAhを両立。", en:"Approximately 219g book foldable balancing slimness and 6850mAh." }]),
  makePhone(["honor-magic-v-flip2", "Honor", "HONOR Magic V Flip2", 5499, "2025-08", 6.82, 5500, "Snapdragon 8 Gen 3", 200, ["foldable", "camera"], [4,5,4,4,5,5], "https://www.honor.com/cn/phones/honor-magic-v-flip2/", { zh:"小折叠大外屏，2亿主摄兼顾时尚与自拍。", ja:"大型外画面と2億画素を備える縦折りファッション機。", en:"Fashion-forward flip phone with a large cover display and 200MP." }]),
  makePhone(["honor-gt-pro", "Honor", "HONOR GT Pro", 3699, "2025-04", 6.78, 7200, "Snapdragon 8 Elite", 50, ["gaming", "high-end"], [5,3,5,3,5,0], "https://www.honor.com/cn/phones/honor-gt-pro/", { zh:"7200mAh电竞旗舰，强调稳帧与护眼直屏。", ja:"7200mAh、安定フレーム、アイケア直画面のゲーム機。", en:"7200mAh gaming flagship focused on stable frames and eye comfort." }])
];

window.BRAND_COLORS = {
  Vivo: "#415fff", OPPO: "#1b7c1b", OnePlus: "#eb0028",
  Huawei: "#c8102e", Realme: "#ffc915", Xiaomi: "#ff6900", Honor: "#00a3e0"
};

window.BRAND_SITES = {
  Vivo: "https://www.vivo.com.cn/", OPPO: "https://www.oppo.com/cn/",
  OnePlus: "https://www.oneplus.com/cn", Huawei: "https://consumer.huawei.com/cn/phones/",
  Realme: "https://www.realme.com/cn/", Xiaomi: "https://www.mi.com/index.html",
  Honor: "https://www.honor.com/cn/phones/"
};

// 2026-generation AnTuTu v11 reference bands. These normalize by chipset and
// are intended for relative ordering, not to claim a guaranteed device score.
window.ANTUTU_PROFILES = {
  "Snapdragon 8 Elite Gen 5": { score: 4520000, tier: "flagship" },
  "MediaTek Dimensity 9500+": { score: 4450000, tier: "flagship" },
  "MediaTek Dimensity 9500": { score: 4050000, tier: "flagship" },
  "Snapdragon 8 Gen 5": { score: 3550000, tier: "high" },
  "MediaTek Dimensity 9500s": { score: 3040000, tier: "high" },
  "MediaTek Dimensity 9400e": { score: 2940000, tier: "mid" },
  "Snapdragon 8 Elite": { score: 2800000, tier: "mid" },
  "Snapdragon 8s Gen 4": { score: 2650000, tier: "mid" },
  "MediaTek Dimensity 8500 SUPER": { score: 2400000, tier: "mid" },
  "Snapdragon 8 Gen 3": { score: 2150000, tier: "mid" },
  "Kirin 9030 Pro": { score: 1650000, tier: "mid" },
  "Kirin 9030": { score: 1550000, tier: "mid" },
  "Kirin 9030S": { score: 1450000, tier: "mid" },
  "Kirin 9010S": { score: 1150000, tier: "entry" },
  "Snapdragon 7 Gen 4": { score: 1100000, tier: "entry" },
  "MediaTek Dimensity 7400-Ultra": { score: 1050000, tier: "entry" },
  "MediaTek Dimensity 7360 SUPER": { score: 1000000, tier: "entry" },
  "MediaTek Dimensity 7360": { score: 880000, tier: "entry" }
};

window.TIER_META = {
  flagship: { range: "4.0M+" },
  high: { range: "3.0–3.99M" },
  mid: { range: "1.4–2.99M" },
  entry: { range: "<1.4M" }
};

window.DATA_UPDATED = "2026-08-01";
