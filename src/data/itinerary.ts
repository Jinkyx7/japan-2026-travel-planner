import type { Localized, TimelineItem, TripDay } from "../types";
import { airportTransfers } from "./airportTransfers";
const l = (en: string, zh: string): Localized => ({ en, zh });
const stop = (
  id: string,
  time: string | undefined,
  en: string,
  zh: string,
  placeId?: string,
  note?: Localized,
  kind?: TimelineItem["kind"],
): TimelineItem => ({ id, time, title: l(en, zh), placeId, note, kind });
const updatedDays = [
  {
    id: "dec-19",
    date: "2026-12-19",
    area: "Sapporo",
    name: {
      en: "Hello, Hokkaido",
      zh: "你好，北海道",
    },
    nameJa: "札幌",
    summary: {
      en: "Arrival · TV Tower · Christmas market · Winter lights",
      zh: "抵达 · 电视塔 · 圣诞市集 · 冬日灯光",
    },
    accommodationId: "gracery",
    items: [
      {
        id: "arrival",
        time: "12:50",
        title: {
          en: "Arrive at New Chitose Airport",
          zh: "抵达新千岁机场",
        },
        flightId: "pvg-cts",
        placeId: "cts",
        kind: "flight",
        note: {
          en: "Spring Airlines 9C8791 · PVG T2 08:20 → CTS International 12:50 (local times)",
          zh: "春秋航空9C8791 · 浦东T2 08:20 → 新千岁国际航站楼12:50（当地时间）",
        },
      },
      {
        id: "airport-to-hotel",
        time: "14:00–15:15",
        title: {
          en: "Travel to Sapporo",
          zh: "前往札幌",
        },
        placeId: "gracery",
        kind: "train",
        transferKey: "arrival",
      },
      {
        id: "hotel",
        time: "15:15–16:15",
        title: {
          en: "Hotel Gracery check-in & rest",
          zh: "Hotel Gracery 入住、休息",
        },
        placeId: "gracery",
        kind: "stay",
      },
      {
        id: "to-odori",
        time: "16:30–17:00",
        title: {
          en: "Travel to Odori",
          zh: "前往大通",
        },
        transport: {
          originId: "gracery",
          destinationId: "odori",
        },
        placeId: "odori",
        kind: "walk",
      },
      {
        id: "dinner",
        time: "17:00–18:00",
        title: {
          en: "Dinner",
          zh: "晚餐",
        },
        kind: "food",
        note: {
          en: "Restaurant to be decided near Odori.",
          zh: "大通附近餐厅待定。",
        },
      },
      {
        id: "tv-tower",
        time: "18:15–19:00",
        title: {
          en: "Sapporo TV Tower night views",
          zh: "札幌电视塔夜景",
        },
        placeId: "tv-tower",
      },
      {
        id: "market",
        time: "19:00–20:00",
        title: {
          en: "Munich Christmas Market",
          zh: "慕尼黑圣诞市集",
        },
        placeId: "christmas-market",
        note: l(
          "Odori Park Nishi 1–2. 20 Nov–25 Dec 2026, 11:00–21:00; last orders 20:45.",
          "大通公园西1～2丁目。2026/11/20–12/25，11:00–21:00，最后点单20:45。",
        ),
      },
      {
        id: "lights",
        time: "20:00–20:45",
        title: {
          en: "White Illumination · Odori Park Nishi 1–5",
          zh: "White Illumination · 大通公园西1～5丁目散步",
        },
        placeId: "illumination",
        note: l(
          "Odori venue, Nishi 1–5. Lights 16:30–22:00 on 19 December. Continue from the nearby Christmas market on foot.",
          "大通会场：西1～5丁目，12月19日点灯16:30–22:00。从附近圣诞市集步行继续参观。",
        ),
      },
      {
        id: "return",
        time: "20:45+",
        title: {
          en: "Walk back towards the hotel along Ekimae-dori lights",
          zh: "沿札幌站前通灯饰慢慢往酒店方向走",
        },
        transport: {
          originId: "illumination",
          destinationId: "gracery",
        },
        placeId: "gracery",
        kind: "walk",
        relatedPlaceIds: ["ekimae-lights"],
        note: l(
          "From Odori, turn north along Sapporo Ekimae-dori towards Sapporo Station and Hotel Gracery, enjoying the illuminated trees on the way. Minami 1-jo lights (Nishi 1–3), just south of Odori, are an optional nearby detour.",
          "从大通沿札幌站前通向北，朝札幌站及Hotel Gracery方向散步，沿途欣赏树上灯饰。大通南侧的南一条通西1～3丁目灯饰可作为附近的可选绕行。",
        ),
      },
    ],
  },
  {
    id: "dec-20",
    date: "2026-12-20",
    area: "Jozankei",
    name: {
      en: "Sapporo → Jozankei",
      zh: "札幌 → 定山溪",
    },
    nameJa: "定山渓",
    summary: {
      en: "Red Brick Office · Hokkaido University · Hotel shuttle · Onsen",
      zh: "红砖道厅 · 北海道大学 · 接驳巴士 · 温泉",
    },
    accommodationId: "hanamomiji",
    items: [
      {
        id: "morning",
        time: "09:00–09:40",
        title: {
          en: "Breakfast, checkout & luggage storage",
          zh: "早餐、退房、寄存行李",
        },
        placeId: "gracery",
        kind: "stay",
        note: {
          en: "Start the morning at 09:00. Leave luggage at Hotel Gracery; confirm storage with reception.",
          zh: "早上09:00开始安排。行李寄存在Hotel Gracery，请向前台确认寄存安排。",
        },
      },
      {
        id: "to-red-brick",
        time: "09:40–09:50",
        title: {
          en: "Walk to the Red Brick Office",
          zh: "前往北海道厅旧本厅舍",
        },
        transport: {
          originId: "gracery",
          destinationId: "red-brick",
        },
        placeId: "red-brick",
        kind: "walk",
      },
      {
        id: "red-brick",
        time: "09:50–10:40",
        title: {
          en: "Former Hokkaido Government Office (Red Brick Office)",
          zh: "北海道厅旧本厅舍（红砖道厅）",
        },
        placeId: "red-brick",
      },
      {
        id: "to-university",
        time: "10:40–11:10",
        title: {
          en: "Travel to Hokkaido University",
          zh: "前往北海道大学",
        },
        transport: {
          originId: "red-brick",
          destinationId: "hokkaido-university",
        },
        placeId: "hokkaido-university",
        kind: "walk",
      },
      {
        id: "university",
        time: "11:10–12:25",
        title: {
          en: "Hokkaido University snowy campus walk",
          zh: "北海道大学校园雪景散步",
        },
        placeId: "hokkaido-university",
      },
      {
        id: "lunch",
        time: "12:40–13:40",
        title: {
          en: "Lunch near Sapporo Station",
          zh: "札幌站附近午餐",
        },
        placeId: "sapporo-station",
        kind: "food",
      },
      {
        id: "luggage",
        time: "13:40–14:00",
        title: {
          en: "Collect luggage at Hotel Gracery",
          zh: "返回 Hotel Gracery 取行李",
        },
        transport: {
          originId: "sapporo-station",
          destinationId: "gracery",
        },
        placeId: "gracery",
        kind: "walk",
      },
      {
        id: "to-shuttle",
        time: "14:10–14:30",
        title: {
          en: "Walk to JR Sapporo Station North Exit",
          zh: "前往 JR札幌站北口",
        },
        transport: {
          originId: "gracery",
          destinationId: "sapporo-station",
        },
        placeId: "sapporo-station",
        kind: "walk",
      },
      {
        id: "meet",
        time: "14:30–14:50",
        title: {
          en: "Shuttle meeting & waiting",
          zh: "Shuttle 集合、候车",
        },
        placeId: "sapporo-station",
        kind: "bus",
      },
      {
        id: "shuttle",
        time: "15:00",
        title: {
          en: "Hotel shuttle to Hanamomiji",
          zh: "Hotel Shuttle 出发前往 Hanamomiji",
        },
        transport: {
          originId: "sapporo-station",
          destinationId: "hanamomiji",
          confirmed: true,
          passengers: 3,
        },
        placeId: "hanamomiji",
        kind: "bus",
      },
      {
        id: "onsen",
        time: "~16:00",
        title: {
          en: "Arrive & check in at Hanamomiji",
          zh: "抵达 Hanamomiji、入住",
        },
        placeId: "hanamomiji",
        kind: "stay",
      },
      {
        id: "relax",
        time: "16:00+",
        title: {
          en: "Onsen & rest",
          zh: "泡温泉、休息",
        },
        placeId: "hanamomiji",
      },
      {
        id: "dinner",
        time: "Evening",
        title: {
          en: "Kaiseki dinner",
          zh: "怀石晚餐",
        },
        timeLabel: {
          en: "Evening",
          zh: "晚上",
        },
        placeId: "hanamomiji",
        kind: "food",
      },
    ],
  },
  {
    id: "dec-21",
    date: "2026-12-21",
    area: "Sapporo",
    name: {
      en: "Jozankei → Sapporo",
      zh: "定山溪 → 札幌",
    },
    nameJa: "札幌",
    summary: {
      en: "Beer Museum · Factory Christmas tree · Tanukikoji · Susukino",
      zh: "啤酒博物馆 · Factory圣诞树 · 狸小路 · 薄野",
    },
    accommodationId: "susukino",
    items: [
      {
        id: "morning",
        time: "08:00–09:30",
        title: {
          en: "Hotel breakfast, onsen & packing",
          zh: "酒店早餐、温泉、整理行李",
        },
        placeId: "hanamomiji",
        kind: "stay",
      },
      {
        id: "shuttle",
        time: "10:00",
        title: {
          en: "Hotel shuttle back to Sapporo",
          zh: "Hotel Shuttle 返回札幌",
        },
        transport: {
          originId: "hanamomiji",
          destinationId: "sapporo-station",
          confirmed: true,
          passengers: 3,
        },
        placeId: "sapporo-station",
        kind: "bus",
      },
      {
        id: "arrival",
        time: "~11:00–11:30",
        title: {
          en: "Arrive at JR Sapporo Station North Exit",
          zh: "抵达 JR札幌站北口",
        },
        placeId: "sapporo-station",
      },
      {
        id: "to-airbnb",
        time: "11:30–12:15",
        title: l(
          "Travel to the Airbnb & drop off luggage",
          "前往 Airbnb 寄存行李",
        ),
        placeId: "susukino",
        transport: { originId: "sapporo-station", destinationId: "susukino" },
        kind: "train",
        note: l(
          "Confirm pre-check-in luggage storage with the host. Use the private booking address for the final walk.",
          "请与房东确认入住前寄存行李的安排；最后一段步行使用预订中的准确地址。",
        ),
      },
      {
        id: "lunch",
        time: "12:15–13:15",
        title: l("Lunch near the Airbnb", "Airbnb 附近午餐"),
        kind: "food",
      },
      {
        id: "to-beer-museum",
        time: "13:15–14:00",
        title: l("Travel to Sapporo Beer Museum", "前往札幌啤酒博物馆"),
        placeId: "beer-museum",
        transport: { originId: "susukino", destinationId: "beer-museum" },
        kind: "bus",
        note: l(
          "Travel allowance includes winter and waiting buffers; check the route on the day.",
          "交通时间包含冬季及候车余量，当天请确认路线。",
        ),
      },
      {
        id: "beer-museum",
        time: "14:00–15:15",
        title: l(
          "Sapporo Beer Museum, optional tasting & shop",
          "札幌啤酒博物馆、可选试饮及商店",
        ),
        placeId: "beer-museum",
        note: l(
          "Self-guided visit on Monday; guided tours do not operate. Adult admission ¥1,000; tasting costs extra. Open 11:00–18:00, last admission 17:30. No reservation required for self-guided admission.",
          "周一安排自行参观，无导览团。成人门票1,000日元，试饮另付。开放11:00–18:00，最后入馆17:30；自行参观无需预约。",
        ),
      },
      {
        id: "to-factory",
        time: "15:15–15:45",
        title: l(
          "Travel to Sapporo Factory Atrium",
          "前往 Sapporo Factory 中庭",
        ),
        placeId: "sapporo-factory",
        kind: "walk",
        transport: {
          originId: "beer-museum",
          destinationId: "sapporo-factory",
        },
        note: l(
          "Allow 30 minutes for winter walking. Take a taxi if conditions are slippery or you are running late.",
          "冬季步行预留30分钟；路滑或时间紧时可改乘出租车。",
        ),
      },
      {
        id: "factory-tree",
        time: "15:45–16:40",
        title: l(
          "Giant Christmas tree & 16:00 light show",
          "巨型圣诞树及16:00灯光秀",
        ),
        placeId: "sapporo-factory",
        note: l(
          "Find a viewing spot before 16:00 for the approximately five-minute music-and-light show, then take photos. Event: 3 Nov–25 Dec 2026; lights 16:00–22:00, shows hourly from 16:00 through 21:00. If delayed, catch the 17:00 show and shorten shopping.",
          "16:00前到中庭等候约5分钟的音乐灯光秀，之后拍照。活动2026/11/3–12/25；点灯16:00–22:00，灯光秀16:00至21:00每逢整点开始。如延误可看17:00场，并缩短购物时间。",
        ),
      },
      {
        id: "to-tanukikoji",
        time: "16:40–17:15",
        title: l("Travel to Tanukikoji", "前往狸小路"),
        placeId: "tanukikoji",
        kind: "walk",
        transport: { originId: "sapporo-factory", destinationId: "tanukikoji" },
      },
      {
        id: "shopping",
        time: "17:15–19:30",
        title: l("Tanukikoji shopping", "狸小路购物"),
        placeId: "tanukikoji",
        note: l(
          "Visit smaller specialty and souvenir shops first; individual closing times vary.",
          "先逛小型专卖店及伴手礼店；各店关门时间不同。",
        ),
      },
      {
        id: "dinner",
        time: "19:30+",
        title: l("Dinner in Susukino", "薄野晚餐"),
        kind: "food",
        note: l(
          "Choose a restaurant near Tanukikoji or in Susukino.",
          "在狸小路附近或薄野选择餐厅。",
        ),
      },
      {
        id: "checkin",
        time: "After dinner",
        timeLabel: l("After dinner", "晚餐后"),
        title: l("Return to the Airbnb & check in", "返回 Airbnb 入住"),
        placeId: "susukino",
        kind: "stay",
        note: l(
          "Confirm evening check-in arrangements with the host.",
          "请与房东确认晚间入住安排。",
        ),
      },
    ],
  },
  {
    id: "dec-22",
    date: "2026-12-22",
    area: "Otaru",
    name: {
      en: "A day in Otaru",
      zh: "小樽的一天",
    },
    nameJa: "小樽 · おたる",
    summary: {
      en: "Seafood breakfast · Mt. Tengu · Sakaimachi · Canal photography",
      zh: "海鲜早餐 · 天狗山 · 堺町通 · 运河拍照",
    },
    accommodationId: "susukino",
    items: [
      {
        id: "depart",
        time: "08:00",
        title: {
          en: "Leave the Airbnb",
          zh: "从 Airbnb 出发",
        },
        placeId: "susukino",
        kind: "walk",
        note: l(
          "Take the Namboku subway from Susukino to Sapporo and follow the signs to the JR station. Aim to reach the JR gates by 08:30.",
          "从薄野站乘地铁南北线到札幌，按指示步行至 JR 札幌站，尽量在 08:30 前到 JR 闸机。",
        ),
      },
      {
        id: "jr",
        time: "08:41–09:29",
        title: {
          en: "Sapporo → Otaru",
          zh: "札幌 → 小樽",
        },
        transport: {
          originId: "sapporo-rail",
          destinationId: "otaru-station",
        },
        placeId: "otaru-station",
        kind: "train",
        note: l(
          "Direct local train to Otaru. If you miss it, the 09:10 Rapid Airport train arrives at 09:45, leaving a shorter window for breakfast.",
          "搭直达小樽的普通列车。如果错过，可搭 09:10 的 Airport 快速列车，09:45 到小樽，早餐时间会短一些。",
        ),
      },
      {
        id: "lunch",
        time: "09:30–10:20",
        title: l("Seafood breakfast at Sankaku Market", "三角市场海鲜早餐"),
        placeId: "sankaku",
        kind: "food",
        note: l(
          "The market is a minute's walk from JR Otaru Station. Try Takinami Shokudo or Ajidokoro Takeda, depending on the queue. Head back to the bus terminal by 10:20.",
          "从 JR 小樽站步行约 1 分钟到市场。看排队情况，在滝波食堂或味処たけだ吃海鲜早餐，10:20 左右离开市场去搭巴士。",
        ),
      },
      {
        id: "to-mountain",
        time: "10:30",
        title: {
          en: "Direct bus to Mt. Tengu",
          zh: "搭直达巴士去天狗山",
        },
        transport: {
          originId: "otaru-station",
          destinationId: "tengu",
        },
        placeId: "tengu",
        kind: "bus",
        note: l(
          "Take the direct bus 9 from the Otaru Station bus terminal. Look for the sign marked 直行9.",
          "在小樽站前巴士总站搭 9 路直达班次，认准「直行9」标识。",
        ),
      },
      {
        id: "mountain",
        time: "10:50–12:00",
        title: {
          en: "Mt. Tengu Ropeway & snowy views",
          zh: "天狗山缆车、雪景",
        },
        placeId: "tengu",
        note: l(
          "Aim for the 11:00 cable car up and the 11:48 cable car down to leave time for the return bus.",
          "可搭 11:00 的缆车上山、11:48 的缆车下山，留时间接回程巴士。",
        ),
      },
      {
        id: "to-station",
        time: "12:07–12:24",
        title: {
          en: "Return to the Otaru Station area",
          zh: "返回小樽站附近",
        },
        transport: {
          originId: "tengu",
          destinationId: "otaru-station",
        },
        placeId: "otaru-station",
        kind: "bus",
        note: l(
          "Take bus 9 from the ropeway base. From Otaru Station, continue on foot to Sakaimachi Street.",
          "从缆车山麓站搭 9 路回小樽站，再步行去堺町通。",
        ),
      },
      {
        id: "to-street",
        time: "12:30–13:00",
        title: {
          en: "Walk to the south end of Sakaimachi Street",
          zh: "步行到堺町通南端",
        },
        transport: {
          originId: "otaru-station",
          destinationId: "music-box",
        },
        placeId: "music-box",
        kind: "walk",
      },
      {
        id: "street",
        time: "13:00–13:35",
        title: l(
          "Hello Kitty Café & Music Box Museum",
          "Hello Kitty 咖啡店和小樽八音盒堂",
        ),
        placeId: "music-box",
        note: l(
          "Start at Otaru Cafe × Hello Kitty on Sumiyoshi-cho, then browse the music boxes and see the steam clock outside the museum.",
          "先逛住吉町的 Hello Kitty 咖啡店和周边，再去八音盒堂看八音盒和门口的蒸汽钟。",
        ),
      },
      {
        id: "street-sweets-glass",
        time: "13:35–14:20",
        title: l(
          "LeTAO Main Store & Kitaichi Glass",
          "LeTAO 本店和北一硝子三号馆",
        ),
        placeId: "letao",
        relatedPlaceIds: ["kitaichi"],
        note: l(
          "Try LeTAO's double-layer cheesecake and browse the glassware. Kitakaro cream puffs and Rokkatei's butter raisin cookies are optional stops for snacks or gifts.",
          "在 LeTAO 尝双层芝士蛋糕，再逛北一硝子的玻璃制品。想买点心或伴手礼，可以顺路看看北菓楼的泡芙和六花亭的奶油葡萄干夹心饼干。",
        ),
      },
      {
        id: "street-character-shops",
        time: "14:20–15:15",
        title: l(
          "Miffy Port Town & Snoopy Village",
          "Miffy Port Town 和 Snoopy Village",
        ),
        placeId: "sakaimachi",
        note: l(
          "Browse the character shops and head toward the canal. If time allows, pick one or two more stops: Shokiya for gifts, Sawawa for matcha sweets, Otaru Romankan or Taisho Glass.",
          "逛完米菲和史努比的店后往运河走。有时间可以挑一两家加逛：招喜屋、茶和々、小樽浪漫馆或大正硝子馆。",
        ),
      },
      {
        id: "to-canal",
        time: "15:15–15:30",
        title: l("Denuki Alley → Asakusa Bridge", "出拔小路 → 浅草桥"),
        placeId: "canal",
        kind: "walk",
      },
      {
        id: "canal",
        time: "15:30–16:45",
        title: {
          en: "Otaru Canal photography",
          zh: "小樽运河拍照",
        },
        placeId: "canal",
        note: {
          en: "Start at Asakusa Bridge for daylight photos. The canal gas lamps and winter Blue Canal lights come on around sunset (about 16:05). Aim for blue-hour photos around 16:20–16:30.",
          zh: "先在浅草桥拍白天的运河。约 16:05 日落时，运河煤气灯和冬季「青之运河」蓝灯亮起，16:20–16:30 左右可以拍蓝调和倒影。",
        },
      },
      {
        id: "dinner",
        time: "17:00–18:35",
        title: {
          en: "Dinner in Otaru · restaurant TBD",
          zh: "小樽晚餐 · 餐厅待定",
        },
        note: l(
          "Allow time to walk to JR Otaru Station. Aim to arrive by 18:45 for the 19:00 train.",
          "吃完预留步行和进站时间，尽量在 18:45 前到 JR 小樽站，搭 19:00 的列车。",
        ),
        kind: "food",
      },
      {
        id: "return",
        time: "19:00–19:34",
        title: {
          en: "JR Airport 170 back to Sapporo",
          zh: "搭 JR 快速 Airport 170 号回札幌",
        },
        transport: {
          originId: "otaru-station",
          destinationId: "sapporo-rail",
        },
        placeId: "sapporo-rail",
        kind: "train",
        note: l("Direct train · 34 minutes.", "直达列车，车程 34 分钟。"),
      },
      {
        id: "home",
        time: "~19:35–20:00",
        title: {
          en: "Return to the Airbnb from Sapporo Station",
          zh: "从札幌站返回 Airbnb",
        },
        placeId: "susukino",
        kind: "stay",
      },
    ],
    note: {
      en: "Train times and mountain access are planning estimates. Check services and weather closer to travel.",
      zh: "列车及上山交通时间为规划参考，临近出行时请确认班次与天气。",
    },
  },
  {
    id: "dec-23",
    date: "2026-12-23",
    area: "Asahikawa / Biei",
    name: {
      en: "Klook winter day tour",
      zh: "Klook 冬季一日团",
    },
    nameJa: "旭川・美瑛",
    summary: {
      en: "Booked · Asahiyama Zoo · Shirahige Falls · Blue Pond · Ningle Terrace",
      zh: "已预订 · 旭山动物园 · 白须瀑布 · 白金青池 · 森林精灵露台",
    },
    accommodationId: "susukino",
    items: [
      {
        id: "wake",
        time: "06:30",
        title: {
          en: "Wake up",
          zh: "起床",
        },
      },
      {
        id: "breakfast",
        time: "06:45–07:05",
        title: {
          en: "Breakfast",
          zh: "早餐",
        },
        kind: "food",
      },
      {
        id: "to-meeting",
        time: "07:05–07:30",
        title: {
          en: "Travel to the Sapporo TV Tower meeting point",
          zh: "前往札幌电视塔集合点",
        },
        transport: {
          originId: "susukino",
          destinationId: "tv-tower",
        },
        placeId: "tv-tower",
        kind: "walk",
      },
      {
        id: "meet",
        time: "~07:30",
        title: {
          en: "Meet at the TV Tower 1F Information Service Center",
          zh: "抵达札幌电视塔1楼信息服务中心",
        },
        note: {
          en: "Arrive by 07:40. The guide will be at the meeting point with a white EasyGO flag.",
          zh: "最晚 07:40 抵达。导游会在集合点举白色 EasyGO 旗。",
        },
        placeId: "tv-tower",
        kind: "bus",
      },
      {
        id: "depart",
        time: "07:50",
        title: {
          en: "Klook day tour departs",
          zh: "Klook 一日团出发",
        },
        note: {
          en: "Booking confirmed for the winter classic tour with Shirahige Falls.",
          zh: "已确认预订冬季经典方案，走白须瀑布路线。",
        },
        placeId: "tv-tower",
        kind: "bus",
      },
      {
        id: "zoo",
        time: "Morning",
        title: {
          en: "Asahiyama Zoo",
          zh: "旭山动物园",
        },
        note: { en: "90-minute visit.", zh: "停留 90 分钟。" },
        timeLabel: {
          en: "Morning",
          zh: "上午",
        },
        placeId: "zoo",
      },
      {
        id: "biei",
        time: "Afternoon",
        title: {
          en: "Biei snowfields",
          zh: "美瑛雪原",
        },
        note: {
          en: "Scenic drive through the snowfields.",
          zh: "乘车穿越美瑛雪原。",
        },
        timeLabel: {
          en: "Afternoon",
          zh: "下午",
        },
        placeId: "biei",
      },
      {
        id: "falls",
        time: "Afternoon",
        title: {
          en: "Shirahige Falls",
          zh: "白须瀑布",
        },
        note: { en: "20-minute stop.", zh: "停留 20 分钟。" },
        timeLabel: {
          en: "Afternoon",
          zh: "下午",
        },
        placeId: "falls",
      },
      {
        id: "blue-pond",
        time: "Afternoon",
        title: {
          en: "Shirogane Blue Pond",
          zh: "白金青池",
        },
        note: { en: "20-minute stop.", zh: "停留 20 分钟。" },
        timeLabel: {
          en: "Afternoon",
          zh: "下午",
        },
        placeId: "blue-pond",
      },
      {
        id: "kamifurano",
        time: "Early evening",
        title: {
          en: "Kamifurano Garden rest area",
          zh: "上富良野花园休息区",
        },
        note: { en: "15-minute rest break.", zh: "休息 15 分钟。" },
        timeLabel: {
          en: "Early evening",
          zh: "傍晚",
        },
        placeId: "kamifurano",
      },
      {
        id: "ningle",
        time: "Early evening",
        title: {
          en: "Ningle Terrace",
          zh: "森林精灵露台",
        },
        note: {
          en: "50-minute visit, subject to winter capacity limits.",
          zh: "计划停留 50 分钟，视冬季限流情况而定。",
        },
        timeLabel: {
          en: "Early evening",
          zh: "傍晚",
        },
        placeId: "ningle",
      },
      {
        id: "return",
        time: "18:40",
        title: {
          en: "Return to Sapporo TV Tower, then dinner & rest",
          zh: "返回札幌电视塔，之后晚餐、休息",
        },
        timeLabel: {
          en: "18:40 approx.",
          zh: "约 18:40",
        },
        placeId: "susukino",
        kind: "stay",
      },
    ],
    note: {
      en: "Meet at the Sapporo TV Tower 1F Information Service Center by 07:40 for the 07:50 departure. Scheduled return to the tower is 18:40. Weather and traffic may affect the route and timing.",
      zh: "最晚 07:40 到札幌电视塔 1 楼信息服务中心集合，07:50 出发，预计 18:40 回到电视塔。行程和时间可能因天气或交通调整。",
    },
  },
  {
    id: "dec-24",
    date: "2026-12-24",
    area: "Sapporo",
    name: {
      en: "Shiroi Koibito Park & shopping",
      zh: "白色恋人公园 + 购物",
    },
    nameJa: "札幌",
    summary: {
      en: "Morning at Shiroi Koibito Park · Afternoon underground shopping",
      zh: "上午白色恋人公园 · 下午地下街购物",
    },
    accommodationId: "susukino",
    items: [
      {
        id: "to-park",
        time: "09:15–10:00",
        title: {
          en: "Travel to Shiroi Koibito Park",
          zh: "前往白色恋人公园",
        },
        transport: {
          originId: "susukino",
          destinationId: "shiroi-koibito",
        },
        placeId: "shiroi-koibito",
        kind: "train",
      },
      {
        id: "park",
        time: "10:00–11:45",
        title: {
          en: "Visit the paid area of Shiroi Koibito Park",
          zh: "白色恋人公园付费区参观",
        },
        placeId: "shiroi-koibito",
      },
      {
        id: "cafe",
        time: "11:45–12:15",
        title: {
          en: "Shop, café & optional experience",
          zh: "商店 / 咖啡 / 可选体验",
        },
        placeId: "shiroi-koibito",
      },
      {
        id: "lights",
        time: "12:15–12:30",
        title: {
          en: "Courtyard photos & souvenirs",
          zh: "庭院拍照、购买伴手礼",
        },
        placeId: "shiroi-koibito",
      },
      {
        id: "return",
        time: "12:30–13:15",
        title: {
          en: "Return to central Sapporo",
          zh: "返回札幌市区",
        },
        transport: {
          originId: "shiroi-koibito",
          destinationId: "susukino",
        },
        placeId: "susukino",
        kind: "train",
      },
      {
        id: "lunch",
        time: "13:15–14:00",
        title: {
          en: "Lunch in central Sapporo",
          zh: "札幌市区午餐",
        },
        kind: "food",
      },
      {
        id: "shop",
        time: "14:00–17:00",
        title: {
          en: "Sapporo underground shopping",
          zh: "札幌地下街购物",
        },
        placeId: "underground-shopping",
      },
      {
        id: "rest",
        time: "17:00–18:00",
        title: {
          en: "More shopping / drop bags at the Airbnb & rest",
          zh: "继续购物 / 返回 Airbnb 放东西、休息",
        },
        placeId: "susukino",
      },
      {
        id: "dinner",
        time: "19:30–20:30",
        title: {
          en: "Dinner",
          zh: "晚餐",
        },
        kind: "food",
      },
    ],
    note: {
      en: "The park opens at 10:00. Optional experiences depend on session availability.",
      zh: "公园 10:00 开门。可选体验以当天开放场次及余位为准。",
    },
  },
  {
    id: "dec-25",
    date: "2026-12-25",
    area: "Tokyo",
    name: {
      en: "Sapporo → Tokyo",
      zh: "札幌 → 东京",
    },
    nameJa: "東京",
    summary: {
      en: "Jetstar GK124 · Airbnb luggage drop · Ikebukuro",
      zh: "捷星GK124 · 民宿寄存行李 · 池袋",
    },
    accommodationId: "ikebukuro",
    items: [
      {
        id: "wake",
        time: "06:00–06:30",
        title: {
          en: "Wake up & pack",
          zh: "起床、整理行李",
        },
      },
      {
        id: "checkout",
        time: "06:30–07:00",
        title: {
          en: "Airbnb checkout & travel to Sapporo Station",
          zh: "Airbnb 退房、前往札幌站",
        },
        transport: {
          originId: "susukino",
          destinationId: "sapporo-rail",
        },
        placeId: "sapporo-rail",
        kind: "walk",
      },
      {
        id: "airbnb-to-airport",
        time: "07:00–08:00",
        title: {
          en: "Sapporo → New Chitose Airport",
          zh: "札幌 → 新千岁机场",
        },
        placeId: "cts",
        kind: "train",
        transferKey: "sapporo",
      },
      {
        id: "checkin",
        time: "08:00–09:40",
        title: {
          en: "Check-in, baggage drop & security",
          zh: "值机、托运、安检",
        },
        placeId: "cts",
      },
      {
        id: "flight",
        time: "10:20",
        title: {
          en: "Jetstar GK124 departs",
          zh: "Jetstar GK124 起飞",
        },
        flightId: "cts-nrt",
        placeId: "cts",
        kind: "flight",
      },
      {
        id: "arrival",
        time: "12:10",
        title: {
          en: "Arrive at Tokyo Narita Airport T3",
          zh: "抵达东京成田机场 T3",
        },
        placeId: "nrt",
      },
      {
        id: "narita-to-airbnb",
        time: "~13:00–14:30",
        title: {
          en: "Narita T3 → Ikebukuro Airbnb",
          zh: "成田T3 → 池袋民宿",
        },
        placeId: "ikebukuro",
        kind: "train",
        transferKey: "tokyoArrival",
      },
      {
        id: "luggage-drop",
        time: "~14:00–15:00",
        title: l(
          "Drop luggage at the Ikebukuro Airbnb",
          "在池袋 Airbnb 寄存行李",
        ),
        placeId: "ikebukuro",
        kind: "stay",
        note: l(
          "Host confirmed luggage drop around 14:00–15:00. Head straight to the Airbnb after leaving the airport. Arrival time depends on the flight, baggage and train connections; check-in starts at 16:00.",
          "房东已确认可于14:00–15:00左右寄存行李。离开机场后直接前往民宿；抵达时间视航班、取行李及列车衔接而定，16:00起正式入住。",
        ),
      },
      {
        id: "late-lunch",
        time: "After luggage drop",
        timeLabel: l("After luggage drop", "寄存行李后"),
        title: l("Late lunch near the Airbnb", "民宿附近吃晚午餐"),
        kind: "food",
      },
      {
        id: "explore-ikebukuro",
        time: "Before check-in",
        timeLabel: l("Before check-in", "入住前"),
        title: l("Explore nearby Ikebukuro", "在池袋附近逛逛"),
        placeId: "ikebukuro",
        note: l(
          "Keep this flexible depending on arrival and lunch; check in from 16:00 when convenient.",
          "根据抵达及午餐时间灵活安排；16:00后方便时返回办理入住。",
        ),
      },
      {
        id: "stay",
        time: "16:00+",
        title: {
          en: "Ikebukuro Airbnb check-in",
          zh: "入住池袋民宿",
        },
        placeId: "ikebukuro",
        kind: "stay",
      },
    ],
    note: {
      en: "Your updated plan reaches New Chitose at 08:00, 2 h 20 min before departure. The supplied flight document recommends 3 hours; confirm the airline’s check-in and baggage deadlines. The existing Narita-to-Airbnb transfer is retained after arrival.",
      zh: "更新计划08:00抵达新千岁，距起飞2小时20分；所提供航班文件建议提前3小时，请核实航司值机和托运截止时间。抵达后保留原有成田至民宿交通安排。",
    },
  },
] as (Omit<TripDay, "items"> & {
  items: (TimelineItem & { transferKey?: string })[];
})[];
const plannedDays: TripDay[] = [
  ...updatedDays.map((day) => ({
    ...day,
    items: day.items.map(({ transferKey, ...item }) =>
      transferKey ? { ...airportTransfers[transferKey], ...item } : item,
    ),
  })),
  ...[26, 27, 28].map((n) => ({
    id: `dec-${n}`,
    date: `2026-12-${n}`,
    area: "Tokyo" as const,
    name: l("Tokyo, to be planned", "东京，待规划"),
    accommodationId: "ikebukuro",
    nameJa: "東京",
    summary: l("A little room for discovery", "为探索留一点空间"),
    items: [],
    pending: true,
    note: l(
      "This day is intentionally open until the Tokyo itinerary is confirmed.",
      "东京行程确认前，此日暂留空白。",
    ),
  })),
  {
    id: "dec-29",
    date: "2026-12-29",
    area: "Tokyo",
    name: l("Onward to Wenzhou", "前往温州"),
    nameJa: "東京",
    summary: l(
      "Checkout · Narita T2 · Shanghai connection · Wenzhou",
      "退房 · 成田T2 · 上海中转 · 温州",
    ),
    accommodationId: "ikebukuro",
    note: l(
      "Flight times are local to each airport. Arrange checkout and the Narita transfer in time for the flight; the checkout deadline is not a recommended departure time.",
      "航班时间均为各机场当地时间。请按航班提前安排退房与成田机场交通，最晚退房时间不代表建议出发时间。",
    ),
    items: [
      stop(
        "checkout",
        undefined,
        "Check out & travel to Narita T2",
        "退房并前往成田T2",
        "ikebukuro",
        l(
          "Checkout by 11:00; plan to leave earlier as needed for airport check-in.",
          "最晚11:00退房，需根据机场值机安排提前离开。",
        ),
        "stay",
      ),
      {
        ...stop(
          "flight",
          "13:50",
          "Fly to Shanghai · MU524",
          "飞往上海 · MU524",
          "nrt-t2",
          l(
            "Narita T2 13:50 JST → Shanghai Pudong T1 16:30 CST",
            "成田T2 13:50日本时间 → 浦东T1 16:30中国时间",
          ),
          "flight",
        ),
        flightId: "nrt-pvg",
      },
      {
        ...stop(
          "connection",
          "18:05 CST",
          "Connect to Wenzhou · FM9527",
          "转机前往温州 · FM9527",
          undefined,
          l(
            "Pudong T1 18:05 → Wenzhou T2 19:30 (China time). Connection: 1 h 35 min; document states baggage checked through.",
            "浦东T1 18:05 → 温州T2 19:30（中国时间）。中转1小时35分钟，文件标注行李直挂。",
          ),
          "flight",
        ),
        flightId: "pvg-wnz",
      },
    ],
  },
];

