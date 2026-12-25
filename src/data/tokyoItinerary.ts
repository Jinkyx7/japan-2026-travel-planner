import type { Localized, TimelineItem, TripDay } from "../types";
const l = (en: string, zh: string): Localized => ({ en, zh });
const stop = (
  id: string,
  time: string | undefined,
  en: string,
  zh: string,
  options: Omit<TimelineItem, "id" | "time" | "title"> = {},
): TimelineItem => ({ id, time, title: l(en, zh), ...options });

export const christmasStops = [
  stop(
    "shojo-manga",
    "16:30–17:45",
    "Shojo Manga Infinity",
    "国立新美术馆少女漫画展",
    {
      placeId: "shojo-manga",
      relatedPlaceIds: ["nact"],
      summary: l(
        "Go directly to the museum after dropping the bags. Aim to arrive before the 16:30 visit.",
        "放下行李后直接去美术馆，地铁及换乘预留 35–45 分钟，争取 16:30 前到馆。",
      ),
      note: l(
        "Take the Fukutoshin Line to Meiji-jingumae, then the Chiyoda Line to Nogizaka. Exit 6 leads to the museum. The exhibition is in Gallery 2E and closes at 20:00 on Friday, with last entry at 19:30.",
        "池袋乘副都心线到明治神宫前，再换千代田线到乃木坂。6 号出口直达美术馆。展览在 2E，周五 20:00 闭馆，19:30 停止入场。",
      ),
    },
  ),
  stop(
    "roppongi-market",
    "18:05–18:30",
    "Roppongi Hills Christmas Market",
    "六本木 Hills 圣诞市集",
    {
      placeId: "roppongi-market",
      kind: "food",
      note: l(
        "Allow 15–20 minutes to walk from the museum to O-Yane Plaza. A short stroll is enough; leave by 18:30 for the lights. The market closes at 21:00.",
        "从美术馆步行到大屋顶广场留 15–20 分钟，简单逛摊位即可，18:30 离开去赏灯。市集 21:00 结束。",
      ),
    },
  ),
  stop(
    "keyakizaka",
    "18:30–19:40",
    "Keyakizaka & Tokyo Midtown Garden lights",
    "榉坂通与 Tokyo Midtown Garden 灯光",
    {
      placeId: "keyakizaka",
      relatedPlaceIds: ["tokyo-midtown"],
      note: l(
        "18:30–18:50 Keyakizaka blue-white lights and Tokyo Tower photos. 18:50–19:10 walk to Tokyo Midtown Garden. 19:10–19:40 free MIDWINTER LIGHTS (snow forest, aurora) and Dreaming Tree; Dec 25 is the last day, 17:00–23:00, with crowd controls. No reservation. Leave by 19:40 for the 20:00 dinner; if the queue runs long, skip or visit briefly after dinner instead.",
        "18:30–18:50 榉坂通蓝白灯与东京塔拍照；18:50–19:10 步行至 Tokyo Midtown Garden；19:10–19:40 看免费 MIDWINTER LIGHTS 雪林、极光灯光及金色圣诞树。12月25日为最后一天，17:00–23:00，无需预约，现场有客流管制。19:40 最晚离开去吃20:00晚餐；排队过长就跳过或饭后再看。",
      ),
      transportSources: [
        {
          label: "Keyakizaka → Midtown Garden · 榉坂通至灯光秀",
          url: "https://www.google.com/maps/dir/?api=1&origin=Roppongi+Keyakizaka+Dori&destination=Tokyo+Midtown+Garden&travelmode=walking",
        },
        {
          label: "Midtown Christmas · 官方灯光秀",
          url: "https://www.tokyo-midtown.com/jp/event/8187/",
        },
        {
          label: "Midtown Garden → Futago · 灯光秀至餐厅",
          url: "https://www.google.com/maps/dir/?api=1&origin=Tokyo+Midtown+Garden&destination=%E5%A4%A7%E9%98%AA%E7%84%BC%E8%82%89%E3%83%9B%E3%83%AB%E3%83%A2%E3%83%B3%E3%81%B5%E3%81%9F%E3%81%94%E5%85%AD%E6%9C%AC%E6%9C%A8%E5%BA%97&travelmode=walking",
        },
      ],
    },
  ),
  stop(
    "futago-dinner",
    "20:00",
    "Futago Roppongi · wagyu yakiniku",
    "六本木 Futago · 和牛烧肉",
    {
      kind: "food",
      note: l(
        "Dinner is booked at Futago Roppongi, on the second floor near Roppongi Station. Leave Midtown Garden by 19:40; aim to reach the restaurant by 19:55.",
        "晚餐已订六本木 Futago，位于六本木站附近的 2 楼。19:40 前离开 Midtown Garden，目标 19:55 到餐厅。",
      ),
    },
  ),
];

