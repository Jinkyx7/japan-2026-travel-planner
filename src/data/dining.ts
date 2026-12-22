import type { Localized } from "../types";

const l = (en: string, zh: string): Localized => ({ en, zh });

export type Dinner = {
  course: Localized;
  perPerson: number | null;
  budget?: Localized;
  guests: number;
  terms: Localized;
  menu: Localized[];
  address: string;
  mapQuery: string;
  courseUrl: string;
};

export const formatYen = (yen: number) => `¥${yen.toLocaleString("en-NZ")}`;

export const dinners: Record<string, Dinner | undefined> = {
  "dec-21/dinner": {
    course: l(
      "Table only · à la carte Jingisukan",
      "仅订座 · 单点成吉思汗烤羊肉",
    ),
    perPerson: null,
    budget: l(
      "Estimated ¥5,000–6,000 per person · ¥15,000–18,000 for 3",
      "预算约 ¥5,000–6,000／人 · 3 人约 ¥15,000–18,000",
    ),
    guests: 3,
    terms: l(
      "No prepaid course. Pay for what you order; the restaurant lists a ¥429 starter charge per guest (tax included). The table is reserved for 90 minutes. Same-day cancellation without notice: ¥3,000 per guest.",
      "未预付、未订套餐，按实际点单结账。餐厅公布的开胃小菜费为 ¥429／人（含税）。用餐限时 90 分钟；当天取消未通知店家，收 ¥3,000／人。",
    ),
    menu: [
      l(
        "Tabletop Jingisukan lamb grill with the house sauce",
        "桌上自烤成吉思汗羊肉，配店家秘制酱汁",
      ),
      l(
        "Order individual cuts or a lamb assortment",
        "可单点不同部位，或点羊肉拼盘",
      ),
      l(
        "Vegetables, sides and drinks are ordered separately",
        "蔬菜、配菜和饮料可另点",
      ),
    ],
    address: "札幌市中央区南3条西5丁目35-3",
    mapQuery: "ジンギスカン ひげのうし 本店",
    courseUrl: "https://www.higenoushi.com/menu_honten/",
  },
  "dec-23/dinner": {
    course: l(
      "Table only · à la carte charcoal-grilled yakitori",
      "仅订座 · 单点炭火烧鸟",
    ),
    perPerson: null,
    budget: l(
      "Estimated ¥2,000–3,000 per person · ¥6,000–9,000 for 3",
      "预算约 ¥2,000–3,000／人 · 3 人约 ¥6,000–9,000",
    ),
    guests: 3,
    terms: l(
      "No prepaid course; pay for actual orders. Reserved for 100 minutes. Online changes/cancellation until 00:00 on Dec 23 (JST); after that call 011-590-4543.",
      "未预付、未订套餐，按实际点单结账。用餐限时 100 分钟。日本时间 12/23 00:00 前可网上修改或取消，之后请致电 011-590-4543。",
    ),
    menu: [
      l("Charcoal-grilled chicken skewers", "炭火烤鸡肉串"),
      l("Tsukune chicken meatballs", "鸡肉丸串"),
      l("Signature simmered chicken and side dishes", "招牌炖鸡及小菜"),
    ],
    address: "札幌市中央区南7条西4丁目 プラザ7.4浅井ビル2階",
    mapQuery: "焼鳥どん 札幌すすきの店",
    courseUrl: "https://www.hotpepper.jp/strJ003957000/food/",
  },
  "dec-24/dinner": {
    course: l(
      "Ushio · nine-course grilled seafood dinner",
      "「潮」九道式炙烤海鲜套餐",
    ),
    perPerson: 6600,
    guests: 3,
    terms: l(
      "Tax included; drinks extra. Crab is not listed as a guaranteed item.",
      "含税，饮料另计。套餐不保证有螃蟹。",
    ),
    menu: [
      l("Seasonal starter", "时令开胃小菜"),
      l(
        "Grilled scallop, hokke (Atka mackerel), botan shrimp and the month’s selected seafood",
        "炙烤扇贝、花鱼、牡丹虾及当月精选海鲜",
      ),
      l(
        "Three seasonal vegetables cooked on a ceramic plate",
        "陶板烧三种时令蔬菜",
      ),
      l(
        "Finishing dish, for example small dried whitebait with komatsuna greens",
        "收尾料理，例如小鱼干拌小松菜",
      ),
      l(
        "Dessert, for example vanilla ice cream with a bite of matcha Swiss roll",
        "甜点，例如香草冰淇淋配一口抹茶蛋糕卷",
      ),
    ],
    address: "札幌市中央区南8条西4丁目 鴨々川沿い",
    mapQuery: "北の海鮮炙り ノアの箱舟",
    courseUrl: "https://www.hotpepper.jp/strJ000060783/course_cnod01/",
  },
  "dec-25/futago-dinner": {
    course: l(
      "Roppongi-exclusive wagyu yakiniku · 12 dishes",
      "六本木店限定 · 12 道和牛烧肉套餐",
    ),
    perPerson: 7140,
    guests: 3,
    terms: l(
      "Tax included; drinks extra. All-you-can-drink was not booked.",
      "含税，饮料另计，未订畅饮。",
    ),
    menu: [
      l(
        "Assorted kimchi, sesame-salt cabbage, Korean seaweed and grilled vegetables",
        "泡菜拼盘、芝麻盐卷心菜、韩式海苔、烤蔬菜",
      ),
      l("Thick- and thin-cut beef tongue", "厚切与薄切牛舌"),
      l(
        "Wagyu sirloin sushi, wagyu with sea urchin and five cuts of wagyu",
        "和牛西冷寿司、和牛配海胆、五种和牛拼盘",
      ),
      l(
        "Rice, a small serving of house cold noodles and Futago gelato",
        "米饭、招牌一口冷面、Futago 意式冰淇淋",
      ),
    ],
    address: "東京都港区六本木4-9-1 佐竹ビル 2F",
    mapQuery: "大阪焼肉・ホルモン ふたご 六本木店",
    courseUrl: "https://www.hotpepper.jp/strJ001117343/course_cnod06/",
  },
  "dec-28/dinner-and-pack": {
    course: l("Chef’s omakase · Edomae sushi", "主厨 Omakase · 江户前寿司"),
    perPerson: 8778,
    guests: 3,
    terms: l(
      "Tax and service included; drinks extra. Pay at the restaurant.",
      "含税和服务费，饮料另计，到店付款。",
    ),
    menu: [
      l(
        "Opening bite and seasonal savoury egg custard (chawanmushi)",
        "开席小菜和时令茶碗蒸",
      ),
      l(
        "Two rounds of seasonal nigiri, five pieces each (10 total)",
        "两轮时令握寿司，每轮 5 贯，共 10 贯",
      ),
      l(
        "Japanese omelette, sushi roll, soup and dessert",
        "玉子小食、寿司卷、汤品和甜点",
      ),
    ],
    address: "東京都豊島区南池袋1-23-1 フジビル 7F-B",
    mapQuery: "池袋 寿司 個室 空",
    courseUrl: "https://restaurant.ikyu.com/117188/plan11992101",
  },
};
