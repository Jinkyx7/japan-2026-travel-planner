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
    "Shop near home · lunch · rest · Odaiba at 17:00 · fireworks at 19:00",
    "住宿附近购物 · 午餐 · 回民宿休息 · 17:00 台场 · 19:00 烟花",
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
      "~14:00–15:45",
      "Return to the Airbnb, drop purchases and rest",
      "回住宿放购物战利品、休息",
      {
        placeId: "ikebukuro",
        kind: "stay",
        note: l(
          "Return after lunch to drop off shopping bags and rest until 15:45.",
          "午餐后回 Airbnb 放下购物袋，休息至 15:45 再出发。",
        ),
      },
    ),
    stop(
      "leave-ikebukuro",
      "15:45–17:00",
      "Airbnb → Ikebukuro → Tokyo Teleport",
      "民宿 → 池袋站 → 东京电讯站",
      {
        kind: "train",
        emphasis: "deadline",
        note: l(
          "Leave the Airbnb around 15:45. At JR Ikebukuro, choose the Saikyo Line train through to Rinkai Line, destination Shin-kiba (新木場), not Osaki. Get off at Tokyo Teleport without changing trains. Allow about 30 minutes on the train plus walks and waiting. Check live service before leaving.",
          "15:45 左右从民宿出发。在 JR 池袋站乘埼京线直通临海线的列车，认准终点新木場（Shin-kiba），不要坐大崎终点车。东京电讯站（Tokyo Teleport）下车，无需换乘。乘车约 30 分钟，另留步行和等车时间。出发前查看实时运行情况。",
        ),
        transportSources: [
          { label: "Ikebukuro → Tokyo Teleport · 直通列车", url: "https://www.google.com/maps/dir/?api=1&origin=Ikebukuro+Station&destination=Tokyo+Teleport+Station&travelmode=transit" },
        ],
      },
    ),
    stop(
      "arrive-odaiba",
      "17:00–18:30",
      "DiverCity, Gundam & waterfront photos",
      "DiverCity、高达、柯南与海滨夜景",
      {
        placeId: "odaiba-park",
        relatedPlaceIds: ["odaiba-liberty", "aqua-symphony"],
        kind: "activity",
        summary: l(
          "17:00–17:45 Gundam & optional Conan · 17:45–18:30 waterfront walk, photos and WISH FLOW.",
          "17:00–17:45 高达和柯南活动（可选） · 17:45–18:30 海滨散步、拍照及 WISH FLOW。",
        ),
        note: l(
          "See the life-size Unicorn Gundam and, if interested, the Conan 30th anniversary event on 5F at DiverCity (shops open until 21:00). Skip queues if long. From 17:45, walk toward Aqua City and the Statue of Liberty, photograph the Rainbow Bridge and explore free WISH FLOW light installations (17:00–22:00). Sunset is 16:34; enjoy twilight and night photos. WISH MARKET is closed today.",
          "17:00 到台场后先看实物大小独角兽高达，可逛 DiverCity 5 楼柯南30周年活动（商场21:00关门），排队太久就跳过。17:45 起往 Aqua City、自由女神像方向散步，拍彩虹大桥夜景，逛喷泉前免费 WISH FLOW 互动灯光装置（17:00–22:00）。日落16:34，可拍蓝调末段与夜景。今天 WISH MARKET 市集停业。",
        ),
        transportSources: [
          { label: "Tokyo Teleport → DiverCity · 步行", url: "https://www.google.com/maps/dir/?api=1&origin=Tokyo+Teleport+Station&destination=DiverCity+Tokyo+Plaza&travelmode=walking" },
          { label: "Unicorn Gundam · 高达", url: "https://www.google.com/maps/search/?api=1&query=Unicorn+Gundam+Statue" },
          { label: "Conan Land · 官方活动", url: "https://conan-land.jp/venue_tokyo.html" },
          { label: "Gundam → observation deck · 步行", url: "https://www.google.com/maps/dir/?api=1&origin=Unicorn+Gundam+Statue&destination=Odaiba+Seaside+Park+Observation+Deck&destination_place_id=ChIJ67k6Ig6LGGARvxPB5UPVm6w&travelmode=walking" },
          { label: "WISH FLOW · 官方介绍", url: "https://tokyobay-light-wish.metro.tokyo.lg.jp/wish-flow/" },
        ],
      },
    ),
    stop(
      "viewing-position",
      "18:30–19:00",
      "Find a spot at the Statue of Liberty observation deck",
      "自由女神像旁展望平台找位置",
      {
        placeId: "odaiba-liberty",
        emphasis: "deadline",
        note: l(
          "Head to Odaiba Seaside Park Observation Deck beside the Statue of Liberty, on the seaward side of Aqua City. Aim for 18:30, or 18:15 for a front railing photo spot. The elevated deck frames the fountain, fireworks and Rainbow Bridge. If full, follow staff directions to the lower waterfront promenade.",
          "18:30 到自由女神像旁、Aqua City 面海一侧的海滨公园展望平台（想要前排栏杆可18:15到）。高处可同时拍喷泉、烟花和彩虹大桥。若太挤，按现场指引下到海边步道。",
        ),
        transportSources: [
          { label: "Exact viewing spot · 准确观赏点 Google Maps", url: "https://www.google.com/maps/search/?api=1&query=Observation+Deck+at+Odaiba+Seaside+Park&query_place_id=ChIJ67k6Ig6LGGARvxPB5UPVm6w" },
          { label: "Official viewing guide · 官方观赏介绍", url: "https://visit-minato-city.tokyo/ja-jp/articles/650" },
        ],
      },
    ),
    stop(
      "fireworks",
      "19:00–19:05",
      "Odaiba Rainbow Fireworks + Aqua Symphony · free",
      "台场彩虹烟花＋音乐喷泉 · 免费",
      {
        placeId: "odaiba-fireworks",
        relatedPlaceIds: ["aqua-symphony"],
        emphasis: "must-do",
        note: l(
          "Around 1,300 fireworks in five minutes, synchronized with Tokyo Aqua Symphony. Severe weather or strong wind may cancel the show; check the same-day official announcement before leaving.",
          "五分钟约1,300发，与东京 Aqua Symphony 喷泉同步演出。恶劣天气或强风可能取消；出门前查看当天官方公告。",
        ),
        transportSources: [
          { label: "Fireworks · 官方活动公告", url: "https://www.tokyo-odaiba.net/rainbow2026/" },
          { label: "Fountain schedule · 联动场次", url: "https://tokyoaquasymphony.jp/news/1093/" },
        ],
      },
    ),
    stop(
      "after-fireworks",
      "19:05–21:30",
      "Beach lights, dinner & return",
      "沙滩光影展、晚餐与返程",
      {
        kind: "food",
        relatedPlaceIds: ["beach-reflections", "aqua-city", "decks"],
        summary: l(
          "19:05–19:35 beach projection art · 19:35–20:30 dinner · 20:30–21:30 return to the Airbnb.",
          "19:05–19:35 沙滩光影展 · 19:35–20:30 晚餐 · 20:30–21:30 返回池袋民宿。",
        ),
        note: l(
          "Tokyo Beach Reflections: free immersive ukiyo-e projection and interactive beach light art, 17:00–22:00, final day of this free program, no reservation. Then choose dinner at Aqua City or DECKS. Return from Tokyo Teleport on a Rinkai Line train through to JR Saikyo Line that stops at Ikebukuro (e.g. Akabane or Kawagoe direction). Avoid Shin-kiba-bound trains and trains terminating at Osaki if possible; walk back to the Airbnb. Allow extra time for crowds.",
          "沙滩光影展为免费浮世绘投影和互动光影装置（17:00–22:00），今天最后一天，无需预约。看完到 Aqua City 或 DECKS 吃晚餐。返程从东京电讯站乘临海线直通 JR 埼京线、经过池袋的列车（例如赤羽或川越方向）。不要坐往新木場的反方向车，尽量避开大崎终点车。池袋下车步行回民宿，人多时适当延后。",
        ),
        transportSources: [
          { label: "Beach Reflections · 官方活动", url: "https://tokyo-nighttime-project.jp/en/tbr/" },
          { label: "Tokyo Teleport → Ikebukuro · 返程交通", url: "https://www.google.com/maps/dir/?api=1&origin=Tokyo+Teleport+Station&destination=Ikebukuro+Station&travelmode=transit" },
        ],
      },
    ),
  ],
};

