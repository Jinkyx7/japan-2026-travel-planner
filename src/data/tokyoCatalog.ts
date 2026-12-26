import type { Localized, Place } from "../types";
import { places } from "./places";
import { tokyoCoordinates } from "./tokyoCoordinates";
import { tokyoDetails, type TokyoDetails } from "./tokyoDetails";

export const tokyoCategories = {
  outdoor: { en: "Outdoor Gear", zh: "户外装备" },
  fashion: { en: "Japanese Fashion", zh: "日本服装" },
  secondhand: { en: "Secondhand Fashion", zh: "二手服装" },
  camera: { en: "Camera Shops", zh: "相机器材" },
  flea: { en: "Flea Market", zh: "跳蚤市场" },
  beauty: { en: "Beauty", zh: "美妆护肤" },
  lifestyle: { en: "Lifestyle", zh: "生活杂货" },
  anime: { en: "Anime & Games", zh: "动漫与游戏" },
  art: { en: "Art & Museum", zh: "美术馆与博物馆" },
  seasonal: { en: "Seasonal Events", zh: "季节活动" },
  deck: { en: "Observation Deck", zh: "观景台" },
  sightseeing: { en: "Sightseeing", zh: "街景与摄影" },
  food: { en: "Food", zh: "餐饮" },
  travel: { en: "Travel & Stay", zh: "交通与住宿" },
} satisfies Record<string, Localized>;

export const tokyoAreas = {
  roppongi: { en: "Roppongi", zh: "六本木" },
  ueno: { en: "Okachimachi / Ueno", zh: "御徒町／上野" },
  akihabara: { en: "Akihabara", zh: "秋叶原" },
  jimbocho: { en: "Jimbocho", zh: "神保町" },
  kappabashi: { en: "Kappabashi", zh: "合羽桥" },
  odaiba: { en: "Odaiba", zh: "台场" },
  oi: { en: "Oi / Shinagawa", zh: "大井／品川" },
  harajuku: { en: "Harajuku / Omotesando", zh: "原宿／表参道" },
  daikanyama: { en: "Daikanyama", zh: "代官山" },
  aoyama: { en: "Minami-Aoyama / Omotesando", zh: "南青山／表参道" },
  shibuya: { en: "Shibuya", zh: "涩谷" },
  ikebukuro: { en: "Ikebukuro", zh: "池袋" },
  shinjuku: { en: "Shinjuku", zh: "新宿" },
  ginza: { en: "Ginza / Yurakucho", zh: "银座／有乐町" },
  marunouchi: { en: "Marunouchi / Tokyo Station", zh: "丸之内／东京站" },
  shiba: { en: "Shiba / Tokyo Tower", zh: "芝公园／东京铁塔" },
  narita: { en: "Narita Airport", zh: "成田机场" },
  west: { en: "West Tokyo", zh: "东京西部" },
  machida: { en: "Minami Machida", zh: "南町田" },
  central: { en: "Central Tokyo", zh: "东京市中心" },
} satisfies Record<string, Localized>;

export const tokyoPriorities = {
  P1: { en: "P1 · Must-do", zh: "P1 · 必去" },
  P2: { en: "P2 · Recommended", zh: "P2 · 优先推荐" },
  P3: { en: "P3 · Optional", zh: "P3 · 顺路可选" },
  conditional: { en: "Conditional", zh: "条件行程" },
  booking: { en: "Pending Booking", zh: "待购票／预约" },
} satisfies Record<string, Localized>;

export const tokyoDates = [
  "2026-12-25",
  "2026-12-26",
  "2026-12-27",
  "2026-12-28",
  "2026-12-29",
] as const;
export type TokyoDate = (typeof tokyoDates)[number];
export type TokyoCategory = keyof typeof tokyoCategories;
export type TokyoArea = keyof typeof tokyoAreas;
export type TokyoPriority = keyof typeof tokyoPriorities;
export type TokyoPoi = Place &
  TokyoDetails & {
    district: TokyoArea;
    topic: TokyoCategory;
    priority: TokyoPriority;
    dates: readonly TokyoDate[];
    date: TokyoDate | null;
    relatedVenueId?: string;
  };

type Row = [
  id: string,
  nameEn: string,
  nameZh: string,
  nameJa: string,
  topic: TokyoCategory,
  priority: TokyoPriority,
  relatedVenueId?: string,
];

