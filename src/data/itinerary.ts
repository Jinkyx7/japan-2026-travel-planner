import type { Localized, TimelineItem, TripDay } from "../types";
import { airportTransfers } from "./airportTransfers";
import { christmasStops, tokyoFullDays } from "./tokyoItinerary";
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
const updatedDays: (Omit<TripDay, "items"> & {
  items: (TimelineItem & { transferKey?: keyof typeof airportTransfers })[];
})[] = [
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
      en: "Beer Museum · Factory Christmas tree · Tanukikoji · Jingisukan dinner",
      zh: "啤酒博物馆 · Factory圣诞树 · 狸小路 · 成吉思汗烤羊肉",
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
        time: "17:15–17:45",
        title: l("Tanukikoji shopping", "狸小路购物"),
        placeId: "tanukikoji",
        note: l(
          "Visit smaller specialty and souvenir shops first; individual closing times vary.",
          "先逛小型专卖店及伴手礼店；各店关门时间不同。",
        ),
      },
      {
        id: "dinner",
        time: "19:00",
        title: l(
          "Jingisukan dinner at Hige no Ushi Honten",
          "ひげのうし 本店 · 成吉思汗烤羊肉晚餐",
        ),
        kind: "food",
        note: l(
          "Non-smoking table for three beside Tanukikoji 5-chome. Time shown is Japan local time.",
          "3 位禁烟桌席，餐厅在狸小路 5 丁目旁。时间为日本当地时间。",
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
      en: "Mt. Tengu · Sakaimachi · Canal blue hour · Candle Night",
      zh: "天狗山 · 堺町通 · 运河蓝调 · 烛光夜",
    },
    accommodationId: "susukino",
    items: [
      {
        id: "lunch",
        time: "Before 08:50",
        timeLabel: l("Before 08:50", "08:50前"),
        title: l("Breakfast at the Airbnb", "在 Airbnb 吃早餐"),
        kind: "food",
        note: l(
          "Have breakfast at the accommodation. Skip Sankaku Market this morning.",
          "在住宿吃完早餐再出门，上午不去三角市场。",
        ),
      },
      {
        id: "depart",
        time: "08:50–09:25",
        title: l("Airbnb → Susukino subway → JR Sapporo", "Airbnb → 薄野地铁 → JR 札幌站"),
        kind: "walk",
        note: l(
          "Leave at 08:50. Walk to the Susukino subway station, take the Namboku Line toward Asabu, and follow the JR signs at Sapporo. Allow 30–35 minutes door to gate, aiming for the JR gates at 09:20–09:25.",
          "08:50 出门。步行到薄野地铁站，搭南北线往麻生方向，在札幌站下车后跟着 JR 指示走。从门口到 JR 闸机预留 30–35 分钟，目标 09:20–09:25 到闸机。",
        ),
        transportSources: [
          {
            label: "Walk from your location to Susukino subway · 从当前位置步行到薄野地铁",
            url: "https://www.google.com/maps/dir/?api=1&destination=%E3%81%99%E3%81%99%E3%81%8D%E3%81%AE%E9%A7%85%20%E6%9C%AD%E5%B9%8C%E5%B8%82%E5%96%B6%E5%9C%B0%E4%B8%8B%E9%89%84&travelmode=walking"
          },
          {
            label: "Susukino → JR Sapporo · 地铁到 JR 札幌站",
            url: "https://www.google.com/maps/dir/?api=1&origin=%E3%81%99%E3%81%99%E3%81%8D%E3%81%AE%E9%A7%85%20%E6%9C%AD%E5%B9%8C%E5%B8%82%E5%96%B6%E5%9C%B0%E4%B8%8B%E9%89%84&destination=JR%E6%9C%AD%E5%B9%8C%E9%A7%85%20%E8%A5%BF%E6%94%B9%E6%9C%AD%E5%8F%A3&travelmode=transit"
          }
        ],
      },
      {
        id: "jr",
        time: "09:33–10:07",
        title: l("JR Rapid Airport 31: Sapporo → Otaru", "JR Airport 快速31号：札幌 → 小樽"),
        transport: { originId: "sapporo-rail", destinationId: "otaru-station" },
        placeId: "otaru-station",
        kind: "train",
        note: l(
          "Direct train. At 10:07, exit JR Otaru and walk about 100 m (2 minutes) to bay 4 at the station-front bus terminal. If the train is on time, you have about 20 minutes before the bus.",
          "直达小樽。10:07 抵达后，出站步行约 100 米（2 分钟）到小樽站前巴士总站 4 号乘车处。列车准点的话，走到站牌还剩约 20 分钟。",
        ),
        transportSources: [
          {
            label: "JR Sapporo → JR Otaru · 札幌至小樽",
            url: "https://www.google.com/maps/dir/?api=1&origin=JR%E6%9C%AD%E5%B9%8C%E9%A7%85&destination=JR%E5%B0%8F%E6%A8%BD%E9%A7%85&travelmode=transit"
          },
          {
            label: "JR Otaru → bus terminal · 步行到小樽站前巴士总站",
            url: "https://www.google.com/maps/dir/?api=1&origin=JR%E5%B0%8F%E6%A8%BD%E9%A7%85&destination=%E5%B0%8F%E6%A8%BD%E9%A7%85%E5%89%8D%E3%83%90%E3%82%B9%E3%82%BF%E3%83%BC%E3%83%9F%E3%83%8A%E3%83%AB&travelmode=walking"
          }
        ],
      },
      {
        id: "to-mountain",
        time: "10:30",
        title: l("Direct bus to Mt. Tengu", "搭直达巴士去天狗山"),
        transport: { originId: "otaru-station", destinationId: "tengu" },
        placeId: "tengu",
        kind: "bus",
        note: l(
          "Board the 10:30 direct bus marked 直行9 at bay 4. If you miss it, the 10:40 regular route 9 is the next scheduled bus. Check the ropeway's same-day operating status before boarding.",
          "在小樽站前巴士总站 4 号乘车处搭 10:30 的「直行9」。错过的话，下一班是 10:40 的普通 9 路。上车前先确认缆车当天是否运行。",
        ),
        transportSources: [
          {
            label: "Otaru Station bus terminal · 站前巴士总站地图",
            url: "https://www.google.com/maps/search/?api=1&query=%E5%B0%8F%E6%A8%BD%E9%A7%85%E5%89%8D%E3%83%90%E3%82%B9%E3%82%BF%E3%83%BC%E3%83%9F%E3%83%8A%E3%83%AB"
          },
          {
            label: "Bus terminal → ropeway base · 巴士总站到缆车山麓站",
            url: "https://www.google.com/maps/dir/?api=1&origin=%E5%B0%8F%E6%A8%BD%E9%A7%85%E5%89%8D%E3%83%90%E3%82%B9%E3%82%BF%E3%83%BC%E3%83%9F%E3%83%8A%E3%83%AB&destination=%E5%B0%8F%E6%A8%BD%E5%A4%A9%E7%8B%97%E5%B1%B1%E3%83%AD%E3%83%BC%E3%83%97%E3%82%A6%E3%82%A7%E3%82%A4%20%E5%B1%B1%E9%BA%93%E9%A7%85&travelmode=transit"
          },
          {
            label: "Chuo Bus winter timetable · 中央巴士冬季时刻表",
            url: "https://www.chuo-bus.co.jp/feature/dia-winter2026/pdf/otaru_E.pdf#page=1"
          }
        ],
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
          "Take bus 9 from the ropeway base. The next departures are 12:07 and 12:37. At JR Otaru, walk one minute to Sankaku Market.",
          "从缆车山麓站搭 9 路回小樽站，下山班次为 12:07 或 12:37。下车走约一分钟到三角市场。",
        ),
      },
      {
        id: "to-street",
        time: "12:25–13:40",
        title: l("Sankaku Market → Naruto fried chicken → southern Sakaimachi", "三角市场 → 若鶏時代炸半鸡 → 堺町通南端"),
        kind: "walk",
        note: l("Sankaku is about one minute from JR Otaru Station. Browse or share a small seafood dish, then have fried half chicken at the original Naruto (¥1,190 each à la carte). After lunch, go straight to the Music Box Museum; no need to stop at Minami-Otaru Station. Walk about 2 km (allow 25–30 minutes), or take a taxi if lunch runs late.", "从小樽站走约1分钟到三角市场；简单逛逛，想吃海鲜就三人分一小份。再去若鶏時代なると本店吃炸半鸡（单点 ¥1,190）。吃完直接去八音盒堂本馆，不用绕到南小樽站；步行约 2 公里，预留25–30分钟，午餐排队太久就搭出租车。"),
        transportSources: [
          { label: "三角市場 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E5%B0%8F%E6%A8%BD%E4%B8%89%E8%A7%92%E5%B8%82%E5%A0%B4%20%E7%A8%B2%E7%A9%823-10-16%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "若鶏時代なると 本店 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E8%8B%A5%E9%B6%8F%E6%99%82%E4%BB%A3%E3%81%AA%E3%82%8B%E3%81%A8%20%E6%9C%AC%E5%BA%97%20%E7%A8%B2%E7%A9%823-16-13%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "本店 → 八音盒堂 · 步行", url: "https://www.google.com/maps/dir/?api=1&origin=%E8%8B%A5%E9%B6%8F%E6%99%82%E4%BB%A3%E3%81%AA%E3%82%8B%E3%81%A8%20%E6%9C%AC%E5%BA%97%20%E7%A8%B2%E7%A9%823-16-13%20%E5%B0%8F%E6%A8%BD%E5%B8%82&destination=%E5%B0%8F%E6%A8%BD%E3%82%AA%E3%83%AB%E3%82%B4%E3%83%BC%E3%83%AB%E5%A0%82%20%E6%9C%AC%E9%A4%A8%20%E4%BD%8F%E5%90%89%E7%94%BA4-1%20%E5%B0%8F%E6%A8%BD%E5%B8%82&travelmode=walking" },
          { label: "Naruto · 本店菜单", url: "https://otaru-naruto.jp/naruto/menu.html" },
        ],
      },
      {
        id: "street",
        time: "13:40–14:00",
        title: l("South end: music boxes, steam clock & LeTAO", "南端：八音盒、蒸汽钟与 LeTAO"),
        placeId: "music-box",
        kind: "activity",
        note: l("Start at the Music Box Museum and the steam clock. Hello Kitty Café, LeTAO's original shop and the Sakaimachi Post Office are optional quick stops. If you want piano, prioritise reaching Kitaichi Hall by 14:00.", "从八音盒堂本馆、门外蒸汽钟开始。Hello Kitty 咖啡、LeTAO 本店和堺町邮局都在附近，挑想逛的；想听钢琴就优先 14:00 到北一 Hall。"),
        transportSources: [
          { label: "八音盒堂本館 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E5%B0%8F%E6%A8%BD%E3%82%AA%E3%83%AB%E3%82%B4%E3%83%BC%E3%83%AB%E5%A0%82%20%E6%9C%AC%E9%A4%A8%20%E4%BD%8F%E5%90%89%E7%94%BA4-1%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "蒸汽鐘 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E5%B0%8F%E6%A8%BD%E3%82%AA%E3%83%AB%E3%82%B4%E3%83%BC%E3%83%AB%E5%A0%82%20%E8%92%B8%E6%B0%97%E6%99%82%E8%A8%88%20%E4%BD%8F%E5%90%89%E7%94%BA4-1%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "Hello Kitty 咖啡 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=OTARU%20CAFE%20%C3%97%20HELLO%20KITTY%20%E4%BD%8F%E5%90%89%E7%94%BA1-6%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "LeTAO 本店 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E5%B0%8F%E6%A8%BD%E6%B4%8B%E8%8F%93%E5%AD%90%E8%88%97%E3%83%AB%E3%82%BF%E3%82%AA%20%E6%9C%AC%E5%BA%97%20%E5%A0%BA%E7%94%BA7-16%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "小樽堺町郵局 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E5%B0%8F%E6%A8%BD%E5%A0%BA%E7%94%BA%E9%83%B5%E4%BE%BF%E5%B1%80%20%E5%A0%BA%E7%94%BA6-14%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "南段步行 · 八音盒堂 → 北一 Hall", url: "https://www.google.com/maps/dir/?api=1&origin=%E5%B0%8F%E6%A8%BD%E3%82%AA%E3%83%AB%E3%82%B4%E3%83%BC%E3%83%AB%E5%A0%82%20%E6%9C%AC%E9%A4%A8%20%E4%BD%8F%E5%90%89%E7%94%BA4-1%20%E5%B0%8F%E6%A8%BD%E5%B8%82&destination=%E5%8C%97%E4%B8%80%E7%A1%9D%E5%AD%90%20%E4%B8%89%E5%8F%B7%E9%A4%A8%20%E5%8C%97%E4%B8%80%E3%83%9B%E3%83%BC%E3%83%AB%20%E5%A0%BA%E7%94%BA7-26%20%E5%B0%8F%E6%A8%BD%E5%B8%82&travelmode=walking&waypoints=%E5%B0%8F%E6%A8%BD%E6%B4%8B%E8%8F%93%E5%AD%90%E8%88%97%E3%83%AB%E3%82%BF%E3%82%AA%20%E6%9C%AC%E5%BA%97%20%E5%A0%BA%E7%94%BA7-16%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
        ],
      },
      {
        id: "street-sweets-glass",
        time: "14:00–14:35",
        title: l("Kitaichi Hall & Sakaimachi sweets", "北一 Hall 钢琴、玻璃和甜点"),
        placeId: "kitaichi",
        kind: "activity",
        note: l("Kitaichi lists piano at 14:00–14:30 on regular Tuesdays (subject to change; walk-in). Pick the café or browse glass and get sweets at Kitakaro or Rokkatei. Rainbow soft serve is an optional nearby pin; today's hours weren't confirmed.", "北一 Hall 官网列平常周二 14:00–14:30 有钢琴，现场排座，临时安排以店内为准。可选坐下来听一会儿，或逛玻璃、去北菓楼或六花亭买甜点。彩虹冰淇淋在附近，今日营业未确认。"),
        transportSources: [
          { label: "北一硝子三號館・北一 Hall · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E4%B8%80%E7%A1%9D%E5%AD%90%20%E4%B8%89%E5%8F%B7%E9%A4%A8%20%E5%8C%97%E4%B8%80%E3%83%9B%E3%83%BC%E3%83%AB%20%E5%A0%BA%E7%94%BA7-26%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "北菓樓 小樽本館 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E8%8F%93%E6%A5%BC%20%E5%B0%8F%E6%A8%BD%E6%9C%AC%E9%A4%A8%20%E5%A0%BA%E7%94%BA7-22%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "六花亭 小樽運河店 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E5%85%AD%E8%8A%B1%E4%BA%AD%20%E5%B0%8F%E6%A8%BD%E9%81%8B%E6%B2%B3%E5%BA%97%20%E5%A0%BA%E7%94%BA7-22%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "彩虹霜淇淋（現場確認營業） · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=Otaru%20Rainbow%20Soft%20cream%20%E5%A0%BA%E7%94%BA7-7%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "北一 Hall · 钢琴时段", url: "https://kitaichiglass.co.jp/kitaichihall/" },
        ],
      },
      {
        id: "street-character-shops",
        time: "14:35–15:10",
        title: l("Northbound snack & glass shops", "沿堺町通往北：零食、鱼糕和玻璃"),
        placeId: "sakaimachi",
        kind: "activity",
        note: l("Prioritise Ikataro for squid and Kamaei's factory store for pan roll (bread-wrapped fish cake), hira-ten or kinpira. Optional on the way: Snoopy, LeTAO Pathos, matcha at Sawawa, Yoichiya sea urchin, Shussemae Square, Romankan and Taisho Glass; pick a few rather than rushing. Check for sake or mirin in marinades and fish cakes before tasting.", "优先去いか太郎买烤鱿鱼丝，再去かま栄工厂直卖店，看看 Pan Roll（面包裹鱼糕）、ひら天或きんぴら。沿途还可挑 SNOOPY、LeTAO Pathos、茶和々、世壱屋、出世前广场、小樽浪漫馆或大正硝子馆，不必全逛。试吃鱼糕或腌制鱿鱼前，先问有没有酒或味醂。"),
        transportSources: [
          { label: "いか太郎本舗 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E3%81%84%E3%81%8B%E5%A4%AA%E9%83%8E%E6%9C%AC%E8%88%97%20%E5%A0%BA%E7%94%BA6-4%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "SNOOPY Village・茶屋 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=SNOOPY%20Village%20%E5%B0%8F%E6%A8%BD%20%E5%A0%BA%E7%94%BA6-4" },
          { label: "LeTAO Pathos · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E3%83%AB%E3%82%BF%E3%82%AA%20%E3%83%91%E3%83%88%E3%82%B9%20%E5%A0%BA%E7%94%BA5-22%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "抹茶 茶和々 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E8%8C%B6%E5%92%8C%E3%80%85%20%E5%B0%8F%E6%A8%BD%E5%BA%97%20%E5%A0%BA%E7%94%BA4-14" },
          { label: "かま栄 工廠直賣店 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E3%81%8B%E3%81%BE%E6%A0%84%20%E5%B7%A5%E5%A0%B4%E7%9B%B4%E5%A3%B2%E5%BA%97%20%E5%A0%BA%E7%94%BA3-7%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "海膽 世壱屋 小樽運河店 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E3%81%86%E3%81%AB%E5%B0%82%E9%96%80%E5%BA%97%E4%B8%96%E5%A3%B1%E5%B1%8B%20%E5%B0%8F%E6%A8%BD%E9%81%8B%E6%B2%B3%E5%BA%97%20%E5%A0%BA%E7%94%BA2-18" },
          { label: "小樽出世前廣場 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E5%B0%8F%E6%A8%BD%E5%87%BA%E4%B8%96%E5%89%8D%E5%BA%83%E5%A0%B4%20%E5%A0%BA%E7%94%BA2-12%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "小樽浪漫館 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E5%B0%8F%E6%A8%BD%E6%B5%AA%E6%BC%AB%E9%A4%A8%20%E5%A0%BA%E7%94%BA1-25%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "大正硝子館 本店 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E6%AD%A3%E7%A1%9D%E5%AD%90%E9%A4%A8%20%E6%9C%AC%E5%BA%97%20%E8%89%B2%E5%86%851-1-8%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "北段步行 · 北一 Hall → 大正硝子", url: "https://www.google.com/maps/dir/?api=1&origin=%E5%8C%97%E4%B8%80%E7%A1%9D%E5%AD%90%20%E4%B8%89%E5%8F%B7%E9%A4%A8%20%E5%8C%97%E4%B8%80%E3%83%9B%E3%83%BC%E3%83%AB%20%E5%A0%BA%E7%94%BA7-26%20%E5%B0%8F%E6%A8%BD%E5%B8%82&destination=%E5%A4%A7%E6%AD%A3%E7%A1%9D%E5%AD%90%E9%A4%A8%20%E6%9C%AC%E5%BA%97%20%E8%89%B2%E5%86%851-1-8%20%E5%B0%8F%E6%A8%BD%E5%B8%82&travelmode=walking&waypoints=%E3%81%84%E3%81%8B%E5%A4%AA%E9%83%8E%E6%9C%AC%E8%88%97%20%E5%A0%BA%E7%94%BA6-4%20%E5%B0%8F%E6%A8%BD%E5%B8%82%7C%E8%8C%B6%E5%92%8C%E3%80%85%20%E5%B0%8F%E6%A8%BD%E5%BA%97%20%E5%A0%BA%E7%94%BA4-14%7C%E3%81%8B%E3%81%BE%E6%A0%84%20%E5%B7%A5%E5%A0%B4%E7%9B%B4%E5%A3%B2%E5%BA%97%20%E5%A0%BA%E7%94%BA3-7%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "かま栄 · 工廠店資訊", url: "https://www.kamaei.co.jp/store_introduce/chokubai/" },
        ],
      },
      {
        id: "to-canal",
        time: "15:10–15:30",
        title: l("Optional gallery or Denuki Alley → Asakusa Bridge", "可选画展或出拔小路 → 浅草桥"),
        placeId: "canal",
        kind: "walk",
        note: l("If on time, make a quick stop at the free UNWIND lobby exhibition and Christmas tree, or go via Denuki Alley. Reach Asakusa Bridge by 15:30. The Ukiyo-e and Western Art museums are alternatives to other shops, not extra stops: winter last admission is 16:30. Donbei is a seafood alternative, not a booking.", "时间够就去 UNWIND 看免费画展与圣诞树，或经过出拔小路，15:30 前到浅草桥。浮世绘美术馆、西洋美术馆可替代部分逛街，不建议都加；冬季最后入馆 16:30。丼兵卫是海鲜备选，没有订位。"),
        transportSources: [
          { label: "UNWIND 免費畫展 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=UNWIND%20HOTEL%20%26%20BAR%20%E5%B0%8F%E6%A8%BD%20%E8%89%B2%E5%86%851-8-25" },
          { label: "出拔小路 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E5%B0%8F%E6%A8%BD%E5%87%BA%E6%8A%9C%E5%B0%8F%E8%B7%AF%20%E8%89%B2%E5%86%851-1%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "淺草橋・運河拍照 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E6%B5%85%E8%8D%89%E6%A9%8B%E8%A1%97%E5%9C%92%20%E5%B0%8F%E6%A8%BD%E9%81%8B%E6%B2%B3%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "浮世繪美術館 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E5%B0%8F%E6%A8%BD%E8%8A%B8%E8%A1%93%E6%9D%91%20%E6%B5%AE%E4%B8%96%E7%B5%B5%E7%BE%8E%E8%A1%93%E9%A4%A8%20%E6%B8%AF%E7%94%BA5-4%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "西洋美術館 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E5%B0%8F%E6%A8%BD%E8%8A%B8%E8%A1%93%E6%9D%91%20%E8%A5%BF%E6%B4%8B%E7%BE%8E%E8%A1%93%E9%A4%A8%20%E6%B8%AF%E7%94%BA6-5%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "丼兵衛 小樽運河店 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E4%B8%BC%E5%85%B5%E8%A1%9B%20%E5%B0%8F%E6%A8%BD%E9%81%8B%E6%B2%B3%E5%BA%97%20%E6%B8%AF%E7%94%BA6-5%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
          { label: "UNWIND → 淺草橋 · 步行", url: "https://www.google.com/maps/dir/?api=1&origin=UNWIND%20HOTEL%20%26%20BAR%20%E5%B0%8F%E6%A8%BD%20%E8%89%B2%E5%86%851-8-25&destination=%E6%B5%85%E8%8D%89%E6%A9%8B%E8%A1%97%E5%9C%92%20%E5%B0%8F%E6%A8%BD%E9%81%8B%E6%B2%B3%20%E5%B0%8F%E6%A8%BD%E5%B8%82&travelmode=walking" },
          { label: "UNWIND · 展览官网", url: "https://www.livelyhotels.com/ja/posts/uwogallery261209/" },
          { label: "小樽藝術村 · 開館資訊", url: "https://www.nitorihd.co.jp/otaru-art-base/access/" },
        ],
      },
      {
        id: "canal",
        transportSources: [
          { label: "浅草桥 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=%E6%B5%85%E8%8D%89%E6%A9%8B%E8%A1%97%E5%9C%92%20%E5%B0%8F%E6%A8%BD%E9%81%8B%E6%B2%B3%20%E5%B0%8F%E6%A8%BD%E5%B8%82" },
        ],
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
        id: "otaru-candle-night",
        time: "16:45–17:05",
        title: l("Otaru Canal Candle Night", "小樽运河烛光夜"),
        summary: l(
          "Free entry · Otaru Port Square · no ticket needed",
          "免费入场 · 小樽港广场 · 无需预约",
        ),
        note: l(
          "After the blue-hour photos at Asakusa Bridge, walk along the canal towards Chuo Bridge and Otaru Port Square (4-2 Minatomachi). About 1,000 warm lights and a lantern tree; lights run 16:00–20:00 JST and are at their best around 17:00. Weather can change the programme. Keep the 19:00 train as planned.",
          "在浅草桥拍完蓝调后，沿运河往中央桥和小樽港广场（港町4-2）走。约一千盏暖灯，还有一棵灯笼树。日本时间16:00–20:00点灯，17:00左右最好看；遇恶劣天气可能调整。19:00回札幌的列车不变。",
        ),
        transportSources: [
          {
            label: "Official event · 活动官网",
            url: "https://otaru-canal.jp/100th/candle-night-2026/",
          },
          { label: "浅草桥 → 小樽港广场 · 步行", url: "https://www.google.com/maps/dir/?api=1&origin=%E6%B5%85%E8%8D%89%E6%A9%8B%E8%A1%97%E5%9C%92%20%E5%B0%8F%E6%A8%BD%E9%81%8B%E6%B2%B3%20%E5%B0%8F%E6%A8%BD%E5%B8%82&destination=%E3%81%8A%E3%81%9F%E3%82%8B%E3%83%9D%E3%83%BC%E3%83%88%E3%82%B9%E3%82%AF%E3%82%A8%E3%82%A2%20%E6%B8%AF%E7%94%BA4-2%20%E5%B0%8F%E6%A8%BD%E5%B8%82&travelmode=walking" },
          {
            label: "Otaru Port Square · 地图",
            url: "https://www.google.com/maps/search/?api=1&query=%E3%81%8A%E3%81%9F%E3%82%8B%E3%83%9D%E3%83%BC%E3%83%88%E3%82%B9%E3%82%AF%E3%82%A8%E3%82%A2%20%E6%B8%AF%E7%94%BA4-2%20%E5%B0%8F%E6%A8%BD%E5%B8%82",
          },
        ],
      },
      {
        id: "dinner",
        transportSources: [
          { label: "小樽港广场 → JR 小樽站 · 步行", url: "https://www.google.com/maps/dir/?api=1&origin=%E3%81%8A%E3%81%9F%E3%82%8B%E3%83%9D%E3%83%BC%E3%83%88%E3%82%B9%E3%82%AF%E3%82%A8%E3%82%A2%20%E6%B8%AF%E7%94%BA4-2%20%E5%B0%8F%E6%A8%BD%E5%B8%82&destination=JR%E5%B0%8F%E6%A8%BD%E9%A7%85%20%E7%A8%B2%E7%A9%822-22-15%20%E5%B0%8F%E6%A8%BD%E5%B8%82&travelmode=walking" },
        ],
        time: "17:05–18:35",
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
      en: "Booked · Asahiyama Zoo · Shirahige Falls · Blue Pond · Ningle Terrace · Yakitori dinner",
      zh: "已预订 · 旭山动物园 · 白须瀑布 · 白金青池 · 森林精灵露台 · 烧鸟晚餐",
    },
    accommodationId: "susukino",
    items: [
      {
        id: "wake",
        time: "06:40",
        title: {
          en: "Wake up",
          zh: "起床",
        },
      },
      {
        id: "breakfast",
        time: "06:50–07:10",
        title: {
          en: "Breakfast",
          zh: "早餐",
        },
        kind: "food",
      },
      {
        id: "to-meeting",
        time: "07:10–07:30",
        title: {
          en: "Call a taxi to Sapporo TV Tower",
          zh: "07:10 叫出租车去札幌电视塔",
        },
        transport: {
          originId: "susukino",
          destinationId: "tv-tower",
          duration: "~10–15 min + pickup",
        },
        placeId: "tv-tower",
        kind: "taxi",
        note: l(
          "Allow for pickup and winter traffic; aim to arrive around 07:30. Use the Airbnb address as the pickup point.",
          "预留叫车等待及雪天路况时间，目标 07:30 抵达。上车地点使用 Airbnb 实际地址。",
        ),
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
        note: l(
          "90-minute visit. Ask the guide about the 11:00 penguin walk (subject to the zoo schedule and weather). Lunch is not included; bring snacks, onigiri or sandwiches.",
          "停留 90 分钟。向导游确认是否赶得上 11:00 企鹅散步（以动物园当天安排和天气为准）。午餐不含，建议提前准备饭团、三明治或零食。",
        ),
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
          en: "Return to Sapporo TV Tower",
          zh: "返回札幌电视塔",
        },
        timeLabel: {
          en: "18:40 approx.",
          zh: "约 18:40",
        },
        placeId: "tv-tower",
        kind: "bus",
        note: l(
          "Return time is approximate; go directly to dinner if the tour runs late.",
          "返回时间为预计；如旅行团晚到，直接前往晚餐。",
        ),
      },
      {
        id: "dinner",
        time: "19:30",
        title: l(
          "Yakitori dinner at Yakitori Don Susukino",
          "焼鳥どん · 薄野烧鸟晚餐",
        ),
        placeId: "yakitori-don-sapporo",
        kind: "food",
        emphasis: "booking",
        note: l(
          "Confirmed non-smoking table for 3, à la carte. From the TV Tower, take a taxi if the tour is delayed. Allow time to reach the restaurant on the second floor.",
          "已确认 3 人禁烟桌席，单点。若旅行团延误，从电视塔打车直达；餐厅在二楼。",
        ),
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
      en: "Shiroi Koibito Park & Nakajima Park",
      zh: "白色恋人公园 + 中岛公园",
    },
    nameJa: "札幌",
    summary: {
      en: "Shiroi Koibito Park · Nakajima Park sunset photos · Christmas Eve seafood dinner",
      zh: "白色恋人公园 · 中岛公园日落拍照 · 平安夜海鲜晚餐",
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
        id: "nakajima-park",
        time: "15:30–16:45",
        title: l("Nakajima Park snow and sunset photos", "中岛公园雪景与日落拍照"),
        placeId: "nakajima",
        note: l(
          "Photograph Shobu Pond and the Hoheikan exterior before sunset at 16:04. Try blue-hour portraits around 16:10–16:30 and flash photos after 16:40 near a well-lit exit. Paths may be icy.",
          "先拍菖蒲池和丰平馆雪景，16:04 日落；16:10–16:30 可拍蓝调人像，16:40 后在靠近出口、有照明的路段拍闪光灯照片。留意结冰。",
        ),
      },
      {
        id: "rest",
        time: "16:45–19:15",
        title: l("Optional café or rest at the Airbnb", "可选咖啡或回 Airbnb 休息"),
        note: l(
          "Warm up at Café Saison on the first floor of Premier Hotel Nakajima Park (last order 19:00; closes 19:30), or go back to the Airbnb. If leaving from the café, head to dinner around 19:15.",
          "可到中岛公园 Premier Hotel 一楼 Café Saison 喝热饮（19:00 截单、19:30 关门），也可以回 Airbnb 休息。若从咖啡店出发，约 19:15 去餐厅。",
        ),
      },
      {
        id: "dinner",
        time: "19:30",
        title: l(
          "Christmas Eve dinner at Noah’s Ark",
          "诺亚方舟平安夜晚餐",
        ),
        placeId: "noahs-ark-sapporo",
        kind: "food",
        note: l(
          "Confirmed for 3 at a non-smoking table. The restaurant is by the Kamokamo River, a one-minute walk from Nakajima-Kōen Station Exit 2.",
          "已确认 3 人禁烟桌席。餐厅在鸭鸭川沿岸，从中岛公园站 2 号出口步行约 1 分钟。",
        ),
      },
    ],
    note: {
      en: "Shiroi Koibito Park opens at 10:00. Optional experiences depend on session availability.",
      zh: "白色恋人公园 10:00 开门。可选体验以当天开放场次及余位为准。",
    },
  },
  {
    id: "dec-25",
    date: "2026-12-25",
    area: "Tokyo",
    name: {
      en: "Roppongi Christmas & Art",
      zh: "六本木圣诞与艺术",
    },
    nameJa: "東京",
    summary: {
      en: "Narita T3 lunch · Ikebukuro luggage drop · Shojo Manga Infinity · Keyakizaka & Midtown lights",
      zh: "成田 T3 午餐 · 池袋寄存行李 · 少女漫画展 · 榉坂通与 Midtown 灯饰",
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
        time: "06:30–06:55",
        emphasis: "deadline",
        title: {
          en: "Check out & take a taxi to JR Sapporo Station",
          zh: "民宿退房，打车去 JR 札幌站",
        },
        transport: {
          originId: "susukino",
          destinationId: "sapporo-rail",
        },
        placeId: "sapporo-rail",
        kind: "walk",
        note: l(
          "Allow 25 minutes to load luggage and reach JR Sapporo. Leave at 06:30 and aim to arrive at 06:55, 12 minutes before the 07:07 train.",
          "06:30 出门，留 25 分钟上车、放行李和到达 JR 札幌站。目标 06:55 到站，距首选 07:07 班次还有 12 分钟。",
        ),
      },
      {
        id: "airbnb-to-airport",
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
        time: "08:20–09:50",
        title: {
          en: "Bag drop, breakfast, snacks & security",
          zh: "托运行李、早餐购物与安检",
        },
        placeId: "cts",
        note: l(
          "08:20–08:40 · Drop checked bags at Jetstar on domestic departures 2F (kiosks open 07:20, bag drop closes 09:50). 08:40–09:15 · Shop for Hokkaido snacks: Hokkaido Honpo opens 07:30, Tokyu (Rokkatei) and Kinotoya at 08:00. Breakfast at Hokkaido Soup Stand or Boren coffee. Purchases count toward carry-on allowance; shorten shopping if bag drop is late. 09:15–09:50 · Security and walk to the gate. Boarding closes 10:05.",
          "08:20–08:40 · 国内线 2F 捷星柜台托运行李（自助值机机 07:20 开放，托运 09:50 截止）。08:40–09:15 · 买北海道零食：北海道本铺 07:30 开门、东急百货（六花亭）与 Kinotoya 08:00 开门；早餐可选北海道 Soup Stand 或 Boren 咖啡。购物计入随身行李额度；托运排队久就缩短购物。09:15–09:50 · 安检、前往登机口，10:05 登机截止。",
        ),
        transportSources: [
          {label: "Jetstar 托运规则", url: "https://www.jetstar.com/jp/ja/help/when-do-i-need-to-get-to-the-airport"},
          {label: "北海道本铺 · Hokkaido Honpo", url: "https://www.hokkaido-airports.com/en/new-chitose/spend/shop/42/"},
          {label: "东急百货 · Tokyu", url: "https://www.hokkaido-airports.com/ja/new-chitose/spend/shop/26/"},
          {label: "Hokkaido Soup Stand", url: "https://www.hokkaido-airports.com/en/new-chitose/spend/shop/91/"},
        ],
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
        id: "late-lunch",
        time: "~12:45–13:15",
        title: l("Lunch at Narita Terminal 3 food court", "成田机场 T3 二楼美食广场午餐"),
        placeId: "nrt",
        kind: "food",
        note: l(
          "After collecting bags, use the public Terminal 3 2F food court: Miyatake Sanuki Udon, TATSU SUSHI, Matsuya or Hakata Ittenmon ramen. Choose a quick meal or takeaway if baggage is delayed. Aim to leave the food court by 13:15 for the Skyliner.",
          "取完行李后在 T3 二楼公共美食广场吃午餐；可选宫武赞岐乌冬、TATSU 寿司、松屋牛肉饭或博多一天门拉面。取行李较晚就买快餐或外带，争取 13:15 离开前往 Skyliner。",
        ),
        transportSources: [
          { label: "Narita T3 restaurants · 成田T3餐厅", url: "https://www.narita-airport.jp/en/shop/shop-search/?areas=BSC&terminals=T3" },
          { label: "Narita T3 · Google Maps", url: "https://www.google.com/maps/search/?api=1&query=Narita+Airport+Terminal+3+Food+Court" },
        ],
      },
      {
        id: "narita-to-airbnb",
        title: { en: "Narita T3 → Ikebukuro Airbnb", zh: "成田T3 → 池袋民宿" },
        placeId: "ikebukuro",
        kind: "train",
        transferKey: "tokyoArrival",
      },
      {
        id: "luggage-drop",
        time: "~14:45–15:00",
        title: l("Drop luggage at the Ikebukuro Airbnb", "在池袋 Airbnb 寄存行李"),
        placeId: "ikebukuro",
        kind: "stay",
        note: l(
          "Aim for the host's confirmed 14:00–15:00 luggage-drop window. Contact the host yourself through Airbnb if you expect to arrive later. Confirm evening key pickup and then head directly to the museum. Check-in starts at 16:00.",
          "争取赶上房东已确认的 14:00–15:00 寄存时段。预计迟到请自行通过 Airbnb 联系房东。寄存时确认晚上取钥匙方式，之后直接出发去美术馆；16:00 起正式入住。",
        ),
      },
      ...christmasStops,
      {
        id: "stay",
        time: "After dinner",
        timeLabel: l("After dinner", "晚饭后"),
        title: l("Return to Ikebukuro & check in", "返回池袋并入住民宿"),
        note: l(
          "Allow 35–50 minutes for the return to Ikebukuro. Agree on the evening key pickup with the host when dropping bags.",
          "回池袋预留 35–50 分钟。寄存行李时和房东确认晚上取钥匙的方式。",
        ),
        placeId: "ikebukuro",
        kind: "stay",
      },
    ],
    note: {
      en: "For the 10:20 flight, aim for the 07:07 JR train arriving 07:47 (backup 07:21–08:01). The booking recommends three hours at the airport; check the snow and JR status before leaving. Bag drop opens 08:20; buy snacks and breakfast after dropping bags, then enter security around 09:15. After Narita, keep the 16:30 museum visit as the first priority. If the flight or baggage runs late, buy a quick lunch and move the exhibition slightly later within its last-entry time. Protect the 20:00 dinner; Midtown is optional after dinner if the queues are too long beforehand.",
      zh: "10:20 航班首选 07:07 JR，07:47 到新千岁机场站（备用 07:21–08:01）。预订单建议提前 3 小时，出门前务必查看雪情和 JR 运行状态。08:20 起托运，之后买零食、早餐，09:15 左右进入安检。抵达成田后优先保证 16:30 看展。遇航班或行李延误就缩短机场午餐，展览可顺延但要赶上最晚入场。保留20:00晚餐；若 Midtown 排队太长，可饭后再看。",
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
  ...tokyoFullDays,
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
      "Leave the Airbnb at 07:35 and aim for Narita T2 by 09:35. Complete customs confirmation for tax-free purchases before bag drop. After departure procedures, allow about 45 minutes to shop before heading to the gate. The 95-minute Pudong connection uses China local time.",
      "07:35 离开民宿，目标 09:35 到成田 T2。先在托运前做退税的海关确认，办完出境后预留约 45 分钟购物，再去登机口。浦东 95 分钟转机按中国当地时间显示。",
    ),
    items: [
      stop(
        "breakfast",
        "06:45–07:25",
        "Breakfast & packing",
        "早餐与整理行李",
        undefined,
        undefined,
        "food",
      ),
      airportTransfers.tokyoDeparture,
      {
        ...stop(
          "flight",
          "13:50",
          "Fly to Shanghai · MU524",
          "飞往上海 · MU524",
          "nrt-t2",
          l(
            "Narita T2 13:50 JST → Shanghai Pudong T1 16:30 CST. At check-in, confirm both boarding passes and whether the bags are tagged WNZ and can be transferred without collection at Pudong.",
            "成田 T2 13:50 日本时间 → 浦东 T1 16:30 中国时间。值机时确认两段登机牌，并确认行李牌标注 WNZ、在浦东是否免提直转。",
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
            "Pudong arrival 16:30 and departure 18:05 → Wenzhou T2 19:30, China time. With 95 minutes, follow International-to-Domestic Transfer signs directly and allow for immigration and security. If the inbound flight is late or you are told to collect bags, go straight to the airline transfer desk.",
            "中国时间 16:30 抵达浦东，18:05 飞往温州，19:30 到 T2。中转只有 95 分钟，下机直接按「国际转国内」走，预留入境和安检时间。如前段延误或现场要求提取行李，直接找航司中转柜台。",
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
    "9C8791 departs at 08:20 CST. Aim for Shanghai Pudong T2 by 05:20 CST.",
    "9C8791 于 08:20 中国时间起飞，目标 05:20 到上海浦东 T2。",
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
    "Walk to Tanukikoji for shopping before the 18:00 dinner.",
    "步行前往狸小路，在 18:00 晚餐前购物。",
  ),
  "dec-25/airbnb-to-airport": l(
    "Target JR Airport 22 at 07:07–07:47; backup Airport 24 at 07:21–08:01.",
    "首选快速 Airport 22 号 07:07–07:47，备用 Airport 24 号 07:21–08:01。",
  ),
  "dec-25/narita-to-airbnb": l(
    "Allow 30–50 minutes to get off the plane and collect bags. Then take Skyliner to Nippori and JR to Ikebukuro.",
    "下机、取行李留 30–50 分钟，再搭 Skyliner 到日暮里并换乘 JR 到池袋。",
  ),
  "dec-29/checkout": l(
    "Leave at 07:35. Take JR to Nippori, target Skyliner 08:45–09:21, then reach the T2 departures lobby by 09:35.",
    "07:35 出门，JR 到日暮里，首选 08:45–09:21 Skyliner，目标 09:35 到 T2 出发大厅。",
  ),
  "dec-29/flight": l(
    "09:35–10:30: customs confirmation before bag drop. Then check in and clear departure procedures. Aim to shop at 11:45–12:30 and reach the gate by 12:50 JST.",
    "09:35–10:30 先做托运前的海关确认，再值机、托运和出境。约 11:45–12:30 逛免税店，12:50 前到登机口（日本时间）。",
  ),
  "dec-29/connection": l(
    "16:30 → 18:05 CST. Allow for immigration and security during the 95-minute international-to-domestic connection.",
    "16:30 → 18:05 中国时间。95 分钟国际转国内，直接走中转通道，留时间入境和安检。",
  ),
};
export const itinerary: TripDay[] = plannedDays.map((day) => ({
  ...day,
  items: day.items.map((item) => ({
    ...item,
    summary: timelineSummaries[`${day.id}/${item.id}`] ?? item.summary,
  })),
}));
