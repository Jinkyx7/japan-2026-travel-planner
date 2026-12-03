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
    "16:30–18:00",
    "Shojo Manga Infinity",
    "国立新美术馆少女漫画展",
    {
      placeId: "shojo-manga",
      relatedPlaceIds: ["nact"],
      note: l(
        "Special Exhibition Gallery 2E. On Friday the exhibition closes at 20:00, with last entry at 19:30.",
        "特展展厅 2E。周五展览 20:00 闭馆，19:30 停止入场。",
      ),
    },
  ),
  stop(
    "roppongi-market",
    "~18:20",
    "Roppongi Hills Christmas Market",
    "六本木 Hills 圣诞市集",
    {
      placeId: "roppongi-market",
      kind: "food",
      note: l(
        "Browse the stalls and grab dinner at O-Yane Plaza. The market ends at 21:00.",
        "在大屋顶广场逛市集、吃小吃和晚餐。市集 21:00 结束。",
      ),
    },
  ),
  stop(
    "keyakizaka",
    "~19:30",
    "Keyakizaka illumination & Tokyo Tower view",
    "榉坂通灯饰与东京铁塔远景",
    {
      placeId: "keyakizaka",
      note: l(
        "The SNOW & BLUE display runs until 22:00. Tokyo Tower lists a Christmas light-up from sunset to midnight. Record the color you actually saw.",
        "蓝白灯饰持续至 22:00。东京铁塔官方列出日落至午夜的圣诞特别灯光。请记录实际看到的颜色。",
      ),
    },
  ),
];

const dec26: TripDay = {
  id: "dec-26",
  date: "2026-12-26",
  area: "Tokyo",
  nameJa: "御徒町 · 秋葉原 · お台場",
  accommodationId: "ikebukuro",
  name: l("Outdoor Gear, Akihabara & Fireworks", "户外装备、秋叶原与台场烟花"),
  summary: l(
    "Montbell first · Akihabara highlights · free Odaiba fireworks at 19:00",
    "先逛 Montbell · 精简秋叶原 · 19:00 台场免费烟花",
  ),
  note: l(
    "Keep camera shops, crafts and arcades flexible. Protect the 15:30 departure from Akihabara and check the fireworks organizer for weather updates.",
    "相机店、手工艺与游戏厅按时间挑选。务必保留 15:30 离开秋叶原的时间，并查看主办方的天气通知。",
  ),
  items: [
    stop(
      "montbell",
      undefined,
      "Montbell Okachimachi · confirmed",
      "Montbell 御徒町店 · 已确定",
      {
        timeLabel: l("Morning", "上午"),
        placeId: "montbell-okachimachi",
        note: l(
          "Start at the third-floor camping section to ask about hiking tents and compare footwear and packs. Then walk via 2k540 and SEEKBASE toward Akihabara.",
          "先去 3 楼露营用品区看登山帐篷，也可以试登山鞋、比较背包。逛完沿 2k540、SEEKBASE 走到秋叶原。",
        ),
      },
    ),
    stop(
      "craft-and-camera",
      undefined,
      "Crafts and used cameras along the way",
      "顺路挑选手工艺店与二手相机店",
      {
        timeLabel: l("Late morning", "上午稍晚"),
        note: l(
          "Pick a couple of shops from the nearby list, such as 2k540, SEEKBASE, 2nd BASE or TOKYO CAMERA.",
          "从附近地点中挑几家，例如 2k540、SEEKBASE、2nd BASE 或 TOKYO CAMERA。",
        ),
      },
    ),
    stop("akihabara", undefined, "A short Akihabara visit", "秋叶原精简体验", {
      timeLabel: l("Early afternoon", "午后"),
      note: l(
        "Choose among Radio Kaikan, Gachapon Kaikan and a GiGO arcade. Leave enough time to get to Odaiba.",
        "在 Radio Kaikan、扭蛋会馆和 GiGO 游戏厅中按时间挑选，预留前往台场的时间。",
      ),
    }),
    stop(
      "leave-akihabara",
      "15:30",
      "Leave Akihabara by 15:30",
      "最晚 15:30 离开秋叶原",
      { kind: "train", emphasis: "deadline" },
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
          "Fixed event. The organizer may cancel in severe weather.",
          "固定活动。恶劣天气时，主办方可能取消。",
        ),
      },
    ),
    stop(
      "after-fireworks",
      undefined,
      "Fountain, waterfront lights & dinner",
      "音乐喷泉、海滨夜景与晚餐",
      {
        timeLabel: l("After fireworks", "烟花结束后"),
        kind: "food",
        note: l(
          "Choose a 19:30 or 20:15 fountain show, stroll through Beach Reflections, and eat at Aqua City or DECKS if convenient.",
          "可选 19:30 或 20:15 的喷泉场次，顺路看海滨光影，在 Aqua City 或 DECKS 用餐。",
        ),
      },
    ),
  ],
};