const dec26: TripDay = {
  id: "dec-26",
  date: "2026-12-26",
  area: "Tokyo",
  nameJa: "池袋 · お台場",
  accommodationId: "ikebukuro",
  name: l("Ikebukuro Shopping & Odaiba Fireworks", "池袋购物与台场烟花"),
  summary: l(
    "Shop near home · lunch · drop bags · Odaiba fireworks at 19:00",
    "住宿附近购物 · 午餐 · 放回战利品 · 19:00 台场烟花",
  ),
  note: l(
    "Choose either character shops or everyday shopping this morning, rather than rushing through everything. Any unfinished shopping can be completed after returning to Ikebukuro on another day. Check the fireworks organizer for weather updates.",
    "上午在角色周边与生活购物中挑重点，不要求全部逛完。未买齐的留给其他晚上回池袋时补逛。出发前查看烟花主办方天气通知。",
  ),
  items: [
    stop(
      "ikebukuro-shopping",
      "~10:00–13:00",
      "Shopping near the Airbnb",
      "池袋住宿附近购物",
      {
        placeId: "sunshine-city",
        relatedPlaceIds: [
          "animate-ikebukuro",
          "uniqlo-ikebukuro",
          "muji-ikebukuro",
        ],
        note: l(
          "Choose Sunshine City character shops (KIDDY LAND, Sanrio, Ghibli and Pokémon), or UNIQLO Tobu and MUJI LUMINE. Animate is optional. These are alternatives, not four required stops; allow for individual opening times, with some stores opening at 11:00. Save @cosme for Harajuku on 28 December.",
          "太阳城看 KIDDY LAND、Sanrio、吉卜力、宝可梦等角色周边；也可选东武 UNIQLO 和 LUMINE MUJI。Animate 可选。这些是选择清单，不是四站全逛；部分店 11:00 才开。@cosme 留给 28 日原宿旗舰店。",
        ),
      },
    ),
    stop("lunch", "~13:00–14:00", "Lunch in Ikebukuro", "池袋午餐", {
      kind: "food",
      note: l(
        "Have lunch after shopping, before heading back to the Airbnb.",
        "购物结束后先吃午餐，再返回住宿。",
      ),
    }),
    stop(
      "luggage-drop",
      "~14:00–15:00",
      "Return to the Airbnb and leave purchases",
      "回住宿放购物战利品",
      {
        placeId: "ikebukuro",
        kind: "stay",
        note: l(
          "Return to the Airbnb after lunch to drop off shopping bags before leaving for Odaiba.",
          "午餐后回 Airbnb 放下购物袋，再出发前往台场。",
        ),
      },
    ),
    stop(
      "leave-ikebukuro",
      "15:00–15:30",
      "Leave Ikebukuro for Odaiba",
      "从池袋出发去台场",
      {
        kind: "train",
        emphasis: "deadline",
        note: l(
          "Aim to leave at 15:00, no later than 15:30. A possible route is JR to Shimbashi, then Yurikamome to Odaiba-kaihinkōen. Budget roughly 70–90 minutes door to door, including transfers and event crowds; check live routing before departure.",
          "争取 15:00 出发，最晚 15:30。可乘 JR 到新桥，换百合鸥线至台场海滨公园站。全程连步行、换乘及活动人流估留 70–90 分钟，出发前查实时路线。",
        ),
      },
    ),
    stop(
      "arrive-odaiba",
      "17:00",
      "Reach Odaiba Marine Park by 17:00",
      "17:00 前抵达台场海滨公园",
      { placeId: "odaiba-park", emphasis: "deadline" },
    ),
    stop(
      "viewing-position",
      "18:00",
      "Find a fireworks viewing spot by 18:00",
      "18:00 前找到烟花观看位置",
      { emphasis: "deadline" },
    ),
    stop(
      "fireworks",
      "19:00–19:05",
      "Odaiba Rainbow Fireworks · free",
      "台场彩虹烟花 · 免费",
      {
        placeId: "odaiba-fireworks",
        emphasis: "must-do",
        note: l(
          "The organizer may cancel in severe weather. Check the official event notice before leaving.",
          "恶劣天气可能取消，出门前检查官方活动通知。",
        ),
      },
    ),
    stop(
      "after-fireworks",
      "~19:15–21:00",
      "Waterfront lights and dinner",
      "海滨灯饰与晚餐",
      {
        kind: "food",
        relatedPlaceIds: ["aqua-city", "decks"],
        note: l(
          "Have dinner at Aqua City or DECKS and enjoy the waterfront. Fountain shows are optional and subject to the current schedule. Allow a generous return journey to Ikebukuro after the crowds.",
          "可在 Aqua City 或 DECKS 吃晚餐、看海滨夜景。喷泉按当天场次可选，人多时放宽回池袋的交通时间。",
        ),
      },
    ),
  ],
};