const groups: {
  district: TokyoArea;
  dates: readonly TokyoDate[];
  rows: Row[];
}[] = [
  {
    district: "ikebukuro",
    dates: [tokyoDates[1], tokyoDates[2]],
    rows: [
      ["anytime-ikebukuro", "Anytime Fitness Ikebukuro", "Anytime Fitness 池袋店", "エニタイムフィットネス池袋店", "lifestyle", "P2"],
      [
        "sunshine-city",
        "Sunshine City · character shops",
        "太阳城角色周边店",
        "サンシャインシティ",
        "anime",
        "P2",
      ],
      [
        "animate-ikebukuro",
        "Animate Ikebukuro flagship",
        "Animate 池袋本店",
        "アニメイト池袋本店",
        "anime",
        "P3",
      ],
      [
        "uniqlo-ikebukuro",
        "UNIQLO Ikebukuro Tobu",
        "UNIQLO 池袋东武店",
        "ユニクロ 池袋東武店",
        "fashion",
        "P1",
      ],
      [
        "muji-ikebukuro",
        "MUJI LUMINE Ikebukuro",
        "MUJI 池袋 LUMINE 店",
        "無印良品 ルミネ池袋",
        "lifestyle",
        "P2",
      ],
      [
        "diskunion-ikebukuro",
        "disk union Ikebukuro · used CDs",
        "disk union 池袋二手 CD",
        "ディスクユニオン池袋店",
        "lifestyle",
        "P3",
      ],
    ],
  },
  {
    district: "shinjuku",
    dates: [tokyoDates[2]],
    rows: [
      [
        "montbell-shinjuku",
        "Montbell Shinjuku South Exit",
        "Montbell 新宿南口店",
        "モンベル 新宿南口店",
        "outdoor",
        "P2",
      ],
      [
        "pit-inn",
        "Shinjuku PIT INN",
        "新宿 PIT INN 爵士俱乐部",
        "新宿ピットイン",
        "seasonal",
        "P1",
      ],
    ],
  },
  {
    district: "daikanyama",
    dates: [tokyoDates[3]],
    rows: [
      [
        "daikanyama-tsite",
        "Daikanyama T-SITE / Tsutaya Books",
        "代官山 T-SITE 蔦屋书店",
        "代官山 蔦屋書店",
        "lifestyle",
        "P1",
      ],
    ],
  },
  {
    district: "aoyama",
    dates: [tokyoDates[3]],
    rows: [
      [
        "minami-aoyama",
        "Minami-Aoyama streets toward Omotesando",
        "南青山至表参道街区",
        "南青山",
        "sightseeing",
        "P2",
      ],
    ],
  },
  {
    district: "shibuya",
    dates: [tokyoDates[3]],
    rows: [
      [
        "tennis-846",
        "Tennis 846 Shibuya · used tennis rackets",
        "Tennis 846 涩谷二手网球拍",
        "テニス846シブヤ",
        "lifestyle",
        "P2",
      ],
    ],
  },

  {
    district: "roppongi",
    dates: [tokyoDates[0]],
    rows: [
      [
        "nact",
        "The National Art Center, Tokyo",
        "国立新美术馆",
        "国立新美術館",
        "art",
        "P1",
      ],
      [
        "shojo-manga",
        "Shojo Manga Infinity",
        "少女漫画 Infinity 特展",
        "少女漫画・インフィニティ",
        "art",
        "P1",
        "nact",
      ],
      [
        "roppongi-hills",
        "Roppongi Hills",
        "六本木 Hills",
        "六本木ヒルズ",
        "lifestyle",
        "P2",
      ],
      [
        "roppongi-market",
        "Roppongi Hills Christmas Market",
        "六本木 Hills 圣诞市集",
        "六本木ヒルズ クリスマスマーケット",
        "seasonal",
        "P1",
        "roppongi-hills",
      ],
      [
        "keyakizaka",
        "Roppongi Keyakizaka Dori",
        "榉坂通圣诞灯饰",
        "六本木けやき坂通り",
        "seasonal",
        "P1",
      ],
      [
        "tokyo-midtown",
        "Tokyo Midtown Garden · Christmas lights",
        "Tokyo Midtown Garden 圣诞灯饰",
        "東京ミッドタウン・ガーデン",
        "seasonal",
        "P2",
      ],
      ["mori", "Mori Art Museum", "森美术馆", "森美術館", "art", "P3"],
      [
        "tokyo-city-view",
        "Tokyo City View",
        "东京城市观景台",
        "東京シティビュー",
        "deck",
        "P3",
      ],
      [
        "design-sight",
        "21_21 DESIGN SIGHT",
        "21_21 DESIGN SIGHT 设计馆",
        "21_21 DESIGN SIGHT",
        "art",
        "P3",
      ],
    ],
  },
  {
    district: "ueno",
    dates: [tokyoDates[1]],
    rows: [
      [
        "montbell-okachimachi",
        "Montbell Okachimachi",
        "Montbell 御徒町店",
        "モンベル 御徒町店",
        "outdoor",
        "P1",
      ],
      [
        "aki-oka-artisan",
        "2k540 AKI-OKA ARTISAN",
        "2k540 日本手工艺街",
        "2k540 AKI-OKA ARTISAN",
        "lifestyle",
        "P2",
      ],
      [
        "ameyoko",
        "Ameyoko Shopping Street",
        "阿美横丁",
        "アメ横商店街",
        "lifestyle",
        "P3",
      ],
    ],
  },
  {
    district: "jimbocho",
    dates: [tokyoDates[1]],
    rows: [
      [
        "sakaiya",
        "Sakaiya Sports Jimbocho · Wear Shop",
        "神保町 Sakaiya Sports 服装馆",
        "さかいやスポーツ ウェア館",
        "outdoor",
        "P3",
      ],
    ],
  },
  {
    district: "kappabashi",
    dates: [tokyoDates[1]],
    rows: [
      [
        "kappabashi",
        "Kappabashi Dougu Street",
        "合羽桥道具街",
        "かっぱ橋道具街",
        "lifestyle",
        "P3",
      ],
    ],
  },
  {
    district: "akihabara",
    dates: [tokyoDates[1]],
    rows: [
      [
        "seekbase",
        "SEEKBASE AKI-OKA MANUFACTURE",
        "SEEKBASE 特色商业街",
        "SEEKBASE AKI-OKA MANUFACTURE",
        "lifestyle",
        "P2",
      ],
      [
        "2nd-base",
        "2nd BASE by Sanpou Camera",
        "2nd BASE 三宝二手相机",
        "2nd BASE サンポウカメラ",
        "camera",
        "P2",
        "seekbase",
      ],
      [
        "nisshin",
        "Nisshin Camera",
        "日进相机",
        "にっしんカメラ",
        "camera",
        "P2",
      ],
      [
        "lemon-akiba",
        "Lemonsha Akihabara",
        "Lemonsha 秋叶原",
        "レモン社 秋葉原店",
        "camera",
        "P3",
      ],
      [
        "tokyo-camera",
        "TOKYO CAMERA & Junk Garage",
        "TOKYO CAMERA 二手相机与 Junk Garage",
        "東京CAMERA",
        "camera",
        "P3",
      ],

      [
        "kitamura-akiba",
        "Camera no Kitamura Akihabara",
        "相机 Kitamura 秋叶原店",
        "カメラのキタムラ 秋葉原店",
        "camera",
        "P3",
      ],
      [
        "radio-kaikan",
        "Akihabara Radio Kaikan",
        "秋叶原 Radio Kaikan",
        "秋葉原ラジオ会館",
        "anime",
        "P2",
      ],
      [
        "gachapon",
        "Akihabara Gachapon Kaikan",
        "秋叶原扭蛋会馆",
        "秋葉原ガチャポン会館",
        "anime",
        "P2",
      ],
      [
        "gigo",
        "GiGO Akihabara",
        "GiGO 秋叶原游戏厅",
        "GiGO 秋葉原",
        "anime",
        "P2",
      ],
    ],
  },
  {
    district: "odaiba",
    dates: [tokyoDates[1]],
    rows: [
      [
        "odaiba-park",
        "Odaiba Marine Park",
        "台场海滨公园",
        "お台場海浜公園",
        "sightseeing",
        "P1",
      ],
      [
        "odaiba-fireworks",
        "Odaiba Rainbow Fireworks 2026",
        "台场彩虹烟花 2026",
        "お台場レインボー花火2026",
        "seasonal",
        "P1",
        "odaiba-park",
      ],
      [
        "aqua-symphony",
        "Tokyo Aqua Symphony",
        "东京音乐喷泉",
        "東京アクアシンフォニー",
        "seasonal",
        "P2",
        "odaiba-park",
      ],
      [
        "beach-reflections",
        "Tokyo Beach Reflections",
        "台场海滨光影展",
        "TOKYO BEACH REFLECTIONS",
        "seasonal",
        "P2",
        "odaiba-park",
      ],
      [
        "odaiba-liberty",
        "Odaiba Statue of Liberty",
        "台场自由女神像",
        "お台場 自由の女神像",
        "sightseeing",
        "P2",
      ],
      [
        "aqua-city",
        "Aqua City Odaiba",
        "台场 Aqua City",
        "アクアシティお台場",
        "food",
        "P3",
      ],
      [
        "decks",
        "DECKS Tokyo Beach",
        "DECKS 东京海滩商场",
        "デックス東京ビーチ",
        "food",
        "P3",
      ],
    ],
  },
  {
    district: "oi",
    dates: [tokyoDates[2]],
    rows: [
      [
        "oi-flea",
        "Tokyo City Flea Market at Oi Racecourse",
        "大井竞马场跳蚤市场",
        "大井競馬場フリーマーケット",
        "flea",
        "P1",
      ],
    ],
  },
  {
    district: "harajuku",
    dates: [tokyoDates[3]],
    rows: [
      [
        "cosme-tokyo",
        "@cosme TOKYO",
        "@cosme TOKYO 美妆旗舰店",
        "@cosme TOKYO",
        "beauty",
        "P1",
      ],
      [
        "laforet",
        "Laforet HARAJUKU",
        "Laforet 原宿",
        "ラフォーレ原宿",
        "fashion",
        "P1",
      ],
      [
        "kiddyland",
        "KIDDY LAND Harajuku",
        "KIDDY LAND 原宿",
        "キデイランド 原宿店",
        "anime",
        "P1",
      ],
      [
        "beams-harajuku",
        "BEAMS Harajuku",
        "BEAMS 原宿",
        "ビームス 原宿",
        "fashion",
        "P3",
      ],
      [
        "beams-boy",
        "BEAMS BOY Harajuku",
        "BEAMS BOY 原宿",
        "ビームス ボーイ 原宿",
        "fashion",
        "P3",
      ],
      [
        "cat-street",
        "Cat Street",
        "猫街",
        "キャットストリート",
        "sightseeing",
        "P2",
      ],
      [
        "niko-tokyo",
        "niko and ... TOKYO",
        "niko and ... 东京旗舰店",
        "niko and ... TOKYO",
        "fashion",
        "P3",
      ],
      [
        "finetrack",
        "finetrack TOKYO BASE",
        "finetrack 东京旗舰店",
        "finetrack TOKYO BASE",
        "outdoor",
        "P2",
      ],
      [
        "nanga",
        "NANGA SHOP HARAJUKU",
        "NANGA 原宿",
        "NANGA SHOP HARAJUKU",
        "outdoor",
        "P2",
      ],
      [
        "goldwin-harajuku",
        "Goldwin Harajuku",
        "Goldwin 原宿",
        "Goldwin Harajuku",
        "outdoor",
        "P2",
      ],
      [
        "snow-peak",
        "Snow Peak Omotesando",
        "Snow Peak 表参道",
        "スノーピーク 表参道",
        "outdoor",
        "P2",
      ],
      [
        "tnf-mountain",
        "THE NORTH FACE Mountain",
        "THE NORTH FACE Mountain 原宿",
        "THE NORTH FACE MOUNTAIN",
        "outdoor",
        "P2",
      ],
      [
        "tnf-standard",
        "THE NORTH FACE Standard",
        "THE NORTH FACE Standard 原宿",
        "THE NORTH FACE STANDARD",
        "outdoor",
        "P3",
      ],
      [
        "descente",
        "DESCENTE TOKYO",
        "DESCENTE 东京店",
        "デサント トウキョウ",
        "outdoor",
        "P3",
      ],
      [
        "ragtag-harajuku",
        "RAGTAG Harajuku",
        "RAGTAG 原宿店",
        "RAGTAG 原宿店",
        "secondhand",
        "P3",
      ],
      [
        "ragtag-meiji",
        "RAGTAG Harajuku Meiji Street",
        "RAGTAG 原宿明治通店",
        "RAGTAG 原宿明治通り店",
        "secondhand",
        "P3",
      ],
      [
        "2nd-street-omote",
        "2nd STREET Harajuku / Omotesando",
        "2nd STREET 原宿／表参道",
        "セカンドストリート 原宿店",
        "secondhand",
        "P3",
      ],
      [
        "kindal-harajuku",
        "Kindal Harajuku",
        "Kindal 原宿店",
        "カインドオル 原宿店",
        "secondhand",
        "P3",
      ],
      [
        "brand-collect",
        "BRAND COLLECT Harajuku Takeshita Street",
        "BRAND COLLECT 原宿竹下通店",
        "ブランドコレクト 原宿竹下通り店",
        "secondhand",
        "P3",
      ],
    ],
  },
  {
    district: "shibuya",
    dates: [tokyoDates[3]],
    rows: [
      [
        "ragtag-shibuya",
        "RAGTAG Shibuya",
        "RAGTAG 涩谷店",
        "RAGTAG 渋谷店",
        "secondhand",
        "P3",
      ],
      [
        "kindal-shibuya",
        "Kindal Shibuya",
        "Kindal 涩谷店",
        "カインドオル 渋谷店",
        "secondhand",
        "P3",
      ],
      [
        "miyashita",
        "MIYASHITA PARK",
        "宫下公园商场",
        "MIYASHITA PARK",
        "fashion",
        "P2",
      ],
      [
        "and-wander",
        "and wander MIYASHITA PARK",
        "and wander 宫下公园店",
        "and wander MIYASHITA PARK",
        "outdoor",
        "P2",
        "miyashita",
      ],
      [
        "shibuya-sky",
        "SHIBUYA SKY",
        "涩谷 SKY 观景台",
        "SHIBUYA SKY",
        "deck",
        "booking",
      ],
      [
        "shibuya-parco",
        "Shibuya PARCO",
        "涩谷 PARCO",
        "渋谷PARCO",
        "fashion",
        "P1",
      ],
      [
        "shibuya-loft",
        "Shibuya LOFT",
        "涩谷 LOFT",
        "渋谷ロフト",
        "lifestyle",
        "P3",
      ],
      [
        "hands",
        "Hands Shibuya",
        "Hands 涩谷店",
        "ハンズ渋谷店",
        "lifestyle",
        "P3",
      ],
      [
        "scramble",
        "Shibuya Scramble Crossing",
        "涩谷十字路口",
        "渋谷スクランブル交差点",
        "sightseeing",
        "P2",
      ],
      [
        "hachiko",
        "Hachiko Statue",
        "忠犬八公像",
        "忠犬ハチ公像",
        "sightseeing",
        "P3",
      ],
    ],
  },
  {
    district: "ikebukuro",
    dates: [tokyoDates[0], tokyoDates[1], tokyoDates[4]],
    rows: [
      ["ikebukuro", "Ikebukuro Airbnb", "池袋 Airbnb", "池袋", "travel", "P1"],
    ],
  },
  {
    district: "ikebukuro",
    dates: [],
    rows: [
      [
        "montbell-ikebukuro",
        "Montbell Ikebukuro Tobu",
        "Montbell 池袋东武店",
        "モンベル 池袋東武店",
        "outdoor",
        "P2",
      ],
    ],
  },
  {
    district: "ikebukuro",
    dates: [tokyoDates[1], tokyoDates[2]],
    rows: [
      [
        "donki",
        "Don Quijote Ikebukuro East Exit",
        "唐吉诃德 池袋东口店",
        "ドン・キホーテ 池袋東口駅前店",
        "lifestyle",
        "P1",
      ],
      [
        "global-work",
        "GLOBAL WORK Tobu Ikebukuro",
        "GLOBAL WORK 池袋东武店",
        "グローバルワーク 東武百貨店池袋店",
        "fashion",
        "P3",
      ],
      [
        "cosme-ikebukuro",
        "@cosme LUMINE Ikebukuro",
        "@cosme 池袋 LUMINE 店",
        "@cosme STORE ルミネ池袋店",
        "beauty",
        "P3",
      ],
    ],
  },
  {
    district: "shinjuku",
    dates: [tokyoDates[2]],
    rows: [
      ["bic-uniqlo-gu-shinjuku", "Bic Camera / UNIQLO / GU Shinjuku East", "Bic Camera／UNIQLO／GU 新宿东口", "ビックカメラ新宿東口店", "lifestyle", "P2"],
      ["asics-shinjuku", "ASICS FLAGSHIP SHINJUKU", "ASICS 新宿旗舰店", "アシックスフラッグシップ新宿", "outdoor", "P2"],
      ["isetan-shinjuku", "Isetan Shinjuku", "伊势丹新宿本店", "伊勢丹新宿店", "fashion", "P2"],
      ["komehyo-shinjuku-women", "KOMEHYO SHINJUKU WOMEN", "KOMEHYO 新宿女装店", "KOMEHYO SHINJUKU WOMEN", "secondhand", "P2"],
      [
        "alpen",
        "Alpen TOKYO",
        "Alpen TOKYO 新宿旗舰店",
        "Alpen TOKYO",
        "outdoor",
        "P2",
      ],
      [
        "l-breath",
        "L-Breath Shinjuku",
        "L-Breath 新宿店",
        "エルブレス 新宿店",
        "outdoor",
        "P1",
      ],
      [
        "ishii",
        "Ishii Sports Yodobashi Shinjuku West",
        "石井运动 新宿西口店",
        "石井スポーツ ヨドバシ新宿西口店",
        "outdoor",
        "P2",
      ],
      [
        "foxfire",
        "Foxfire Shinjuku Takashimaya",
        "Foxfire 新宿高岛屋",
        "Foxfire 新宿タカシマヤ",
        "outdoor",
        "P2",
        "takashimaya",
      ],
      [
        "beams-japan",
        "BEAMS JAPAN Shinjuku",
        "BEAMS JAPAN 新宿",
        "ビームス ジャパン",
        "fashion",
        "P2",
      ],
      [
        "lumine-1",
        "LUMINE 1 Shinjuku",
        "新宿 LUMINE 1",
        "ルミネ新宿 ルミネ1",
        "fashion",
        "P1",
      ],
      [
        "lumine-2",
        "LUMINE 2 Shinjuku",
        "新宿 LUMINE 2",
        "ルミネ新宿 ルミネ2",
        "fashion",
        "P1",
      ],
      [
        "lumine-est",
        "LUMINE EST Shinjuku",
        "新宿 LUMINE EST",
        "ルミネエスト新宿",
        "fashion",
        "P3",
      ],
      [
        "newoman",
        "NEWoMan Shinjuku",
        "NEWoMan 新宿",
        "NEWoMan 新宿",
        "fashion",
        "P2",
      ],
      [
        "akomeya",
        "AKOMEYA TOKYO NEWoMan",
        "AKOMEYA TOKYO 新宿 NEWoMan",
        "AKOMEYA TOKYO NEWoMan新宿",
        "lifestyle",
        "P2",
        "newoman",
      ],
      [
        "takashimaya",
        "Shinjuku Takashimaya",
        "新宿高岛屋",
        "新宿髙島屋",
        "lifestyle",
        "P3",
      ],
      [
        "kitamura-shinjuku",
        "Shinjuku Kitamura Camera",
        "新宿 Kitamura 相机",
        "新宿 北村写真機店",
        "camera",
        "P2",
      ],
      [
        "map-camera",
        "Map Camera",
        "Map Camera 二手相机",
        "マップカメラ",
        "camera",
        "P2",
      ],
      [
        "used-camera-box",
        "Used Camera Box",
        "Used Camera Box 二手相机",
        "中古カメラBOX",
        "camera",
        "P3",
      ],
      [
        "used-camera-market",
        "Shinjuku Used Camera Market",
        "新宿二手相机市场",
        "新宿中古カメラ市場",
        "camera",
        "P3",
      ],
      [
        "lemon-shinjuku",
        "Lemonsha Shinjuku",
        "Lemonsha 新宿店",
        "レモン社 新宿店",
        "camera",
        "P3",
      ],
      [
        "tokyo-used-camera",
        "TOKYO USED CAMERA Shinjuku",
        "TOKYO USED CAMERA 新宿",
        "TOKYO USED CAMERA 新宿",
        "camera",
        "P3",
      ],
      [
        "yodobashi",
        "Yodobashi Camera Shinjuku West",
        "友都八喜 新宿西口店",
        "ヨドバシカメラ 新宿西口本店",
        "camera",
        "P2",
      ],
      [
        "cat-vision",
        "Cross Shinjuku Vision",
        "新宿巨型 3D 猫咪",
        "クロス新宿ビジョン",
        "sightseeing",
        "P1",
      ],
      [
        "godzilla",
        "Godzilla Head",
        "新宿哥斯拉街景",
        "ゴジラヘッド",
        "sightseeing",
        "P1",
      ],
      [
        "omoide",
        "Omoide Yokocho",
        "思出横丁",
        "思い出横丁",
        "food",
        "conditional",
      ],
      [
        "tocho",
        "Tokyo Metropolitan Government Building Observation Deck",
        "东京都厅展望台",
        "東京都庁展望室",
        "deck",
        "conditional",
      ],
      [
        "night-light",
        "TOKYO Night & Light",
        "都厅投影灯光秀",
        "TOKYO Night & Light",
        "seasonal",
        "conditional",
        "tocho",
      ],
    ],
  },
  {
    district: "ginza",
    dates: [tokyoDates[3]],
    rows: [
      [
        "uniqlo-ginza",
        "UNIQLO Ginza",
        "优衣库 银座旗舰店",
        "ユニクロ 銀座店",
        "fashion",
        "P1",
      ],
      [
        "muji-ginza",
        "MUJI Ginza",
        "无印良品 银座旗舰店",
        "無印良品 銀座",
        "lifestyle",
        "P1",
      ],
      ["gu-ginza", "GU Ginza", "GU 银座店", "GU 銀座店", "fashion", "P2"],
      ["itoya", "Ginza Itoya", "银座伊东屋", "銀座 伊東屋", "lifestyle", "P2"],
      [
        "ginza-six",
        "GINZA SIX",
        "GINZA SIX 银座商场",
        "GINZA SIX",
        "fashion",
        "P3",
      ],
      [
        "standard-products",
        "Standard Products Marronnier Gate Ginza",
        "Standard Products 银座 Marronnier Gate",
        "Standard Products マロニエゲート銀座店",
        "lifestyle",
        "P2",
      ],
      [
        "nitori-ginza",
        "Nitori EXPRESS Ginza Loft",
        "Nitori EXPRESS 银座 LOFT 店",
        "ニトリEXPRESS 銀座ロフト店",
        "lifestyle",
        "P2",
      ],
      [
        "bic-yurakucho",
        "Bic Camera Yurakucho",
        "Bic Camera 有乐町店",
        "ビックカメラ 有楽町店",
        "camera",
        "P3",
      ],
      [
        "lemon-ginza",
        "Lemonsha Ginza",
        "Lemonsha 银座店",
        "レモン社 銀座店",
        "camera",
        "P3",
      ],
    ],
  },
  {
    district: "marunouchi",
    dates: [tokyoDates[3]],
    rows: [
      [
        "kitte",
        "KITTE Marunouchi",
        "KITTE 丸之内",
        "KITTE 丸の内",
        "lifestyle",
        "P2",
      ],
      [
        "brick-square",
        "Marunouchi Brick Square",
        "丸之内 Brick Square",
        "丸の内ブリックスクエア",
        "lifestyle",
        "P3",
      ],
      [
        "goldwin-marunouchi",
        "Goldwin Marunouchi",
        "Goldwin 丸之内店",
        "Goldwin Marunouchi",
        "outdoor",
        "P3",
        "brick-square",
      ],
      [
        "nakagawa",
        "Nakagawa Masashichi Shoten · Marunouchi",
        "中川政七商店 丸之内",
        "中川政七商店 丸の内店",
        "lifestyle",
        "P2",
        "kitte",
      ],
      [
        "tokyo-station",
        "Tokyo Station Marunouchi",
        "东京站丸之内站舍",
        "東京駅 丸の内駅舎",
        "sightseeing",
        "P2",
      ],
      [
        "marunouchi-lights",
        "Marunouchi Illumination",
        "丸之内灯饰",
        "丸の内イルミネーション",
        "seasonal",
        "P2",
      ],
      [
        "character-street",
        "Tokyo Character Street",
        "东京动漫人物街",
        "東京キャラクターストリート",
        "anime",
        "P3",
      ],
    ],
  },
  {
    district: "shiba",
    dates: [tokyoDates[3]],
    rows: [
      [
        "shiba-park",
        "Shiba Park",
        "芝公园",
        "芝公園",
        "sightseeing",
        "conditional",
      ],
      [
        "akabanebashi",
        "Akabanebashi",
        "赤羽桥",
        "赤羽橋駅",
        "sightseeing",
        "conditional",
      ],
      [
        "tokyo-tower",
        "Tokyo Tower · Landmark Light",
        "东京铁塔暖橙色灯光",
        "東京タワー ランドマークライト",
        "sightseeing",
        "conditional",
      ],
    ],
  },
  {
    district: "narita",
    dates: [tokyoDates[0]],
    rows: [
      [
        "nrt",
        "Narita Airport T3",
        "成田机场 T3",
        "成田空港 第3ターミナル",
        "travel",
        "P1",
      ],
    ],
  },
  {
    district: "narita",
    dates: [tokyoDates[4]],
    rows: [
      [
        "nrt-t2",
        "Narita Airport T2",
        "成田机场 T2",
        "成田空港 第2ターミナル",
        "travel",
        "P1",
      ],
    ],
  },
  {
    district: "west",
    dates: [],
    rows: [
      [
        "fujiya",
        "Fujiya Camera Nakano",
        "富士屋相机 中野",
        "フジヤカメラ 本店",
        "camera",
        "P3",
      ],
      [
        "shimokitazawa",
        "Shimokitazawa",
        "下北泽",
        "下北沢",
        "secondhand",
        "P3",
      ],
      ["koenji", "Koenji", "高圆寺", "高円寺", "secondhand", "P3"],
      [
        "2ndgear",
        "2ndGEAR Mitaka",
        "2ndGEAR 三鹰二手户外装备",
        "2ndGEAR 三鷹",
        "outdoor",
        "P3",
      ],
      [
        "hikers-depot",
        "Hiker’s Depot · Yamatomichi dealer",
        "Hiker’s Depot · 山と道授权门店",
        "ハイカーズデポ",
        "outdoor",
        "P3",
      ],
    ],
  },
  {
    district: "machida",
    dates: [],
    rows: [
      [
        "montbell-machida",
        "Montbell Minami Machida Grandberry Park",
        "Montbell 南町田 Grandberry Park",
        "モンベル 南町田グランベリーパーク店",
        "outdoor",
        "P3",
      ],
      [
        "grandberry",
        "Minami Machida Grandberry Park",
        "南町田 Grandberry Park 奥特莱斯",
        "グランベリーパーク",
        "fashion",
        "P3",
      ],
    ],
  },
  {
    district: "jimbocho",
    dates: [],
    rows: [
      [
        "jimbocho-outdoors",
        "Jimbocho Outdoor Shopping District",
        "神保町户外装备街",
        "神保町・小川町 スポーツ用品街",
        "outdoor",
        "P3",
      ],
    ],
  },
  {
    district: "central",
    dates: [],
    rows: [
      [
        "run-boys",
        "Run boys! Run girls! · Teton Bros. & Yamatomichi dealer",
        "Run boys! Run girls! · Teton Bros. 和山と道授权门店",
        "Run boys! Run girls!",
        "outdoor",
        "P3",
      ],
      [
        "photographic-museum",
        "Tokyo Photographic Art Museum",
        "东京都写真美术馆",
        "東京都写真美術館",
        "art",
        "P3",
      ],
      [
        "teamlab",
        "teamLab Borderless",
        "teamLab 无界美术馆",
        "チームラボボーダレス",
        "art",
        "P3",
      ],
      [
        "artizon",
        "Artizon Museum",
        "Artizon 美术馆",
        "アーティゾン美術館",
        "art",
        "P3",
      ],
    ],
  },
  {
    district: "marunouchi",
    dates: [],
    rows: [
      [
        "mitsubishi",
        "Mitsubishi Ichigokan Museum",
        "三菱一号馆美术馆",
        "三菱一号館美術館",
        "art",
        "P3",
      ],
    ],
  },
  {
    district: "ikebukuro",
    dates: [],
    rows: [
      [
        "sunshine",
        "Sunshine 60 Observatory Tenbou Park",
        "Sunshine 60 展望台",
        "サンシャイン60展望台 てんぼうパーク",
        "deck",
        "P3",
      ],
    ],
  },
];