const dec27: TripDay = {
  id: "dec-27",
  date: "2026-12-27",
  area: "Tokyo",
  nameJa: "大井 · 原宿 · 渋谷",
  accommodationId: "ikebukuro",
  name: l("Flea Market, Harajuku & Shibuya", "跳蚤市场、原宿与涩谷"),
  summary: l(
    "Oi Racecourse flea market · Japanese brands · SHIBUYA SKY pending",
    "大井竞马场跳蚤市场 · 日本本土品牌 · 涩谷 SKY 待购票",
  ),
  note: l(
    "Choose outdoor brands and secondhand fashion along the walking route. If you miss SHIBUYA SKY tickets, use the time for shopping or another observation deck.",
    "沿步行路线挑选专业户外品牌与二手服装店。如果没买到涩谷 SKY 门票，可继续逛街或考虑其他观景台。",
  ),
  items: [
    stop(
      "oi-flea",
      "08:45–10:30",
      "Oi Racecourse flea market",
      "大井竞马场跳蚤市场",
      {
        placeId: "oi-flea",
        note: l(
          "Arrive around 08:45–09:00 and leave around 10:30. The published visitor hours are 09:00–14:30. Use Parking Lot 1; severe weather may cancel the event.",
          "建议 08:45–09:00 到，10:30 左右离开。官方游客开放时间为 09:00–14:30。会场在第一停车场，天气不佳可能取消。",
        ),
      },
    ),
    stop("to-harajuku", "~10:30", "Travel to Harajuku", "前往原宿", {
      kind: "train",
    }),
    stop(
      "harajuku",
      undefined,
      "@cosme TOKYO, Laforet & KIDDY LAND",
      "逛 @cosme TOKYO、Laforet 与 KIDDY LAND",
      {
        timeLabel: l("Late morning / early afternoon", "上午稍晚／午后"),
        placeId: "cosme-tokyo",
        relatedPlaceIds: ["laforet", "kiddyland"],
      },
    ),
    stop(
      "walk-to-shibuya",
      undefined,
      "Walk Cat Street to MIYASHITA PARK",
      "沿猫街步行至 MIYASHITA PARK",
      {
        placeId: "cat-street",
        relatedPlaceIds: ["miyashita"],
        note: l(
          "Pick outdoor gear or secondhand fashion stops that fit the time before your SHIBUYA SKY entry.",
          "根据涩谷 SKY 的入场时间，顺路挑选户外装备店或二手服装店。",
        ),
      },
    ),
    stop(
      "shibuya-sky",
      "15:40–16:00",
      "SHIBUYA SKY · target entry window",
      "涩谷 SKY · 目标入场时段",
      {
        placeId: "shibuya-sky",
        emphasis: "booking",
        note: l(
          "Three adults, pending timed tickets. Use your booked entry time. If sold out, keep shopping or choose another observation deck.",
          "3 位成人，待购指定时段门票。以实际买到的入场时间为准；售罄则继续逛街或改去其他观景台。",
        ),
      },
    ),
    stop(
      "shibuya",
      undefined,
      "Shibuya PARCO & Scramble Crossing",
      "涩谷 PARCO 与十字路口",
      {
        timeLabel: l("Late afternoon", "傍晚"),
        placeId: "shibuya-parco",
        relatedPlaceIds: ["scramble"],
        note: l(
          "Browse Japanese fashion at your own pace.",
          "按自己的节奏逛日本本土服装。",
        ),
      },
    ),
    stop(
      "donki",
      undefined,
      "Don Quijote after returning to Ikebukuro",
      "返回池袋后逛唐吉诃德",
      {
        timeLabel: l("Evening", "晚上"),
        placeId: "donki",
      },
    ),
  ],
};

