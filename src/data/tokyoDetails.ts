import type { Localized, Place } from "../types";

export type TokyoDetails = {
  address?: string;
  coordinates?: Place["coordinates"];
  mapName?: string;
  mapQuery?: string;
  openingHours?: Localized;
  specialHolidayHours?: Localized;
  ticketPrice?: Localized;
  reservationRequired?: boolean;
  estimatedDurationMinutes?: number;
  notes?: Localized;
  website?: string;
  sourceUrl?: string;
  mapSourceUrl?: string;
  imageUrl?: string;
  imageCaption?: Localized;
  lastVerified?: string;
  verificationStatus?: "verified" | "partial" | "unverified";
  tags?: string[];
  brands?: { name: string; floor?: string; sourceUrl: string }[];
  plan?: "A" | "B";
  unavailable?: boolean;
};

const l = (en: string, zh: string): Localized => ({ en, zh });
const free = l("Free", "免费");
const checked = "2026-12-04";
const confirmed = {
  lastVerified: checked,
  verificationStatus: "verified",
} as const;
const partial = {
  lastVerified: checked,
  verificationStatus: "partial",
} as const;
const osh = (hours: string) => l(hours, hours);
const osm = (type: "way" | "node", id: number) =>
  `https://www.openstreetmap.org/${type}/${id}`;
const brand = (name: string, sourceUrl: string, floor?: string) => ({
  name,
  sourceUrl,
  floor,
});
const officialBrand = (name: string, website: string, floor?: string) => ({
  website,
  brands: [brand(name, website, floor)],
});

const manga = "https://www.nact.jp/english/exhibition_special/2026/shojomanga/";
const rh = "https://www.roppongihills.com/";
const christmasMarket = "https://www.roppongihills.com/sp/christmashills/101/";
const keyakizaka = "https://www.roppongihills.com/sp/christmashills/102/";
const fireworks = "https://www.tokyo-odaiba.net/rainbow2026/";
const flea =
  "https://shinagawa-kanko.or.jp/event/tokyo-city-flea-market-202612/";
const sky = "https://www.shibuya-scramble-square.com/sky/ticket/";
const montbell = "https://store.montbell.jp/search/shopinfo/?shop_no=678541";
const montbellIkebukuro =
  "https://store.montbell.jp/search/shopinfo/?shop_no=678596";
const tower = "https://en.tokyotower.co.jp/lightup/";
const towerDecember = "https://www.tokyotower.co.jp/lightup/json/2026/12.json";
const andWander = "https://www.andwander.com/stores/";
const teton = "https://www.teton-bros.com/pages/dealers";
const yamatomichi = "https://www.yamatomichi.com/en/stores";
const lumine = "https://www.lumine.ne.jp/shinjuku/";
const lumineGuide =
  "https://secure.lumine.ne.jp/shinjuku/topics/detail/?cd=001422";
const laforetGuide = "https://www.laforet.ne.jp/shop_search/floor/?vm=r";
const parco = "https://en.shibuya.parco.jp/shop/detail/?cd=030122";

const goldwin = "https://jp.goldwin.global/pages/shoplist";
const montbellMachida =
  "https://gbp.minamimachida-grandberrypark.com/floor/detail/?cd=000085";

function shop(
  website: string,
  address: string,
  hours?: string,
  name?: string,
  floor?: string,
): TokyoDetails {
  return {
    ...partial,
    address,
    website,
    openingHours: hours ? osh(hours) : undefined,
    brands: name ? [brand(name, website, floor)] : undefined,
  };
}

