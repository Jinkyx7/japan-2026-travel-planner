import type { Localized } from "../types";

const l = (en: string, zh: string): Localized => ({ en, zh });

export type Dinner = {
  course: Localized;
  perPerson: number;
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
    course: l("Lamb omakase · food only", "主厨羊肉套餐 · 仅餐食"),
    perPerson: 4400,
    guests: 3,
    terms: l("Tax included; drinks extra.", "含税，饮料另计。"),
    menu: [
      l(
        "Appetiser of the day, lamb yukhoe and a mini lamb burger",
        "当日前菜、韩式生拌羊肉、迷你羊肉汉堡",
      ),
      l(
        "Salted lamb tongue and Jingisukan grill with two cuts of lamb and vegetables",
        "盐味羊舌、两种羊肉配蔬菜的成吉思汗烤肉",
      ),
      l(
        "Lamb rump with cheese fondue, lamb fillet with Hokkaido wasabi and herb-grilled lamb",
        "羊臀肉配芝士火锅、羊菲力配北海道山葵、香草烤羊肉",
      ),
      l(
        "Lamb heart, briefly grilled rolled lamb and sukiyaki-style grilled lamb",
        "羊心、羊肉卷烤涮、寿喜烧风味烤羊肉",
      ),
      l("Baked curry risotto", "焗咖喱炖饭"),
    ],
    address: "札幌市中央区南2条西8丁目5-2 藤栄ビル 2F",
    mapQuery: "SAPPORO HITSUJIKOJI",
    courseUrl: "https://www.hotpepper.jp/strJ004591743/course_cnod09/",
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