const dec28: TripDay = {
  id: "dec-28",
  date: "2026-12-28",
  area: "Tokyo",
  nameJa: "新宿 · 銀座 · 東京タワー",
  accommodationId: "ikebukuro",
  name: l("Shinjuku, Ginza & Tokyo Tower", "新宿、银座与东京铁塔"),
  summary: l(
    "Outdoor gear · used cameras · UNIQLO and MUJI · flexible evening",
    "户外装备 · 二手相机 · 优衣库与无印良品 · 晚间条件行程",
  ),
  note: l(
    "Use your 25 December Tokyo Tower sighting to choose the evening. Before Plan B, check the official light-up calendar for the warm-orange Landmark Light.",
    "按 12 月 25 日的东京铁塔观赏结果选晚间方案。出发执行方案 B 前，请用官方灯光日历确认暖橙色 Landmark Light。",
  ),
  items: [
    stop(
      "outdoor-gear",
      undefined,
      "Shinjuku outdoor gear",
      "上午逛新宿专业户外装备",
      {
        timeLabel: l("Morning", "上午"),
        placeId: "alpen",
        relatedPlaceIds: ["l-breath"],
      },
    ),
    stop(
      "compare-cameras",
      undefined,
      "Compare used camera prices",
      "比较二手相机价格",
      {
        note: l(
          "Choose a couple of nearby shops, such as Shinjuku Kitamura Camera and Map Camera.",
          "按时间挑两家附近门店，例如新宿北村写真机店和 Map Camera。",
        ),
      },
    ),
    stop(
      "fashion",
      undefined,
      "Japanese fashion & lifestyle",
      "日本本土服装与生活杂货",
      {
        placeId: "lumine-1",
        relatedPlaceIds: ["lumine-2"],
        note: l(
          "Prioritize LUMINE 1 and LUMINE 2. Choose other shops from the nearby list.",
          "优先逛 LUMINE 1 和 LUMINE 2，其他门店从附近地点中挑选。",
        ),
      },
    ),
    stop(
      "shinjuku-street-views",
      undefined,
      "3D Cat & Godzilla Head",
      "新宿巨型 3D 猫咪与哥斯拉街景",
      {
        placeId: "cat-vision",
        relatedPlaceIds: ["godzilla"],
      },
    ),
    stop(
      "ginza",
      undefined,
      "UNIQLO and MUJI in Ginza",
      "前往银座逛优衣库与无印良品",
      {
        timeLabel: l("Afternoon", "下午"),
        placeId: "uniqlo-ginza",
        relatedPlaceIds: ["muji-ginza"],
      },
    ),
    stop(
      "plan-a",
      undefined,
      "Ginza & Marunouchi, or an evening in Shinjuku",
      "银座与丸之内夜景，或新宿夜游",
      {
        timeLabel: l("Evening", "晚上"),
        plan: "A",
        note: l(
          "Continue shopping, then choose Tokyo Station and Marunouchi Illumination or Omoide Yokocho, the free government observatory and TOKYO Night & Light.",
          "可以继续逛银座，再选东京站与丸之内灯饰；或回新宿逛思出横丁、免费都厅展望台与投影灯光秀。",
        ),
      },
    ),
    stop(
      "plan-b",
      "17:00–19:30",
      "Photograph the warm-orange Tokyo Tower",
      "拍摄暖橙色东京铁塔",
      {
        plan: "B",
        placeId: "tokyo-tower",
        relatedPlaceIds: ["shiba-park", "akabanebashi"],
        note: l(
          "Try Shiba Park, Akabanebashi and Tokyo Tower. The official calendar lists warm-orange Landmark Light from sunset to 20:00 and again from 22:00 to midnight.",
          "到芝公园、赤羽桥和东京铁塔取景。官方日历列出的暖橙色 Landmark Light 时段为日落至 20:00，以及 22:00 至午夜。",
        ),
      },
    ),
  ],
};

export const tokyoFullDays: TripDay[] = [dec26, dec27, dec28];
