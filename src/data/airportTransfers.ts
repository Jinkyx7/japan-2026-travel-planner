import type { TimelineItem, Localized } from "../types";
const l = (en: string, zh: string): Localized => ({ en, zh });
const hokkaido = {
  label: "JR Hokkaido · Airport trains",
  url: "https://www.jrhokkaido.co.jp/global/english/travel/airport.html",
};
const keisei = {
  label: "Keisei · Ikebukuro via Nippori",
  url: "https://www.keisei.co.jp/keisei/tetudou/skyliner/us/traffic/skyliner_fares.php",
};
const keiseiTimetable = {
  label: "Keisei · Skyliner timetable",
  url: "https://www.keisei.co.jp/keisei/tetudou/skyliner/jp/traffic/skyliner_timetable.php",
};
const terminal = {
  label: "Narita · Terminal 3 station access",
  url: "https://www.narita-airport.jp/en/access/shuttlebus/walking-through/",
};
export const airportTransfers: Record<string, TimelineItem> = {
  arrival: {
    id: "airport-to-hotel",
    kind: "train",
    placeId: "gracery",
    title: l("New Chitose → Sapporo hotel", "新千岁机场 → 札幌酒店"),
    note: l(
      "After immigration and baggage collection: JR Airport train to Sapporo, then walk to Hotel Gracery.",
      "入境及取行李后，乘JR机场列车至札幌，再步行前往格拉斯丽酒店。",
    ),
    transport: { originId: "cts", destinationId: "gracery" },
    transferSteps: [
      l(
        "Follow signs from International Arrivals to the JR New Chitose Airport station beneath the domestic terminal.",
        "从国际到达区按指示前往国内航站楼地下的JR新千岁机场站。",
      ),
      l(
        "Take a JR Airport train to Sapporo Station. Rapid trains take about 37 minutes at fastest; allow extra time for walking, waiting and winter disruption.",
        "乘JR机场列车到札幌站。快速列车最快约37分钟；另预留步行、候车及冬季延误时间。",
      ),
      l(
        "Use Sapporo Station's south side and follow walking directions to Hotel Gracery. Check-in opens at 14:00; your actual arrival depends on airport processing.",
        "从札幌站南侧出站，按步行导航前往格拉斯丽酒店。14:00起可入住，实际抵达时间取决于入境及交通。",
      ),
    ],
    transportSources: [hokkaido],
  },
  sapporo: {
    id: "airbnb-to-airport",
    time: "07:07–07:47",
    kind: "train",
    placeId: "cts",
    title: l("Sapporo → New Chitose Airport", "札幌 → 新千岁机场"),
    note: l(
      "Take Rapid Airport 22 at 07:07, arriving at New Chitose Airport Station at 07:47. Allow another 5–10 minutes to reach domestic departures. Backup: 07:21–08:01 Airport 24. Check winter service before leaving.",
      "首选快速 Airport 22 号，07:07 出发，07:47 抵达新千岁机场站。再预留 5–10 分钟上楼至国内出发大厅。备选 Airport 24 号 07:21–08:01。出门前查看冬季运行状态。",
    ),
    transport: { originId: "sapporo-rail", destinationId: "cts" },
    transferSteps: [
      l(
        "Leave the Susukino Airbnb at 06:30 by taxi with luggage. Aim to reach JR Sapporo Station by 06:55 so there is time to find the platform. Check snow and JR service before leaving.",
        "06:30 从薄野 Airbnb 带行李打车，目标 06:55 前到 JR 札幌站，留时间找站台。出发前查看降雪和 JR 运行状态。",
      ),
      l(
        "Aim for Rapid Airport 22, 07:07–07:47. Backup: Rapid Airport 24, 07:21–08:01. If JR is disrupted, use an airport taxi or the airport bus with a snow buffer.",
        "首选快速 Airport 22 号 07:07–07:47，备选快速 Airport 24 号 07:21–08:01。若 JR 停运，尽快改搭机场出租车或巴士，留足雪天道路时间。",
      ),
      l(
        "Follow Domestic Departures signs to Jetstar on 2F. For the 10:20 departure, the published domestic counter window is 08:20–09:50. Drop bags first, shop and have breakfast on 2F, then enter security around 09:15 and reach the gate by 09:50. The published gate closing time works out to 10:05.",
        "按国内出发指示去 2 楼捷星柜台。10:20 航班按航司公布规则为 08:20–09:50 办理值机及托运。先托运，再在 2 楼买零食和吃早餐，09:15 左右进入安检、09:50 前到登机口。按规定换算登机口 10:05 截止。",
      ),
    ],
    transportSources: [
      hokkaido,
      {
        label: "JR Hokkaido · Sapporo station departures",
        url: "https://jrhokkaidonorikae.com/ekihatsu/ekihatsu.php?directionname=%E5%8D%83%E6%AD%B3%E3%83%BB%E6%96%B0%E5%8D%83%E6%AD%B3%E7%A9%BA%E6%B8%AF&linename=%EF%BC%AA%EF%BC%B2%E5%8D%83%E6%AD%B3%E7%B7%9A&next_node_id=4213&node=%E6%9C%AD%E5%B9%8C",
      },
      {
        label: "Jetstar Japan · Domestic check-in and boarding",
        url: "https://www.jetstar.com/jp/ja/help/when-do-i-need-to-get-to-the-airport",
      },
    ],
  },
  tokyoArrival: {
    id: "narita-to-airbnb",
    time: "~13:15–14:55",
    kind: "train",
    placeId: "ikebukuro",
    title: l("Narita T3 → Ikebukuro Airbnb", "成田 T3 → 池袋民宿"),
    note: l(
      "After the 12:10 arrival and a quick Terminal 3 lunch, aim for the 13:42 Skyliner from Terminal 2/3 to Nippori, then JR to Ikebukuro and the Airbnb around 14:45–15:00.",
      "12:10 抵达、取行李并在 T3 简单午餐后，目标乘 13:42 Skyliner 至日暮里，转 JR 到池袋，约 14:45–15:00 到民宿。",
    ),
    transport: { originId: "nrt", destinationId: "ikebukuro" },
    transferSteps: [
      l(
        "After collecting bags and eating lunch, leave the Terminal 3 food court around 13:15. Follow signs to Airport Terminal 2·3 Station. The airport quotes about 13 minutes from the T3 arrivals information counter to the station gates.",
        "在 T3 取行李并吃完午餐后，约 13:15 离开餐饮区，按指示走至机场第 2·3 航站楼站。机场指引说明从 T3 到达问讯处步行至车站闸机约 13 分钟。",
      ),
      l(
        "Target reserved-seat Skyliner 32 at 13:42 → Nippori 14:18. If missed, take the next available train. At Nippori, take the lift to the 2F transfer concourse, follow JR Line Transfer to gate B, then take the lift down to platform 11 (Yamanote Line counterclockwise for Ikebukuro/Shinjuku). No street exit needed. With a paper Keisei ticket and Suica, insert the ticket and tap Suica. Allow 10–15 minutes for the luggage-friendly transfer, roughly 13 minutes on JR and 9 minutes for the final walk.",
        "首选 Skyliner 32 号，13:42 出发，14:18 到日暮里。错过则搭下一班有座列车。到日暮里乘电梯上 2 楼，沿「JR線のりかえ／JR Line Transfer」到 B 换乘闸口；纸质京成票插入闸机后刷 Suica。再坐电梯下 11 号站台（山手线内回り，池袋・新宿方面），不用出到街上。带行李换乘留 10–15 分钟，JR 约 13 分钟，池袋站至民宿步行约 9 分钟。",
      ),
      l(
        "Go straight to the Airbnb for the confirmed 14:00–15:00 bag-drop window. If you will arrive after 15:00, message the host while in transit. Check-in opens at 16:00.",
        "直接去民宿，房东已确认 14:00–15:00 左右可寄存行李。若预计 15:00 后才到，路上先联系房东。正式入住从 16:00 开始。",
      ),
    ],
    transportSources: [
      keisei,
      {
        label: "Skyliner Dec 13 onward timetable · 京成时刻表",
        url: "https://www.keisei.co.jp/keisei/tetudou/skyliner/us/traffic/skyliner_1213.php",
      },
      terminal,
      { label: "Nippori JR transfer · 日暮里官方换乘指南", url: "https://www.keisei.co.jp/keisei/tetudou/skyliner/us/traffic/nippori_transfer.php" },
      { label: "Nippori station map · 中文站内地图", url: "https://www.keisei.co.jp/keisei/tetudou/stationmap/pdf/ch/103.pdf" },
    ],
  },
  tokyoDeparture: {
    id: "checkout",
    time: "07:35–09:35",
    kind: "train",
    emphasis: "deadline",
    placeId: "nrt-t2",
    title: l("Check out & head to Narita T2", "退房并前往成田 T2"),
    note: l(
      "Leave at 07:35 and aim for the T2 departures lobby by 09:35, 4 h 15 min before MU524 at 13:50. This leaves time for customs confirmation before bag drop and shopping after departure procedures.",
      "07:35 出门，目标 09:35 前到成田 T2 出发大厅，距 MU524 13:50 起飞 4 小时 15 分钟。先留时间在托运前做海关确认，办完出境再购物。",
    ),
    transport: { originId: "ikebukuro", destinationId: "nrt-t2" },
    transferSteps: [
      l(
        "07:35–07:55 · Check out and walk or take a taxi with luggage to JR Ikebukuro Station.",
        "07:35–07:55 · 按房东指引退房，带行李步行或打车至 JR 池袋站。",
      ),
      l(
        "07:55–08:20 · Take the JR Yamanote Line toward Ueno via Tabata and get off at Nippori. Keep about 25 minutes for the Keisei transfer and reserved seats.",
        "07:55–08:20 · 乘 JR 山手线往田端、上野方向，在日暮里下车。另留约 25 分钟走到京成站台并办理指定席车票。",
      ),
      l(
        "08:45–09:21 · Target Skyliner 21 to Airport Terminal 2·3 Station. Allow 10–15 minutes to reach the T2 departures lobby. The published weekday backup is 09:05 → 09:42. Recheck the 29 December timetable and seats before booking.",
        "08:45–09:21 · 首选 Skyliner 21 号到机场第 2·3 航站楼站，另留 10–15 分钟走至 T2 出发大厅。现行平日备用班次 09:05 → 09:42。订票前复核 12 月 29 日班次和余座。",
      ),
      l(
        "09:35–10:30 · Take your passport and tax-free purchases to the Customs Tax Refund kiosk on T2 main building 3F before bag drop. If instructed, bring the goods to the inspection area. Follow the retailer's refund instructions. The cash kiosk is only for supported refund providers.",
        "09:35–10:30 · 托运前，带护照和免税商品到 T2 主楼 3 楼安检前的海关退税自助机。如提示验货，就带商品去查验区。退款按店家指引办理，只有支持的退税服务商才能在机场机器领现金。",
      ),
      l(
        "10:30–11:45 · Allow time for check-in once the counter opens, bag drop, security and departure immigration. Confirm both boarding passes and whether the bags can go through to Wenzhou without collection at Pudong.",
        "10:30–11:45 · 预留值机、托运、安检和出境时间，按东航实际开柜时间办理。确认两段登机牌，以及行李是否直挂温州、在浦东免提。",
      ),
      l(
        "Around 11:45–12:30 · Browse the T2 airside duty-free shops once through departure procedures. Check your gate before shopping and aim to get there by 12:50. Shorten shopping if queues run long. The published check-in and gate deadlines are 13:05 and 13:35 for a 13:50 departure. Follow your boarding pass and airport announcements.",
        "约 11:45–12:30 · 完成出境后逛 T2 免税店。先看好登机口位置，目标 12:50 前到登机口。排队久就缩短购物时间。13:50 航班按东航公布规则为 13:05 截止值机、13:35 关闭登机口，以登机牌和现场通知为准。",
      ),
    ],
    transportSources: [
      keisei,
      keiseiTimetable,
      {
        label: "Narita · Customs confirmation and refunds",
        url: "https://www.narita-airport.jp/zh-sc/service/exchange/taxrefund/",
      },
      {
        label: "Narita · T2 duty-free shops",
        url: "https://www.narita-airport.jp/en/shop/malllist-t2/",
      },
      {
        label: "China Eastern · Airport check-in and boarding deadlines",
        url: "https://global.ceair.com/global/en_static/Announcement/TravelTips/CheckinCountersandBoardingGateClosingTime/",
      },
    ],
  },
};