// Short timeline previews; full notes remain on each stop's detail page.
const timelineSummaries: Record<string, Localized> = {
  "dec-19/arrival": l(
    "9C8791 · Shanghai → New Chitose.",
    "9C8791 · 上海 → 新千岁。",
  ),
  "dec-19/airport-to-hotel": l(
    "JR Airport train to Sapporo, then walk to the hotel.",
    "乘JR机场列车到札幌，再步行前往酒店。",
  ),
  "dec-19/market": l("Odori Park Nishi 1–2.", "大通公园西1～2丁目。"),
  "dec-19/lights": l(
    "A walk through the Odori light displays.",
    "漫步大通会场，欣赏灯饰。",
  ),
  "dec-19/return": l(
    "Enjoy Ekimae-dori lights on the walk to the hotel.",
    "沿站前通赏灯，步行返回酒店。",
  ),
  "dec-20/morning": l(
    "Leave luggage at Hotel Gracery after checkout.",
    "退房后将行李寄存在Hotel Gracery。",
  ),
  "dec-21/to-factory": l(
    "Allow 30 minutes from the Beer Museum.",
    "从啤酒博物馆出发预留30分钟。",
  ),
  "dec-21/factory-tree": l(
    "Arrive early for the five-minute music and light show.",
    "提前到中庭，观看约5分钟的音乐灯光秀。",
  ),
  "dec-21/to-tanukikoji": l(
    "Walk to Tanukikoji for shopping until 19:30.",
    "步行前往狸小路，购物至19:30。",
  ),
  "dec-25/airbnb-to-airport": l(
    "Take a JR Airport train from Sapporo Station.",
    "从札幌站乘JR机场列车。",
  ),
  "dec-25/narita-to-airbnb": l(
    "Skyliner to Nippori, then JR to Ikebukuro.",
    "Skyliner到日暮里，再转JR至池袋。",
  ),
  "dec-29/checkout": l(
    "JR to Nippori, then Skyliner to Narita T2.",
    "JR到日暮里，再转Skyliner至成田T2。",
  ),
  "dec-29/connection": l(
    "Connect at Pudong T1 for Wenzhou.",
    "在浦东T1转机前往温州。",
  ),
};
export const itinerary: TripDay[] = plannedDays.map((day) => ({
  ...day,
  items: day.items.map((original) => {
    const item =
      day.id === "dec-29" && original.id === "checkout"
        ? airportTransfers.tokyoDeparture
        : original;
    return { ...item, summary: timelineSummaries[`${day.id}/${item.id}`] };
  }),
}));