const dec27: TripDay = {
  id: "dec-27",
  date: "2026-12-27",
  area: "Tokyo",
  nameJa: "新宿 · 池袋",
  accommodationId: "ikebukuro",
  name: l("Shinjuku Gear, Used Cameras & Jazz", "新宿户外装备、二手相机与爵士"),
  summary: l(
    "Montbell first · Alpen TOKYO · used cameras · PIT INN confirmed for 3: collect tickets from 18:00, show at 19:30",
    "先逛 Montbell 新宿南口店 · Alpen TOKYO · 二手相机 · PIT INN 已确认 3 人：18:00 起取票，19:30 开演",
  ),
  note: l(
    "Outdoor shopping is moved earlier so 28 December remains available for a return visit if needed. Protect time for tent questions and fitting; L-Breath and additional camera shops are optional, not a checklist to complete.",
    "户外购物提前一天，没买齐可在 28 日视需要回访。优先留时间咨询帐篷和试装备；L-Breath 及额外相机店为可选，不要求全部逛完。",
  ),
  items: [
    stop(
      "montbell",
      "10:00–11:30",
      "Montbell Shinjuku South Exit · tents first",
      "Montbell 新宿南口店 · 先看帐篷",
      {
        placeId: "montbell-shinjuku",
        note: l(
          "Start here before other outdoor shops. Ask about lightweight solo hiking tents, packed weight and space. Stock and erected tent displays have not been confirmed; check the specific model with the shop before visiting.",
          "先逛这家，再比较其他户外店。重点询问轻量单人徒步帐篷、完整携带重量和内部空间。现货及搭建展示尚未确认，出发前按目标型号向门店核实。",
        ),
      },
    ),
    stop(
      "outdoor-gear",
      "~11:45–14:30",
      "Alpen TOKYO Shinjuku main store & lunch",
      "Alpen TOKYO 新宿本店与午餐",
      {
        placeId: "alpen",
        note: l(
          "Allow a proper visit to the outdoor floors and a lunch break. This is the Shinjuku main store, not the separate Shinjuku-sanchome store. Compare target items rather than visiting every floor.",
          "留足时间逛户外楼层并吃午餐。认准新宿本店，不是另开的新宿三丁目店。集中比较目标装备，不必每层都逛。",
        ),
      },
    ),
    stop(
      "l-breath",
      "If useful",
      "L-Breath Shinjuku · optional comparison",
      "L-Breath 新宿店 · 按需比价",
      {
        placeId: "l-breath",
        note: l(
          "Visit only if there are brands, sizes or items still to compare. Skip it if Montbell and Alpen have already met your needs.",
          "还有品牌、尺码或装备想比较才去；Montbell 和 Alpen 已满足需求就跳过。",
        ),
      },
    ),
    stop(
      "compare-cameras",
      "Afternoon",
      "Choose one or two used camera shops",
      "下午选一至两家二手相机店",
      {
        placeId: "kitamura-shinjuku",
        relatedPlaceIds: ["map-camera", "tokyo-used-camera"],
        note: l(
          "Start with Kitamura for film and digital cameras, or Map Camera for bodies and lenses. TOKYO USED CAMERA is another option for film and compact cameras. These are alternatives; do not rush through all three.",
          "北村看胶片及数码相机，或 Map Camera 比较机身镜头；TOKYO USED CAMERA 可补看胶片机和小数码。三家是备选，不必全部赶完。",
        ),
      },
    ),
    stop(
      "pit-inn",
      "18:00 / 19:00 / 19:30",
      "Shinjuku PIT INN · Otomo Yoshihide + Mitamura Kandagakudan?",
      "新宿 PIT INN · 大友良英＋三田村管打団？即兴爵士",
      {
        placeId: "pit-inn",
        emphasis: "confirmed-booking",
        summary: l(
          "Confirmed for 3. Collect and pay from 18:00, doors at 19:00, show at 19:30 JST. ¥5,500 each, ¥16,500 total, including one drink each.",
          "已确认 3 人。日本时间 18:00 起付款取票，19:00 开门，19:30 开演。每人 ¥5,500，三人共 ¥16,500，每人含一杯饮品。",
        ),
        note: l(
          "After camera shopping, head to the B1 counter at Accord Shinjuku (2-12-4 Shinjuku) before doors open. Give the reservation name or show the confirmation email. Tickets are ¥5,500 each (¥16,500 for three, including one drink per person). Pay at the counter, with no booking fee or advance payment; bring ¥16,500 in cash as backup, as Visa and Mastercard are not confirmed for this booking. At 19:00, wait on B1 for staff to call names in booking order. Seating is unassigned, so arrive early if you want to sit together. If your group size changes, contact the venue by 26 December (Japan time). Take the Fukutoshin Line from Shinjuku-sanchome back to Ikebukuro after the show.",
          "逛完相机店，开门前到新宿 2-12-4 Accord Shinjuku 大楼 B1 柜台，报订位姓名或出示确认邮件。每人 ¥5,500，三人共 ¥16,500，每人含一杯饮品。柜台付款，无预付或手续费；这笔订位未核实可刷 Visa 或 Mastercard，建议备好 ¥16,500 日元现金。19:00 在 B1 等工作人员按订位顺序叫名字。座位不指定，想坐一起就早点到。若人数有变，请最晚在 12 月 26 日（日本时间）联系场地。散场后可从新宿三丁目搭副都心线回池袋。",
        ),
      },
    ),
  ],
};