export const tokyoDetails: Record<string, TokyoDetails> = {
  "anytime-ikebukuro": {
    address: "東京都豊島区池袋2-40-13 池袋デュープレックスビズ 2F",
    website: "https://www.anytimefitness.co.jp/ikebu/",
    mapQuery: "Anytime Fitness Ikebukuro 2-40-13 池袋",
    openingHours: osh("24h"),
    lastVerified: "2026-12-26",
    verificationStatus: "verified",
  },
  "bic-uniqlo-gu-shinjuku": {
    address: "東京都新宿区新宿3-29-1",
    website: "https://www.biccamera.com/bc/i/shop/shoplist/shop116.jsp",
    mapQuery: "ビックカメラ新宿東口店 新宿3-29-1",
    openingHours: osh("10:00–22:00"),
    brands: [
      brand("Bic Camera", "https://www.biccamera.com/bc/i/shop/shoplist/shop116.jsp", "B1"),
      brand("UNIQLO", "https://www.uniqlo.com/jp/", "1–3F"),
      brand("GU", "https://www.gu-global.com/jp/", "7F"),
    ],
    lastVerified: "2026-12-26",
    verificationStatus: "verified",
  },
  "asics-shinjuku": {
    address: "東京都新宿区新宿3-17-5",
    website: "https://www.asics.com/jp/ja-jp/mk/asics-flagship-shinjuku",
    mapQuery: "ASICS FLAGSHIP SHINJUKU 3-17-5",
    openingHours: osh("11:00–20:00"),
    lastVerified: "2026-12-26",
    verificationStatus: "verified",
    notes: l("Running shoes and FOOT ID 3D measurement on 2F.", "2楼跑鞋与3D脚型测量。"),
  },
  "isetan-shinjuku": {
    address: "東京都新宿区新宿3-14-1",
    website: "https://www.mistore.jp/store/shinjuku.html",
    openingHours: osh("10:00–20:00"),
    brands: [
      brand("KITOWA", "https://www.kitowa.co.jp/pages/shop-list", "1F"),
      brand("SHIRO", "https://shiro-shiro.jp/ec/sp?F=9055", "2F"),
      brand("Goyard", "https://www.goyard.com/ww_en/stores", "4F"),
    ],
    lastVerified: "2026-12-26",
    verificationStatus: "verified",
  },
  "komehyo-shinjuku-women": {
    address: "東京都新宿区新宿3-19-2",
    website: "https://komehyo.jp/kaitori/shop/komehyo-shinjuku-women-2",
    mapQuery: "KOMEHYO SHINJUKU WOMEN 3-19-2",
    openingHours: osh("11:00–21:00"),
    lastVerified: "2026-12-26",
    verificationStatus: "verified",
  },

  "montbell-shinjuku": {
    address: "東京都渋谷区代々木2-4-9 NMF新宿南口ビル1階",
    website: "https://store.montbell.jp/search/shopinfo/?shop_no=618937",
    openingHours: {
      en: "10:00–21:00; check year-end changes",
      zh: "10:00–21:00，年末调整以门店为准",
    },
    notes: {
      en: "Camping and hiking equipment. Specific tent stock and erected displays are not confirmed; contact the shop for the target model.",
      zh: "有露营与登山用品；目标帐篷现货及搭建展示未确认，出发前按型号联系门店。",
    },
    lastVerified: "2026-12-07",
    verificationStatus: "partial",
    sourceUrl: "https://store.montbell.jp/search/shopinfo/?shop_no=618937",
    coordinates: { lat: 35.687435, lng: 139.69928 },
    mapSourceUrl:
      "https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E6%9D%B1%E4%BA%AC%E9%83%BD%E6%B8%8B%E8%B0%B7%E5%8C%BA%E4%BB%A3%E3%80%85%E6%9C%A82-4-9",
  },
  "animate-ikebukuro": {
    address: "東京都豊島区東池袋1-20-7",
    website: "https://www.animate.co.jp/shop/ikebukuro/",
    lastVerified: "2026-12-07",
    verificationStatus: "partial",
    sourceUrl: "https://www.animate.co.jp/shop/ikebukuro/",
    coordinates: { lat: 35.731079, lng: 139.715378 },
    mapSourceUrl:
      "https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E6%9D%B1%E4%BA%AC%E9%83%BD%E8%B1%8A%E5%B3%B6%E5%8C%BA%E6%9D%B1%E6%B1%A0%E8%A2%8B1-20-7",
  },
  "daikanyama-tsite": {
    address: "東京都渋谷区猿楽町17-5",
    website: "https://store.tsite.jp/daikanyama/english/index.html",
    notes: {
      en: "Books, design and cafés. Nearby boutique opening hours vary.",
      zh: "摄影、艺术书籍与咖啡；周边精品店营业时间各异。",
    },
    lastVerified: "2026-12-07",
    verificationStatus: "partial",
    sourceUrl: "https://store.tsite.jp/daikanyama/english/index.html",
    coordinates: { lat: 35.648823, lng: 139.699509 },
    mapSourceUrl:
      "https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E6%9D%B1%E4%BA%AC%E9%83%BD%E6%B8%8B%E8%B0%B7%E5%8C%BA%E7%8C%BF%E6%A5%BD%E7%94%BA17-5",
  },
  "diskunion-ikebukuro": {
    address: "東京都豊島区東池袋1-1-2",
    website: "https://diskunion.net/shop/ct/ikebukuro",
    tags: ["Secondhand"],
    notes: {
      en: "New and used CDs and records; optional, depending on shop hours.",
      zh: "新品与二手 CD、唱片，按门店营业时间选逛。",
    },
    lastVerified: "2026-12-07",
    verificationStatus: "partial",
    sourceUrl: "https://diskunion.net/shop/ct/ikebukuro",
    coordinates: { lat: 35.72979, lng: 139.713379 },
    mapSourceUrl:
      "https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E6%9D%B1%E4%BA%AC%E9%83%BD%E8%B1%8A%E5%B3%B6%E5%8C%BA%E6%9D%B1%E6%B1%A0%E8%A2%8B1-1-2",
  },
  "uniqlo-ikebukuro": {
    address: "東京都豊島区西池袋1-1-25 池袋東武9階・10階",
    website: "https://map.uniqlo.com/jp/ja/detail/10101436",
    coordinates: { lat: 35.730378, lng: 139.710589 },
    mapSourceUrl: "https://www.navitime.co.jp/poi?spot=02301-1400475",
    lastVerified: "2026-12-07",
    verificationStatus: "partial",
    sourceUrl: "https://map.uniqlo.com/jp/ja/detail/10101436",
  },
  "muji-ikebukuro": {
    address: "東京都豊島区西池袋1-11-1 ルミネ池袋7F",
    website: "https://www.muji.com/jp/ja/shop/detail/045568",
    coordinates: { lat: 35.728321, lng: 139.709702 },
    mapSourceUrl:
      "https://msearch.gsi.go.jp/address-search/AddressSearch?q=東京都豊島区西池袋1-11-1",
    lastVerified: "2026-12-07",
    verificationStatus: "partial",
    sourceUrl: "https://www.muji.com/jp/ja/shop/detail/045568",
  },
  "sunshine-city": {
    address: "東京都豊島区東池袋3-1",
    website: "https://sunshinecity.jp/shop/shop_list/field/reg_category/13/",
    coordinates: { lat: 35.72929, lng: 139.719193 },
    mapSourceUrl:
      "https://msearch.gsi.go.jp/address-search/AddressSearch?q=東京都豊島区東池袋3-1",
    notes: {
      en: "Choose character shops such as KIDDY LAND, Sanrio, Ghibli and Pokémon. This pin marks the complex; shops have individual floors and hours.",
      zh: "可选 KIDDY LAND、Sanrio、吉卜力、宝可梦等。此定位代表商场，具体门店楼层及营业时间各异。",
    },
    lastVerified: "2026-12-07",
    verificationStatus: "partial",
    sourceUrl: "https://sunshinecity.jp/shop/shop_list/field/reg_category/13/",
  },
  "minami-aoyama": {
    address: "東京都港区南青山",
    website:
      "https://www.gotokyo.org/en/destinations/western-tokyo/aoyama-and-omotesando/index.html",
    coordinates: { lat: 35.6646, lng: 139.7155 },
    mapSourceUrl: "https://www.fallingrain.com/world/JA/40/Minamiaoyama.html",
    notes: {
      en: "Approximate neighborhood reference, not a shop entrance. Architecture and street photography toward Omotesando; no museum admission scheduled.",
      zh: "街区参考定位，不是门店入口。沿南青山至表参道看建筑街拍，不安排美术馆入场。",
    },
    lastVerified: "2026-12-07",
    verificationStatus: "partial",
    sourceUrl:
      "https://www.gotokyo.org/en/destinations/western-tokyo/aoyama-and-omotesando/index.html",
  },
  "tennis-846": {
    address: "東京都渋谷区道玄坂1-3-8 丸共ビル3階",
    website: "https://www.tennis846.com/map.html",
    tags: ["Secondhand"],
    notes: {
      en: "Used tennis rackets; check model, grip size, condition, stock and year-end hours.",
      zh: "二手网球拍；核对型号、握柄尺寸、状况、库存与年末营业。",
    },
    lastVerified: "2026-12-07",
    verificationStatus: "partial",
    sourceUrl: "https://www.tennis846.com/map.html",
    coordinates: { lat: 35.658001, lng: 139.699692 },
    mapSourceUrl:
      "https://msearch.gsi.go.jp/address-search/AddressSearch?q=%E6%9D%B1%E4%BA%AC%E9%83%BD%E6%B8%8B%E8%B0%B7%E5%8C%BA%E9%81%93%E7%8E%84%E5%9D%821-3-8",
  },

  nact: {
    ...confirmed,
    website: "https://www.nact.jp/english/",
    sourceUrl: manga,
    address: "東京都港区六本木7-22-2",
    coordinates: { lat: 35.6653467, lng: 139.726443 },
    mapSourceUrl: osm("way", 136048451),
    notes: l(
      "For the manga exhibition, see the separate Gallery 2E event.",
      "少女漫画展请查看单独的 2E 展厅活动。",
    ),
  },
  "shojo-manga": {
    ...confirmed,
    website: manga,
    sourceUrl: "https://shojomanga.jp/",
    imageUrl: "https://shojomanga.jp/assets/img/top/mv-img.webp",
    imageCaption: l(
      "Exhibition artwork · Moto Hagio / Shogakukan, Ryoko Yamagishi, Waki Yamato / Kodansha",
      "展览主视觉 · 萩尾望都／小学馆、山岸凉子、大和和纪／讲谈社",
    ),
    address: "国立新美術館 企画展示室2E · 東京都港区六本木7-22-2",
    mapName: "国立新美術館",
    specialHolidayHours: l(
      "Dec 25: 10:00–20:00 · last entry 19:30",
      "12 月 25 日 10:00–20:00 · 19:30 停止入场",
    ),
    ticketPrice: l(
      "¥2,200 per adult during the exhibition",
      "展期成人票 ¥2,200／人",
    ),
    reservationRequired: false,
    estimatedDurationMinutes: 90,
    notes: l(
      "Buy a general ticket online or at the Gallery 2E counter. The advance discount ended before the exhibition opened.",
      "可网上买普通票或到 2E 展厅售票处购票。优惠预售已于开幕前结束。",
    ),
  },
  "roppongi-hills": {
    ...partial,
    website: rh,
    address: "東京都港区六本木6-10-1",
    coordinates: { lat: 35.6601977, lng: 139.7298284 },
    mapSourceUrl: osm("way", 568436245),
  },
  "roppongi-market": {
    ...confirmed,
    website: christmasMarket,
    imageUrl:
      "https://www.roppongihills.com/sp/christmashills/assets/images/101/pic1.jpg?20261125=",
    address: "六本木ヒルズ 大屋根プラザ · 東京都港区六本木6-10-1",
    mapName: "六本木ヒルズ 大屋根プラザ",
    specialHolidayHours: l("Dec 25: 11:00–21:00", "12 月 25 日 11:00–21:00"),
    ticketPrice: free,
    reservationRequired: false,
    estimatedDurationMinutes: 60,
    notes: l(
      "O-Yane Plaza. Food stalls and Christmas goods. Hours can change in severe weather.",
      "大屋顶广场，提供圣诞小吃和杂货。恶劣天气可能调整时间。",
    ),
  },
  keyakizaka: {
    ...confirmed,
    website: keyakizaka,
    sourceUrl: towerDecember,
    imageUrl:
      "https://www.roppongihills.com/sp/christmashills/assets/images/102/pic1.jpg",
    address: "東京都港区 六本木けやき坂通り",
    coordinates: { lat: 35.6591618, lng: 139.7299521 },
    mapSourceUrl: osm("node", 2628232868),
    specialHolidayHours: l("Dec 25: 17:00–22:00", "12 月 25 日 17:00–22:00"),
    ticketPrice: free,
    reservationRequired: false,
    estimatedDurationMinutes: 30,
    notes: l(
      "Use the operator’s photo-spot map. Tokyo Tower’s Christmas Infinity Diamond Veil is scheduled from sunset to midnight on Dec 25.",
      "可参考六本木 Hills 的官方摄影点地图。东京铁塔 12 月 25 日从日落至午夜安排圣诞特别版钻石灯光。",
    ),
  },
  "tokyo-midtown": {
    ...confirmed,
    website: "https://www.tokyo-midtown.com/jp/event/8187/",
    address: "東京都港区赤坂9-7-1 東京ミッドタウン・ガーデン",
    mapName: "Tokyo Midtown Garden",
    coordinates: { lat: 35.6658408, lng: 139.7309232 },
    mapSourceUrl: osm("way", 568692883),
    specialHolidayHours: l(
      "Dec 25: 17:00–23:00 · final night",
      "12月25日 17:00–23:00 · 最后一天",
    ),
    ticketPrice: free,
    reservationRequired: false,
    estimatedDurationMinutes: 30,
    notes: l(
      "Free MIDWINTER LIGHTS show and golden Dreaming Tree. Christmas crowds and access controls are expected.",
      "免费极光灯光秀与金色圣诞树。圣诞夜可能排队和实行客流管制。",
    ),
  },
  mori: {
    ...confirmed,
    website: "https://www.mori.art.museum/en/",
    address: "六本木ヒルズ森タワー 53F · 東京都港区六本木6-10-1",
    sourceUrl: "https://www.mori.art.museum/jp/news/2026/12/9192/index.html",
    specialHolidayHours: l(
      "Dec 25: 10:00–22:00 · last admission 21:30",
      "12 月 25 日 10:00–22:00 · 21:30 停止入场",
    ),
    coordinates: { lat: 35.660432, lng: 139.729261 },
    mapSourceUrl: osm("node", 1420786660),
  },
  "tokyo-city-view": {
    ...confirmed,
    website: "https://tcv.roppongihills.com/jp/exhibitions/xmas2026/",
    address: "六本木ヒルズ森タワー 52F · 東京都港区六本木6-10-1",
    coordinates: { lat: 35.6604561, lng: 139.7292768 },
    mapSourceUrl: osm("way", 153924771),
    specialHolidayHours: l(
      "Dec 25: 10:00–22:00 · last entry 21:30",
      "12 月 25 日 10:00–22:00 · 21:30 停止入场",
    ),
    ticketPrice: l("¥2,400 adult at the counter", "成人现场票 ¥2,400"),
    reservationRequired: false,
  },
  "design-sight": {
    website: "https://www.2121designsight.jp/en/",
    address: "東京都港区赤坂9-7-6",
  },

  "montbell-okachimachi": {
    ...shop(
      montbell,
      "東京都台東区上野3-22-6 · コムテラス御徒町",
      "10:00–21:00",
      "Montbell",
    ),
    notes: l(
      "Confirmed for the morning of Dec 26. The third floor has camping gear, footwear and backpacks. Ask staff about hiking tent displays or stock. Two minutes from JR Okachimachi, then walk south via 2k540 and SEEKBASE toward Akihabara.",
      "已确定 12 月 26 日上午前往。3 楼有露营用品、登山鞋和背包，登山帐篷的展示与库存可向店员确认。从 JR 御徒町站步行约 2 分钟，逛完沿高架经过 2k540 和 SEEKBASE 到秋叶原。",
    ),
  },
  "montbell-ikebukuro": {
    ...shop(
      montbellIkebukuro,
      "東京都豊島区西池袋1-1-25 · 東武百貨店池袋店5F 9・10番地",
      "10:00–19:00",
      "Montbell",
      "5F",
    ),
    notes: l(
      "Ikebukuro Station connects directly to the department store. An extra option for a quick gear stop near the accommodation.",
      "池袋站直通东武百货，适合在住宿附近快速补买装备，作为额外备选。",
    ),
  },
  "aki-oka-artisan": {
    ...partial,
    website: "https://www.jrtk.jp/2k540/",
    address: "東京都台東区上野5-9",
    openingHours: l(
      "11:00–19:00 · closed Wednesdays; some businesses differ",
      "11:00–19:00 · 周三休息，部分店铺时间不同",
    ),
    notes: l(
      "Japanese craft shops for ceramics, leather goods and woodwork.",
      "日本手工艺，适合看陶瓷、皮革与木制品。",
    ),
  },
  ameyoko: {
    ...partial,
    website: "https://www.ameyoko.net/",
    sourceUrl: "https://t-navi.city.taito.lg.jp/spot/1033",
    imageUrl:
      "https://t-navi.city.taito.lg.jp/storage/post_picture/20240509203037_1033-10.jpg",
    address: "東京都台東区上野 アメ横商店街",
  },
  sakaiya: {
    ...partial,
    website: "https://www.sakaiya.com/",
    sourceUrl: teton,
    address: "東京都千代田区神田神保町2-20",
    brands: [brand("Teton Bros.", teton)],
    notes: l(
      "Extra detour to the Jinbocho wear shop. Keep the Odaiba departure cutoff.",
      "神保町服装馆需要绕路。预留前往台场的时间。",
    ),
  },
  kappabashi: {
    ...partial,
    website: "https://www.kappabashi.or.jp/en/",
    notes: l(
      "Tableware, bowls, ceramics and other kitchen supplies. Hours vary by shop.",
      "餐具、碗碟、陶瓷和厨房用品，各店营业时间不同。",
    ),
  },
  seekbase: {
    ...shop(
      "https://www.jrtk.jp/seekbase/",
      "東京都千代田区神田練塀町13-1（0・1棟）",
      "11:00–20:00 (retail)",
    ),
    notes: l(
      "The pin targets the first block. Individual opening hours may differ.",
      "标记指向首栋，个别店铺时间不同。",
    ),
  },
  "2nd-base": shop(
    "https://www.2ndbase.jp/html/page21.html",
    "東京都千代田区神田練塀町13-1外 · SEEKBASE",
  ),
  nisshin: {
    ...partial,
    website: "https://nisshin-camera.com/",
    sourceUrl: "https://www.gdm.or.jp/crew/2026/1020/657112",
    address: "東京都千代田区神田岩本町1-13 · 清新ビル1F",
    unavailable: true,
    specialHolidayHours: l(
      "Akihabara shop closed on 23 October 2026 according to local reporting.",
      "据当地报道，秋叶原实体店已于 2026 年 10 月 23 日结束营业。",
    ),
    notes: l(
      "Check the online storefront for any relocation updates.",
      "如有迁址，以店家网站的公告为准。",
    ),
  },
  "tokyo-camera": {
    ...shop(
      "https://tokyocamera.net/pages/tokyoab",
      "東京都台東区台東1-13-8 · 牛若ビル1F",
      "10:30–19:00",
    ),
    sourceUrl: "https://tokyocamera.net/pages/tokyojg",
    tags: ["Junk Garage", "ジャンクガレージ"],
    notes: l(
      "The shop and its Junk Garage use the same street address. Check both selections in one stop.",
      "本店和 Junk Garage 使用同一地址，可在同一站查看两类商品。",
    ),
  },
  "kitamura-akiba": {
    ...shop(
      "https://store.kitamura.jp/kitamura/detail/4309/",
      "東京都千代田区神田松永町10 · 長谷川ビル3F・4F",
      "10:30–19:30",
    ),
    notes: l(
      "Akihabara used-camera buying centre. Check the store listing for retail stock before visiting.",
      "秋叶原二手回收中心，前往前可核对门店是否有在售商品。",
    ),
  },
  "lemon-akiba": { website: "https://www.lemonsha.com/" },
  "radio-kaikan": {
    website: "https://www.akihabara-radiokaikan.co.jp/",
    address: "東京都千代田区外神田1-15-16",
    notes: l(
      "Ten floors. Pick the shops you’re most interested in.",
      "共十层，挑最感兴趣的楼层。",
    ),
  },
  gigo: {
    ...shop(
      "https://www.gigo.co.jp/shops/akihabara3",
      "東京都千代田区外神田1-11-11",
    ),
    mapName: "GiGO 秋葉原3号館",
    notes: l("Arcade games and claw machines.", "街机与抓娃娃。"),
  },

  "odaiba-park": {
    ...confirmed,
    website: "https://www.tptc.co.jp/park/01_02",
    sourceUrl: fireworks,
    address: "東京都港区台場1-4 お台場海浜公園",
    coordinates: { lat: 35.631084, lng: 139.777354 },
    mapSourceUrl: "https://jmapcode.com/ja/mapcode/odaiba-seaside-park",
    notes: l(
      "On the day, follow staff instructions for available viewing areas along the waterfront.",
      "当天沿海滨按现场指引选择可进入的观赏位置。",
    ),
  },
  "odaiba-fireworks": {
    ...confirmed,
    website: fireworks,
    imageUrl:
      "https://www.tokyo-odaiba.net/wordpress/wp-content/themes/odaiba_2018/assets/images/rainbow2026/gallery_01.webp",
    imageCaption: l(
      "Previous Odaiba Rainbow Fireworks · Photo by Hiroshi Takemoto",
      "往届台场彩虹烟花 · 摄影：竹本吉宏",
    ),
    mapName: "お台場海浜公園",
    specialHolidayHours: l(
      "Dec 26: 19:00–19:05 · severe weather cancellation possible",
      "12 月 26 日 19:00–19:05 · 恶劣天气可能取消",
    ),
    ticketPrice: free,
    reservationRequired: false,
    estimatedDurationMinutes: 5,
    notes: l(
      "Free fireworks at Odaiba Marine Park. The pin indicates the viewing area.",
      "台场海滨公园免费烟花。地图标记指向观赏会场。",
    ),
  },
  "aqua-symphony": {
    ...confirmed,
    website: "https://tokyoaquasymphony.jp/en/news/1093/",
    mapName: "東京アクアシンフォニー お台場海浜公園",
    specialHolidayHours: l(
      "Dec 26: 19:00 collaboration · later shows 19:30 and 20:15, with revised programs",
      "12 月 26 日 19:00 烟花联动 · 19:30、20:15 场次节目有调整",
    ),
  },
  "beach-reflections": {
    ...confirmed,
    website:
      "https://www.tokyo-odaiba.net/event_tourism/tokyo_beach_reflections2026/",
    sourceUrl: "https://tokyo-nighttime-project.jp/",
    mapName: "お台場海浜公園 TOKYO BEACH REFLECTIONS",
    specialHolidayHours: l("Dec 26: 17:00–22:00", "12 月 26 日 17:00–22:00"),
    ticketPrice: free,
    reservationRequired: false,
  },
  "odaiba-liberty": {
    website: "https://www.tptc.co.jp/park/01_02",
    notes: l("Waterfront photo stop.", "海滨摄影点。"),
  },
  "aqua-city": {
    website: "https://www.aquacity.jp/",
    address: "東京都港区台場1-7-1",
    tags: ["Shopping", "Dinner"],
  },
  decks: {
    website: "https://www.odaiba-decks.com/",
    address: "東京都港区台場1-6-1",
    tags: ["Shopping", "Dinner"],
  },

  "oi-flea": {
    ...confirmed,
    website: flea,
    sourceUrl: "https://trx.jp",
    imageUrl:
      "https://shinagawa-kanko.or.jp/wp-content/uploads/2024/06/c3f3c4f94262f9c15325f2872b239148.jpeg",
    address: "大井競馬場 第一駐車場 · 東京都品川区勝島2-1-2",
    coordinates: { lat: 35.59523932224367, lng: 139.74318623542786 },
    mapSourceUrl: flea,
    mapName: "大井競馬場 第一駐車場",
    specialHolidayHours: l(
      "Dec 27: 09:00–14:30 · visitor hours",
      "12 月 27 日 09:00–14:30 · 游客开放时间",
    ),
    ticketPrice: free,
    reservationRequired: false,
    estimatedDurationMinutes: 90,
    notes: l(
      "Parking Lot 1. Target arrival 08:45–09:00 and leave around 10:30. Check TRX for weather cancellations.",
      "第一停车场。建议 08:45–09:00 到，10:30 左右离开。天气取消公告以 TRX 为准。",
    ),
  },
  "cosme-tokyo": {
    ...partial,
    website: "https://www.cosme.net/store/shop/tokyo/",
    address: "東京都渋谷区神宮前1-14-27",
    openingHours: osh("11:00–21:00"),
  },
  kiddyland: {
    ...partial,
    website: "https://www.kiddyland.co.jp/shoplist/",
    openingHours: osh("11:00–20:00"),
    address: "原宿表参道 · 東京都渋谷区神宮前6-1-9",
  },
  donki: {
    ...partial,
    website: "https://www.donki.com/store/shop_detail.php?shop_id=255",
    address: "東京都豊島区南池袋1-22-5",
    openingHours: l("24 hours", "24 小时营业"),
  },
  laforet: {
    ...partial,
    website: laforetGuide,
    address: "東京都渋谷区神宮前1-11-6",
    coordinates: { lat: 35.66911, lng: 139.70541 },
    mapSourceUrl: osm("way", 139043545),
    brands: [
      brand("jouetie", laforetGuide, "4F"),
      brand("KBF", "https://www.laforet.ne.jp/shop_search/shop95", "4F"),
    ],
  },
  "beams-harajuku": {
    ...partial,
    ...officialBrand("BEAMS", "https://www.beams.co.jp/"),
    sourceUrl: teton,
    address: "東京都渋谷区神宮前3-24-7",
    brands: [
      brand("BEAMS", "https://www.beams.co.jp/"),
      brand("Teton Bros.", teton),
    ],
  },
  "niko-tokyo": shop(
    "https://www.adastria.co.jp/shop/nikoand-2384.html",
    "東京都渋谷区神宮前6-12-20 · J6Front1F・2F",
    undefined,
    "niko and ...",
    "1F / 2F",
  ),
  "beams-boy": shop(
    "https://www.beams.co.jp/shop/hry/",
    "東京都渋谷区神宮前3-25-14 · 1F",
    undefined,
    "BEAMS BOY",
  ),
  finetrack: shop(
    "https://www.finetrack.com/brandstore/",
    "東京都渋谷区神宮前6-13-8 · 1F・2F",
    "11:00–20:00",
    "finetrack",
  ),
  nanga: shop(
    "https://nanga.jp/shop/nanga-shop-harajuku/",
    "東京都渋谷区神宮前6-16-19 · 原宿WATビル101",
    undefined,
    "NANGA",
  ),
  "goldwin-harajuku": shop(
    goldwin,
    "東京都渋谷区神宮前6-10-12 · Citta 神宮前 1F",
    undefined,
    "Goldwin",
  ),
  "snow-peak": shop(
    "https://sbs.snowpeak.co.jp/omotesando/index.html",
    "東京都渋谷区神宮前6-2-6",
    "11:00–20:00",
    "Snow Peak",
  ),
  "tnf-mountain": shop(
    "https://www.goldwin.co.jp/store/ec/contents/common/shoplistpast/list/tenpo.html",
    "東京都渋谷区神宮前6-10-11 · 原宿ソフィアビル1F",
  ),
  "tnf-standard": shop(
    "https://www.goldwin.co.jp/store/ec/contents/common/shoplistpast/list/tenpo.html",
    "東京都渋谷区神宮前6-10-9",
  ),
  "and-wander": {
    ...partial,
    ...officialBrand("and wander", andWander, "South 2F"),
    address: "MIYASHITA PARK 南街区2F · 東京都渋谷区神宮前6-20-10",
    openingHours: osh("11:00–21:00"),
  },
  descente: shop(
    "https://store.descente.co.jp/descente/stores/descente-tokyo",
    "東京都渋谷区神宮前6-19-21",
    undefined,
    "DESCENTE",
  ),
  "ragtag-harajuku": shop(
    "https://www.ragtag.jp/real-store/0000000001",
    "東京都渋谷区神宮前5-17-9 · ヒューリック神宮前1F・2F",
    "11:00–20:00",
  ),
  "ragtag-meiji": {
    ...confirmed,
    unavailable: true,
    website: "https://www.ragtag.jp/blog/official/2025/12/23/112/",
    address: "神宮前タケオキクチビル 3F · 東京都渋谷区神宮前6-25-10",
    specialHolidayHours: l(
      "Closed permanently on 12 January 2026",
      "已于 2026 年 1 月 12 日结束营业",
    ),
    notes: l(
      "Use RAGTAG Harajuku or RAGTAG Shibuya for secondhand shopping.",
      "可去 RAGTAG 原宿店或涩谷店逛二手服装。",
    ),
  },
  "2nd-street-omote": {
    ...shop(
      "https://www.2ndstreet.jp/shop/details?shopsId=30887",
      "東京都渋谷区神宮前4-26-4",
      "11:00–21:00",
    ),
    notes: l(
      "The official store finder lists the Harajuku branch in the Omotesando area.",
      "品牌店铺目录将这家表参道附近的门店列为原宿店。",
    ),
  },
  "ragtag-shibuya": shop(
    "https://www.ragtag.jp/shop/",
    "東京都渋谷区神南1-17-7",
    "11:00–20:00",
  ),
  "kindal-harajuku": shop(
    "https://page.line.me/jng1915i",
    "東京都渋谷区神宮前4-29-3 · 表参道ビル3F",
  ),
  "kindal-shibuya": shop(
    "https://kaitori.kind.co.jp/shops.php",
    "東京都渋谷区宇田川町29-8 · 中村ビル",
  ),
  "brand-collect": shop(
    "https://brandcollect.com/shop/360/",
    "東京都渋谷区神宮前1-8-5 · 原宿マロンビル2F",
  ),
  "global-work": shop(
    "https://www.dot-st.com/globalwork/info/store/?store=31324",
    "東京都豊島区西池袋1-1-25 · 東武百貨店池袋店7F",
    undefined,
    "GLOBAL WORK",
    "7F",
  ),
  "cosme-ikebukuro": shop(
    "https://www.cosme.net/store/shop/lumine-ikebukuro/",
    "東京都豊島区西池袋1-11-1 · ルミネ池袋7F",
  ),
  miyashita: {
    ...partial,
    website: "https://www.miyashita-park.tokyo/",
    address: "東京都渋谷区神宮前6-20-10",
    coordinates: { lat: 35.66116, lng: 139.70171 },
    mapSourceUrl: osm("node", 13012902081),
    brands: [brand("and wander", andWander, "South 2F")],
  },
  "shibuya-sky": {
    ...partial,
    website: sky,
    address: "渋谷スクランブルスクエア 14F 入口 · 東京都渋谷区渋谷2-24-12",
    coordinates: { lat: 35.65829, lng: 139.70226 },
    mapSourceUrl: osm("node", 6952876785),
    openingHours: l("10:00–22:30", "10:00–22:30"),
    reservationRequired: true,
    estimatedDurationMinutes: 60,
    ticketPrice: l(
      "From 15:00: ¥3,400 online / ¥3,700 counter per adult · ¥10,200 online for 3",
      "15:00 起每位成人网购 ¥3,400／现场 ¥3,700 · 3 位网购 ¥10,200",
    ),
    notes: l(
      "Look for 15:40–16:00 admission for 3 adults. The official site sells up to 14 days ahead (Dec 13 by the published window). The exact release hour and availability are pending. If online adult tickets sell out, the counter also sells out.",
      "3 位成人，优先选 15:40–16:00 入场。官网最多提前 14 天售票，按规则推算为 12 月 13 日。具体开票时刻与余票待确认。成人网票售罄时，现场也不售票。",
    ),
  },
  "shibuya-parco": {
    ...partial,
    website: "https://shibuya.parco.jp/shop/",
    address: "東京都渋谷区宇田川町15-1",
    openingHours: l(
      "Most shops 11:00–21:00; some floors differ",
      "多数商品店 11:00–21:00，部分楼层时间不同",
    ),
    brands: [brand("FURFUR", parco, "4F")],
  },
  "shibuya-loft": officialBrand("LOFT", "https://www.loft.co.jp/"),
  hands: officialBrand("Hands", "https://shibuya.hands.net/"),
  alpen: {
    ...partial,
    website:
      "https://store.alpen-group.jp/Form/RealShop/ShopList.aspx?bid=0000&rsst=9",
    address: "ユニカビル B2F–8F · 東京都新宿区新宿3-23-7",
    openingHours: l(
      "Weekdays 11:00–22:00 · weekends / public holidays 10:00–22:00",
      "平日 11:00–22:00 · 周末／节假日 10:00–22:00",
    ),
    notes: l(
      "Shinjuku main store. The separate Sanchome branch has a different address.",
      "定位至新宿本店。新宿三丁目店为另外一家门店。",
    ),
  },
  "l-breath": {
    ...shop(
      "https://store.lbreath.supersports.com/23013",
      "東京都新宿区新宿4-1-11",
    ),
    sourceUrl: teton,
    brands: [brand("Teton Bros.", teton)],
  },
  ishii: shop(
    "https://global.yodobashi/stores/ishiisports/ishiisports-shinjuku-nishiguchi/",
    "東京都新宿区西新宿1-10-1 · ヨドバシ新宿西口駅前ビルB1F・B2F",
  ),
  foxfire: shop(
    "https://www.tiemco.co.jp/Form/RealShop/ShopDetail.aspx?rsid=3355012",
    "東京都渋谷区千駄ヶ谷5-24-2 · 新宿高島屋8F",
    undefined,
    "Foxfire",
    "8F",
  ),
  "beams-japan": { ...shop("https://www.beams.co.jp/feature/bjfloor_guide/", "東京都新宿区新宿3-32-6", "11:00–20:00", "BEAMS", "B1–5F"), mapQuery: "BEAMS JAPAN 3-32-6 Shinjuku Tokyo" },
  "lumine-1": {
    ...partial,
    website: lumine,
    address: "東京都新宿区西新宿1-1-5",
    openingHours: osh("11:00–21:00"),
    sourceUrl: "https://secure.lumine.ne.jp/shinjuku/information/hours/",
    brands: [
      brand(
        "UNITED ARROWS",
        "https://secure.lumine.ne.jp/shinjuku/floorguide/detail/?scd=000348",
        "B1 / 1F",
      ),
      brand("Demi-Luxe BEAMS", lumineGuide, "2F"),
      brand("Shinzone", lumineGuide, "2F"),
      brand(
        "JOURNAL STANDARD L’ESSAGE",
        "https://secure.lumine.ne.jp/shinjuku/floorguide/detail/?scd=000268",
        "3F",
      ),
      brand(
        "UNITED TOKYO",
        "https://secure.lumine.ne.jp/shinjuku/floorguide/detail/?scd=000369",
        "4F",
      ),
      brand("Snow Peak", "https://ec.snowpeak.co.jp/real-store-search", "5F"),
    ],
  },
  "lumine-2": {
    ...partial,
    website: lumine,
    address: "東京都新宿区新宿3-38-2",
    openingHours: osh("11:00–21:00"),
    sourceUrl: "https://secure.lumine.ne.jp/shinjuku/information/hours/",
    brands: [
      brand(
        "JOURNAL STANDARD relume",
        "https://pictona.lumine.ne.jp/scc-admin/asset/lumine/000002/000002/668c86bc.pdf#page=1",
        "4F",
      ),
    ],
  },
  "lumine-est": {
    ...partial,
    website: "https://www.lumine.ne.jp/est/",
    address: "東京都新宿区新宿3-38-1",
    brands: [
      brand(
        "FREAK’S STORE",
        "https://www.lumine.ne.jp/est/floorguide/detail/?scd=002097",
        "B2F",
      ),
      brand(
        "LOWRYS FARM",
        "https://www.lumine.ne.jp/est/floorguide/detail/?scd=002130",
        "2F",
      ),
      brand(
        "JEANASIS",
        "https://secure.lumine.ne.jp/est/floorguide/detail/?scd=002115",
        "3F",
      ),
    ],
  },
  newoman: {
    ...partial,
    website: "https://www.newoman.jp/shinjuku/",
    address: "東京都新宿区新宿4-1-6",
    brands: [
      brand(
        "AKOMEYA TOKYO",
        "https://www.akomeya.jp/store_info/store/sshinjuku/",
        "1F",
      ),
    ],
  },
  akomeya: {
    ...confirmed,
    ...officialBrand(
      "AKOMEYA TOKYO",
      "https://www.akomeya.jp/store_info/store/sshinjuku/",
      "1F",
    ),
    specialHolidayHours: l(
      "Dec 28: 11:00–20:30 · holiday changes begin Dec 31",
      "12 月 28 日 11:00–20:30 · 年末调整从 12 月 31 日起",
    ),
  },
  takashimaya: {
    website: "https://www.takashimaya.co.jp/shinjuku/",
    address: "東京都渋谷区千駄ヶ谷5-24-2",
    brands: [
      brand(
        "Foxfire",
        "https://www.tiemco.co.jp/Form/RealShop/ShopDetail.aspx?rsid=3355012",
        "8F",
      ),
    ],
  },
  "pit-inn": {
    address: "東京都新宿区新宿2-12-4 アコード新宿 B1",
    mapQuery: "新宿ピットイン 東京都新宿区新宿2-12-4",
    website: "https://pit-inn.com/artist_live_info/261227yoruotomo/",
    sourceUrl: "https://pit-inn.com/ticket/",
    openingHours: l("18:00 ticket collection · 19:00 doors · 19:30 show (JST)", "18:00 取票 · 19:00 开门 · 19:30 开演（日本时间）"),
    ticketPrice: l("¥5,500 each · ¥16,500 for three, one drink per person", "每人 ¥5,500 · 三人 ¥16,500，每人含一杯饮品"),
    reservationRequired: true,
    lastVerified: "2026-12-11",
    verificationStatus: "verified",
  },
  "kitamura-shinjuku": {
    website: "https://www.kitamuracamera.jp/",
    address: "東京都新宿区新宿3-26-14",
  },
  "map-camera": { website: "https://www.mapcamera.com/" },
  "used-camera-box": shop(
    "https://box.blog.jp/",
    "東京都新宿区西新宿1-13-7 · 大和家ビルB1",
  ),
  "used-camera-market": {
    ...partial,
    address: "東京都新宿区西新宿1-13-2 · 松原ビル2F",
    sourceUrl: "https://photoandculture-tokyo.com/shopdet.php?i=11",
  },
  "lemon-shinjuku": shop(
    "https://lemonsha.com/",
    "東京都新宿区西新宿1-15-4 · 第2セイコービル3F",
  ),
  "tokyo-used-camera": shop(
    "https://en.usedcamera.tokyo/pages/shinjuku",
    "東京都新宿区西新宿1-14-5 · 新和ビル4FB",
  ),
  yodobashi: {
    website: "https://www.yodobashi.com/ec/store/0011/",
    address: "東京都新宿区西新宿1-11-1",
    tags: ["Electronics"],
  },
  "cat-vision": {
    website: "https://cross-vision.jp/",
    address: "東京都新宿区新宿3-23-18",
    notes: l(
      "Watch the 3D cat from the area by Shinjuku Station’s East Exit.",
      "可在新宿站东口附近看巨型 3D 猫。",
    ),
  },
  godzilla: {
    website: "https://www.gracery.com/shinjuku/",
    address: "新宿東宝ビル · 東京都新宿区歌舞伎町1-19-1",
    notes: l("Street view from Kabukicho.", "从歌舞伎町街道观赏。"),
  },
  omoide: { plan: "A", website: "https://shinjuku-omoide.com/" },
  tocho: {
    ...confirmed,
    plan: "A",
    website: "https://www.zaimu.metro.tokyo.lg.jp/tochousha/goannai/tenbou",
    sourceUrl:
      "https://www.zaimu.metro.tokyo.lg.jp/documents/d/zaimu/tenboukaishitsu-pdf",
    specialHolidayHours: l(
      "Dec 28: South deck 09:30–22:00 · North deck closed",
      "12 月 28 日南展望台 09:30–22:00 · 北展望台休室",
    ),
    address: "東京都新宿区西新宿2-8-1",
    ticketPrice: free,
    reservationRequired: false,
    notes: l(
      "Free observation decks. Check the official calendar for the deck open on Dec 28.",
      "免费展望台。12 月 28 日开放的展望室以官方日历为准。",
    ),
  },
  "night-light": {
    plan: "A",
    ...partial,
    website: "https://tokyoprojectionmappingproject.jp/en/",
    openingHours: l(
      "December shows start at 17:30; see program calendar",
      "12 月场次从 17:30 开始，详细节目见官方日历",
    ),
    ticketPrice: free,
    reservationRequired: false,
    mapName: "東京都庁 都民広場",
    notes: l(
      "Projection mapping at Tokyo Metropolitan Government Building No. 1.",
      "在东京都厅第一本厅舍观看投影。",
    ),
  },

  "uniqlo-ginza": {
    ...officialBrand(
      "UNIQLO",
      "https://www.uniqlo.com/jp/ja/special-feature/ginza",
    ),
    ...partial,
    openingHours: osh("11:00–21:00"),
    address: "東京都中央区銀座6-9-5",
  },
  "muji-ginza": {
    ...officialBrand("MUJI", "https://www.muji.com/jp/ja/shop/detail/046604"),
    coordinates: { lat: 35.6733018, lng: 139.7653892 },
    mapSourceUrl: "https://mapfan.com/spots/SCWAY%2CI6S%2C12",
    ...partial,
    address: "東京都中央区銀座3-3-5",
    openingHours: osh("11:00–21:00"),
  },
  "gu-ginza": officialBrand("GU", "https://www.gu-global.com/jp/ja/"),
  itoya: officialBrand("Itoya", "https://www.ito-ya.co.jp/"),
  "ginza-six": {
    ...partial,
    website: "https://ginza6.tokyo/",
    address: "東京都中央区銀座6-10-1",
    brands: [brand("and wander", andWander, "4F")],
  },
  "standard-products": shop(
    "https://www.daiso-sangyo.co.jp/shop/detail/009170",
    "東京都中央区銀座3-2-1 · マロニエゲート銀座2 6F",
    "11:00–21:00",
    "Standard Products",
    "6F",
  ),
  "nitori-ginza": shop(
    "https://shop.nitori-net.jp/nitori/spot/detail?code=0000005903",
    "東京都中央区銀座2-4-6 · 銀座ベルビア館6F",
    undefined,
    "Nitori",
    "6F",
  ),
  "bic-yurakucho": {
    website: "https://www.biccamera.com/",
    tags: ["Electronics"],
  },
  "lemon-ginza": shop("https://lemonsha.com/", "東京都中央区銀座4-2-1"),
  kitte: {
    ...partial,
    website: "https://marunouchi.jp-kitte.jp/",
    address: "東京都千代田区丸の内2-7-2",
    brands: [
      brand(
        "Nakagawa Masashichi Shoten",
        "https://www.nakagawa-masashichi.jp/staffblog/store/s156129/",
        "4F",
      ),
    ],
  },
  "brick-square": {
    ...partial,
    website: "https://www.marunouchi.com/building/bricksquare/",
    address: "東京都千代田区丸の内2-6-1",
    brands: [
      brand("Goldwin", "https://www.marunouchi.com/tenants/10078/", "1F"),
    ],
  },
  "goldwin-marunouchi": shop(
    "https://www.marunouchi.com/tenants/10078/",
    "東京都千代田区丸の内2-6-1 · ブリックスクエア1F",
    undefined,
    "Goldwin",
    "1F",
  ),
  nakagawa: {
    ...partial,
    ...officialBrand(
      "Nakagawa Masashichi Shoten",
      "https://www.nakagawa-masashichi.jp/staffblog/store/s156129/",
      "4F",
    ),
    openingHours: osh("11:00–20:00"),
  },
  "tokyo-station": {
    website: "https://www.jreast.co.jp/",
    mapName: "東京駅 丸の内駅前広場",
  },
  "marunouchi-lights": {
    mapName: "丸の内仲通りビル",

    ...confirmed,
    website: "https://www.marunouchi.com/en/pickup/event/11233/",
    address: "東京都千代田区 丸の内仲通り",
    specialHolidayHours: l(
      "Dec 28: 16:00–midnight along Marunouchi Nakadori",
      "12 月 28 日 16:00–24:00 · 丸之内仲通",
    ),
    ticketPrice: free,
    reservationRequired: false,
    notes: l(
      "The pin marks a point along Nakadori. The separate Gyoko-dori display ends Dec 25.",
      "标记指向仲通沿线的参考点。行幸通的独立灯饰活动于 12 月 25 日结束。",
    ),
  },
  "character-street": {
    website: "https://www.tokyoeki-1bangai.co.jp/",
    address: "東京駅一番街 B1F · 八重洲側",
  },

  "shiba-park": {
    plan: "B",
    website: "https://www.tokyo-park.or.jp/park/shiba/",
  },
  akabanebashi: { plan: "B", mapName: "赤羽橋駅 赤羽橋口" },
  koenji: {
    mapName: "高円寺駅",
    notes: l(
      "Station reference for the surrounding secondhand shopping streets.",
      "以高圆寺站作为周边二手街区的定位参考。",
    ),
  },
  "jimbocho-outdoors": {
    website:
      "https://www.gotokyo.org/jp/destinations/central-tokyo/kanda-and-jimbocho/index.html",
  },
  "tokyo-tower": {
    ...confirmed,
    plan: "B",
    website: tower,
    sourceUrl: towerDecember,
    imageUrl: "https://en.tokyotower.co.jp/lightup/img/img_002.jpg",
    address: "東京都港区芝公園4-2-8",
    coordinates: { lat: 35.65861, lng: 139.74541 },
    mapSourceUrl: "https://mapcarta.com/28405892/Map",
    mapName: "東京タワー",
    specialHolidayHours: l(
      "Dec 28: warm-orange Landmark Light from sunset to 20:00 and 22:00 to midnight",
      "12 月 28 日暖橙色 Landmark Light：日落至 20:00，以及 22:00 至午夜",
    ),
    notes: l(
      "The 17:00–19:30 photo plan is within the published window. Infinity Diamond Veil runs 20:00–22:00. Exterior photos are free. The operator may change the schedule.",
      "计划的 17:00–19:30 拍摄窗口在官方时段内。20:00–22:00 为钻石灯光。拍摄外观免费，日历可能临时变更。",
    ),
  },

  fujiya: shop(
    "https://www.fujiya-camera.co.jp/shop/abouts/pg/1c-ca-access/",
    "東京都中野区中野5-61-1 · 中野タツミビル",
    "10:00–20:30",
  ),
  "2ndgear": {
    ...shop("https://shop.2ndgear.jp/", "東京都調布市深大寺北町6-56-19"),
    tags: ["Secondhand"],
    sourceUrl: "https://2ndgear.jp/companyoutline/calender/",
    openingHours: l(
      "Mon / Thu / Fri 15:00–19:00 · Sun 12:30–19:00",
      "周一／周四／周五 15:00–19:00 · 周日 12:30–19:00",
    ),
    notes: l(
      "Mitaka Tohachi branch, on the Chofu side of the city boundary.",
      "三鹰东八店位于三鹰与调布交界的调布一侧。",
    ),
  },
  "hikers-depot": {
    ...partial,
    website: "https://hikersdepot.jp/",
    sourceUrl: yamatomichi,
    address: "ニッセイ三鷹マンション2F · 東京都三鷹市下連雀4-15-33",
    brands: [brand("Yamatomichi", yamatomichi), brand("Teton Bros.", teton)],
  },
  "montbell-machida": {
    ...shop(
      montbellMachida,
      "東京都町田市鶴間3-4-1 · グランベリーパーク",
      undefined,
      "Montbell",
    ),
    notes: l(
      "An outlet option for a separate trip to Minami Machida. The Dec 26 itinerary goes to the Okachimachi branch.",
      "南町田的奥特莱斯备选，适合专程前往。12 月 26 日安排的是御徒町店。",
    ),
  },
  grandberry: {
    ...partial,
    website: "https://gbp.minamimachida-grandberrypark.com/",
    address: "東京都町田市鶴間3-4-1",
    brands: [brand("Montbell", montbellMachida)],
  },
  "run-boys": {
    ...partial,
    website: "https://rb-rg.jp/",
    sourceUrl: teton,
    address: "森忠ビルB1F · 東京都中央区日本橋馬喰町1-8-8",
    brands: [brand("Teton Bros.", teton), brand("Yamatomichi", yamatomichi)],
  },
  "photographic-museum": {
    website: "https://topmuseum.jp/e/contents/index.html",
  },
  teamlab: {
    website: "https://www.teamlab.art/e/tokyo/",
    address: "麻布台ヒルズ ガーデンプラザB B1F · 東京都港区麻布台1-2-4",
    reservationRequired: true,
  },
  artizon: {
    ...partial,
    website: "https://www.artizon.museum/en/",
    address: "東京都中央区京橋1-7-2",
  },
  mitsubishi: { website: "https://mimt.jp/english/" },
  sunshine: {
    ...partial,
    website: "https://sunshinecity.jp/observatory/access/",
    address: "東京都豊島区東池袋3-1 · サンシャイン60ビル60F",
  },
};