const shoppingTopics: TokyoCategory[] = [
  "outdoor",
  "fashion",
  "secondhand",
  "camera",
  "beauty",
  "lifestyle",
  "anime",
];

// Retired areas stay in source history but do not appear as current trip pins.
const retiredDistricts = new Set<TokyoArea>([
  "ueno",
  "akihabara",
  "oi",
  "ginza",
  "marunouchi",
  "shiba",
]);
const retiredPlaces = new Set(["shibuya-sky", "cosme-ikebukuro"]);
export const tokyoPois: TokyoPoi[] = groups
  .filter(({ district }) => !retiredDistricts.has(district))
  .flatMap(({ district, dates, rows }) =>
    rows
      .filter(([id]) => !retiredPlaces.has(id))
      .map(([id, nameEn, nameZh, nameJa, topic, priority, relatedVenueId]) => {
        const existing = places[id];
        const details: TokyoDetails = tokyoDetails[id] ?? {};
        const venue = relatedVenueId ? tokyoDetails[relatedVenueId] : undefined;
        const mapRecord =
          tokyoCoordinates[id] ??
          (relatedVenueId ? tokyoCoordinates[relatedVenueId] : undefined);
        const coordinates =
          existing?.coordinates ??
          details.coordinates ??
          (tokyoCoordinates[id]
            ? { lat: tokyoCoordinates[id][0], lng: tokyoCoordinates[id][1] }
            : undefined) ??
          venue?.coordinates ??
          (mapRecord ? { lat: mapRecord[0], lng: mapRecord[1] } : undefined);
        const tags =
          topic === "secondhand" ||
          (topic === "camera" && !["bic-yurakucho", "yodobashi"].includes(id))
            ? ["Secondhand", ...(details.tags ?? [])]
            : details.tags;

        const mapQuery = [
          details.mapName ?? nameJa,
          details.address ?? venue?.address,
          "Tokyo",
        ]
          .filter(Boolean)
          .join(" ");
        const params = new URLSearchParams({
          api: "1",
          query: details.mapQuery ?? mapQuery,
        });
        return {
          ...existing,
          area: "Tokyo",
          category:
            existing?.category ??
            (topic === "food"
              ? "restaurant"
              : shoppingTopics.includes(topic)
                ? "shopping"
                : "attraction"),
          id,
          nameEn,
          nameZh,
          nameJa,
          district,
          date: dates[0] ?? null,
          dates,
          topic,
          priority,
          relatedVenueId,
          ...details,
          address: details.address ?? venue?.address,
          mapSourceUrl:
            details.mapSourceUrl ??
            tokyoCoordinates[id]?.[2] ??
            venue?.mapSourceUrl ??
            mapRecord?.[2],
          tags,
          coordinates,
          googleMapsUrl:
            existing?.googleMapsUrl ??
            `https://www.google.com/maps/search/?${params}`,
        } satisfies TokyoPoi;
      }),
  );

export const tokyoPoiById = Object.fromEntries(
  tokyoPois.map((place) => [place.id, place]),
);
