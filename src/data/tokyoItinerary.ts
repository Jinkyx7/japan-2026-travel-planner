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
      summary: l(
        "Leave Ikebukuro around 15:35. Allow 35–45 minutes for the Metro and transfer, then arrive before the 16:30 visit.",
        "约 15:35 从池袋出发，地铁及换乘预留 35–45 分钟，争取 16:30 前到馆。",
      ),
      note: l(
        "Take the Fukutoshin Line to Meiji-jingumae, then the Chiyoda Line to Nogizaka. Exit 6 leads to the museum. The exhibition is in Gallery 2E and closes at 20:00 on Friday, with last entry at 19:30.",
        "池袋乘副都心线到明治神宫前，再换千代田线到乃木坂。6 号出口直达美术馆。展览在 2E，周五 20:00 闭馆，19:30 停止入场。",
      ),
    },
  ),
  stop(
    "roppongi-market",
    "~18:20–19:20",
    "Roppongi Hills Christmas Market",
    "六本木 Hills 圣诞市集",
    {
      placeId: "roppongi-market",
      kind: "food",
      note: l(
        "Allow 15–20 minutes to walk from the museum to O-Yane Plaza. Browse the stalls and have dinner before the market closes at 21:00.",
        "从美术馆步行到大屋顶广场留 15–20 分钟，逛市集、吃晚餐。市集 21:00 结束。",
      ),
    },
  ),
  stop(
    "keyakizaka",
    "~19:30–20:00",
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
    "Shopping times are flexible. Aim to leave Akihabara at 15:15, by 15:30 at the latest. Check the fireworks organizer for weather updates.",
    "购物时间弹性安排。秋叶原争取 15:15 出发，最晚 15:30 离开。出门前查看烟花主办方的天气通知。",
  ),
  items: [
    stop(
      "montbell",
      "10:00–11:15",
      "Montbell Okachimachi · confirmed",
      "Montbell 御徒町店 · 已确定",
      {
        placeId: "montbell-okachimachi",
        note: l(
          "Leave Ikebukuro around 09:15 and allow 35–45 minutes door to door by JR Yamanote Line to Okachimachi. Start on the third floor for hiking tents, then compare footwear and packs.",
          "约 09:15 从池袋出发，搭 JR 山手线到御徒町，连步行预留 35–45 分钟。到店后先去 3 楼看登山帐篷，再试鞋、看背包。",
        ),
      },
    ),
    stop(
      "craft-and-camera",
      "~11:15–12:35",
      "Crafts and used cameras along the way",
      "顺路挑选手工艺店与二手相机店",
      {
        note: l(
          "Walk via 2k540 and SEEKBASE toward Akihabara. Pick one or two craft or camera shops, then get a quick lunch nearby.",
          "沿 2k540、SEEKBASE 步行去秋叶原。手工艺和相机店挑一两家，中途简单吃个午餐。",
        ),
      },
    ),
    stop(
      "akihabara",
      "~12:35–15:10",
      "A short Akihabara visit",
      "秋叶原精简体验",
      {
        note: l(
          "Choose among Radio Kaikan, Gachapon Kaikan and a GiGO arcade. Leave enough time to get to Odaiba.",
          "在 Radio Kaikan、扭蛋会馆和 GiGO 游戏厅中按时间挑选，预留前往台场的时间。",
        ),
      },
    ),
    stop(
      "leave-akihabara",
      "15:30",
      "Leave Akihabara by 15:30",
      "最晚 15:30 离开秋叶原",
      {
        kind: "train",
        emphasis: "deadline",
        note: l(
          "Aim to leave at 15:15. Take JR from Akihabara to Shimbashi, transfer to Yurikamome and get off at Odaiba-kaihinkōen. Allow about 45–60 minutes including the transfer and walk, with extra time for fireworks crowds before 17:00.",
          "争取 15:15 离开。秋叶原乘 JR 到新桥，换百合鸥线至台场海滨公园站。换乘、候车和步行估约 45–60 分钟，另留烟花人流缓冲，17:00 前到海滨。",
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
          "Fixed event. The organizer may cancel in severe weather.",
          "固定活动。恶劣天气时，主办方可能取消。",
        ),
      },
    ),
    stop(
      "after-fireworks",
      "~19:15–21:00",
      "Fountain, waterfront lights & dinner",
      "音乐喷泉、海滨夜景与晚餐",
      {
        kind: "food",
        note: l(
          "Choose one fountain show at 19:30 or 20:15, then have dinner or see the waterfront lights depending on queues. Allow about 60 minutes for the return to Ikebukuro, with extra time if entrances are crowded.",
          "喷泉选 19:30 或 20:15 一场，按排队情况安排晚餐及海滨光影。回池袋预留约 60 分钟，进站人多可再放宽。",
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
    "Leave Ikebukuro around 07:40. Keep the afternoon shopping flexible around the ticketed SHIBUYA SKY entry. If sold out, use the time for shopping or another observation deck.",
    "约 07:40 从池袋出发。下午购物跟着涩谷 SKY 的实际入场时间调整。没买到票就继续逛街，或改去其他观景台。",
  ),
  items: [
    stop(
      "oi-flea",
      "09:00–10:30",
      "Oi Racecourse flea market",
      "大井竞马场跳蚤市场",
      {
        placeId: "oi-flea",
        summary: l(
          "Leave Ikebukuro about 07:40 and aim to reach Parking Lot 1 around 08:45 for the 09:00 opening.",
          "约 07:40 从池袋出发，08:45 左右到第一停车场，09:00 开市。",
        ),
        note: l(
          "Allow about 55–70 minutes door to door. Take JR Yamanote to Hamamatsucho, then a local Tokyo Monorail train to Ōi Keibajō-mae and walk to Parking Lot 1. The market runs 09:00–14:30 and may be canceled for weather.",
          "全程预留约 55–70 分钟。乘 JR 山手线到滨松町，换东京单轨普通车到大井竞马场前站，步行至第一停车场。官方开放 09:00–14:30，天气不佳可能取消。",
        ),
      },
    ),
    stop("to-harajuku", "~10:30–11:25", "Travel to Harajuku", "前往原宿", {
      kind: "train",
      note: l(
        "Allow about 45–55 minutes to walk back to the monorail, change at Hamamatsucho and reach JR Harajuku.",
        "步行回单轨站，在滨松町换 JR 山手线到原宿，预留约 45–55 分钟。",
      ),
    }),
    stop(
      "harajuku",
      "~11:25–14:10",
      "@cosme TOKYO, Laforet & KIDDY LAND",
      "逛 @cosme TOKYO、Laforet 与 KIDDY LAND",
      {
        placeId: "cosme-tokyo",
        relatedPlaceIds: ["laforet", "kiddyland"],
        note: l(
          "Start near Harajuku Station, then head toward Omotesando. Leave about 45 minutes for lunch and pick nearby shops as time allows.",
          "先逛原宿站周边，再往表参道走。预留约 45 分钟吃午饭，附近店铺有时间再加。",
        ),
      },
    ),
    stop(
      "walk-to-shibuya",
      "~14:10–15:15",
      "Walk Cat Street to MIYASHITA PARK",
      "沿猫街步行至 MIYASHITA PARK",
      {
        placeId: "cat-street",
        relatedPlaceIds: ["miyashita"],
        note: l(
          "Allow 25–35 minutes for the walk, with time for one or two shops. Around 15:15, head toward the SHIBUYA SKY entrance at Shibuya Scramble Square.",
          "步行预留 25–35 分钟，穿插一两家门店即可。约 15:15 往涩谷 Scramble Square 的展望台入口走。",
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
          "Three adults, timed tickets pending. Aim to be at the 14F entrance by 15:25 if booking 15:40. Allow about 15 minutes before your actual entry and keep the plan open until about 17:05 for the visit. If sold out, keep shopping or choose another observation deck.",
          "3 位成人，待购指定时段门票。若买到 15:40 的票，目标 15:25 到 14 楼入口。按实际票面时间提前约 15 分钟，并预留至约 17:05 观景。售罄就继续逛街或改去其他观景台。",
        ),
      },
    ),
    stop(
      "shibuya",
      "~17:10–19:30",
      "Shibuya PARCO & Scramble Crossing",
      "涩谷 PARCO 与十字路口",
      {
        placeId: "shibuya-parco",
        relatedPlaceIds: ["scramble"],
        note: l(
          "See the crossing, visit PARCO and have dinner near Shibuya. Then allow about 30–45 minutes to return to Ikebukuro.",
          "看十字路口、逛 PARCO，在涩谷附近吃晚饭。回池袋预留约 30–45 分钟。",
        ),
      },
    ),
    stop(
      "donki",
      undefined,
      "Don Quijote after returning to Ikebukuro",
      "返回池袋后逛唐吉诃德",
      {
        timeLabel: l("Around 20:15 onward", "约 20:15 起"),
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
    "Shop at a relaxed pace and use your 25 December Tokyo Tower sighting to choose the evening. For Plan B, leave Ginza around 16:30 and check the official light-up calendar before heading out.",
    "购物时间可调整。按 12 月 25 日的东京铁塔观赏结果选择晚间方案。选方案 B 就约 16:30 离开银座，出发前再核对官方灯光日历。",
  ),
  items: [
    stop(
      "shinjuku-street-views",
      "~10:20–10:55",
      "3D Cat & Godzilla Head",
      "新宿巨型 3D 猫咪与哥斯拉街景",
      {
        placeId: "cat-vision",
        relatedPlaceIds: ["godzilla"],
        note: l(
          "Leave Ikebukuro around 09:45. Allow about 25–35 minutes to reach the Shinjuku East Exit area by JR, including the walk. See the two outdoor sights before the shops open.",
          "约 09:45 从池袋出发，乘 JR 到新宿东口一带，连步行留约 25–35 分钟。店开门前先拍两个户外街景。",
        ),
      },
    ),
    stop(
      "outdoor-gear",
      "~11:00–12:25",
      "Shinjuku outdoor gear",
      "上午逛新宿专业户外装备",
      {
        placeId: "alpen",
        relatedPlaceIds: ["l-breath"],
        note: l(
          "Start when the Shinjuku main store normally opens on weekdays at 11:00, then walk to L-Breath. Check any year-end opening changes.",
          "按 Alpen TOKYO 新宿本店平日 11:00 开门安排，再步行去 L-Breath。出发前核对年末营业调整。",
        ),
      },
    ),
    stop(
      "compare-cameras",
      "~12:25–13:40",
      "Compare used camera prices",
      "比较二手相机价格",
      {
        note: l(
          "Take a quick lunch break and choose one or two camera shops nearby, such as Shinjuku Kitamura Camera or Map Camera.",
          "简单午餐后挑一两家附近的相机店，例如新宿北村写真机店或 Map Camera。",
        ),
      },
    ),
    stop(
      "fashion",
      "~13:40–14:40",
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
      "ginza",
      "~15:15–16:30",
      "UNIQLO and MUJI in Ginza",
      "前往银座逛优衣库与无印良品",
      {
        placeId: "uniqlo-ginza",
        relatedPlaceIds: ["muji-ginza"],
        note: l(
          "Leave Shinjuku around 14:40. Allow 30–35 minutes door to door via the Marunouchi Line to Ginza. If going to Tokyo Tower, finish the priority shops by 16:30.",
          "约 14:40 离开新宿，搭丸之内线到银座，连步行留 30–35 分钟。若晚间去东京铁塔，优先逛两家店，16:30 左右结束。",
        ),
      },
    ),
    stop(
      "plan-a",
      "~17:30–20:30",
      "Ginza & Marunouchi, or an evening in Shinjuku",
      "银座与丸之内夜景，或新宿夜游",
      {
        plan: "A",
        note: l(
          "Continue shopping and allow 20–30 minutes to walk toward Tokyo Station via Yurakucho and Marunouchi. Alternatively, allow 30–40 minutes to return to Shinjuku and choose dinner at Omoide Yokocho, the free South Observatory or TOKYO Night & Light.",
          "可继续逛银座，再留 20–30 分钟步行经有乐町、丸之内到东京站赏灯。也可留 30–40 分钟回新宿，选思出横丁晚餐、免费都厅南展望台或投影灯光秀。",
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
          "Leave Ginza about 16:30 and allow 25–35 minutes via the Hibiya Line to Kamiyacho and the walk to the tower area. Choose viewpoints around Shiba Park and Akabanebashi. The official calendar lists warm-orange Landmark Light from sunset to 20:00 and again from 22:00 to midnight.",
          "约 16:30 离开银座，乘日比谷线到神谷町，再步行去铁塔一带，预留 25–35 分钟。可选芝公园和赤羽桥取景。官方日历列出的暖橙色 Landmark Light 时段为日落至 20:00，以及 22:00 至午夜。",
        ),
      },
    ),
  ],
};

export const tokyoFullDays: TripDay[] = [dec26, dec27, dec28];