const dec28: TripDay = {
  id: "dec-28",
  date: "2026-12-28",
  area: "Tokyo",
  nameJa: "代官山 · 渋谷 · 南青山 · 表参道 · 原宿",
  accommodationId: "ikebukuro",
  name: l(
    "Daikanyama to Harajuku · Streets, Books & Beauty",
    "代官山至原宿 · 街区、书店与美妆",
  ),
  summary: l(
    "Daylight cafés and streets · used tennis rackets · @cosme and shops in the evening",
    "白天咖啡与街拍 · 二手网球拍 · 晚间 @cosme 和商场",
  ),
  note: l(
    "This is a flexible route, not a requirement to visit every shop. If outdoor purchases are unfinished, use part of today for a Shinjuku return and shorten this route. No SHIBUYA SKY, Ginza, Shiba Park or separate Tokyo Tower visit.",
    "这是弹性路线，不是全部店铺打卡清单。若户外装备没买齐，可用部分时间回新宿，并删减当天街区。取消涩谷 SKY、银座、芝公园及东京铁塔专程拍摄。",
  ),
  items: [
    stop(
      "daikanyama",
      "~09:30–11:30",
      "Daikanyama T-SITE, books and cafés",
      "代官山蔦屋书店、小街与咖啡",
      {
        placeId: "daikanyama-tsite",
        note: l(
          "Enjoy the bookstore and nearby low-rise streets in daylight. Boutiques have individual opening hours; do not expect every shop to be open in the early morning.",
          "趁白天逛书店、低层街区和咖啡馆。精品小店开门时间各异，早上不一定全部营业。",
        ),
      },
    ),
    stop(
      "daikanyama-lunch",
      "~11:30–12:30",
      "Lunch in Daikanyama",
      "代官山午餐",
      { kind: "food" },
    ),
    stop(
      "shibuya",
      "~12:30–14:30",
      "Shibuya · used tennis rackets and one shopping stop",
      "涩谷 · 二手球拍与精选购物",
      {
        placeId: "tennis-846",
        relatedPlaceIds: ["shibuya-parco", "miyashita", "scramble"],
        note: l(
          "Check used tennis rackets at Tennis 846; availability and year-end hours need checking. Choose PARCO or MIYASHITA PARK, not both. Travel on to Omotesando by Metro or taxi if tired rather than forcing a long walk.",
          "Tennis 846 看二手网球拍，具体库存及年末营业需核对。PARCO、MIYASHITA PARK 二选一。累了可坐地铁或出租去表参道，不必全程步行。",
        ),
      },
    ),
    stop(
      "aoyama",
      "~15:00–17:00",
      "Minami-Aoyama to Omotesando · architecture and a café",
      "南青山至表参道 · 建筑街拍与咖啡",
      {
        placeId: "minami-aoyama",
        note: l(
          "Stroll the design and fashion streets, then continue toward Harajuku. No museum admission is scheduled. Cat Street is an optional alternative, not an extra full return walk to Shibuya.",
          "沿设计与时装街巷散步，再往原宿走。不安排美术馆入场。猫街是替代路线，不额外折回涩谷走完全程。",
        ),
      },
    ),
    stop(
      "harajuku-fashion",
      "~17:00–18:15",
      "Harajuku · one vintage shop or Laforet",
      "原宿 · 古着店或 Laforet 选一家",
      {
        placeId: "2nd-street-omote",
        relatedPlaceIds: ["laforet", "kiddyland"],
        note: l(
          "Choose 2nd STREET for secondhand clothes or Laforet for Japanese fashion. Laforet normally closes at 20:00. KIDDY LAND is optional if character shopping in Ikebukuro was enough.",
          "二手衣服选 2nd STREET，日系服装选 Laforet，二选一。Laforet 通常 20:00 关门。池袋已逛够角色周边的话，KIDDY LAND 就跳过。",
        ),
      },
    ),
    stop(
      "cosme",
      "~18:15–19:00",
      "@cosme TOKYO flagship · must-do",
      "@cosme TOKYO 旗舰店 · 必去",
      {
        placeId: "cosme-tokyo",
        emphasis: "must-do",
        note: l(
          "Keep beauty shopping for the evening; regular opening hours are 11:00–21:00. Check year-end changes. There is no need to repeat @cosme in Ikebukuro.",
          "晚间留给美妆，平常营业 11:00–21:00，年末以门店公告为准。不再重复安排池袋 @cosme。",
        ),
      },
    ),
    stop(
      "dinner-and-pack",
      "19:30",
      "Ikebukuro Sushi Sora · omakase dinner",
      "池袋寿司・空 · Omakase 晚餐",
      {
        kind: "food",
        note: l(
          "Leave @cosme by 19:00 and allow about 20–30 minutes for the train and walk. The restaurant is a one-minute walk from JR Ikebukuro East Exit. Non-smoking counter; seating is 90 minutes. Pack for Narita after dinner.",
          "最晚 19:00 离开 @cosme，地铁及步行预留约 20–30 分钟。从 JR 池袋站东口步行约 1 分钟。禁烟吧台，用餐限 90 分钟；饭后回去收拾行李。",
        ),
      },
    ),
  ],
};

export const tokyoFullDays: TripDay[] = [dec26, dec27, dec28];