const dec27: TripDay = {
  id: "dec-27",
  date: "2026-12-27",
  area: "Tokyo",
  nameJa: "池袋 · 新宿",
  accommodationId: "ikebukuro",
  name: l("Shinjuku Shopping & Jazz", "健身、新宿购物与爵士乐"),
  summary: l(
    "Morning workout · outdoor gear, cameras, ASICS and Isetan · PIT INN confirmed for 3",
    "早晨健身 · 户外装备、相机、ASICS 与伊势丹 · PIT INN 已确认 3 人",
  ),
  note: l(
    "Shopping times are flexible. If shoe fitting takes longer, shorten KOMEHYO or other shopping. Leave BEAMS by 17:45 for the 18:00 ticket collection. Save @cosme for Harajuku tomorrow.",
    "购物时间灵活安排；试鞋时间长就缩短 KOMEHYO 或其他购物。17:45 前离开 BEAMS，18:00 到 PIT INN 取票。@cosme 留给明天原宿。",
  ),
  items: [
    stop("wake-up", "07:10", "Wake up", "起床"),
    stop("anytime-fitness", "07:25–08:45", "Anytime Fitness · workout", "Anytime Fitness 健身", {
      placeId: "anytime-ikebukuro",
      kind: "activity",
      note: l("Walk 10 minutes each way; train 07:35–08:35. Bring your active access key.", "往返各步行10分钟，07:35–08:35 健身1小时。带好有效门禁卡。"),
      transportSources: [
        { label: "Airbnb → gym · 步行", url: "https://www.google.com/maps/dir/?api=1&origin=1-12-15+Ikebukuro+Toshima+Tokyo&destination=Anytime+Fitness+Ikebukuro&destination_place_id=ChIJq6r69l6NGGAR_ISubT1KpgU&travelmode=walking" },
      ],
    }),
    stop("morning-rest", "08:45–09:15", "Shower, change and rest at the Airbnb", "回民宿休息、换衣服", { kind: "stay" }),
    stop("shinjuku-bound", "09:15–10:00", "Airbnb → Shinjuku Station South Exit", "民宿 → 新宿站南口", {
      kind: "train",
      note: l("Walk to JR Ikebukuro; take a southbound Yamanote Line or Saikyo Line train stopping at Shinjuku. Follow South Exit signs, then walk to Montbell. Check live routes.", "步行至 JR 池袋站，乘山手线或埼京线往新宿方向、停靠新宿的列车。新宿站南口出站步行至 Montbell，实时班次见地图。"),
      transportSources: [
        { label: "Airbnb → Montbell · 公共交通", url: "https://www.google.com/maps/dir/?api=1&origin=1-12-15+Ikebukuro+Toshima+Tokyo&destination=Montbell+Shinjuku+South+Exit+2-4-9+Yoyogi&travelmode=transit" },
      ],
    }),
    stop("montbell", "10:00–11:00", "Montbell Shinjuku South Exit · tents first", "Montbell 新宿南口店", {
      placeId: "montbell-shinjuku",
      note: l("Compare lightweight solo hiking tents, packed weight and space; stock is not confirmed.", "重点比较轻量单人徒步帐篷、携带重量与内部空间；库存需现场核实。"),
      transportSources: [
        { label: "Morning walking route · 上午步行路线", url: "https://www.google.com/maps/dir/?api=1&origin=Montbell+Shinjuku+South+Exit+2-4-9+Yoyogi&destination=Alpen+TOKYO+3-23-7+Shinjuku&waypoints=Map+Camera+1-12-5+Nishishinjuku&travelmode=walking" },
      ],
    }),
    stop("map-camera-visit", "11:10–11:45", "Map Camera · used cameras", "Map Camera 二手相机", {
      placeId: "map-camera",
      note: l("Browse used bodies and lenses; RICOH on 3F. Opens 11:00.", "比较二手机身、镜头，理光在3楼；11:00 开门。"),
    }),
    stop("outdoor-gear", "11:55–13:00", "Alpen TOKYO main store & 3D cat", "Alpen TOKYO 与3D猫大屏", {
      placeId: "alpen",
      relatedPlaceIds: ["cat-vision"],
      note: l("Outdoor gear on 3–5F, running shoes on 1F. This is the main store, not the separate Sanchome branch. See the 3D cat nearby. L-Breath is an optional comparison only.", "户外装备在3–5楼，跑鞋在1楼。认准新宿本店而非三丁目分店。顺路看3D猫；L-Breath 仅在有需要时比价。"),
    }),
    stop("shinjuku-lunch", "13:00–13:40", "Lunch in Shinjuku", "午餐", { kind: "food" }),
    stop("compare-cameras", "13:45–14:15", "Shinjuku Kitamura Camera", "北村写真機店", {
      placeId: "kitamura-shinjuku",
      note: l("Browse photo books, film, used cameras and lenses.", "看摄影书、胶卷、二手相机与镜头。"),
      transportSources: [
        { label: "Afternoon walking route · 下午步行路线", url: "https://www.google.com/maps/dir/?api=1&origin=Shinjuku+Kitamura+Camera+3-26-14&destination=Isetan+Shinjuku+3-14-1&waypoints=3-29-1+Shinjuku+Tokyo%7CASICS+FLAGSHIP+SHINJUKU+3-17-5&travelmode=walking" },
      ],
    }),
    stop("bic-uniqlo-gu", "14:20–15:20", "Bic Camera · UNIQLO · GU", "Bic Camera、UNIQLO、GU", {
      placeId: "bic-uniqlo-gu-shinjuku",
      note: l("All in the same building at 3-29-1: camera/Instax film B1, UNIQLO 1–3F, GU 7F.", "同一栋楼（新宿3-29-1）：B1 相机及拍立得相纸；1–3楼 UNIQLO；7楼 GU。"),
    }),
    stop("asics", "15:20–15:55", "ASICS FLAGSHIP SHINJUKU", "ASICS 新宿旗舰店", {
      placeId: "asics-shinjuku",
      note: l("Try running shoes on 2F (NOVABLAST 6, GEL-CUMULUS 28); 3D foot measurement is available. Open 11:00–20:00. Compare fit and price before buying.", "2楼试跑鞋（NOVABLAST 6、GEL-CUMULUS 28），提供3D脚型测量。营业11:00–20:00，先比较脚感和价格。"),
      transportSources: [{ label: "Exact store · 门店 Google Maps", url: "https://www.google.com/maps/search/?api=1&query=ASICS+FLAGSHIP+SHINJUKU&query_place_id=ChIJWQE5XQCNGGARsgTYm2ahiHg" }],
    }),
    stop("isetan", "16:00–16:50", "Isetan · SHIRO, Japanese fragrance & Goyard", "伊势丹：SHIRO、香氛、Goyard", {
      placeId: "isetan-shinjuku",
      note: l("KITOWA on 1F, SHIRO on 2F, Goyard on 4F, sweets on B1. Prioritize the brands you want.", "1楼 KITOWA、2楼 SHIRO、4楼 Goyard，B1 甜品。优先逛想看的品牌。"),
      transportSources: [
        { label: "Isetan → KOMEHYO → BEAMS → PIT INN · 步行路线", url: "https://www.google.com/maps/dir/?api=1&origin=3-14-1+Shinjuku%2C+Tokyo&destination=Shinjuku+Pit+Inn&waypoints=3-19-2+Shinjuku%2C+Tokyo%7C3-32-6+Shinjuku%2C+Tokyo&travelmode=walking" },
      ],
    }),
    stop("komehyo", "16:55–17:15", "KOMEHYO SHINJUKU WOMEN", "KOMEHYO 二手奢侈品", {
      placeId: "komehyo-shinjuku-women",
      note: l("3F bags, including Goyard when stocked; 4F Hermès and Chanel. Shorten if needed.", "3楼包袋（Goyard 按库存），4楼 Hermès、Chanel。时间不够可缩短。"),
    }),
    stop("beams-japan", "17:20–17:45", "BEAMS JAPAN flagship", "BEAMS JAPAN", {
      placeId: "beams-japan",
      note: l("B1–5F at 3-32-6 Shinjuku: Japanese crafts, design and clothes. Leave by 17:45.", "新宿3-32-6，B1–5楼，日本工艺、设计与服装。17:45 前离开。"),
    }),
    stop("pit-inn", "18:00", "PIT INN · ticket collection", "Pit Inn 付款取票", {
      placeId: "pit-inn",
      emphasis: "confirmed-booking",
      summary: l(
        "Confirmed for 3. Collect and pay from 18:00, doors at 19:00, show at 19:30 JST. ¥5,500 each, ¥16,500 total, including one drink each.",
        "已确认 3 人。日本时间 18:00 起付款取票，19:00 开门，19:30 开演。每人 ¥5,500，三人共 ¥16,500，每人含一杯饮品。",
      ),
      note: l(
        "Go to the B1 counter at Accord Shinjuku (2-12-4 Shinjuku). Give the reservation name or show the confirmation email. Tickets are ¥5,500 each (¥16,500 for three, one drink each). Pay at the counter, no advance payment or booking fee; bring ¥16,500 cash as backup, as Visa and Mastercard are not confirmed. Return at 19:00 for entry in numerical ticket order; seating is unassigned.",
        "到新宿 2-12-4 Accord Shinjuku 大楼 B1 柜台，报订位姓名或出示确认邮件。每人 ¥5,500，三人 ¥16,500，每人含一杯饮品。柜台付款，无预付或手续费；Visa 和 Mastercard 尚未确认，建议备好 ¥16,500 现金。19:00 回来按号码顺序入场，自由选座。",
      ),
    }),
    stop("shinjuku-dinner", "18:10–18:45", "Quick dinner near PIT INN", "附近晚餐", {
      kind: "food",
      note: l("Choose a quick meal nearby and return to the venue before 19:00.", "在附近简单吃饭，19:00 前回到场地。"),
    }),
    stop("pit-inn-doors", "19:00", "PIT INN · doors and seating", "Pit Inn 入场选座", {
      placeId: "pit-inn",
      kind: "activity",
      note: l("Enter in ticket-number order; choose available seats together.", "按票号顺序入场，进场后选座。"),
    }),
    stop("pit-inn-show", "19:30–~22:00", "Otomo Yoshihide + Mitamura Kandagakudan? · jazz", "大友良英＋三田村管打団？爵士演出", {
      placeId: "pit-inn",
      kind: "activity",
      note: l("Starts 19:30; finish estimated around 21:30–22:00, not a confirmed end time.", "19:30 开演，预计21:30–22:00结束，确切时间未公布。"),
    }),
    stop("return-ikebukuro", "After 22:00", "Return to the Ikebukuro Airbnb", "返回池袋民宿", {
      kind: "train",
      note: l("Walk to Shinjuku-sanchome; take the Fukutoshin Line toward Ikebukuro and walk home.", "步行至新宿三丁目站，搭副都心线往池袋方向，再步行回民宿。"),
      transportSources: [{ label: "PIT INN → Airbnb · 返程", url: "https://www.google.com/maps/dir/?api=1&origin=Shinjuku+Pit+Inn&destination=1-12-15+Ikebukuro+Toshima+Tokyo&travelmode=transit" }],
    }),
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
      "@cosme TOKYO flagship",
      "@cosme TOKYO 旗舰店",
      {
        placeId: "cosme-tokyo",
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
