import type { Localized } from "../types";
// Individual Google Maps records checked on 14 November 2026.
// Private Airbnb buildings are never included in this public catalog.
export const mapLocations: Record<
  string,
  {
    coordinates: { lat: number; lng: number };
    googlePlaceId?: string;
    mapQuery?: string;
    mapReference?: Localized;
  }
> = {
  "yakitori-don-sapporo": {
    coordinates: { lat: 43.0524502, lng: 141.3534412 },
    mapQuery: "焼鳥どん 札幌すすきの店, 南7条西4丁目 プラザ7.4浅井ビル2階",
    mapReference: {
      en: "Restaurant building, second floor.",
      zh: "餐厅所在建筑，二楼。",
    },
  },
  "beer-museum": {
    coordinates: { lat: 43.0714671, lng: 141.3689124 },
    googlePlaceId: "ChIJ0fYsL4QpC18Ry-fF7_rGYBM",
    mapQuery: "Sapporo Beer Museum, Kita 7 Higashi 9, Sapporo, Japan",
  },
  "sapporo-factory": {
    coordinates: {
      lat: 43.0653656,
      lng: 141.3630003,
    },
    googlePlaceId: "ChIJscUT5HApC18RuDlNOuZzWHQ",
    mapQuery: "Sapporo Factory Atrium, Sapporo, Hokkaido, Japan",
  },
  "ekimae-lights": {
    coordinates: { lat: 43.0578363, lng: 141.3527026 },
    googlePlaceId: "ChIJIzsgoIQpC18R8nKmftQe7Pg",
    mapQuery: "札幌駅前通, Sapporo, Hokkaido, Japan",
  },
  "tv-tower": {
    coordinates: {
      lat: 43.0611047,
      lng: 141.3564246,
    },
    googlePlaceId: "ChIJjWSHX50pC18RMSAiw3gaBOI",
    mapQuery: "Sapporo TV Tower, Sapporo, Hokkaido, Japan",
  },
  "red-brick": {
    coordinates: {
      lat: 43.0639188,
      lng: 141.3479716,
    },
    googlePlaceId: "ChIJAxSX_p4pC18RpeLC1zEQ6s4",
    mapQuery:
      "Hokkaido Aka Renga (Red Brick Building), Sapporo, Hokkaido, Japan",
  },
  "hokkaido-university": {
    coordinates: {
      lat: 43.0779575,
      lng: 141.340013,
    },
    googlePlaceId: "ChIJQ5rcxQspC18R1YYLPgKYX0I",
    mapQuery: "Hokkaido University, Sapporo, Hokkaido, Japan",
  },
  "underground-shopping": {
    coordinates: {
      lat: 43.0607931,
      lng: 141.3544368,
    },
    googlePlaceId: "ChIJDUy5PZ0pC18REeyVlRZ3GTw",
    mapQuery: "Sapporo Chikagai AURORA TOWN, Sapporo, Hokkaido, Japan",
  },
  "noahs-ark-sapporo": {
    coordinates: { lat: 43.0498883, lng: 141.3539443 },
    mapQuery: "北の海鮮炙り ノアの箱舟, 南8条西4丁目, 札幌市中央区, 北海道",
    mapReference: {
      en: "The pin marks the restaurant building on the Kamokamo River.",
      zh: "地图标记为鸭鸭川沿岸的餐厅建筑。",
    },
  },
  "shiroi-koibito": {
    coordinates: {
      lat: 43.0888751,
      lng: 141.2717042,
    },
    googlePlaceId: "ChIJU8vHZBIoC18RkQEK1Lg8HsI",
    mapQuery: "Shiroi Koibito Park, Sapporo, Hokkaido, Japan",
  },
  "nrt-t2": {
    coordinates: {
      lat: 35.7724143,
      lng: 140.3886803,
    },
    googlePlaceId: "ChIJ4yM7gZ3zImARsGTFuKlNSQc",
    mapQuery: "Narita Airport Terminal 2, Narita, Chiba, Japan",
  },
  cts: {
    coordinates: {
      lat: 42.7791317,
      lng: 141.6866364,
    },
    googlePlaceId: "ChIJ3RpcnUUgdV8R9oH25Xxguho",
    mapQuery: "New Chitose Airport, Sapporo, Hokkaido, Japan",
  },
  pvg: {
    coordinates: {
      lat: 31.1443439,
      lng: 121.808273,
    },
    googlePlaceId: "ChIJwVCVdt6PrTURXzUsyXET5Mk",
    mapQuery: "Shanghai Pudong International Airport, Shanghai, China",
  },
  "sapporo-station": {
    // Group-bus boarding area, matched to the hotel and bus operator's access guides.
    coordinates: { lat: 43.0698183, lng: 141.3512583 },
    googlePlaceId: "ChIJbRnkBAApC18RP2lu3pM864Y",
    mapQuery: "札幌駅北口団体バス乗り場（北海道リゾートライナー集合場所）",
  },
  gracery: {
    coordinates: {
      lat: 43.0662987,
      lng: 141.3495618,
    },
    googlePlaceId: "ChIJQ41CY3UpC18R-2j-UIspczI",
    mapQuery: "Hotel Gracery Sapporo, Sapporo, Hokkaido, Japan",
  },
  odori: {
    coordinates: {
      lat: 43.0607521,
      lng: 141.3544308,
    },
    googlePlaceId: "ChIJKdPFSFEpC18RnuAg7TaybA4",
    mapQuery: "Odori Park, Sapporo, Hokkaido, Japan",
  },
  "christmas-market": {
    coordinates: { lat: 43.0607595, lng: 141.3544214 },
    googlePlaceId: "ChIJRQiGZnIpC18R8sF_vCdnxnw",
    mapQuery: "Sapporo Munich Christmas Market, Odori Nishi 2, Sapporo, Japan",
  },
  illumination: {
    coordinates: {
      lat: 43.0605832,
      lng: 141.3526426,
    },
    googlePlaceId: "ChIJa20T8L8pC18RT7ri-9fShzQ",
    mapQuery: "大通公園西３丁目, Sapporo, Hokkaido, Japan",
  },
  hanamomiji: {
    coordinates: {
      lat: 42.9660375,
      lng: 141.1618483,
    },
    googlePlaceId: "ChIJ90A7cSLSCl8Rgyf2R9uiVV4",
    mapQuery: "Hana Momiji Sapporo, Sapporo, Hokkaido, Japan",
  },
  nakajima: {
    coordinates: {
      lat: 43.0444888,
      lng: 141.3544147,
    },
    googlePlaceId: "ChIJCQZ4viMqC18RJF1xJlqssjo",
    mapQuery: "Nakajima Park, Sapporo, Hokkaido, Japan",
  },
  susukino: {
    coordinates: {
      lat: 43.0554512,
      lng: 141.3533139,
    },
    googlePlaceId: "ChIJc-BpT4QpC18RhS_glk583dU",
    mapReference: {
      en: "Public station reference, not the Airbnb building. Members can view the exact stay location after signing in.",
      zh: "公开车站参考点，并非民宿楼栋。旅行成员登录后可查看准确住宿位置。",
    },
    mapQuery: "Susukino Station, Sapporo, Hokkaido, Japan",
  },
  tanukikoji: {
    coordinates: {
      lat: 43.0572386,
      lng: 141.352677,
    },
    googlePlaceId: "ChIJyWjcFIMpC18RoRfh7HqDCT4",
    mapQuery: "Tanukikoji Shopping Street, Sapporo, Hokkaido, Japan",
  },
  "otaru-station": {
    coordinates: {
      lat: 43.1976982,
      lng: 140.9936905,
    },
    googlePlaceId: "ChIJE9XByazhCl8RnT8UejiiXSA",
    mapQuery: "Otaru Station, Otaru, Hokkaido, Japan",
  },
  tengu: {
    coordinates: {
      lat: 43.1776081,
      lng: 140.9752401,
    },
    googlePlaceId: "ChIJNZSPr8LgCl8R_ro2ttgpg7U",
    mapQuery: "Tenguyama Ropeway Base Station, Otaru, Hokkaido, Japan",
  },
  sankaku: {
    coordinates: {
      lat: 43.1990356,
      lng: 140.993927,
    },
    googlePlaceId: "ChIJ52td3KzhCl8RckhF7-d8tv0",
    mapQuery: "Sankaku Market, Otaru, Hokkaido, Japan",
  },
  sakaimachi: {
    coordinates: {
      lat: 43.1938405,
      lng: 141.0064016,
    },
    googlePlaceId: "ChIJqzUi9lrgCl8RvWy8XLxxRzE",
    mapQuery: "Sakaimachihondori St, Otaru, Hokkaido, Japan",
  },
  kitaichi: {
    coordinates: {
      lat: 43.1922675,
      lng: 141.007334,
    },
    googlePlaceId: "ChIJ___DnVrgCl8RruTc290c3p8",
    mapQuery: "Kitaichi Glass III, Otaru, Hokkaido, Japan",
  },
  "music-box": {
    coordinates: {
      lat: 43.1905754,
      lng: 141.0078377,
    },
    googlePlaceId: "ChIJB2IMXFrgCl8Rx-WS9YJOmbQ",
    mapQuery: "Otaru Music Box Museum, Otaru, Hokkaido, Japan",
  },
  letao: {
    coordinates: {
      lat: 43.191311,
      lng: 141.007433,
    },
    googlePlaceId: "ChIJA__BjVrgCl8R_mYZYGfWn3I",
    mapQuery: "LeTAO Main Store, Otaru, Hokkaido, Japan",
  },
  canal: {
    coordinates: {
      lat: 43.199041,
      lng: 141.0021176,
    },
    googlePlaceId: "ChIJ0UxVV2ThCl8RIZdpda0H7gQ",
    mapQuery: "Otaru Canal, Otaru, Hokkaido, Japan",
  },
  zoo: {
    coordinates: {
      lat: 43.7689713,
      lng: 142.4791319,
    },
    googlePlaceId: "ChIJyyPgtczgDF8R01OoHb3cJcg",
    mapQuery: "Asahiyama Zoo, Hokkaido, Japan",
  },
  biei: {
    coordinates: {
      lat: 43.59,
      lng: 142.467,
    },
    mapReference: {
      en: "Biei area reference; the tour has not specified the exact snow stop.",
      zh: "美瑛地区参考点；一日团尚未注明具体雪原停靠点。",
    },
  },
  falls: {
    coordinates: {
      lat: 43.4745585,
      lng: 142.6393176,
    },
    googlePlaceId: "ChIJX3VG4K7MDF8RJmYvjz6VBgU",
    mapQuery: "Shirahige Waterfall, Hokkaido, Japan",
  },
  "blue-pond": {
    coordinates: {
      lat: 43.4934738,
      lng: 142.6142144,
    },
    googlePlaceId: "ChIJbyoi3mLMDF8RnndLnx8YzQQ",
    mapQuery: "Shirogane Blue Pond (Aoiike), Hokkaido, Japan",
  },
  kamifurano: {
    coordinates: {
      lat: 43.456,
      lng: 142.467,
    },
    mapReference: {
      en: "Kamifurano area reference; confirm the actual stop with the tour guide.",
      zh: "上富良野地区参考点；具体停靠地点请向导游确认。",
    },
  },
  ningle: {
    coordinates: {
      lat: 43.3233257,
      lng: 142.3558861,
    },
    googlePlaceId: "ChIJPbaM-V5Sc18RLOjzIysMtac",
    mapQuery: "Ningle Terrace, Hokkaido, Japan",
  },
  hitsujigaoka: {
    coordinates: {
      lat: 42.9990682,
      lng: 141.3945073,
    },
    googlePlaceId: "ChIJx2WCDKMqC18RnEw-r64NwtY",
    mapQuery: "Sapporo Hitsujigaoka Observation Hill, Sapporo, Hokkaido, Japan",
  },
  nrt: {
    coordinates: {
      lat: 35.7788254,
      lng: 140.3846734,
    },
    googlePlaceId: "ChIJYd_6WXnzImAR89wPaFU25-8",
    mapQuery: "Narita Airport Terminal 3, Narita, Chiba, Japan",
  },
  ikebukuro: {
    coordinates: {
      lat: 35.7295028,
      lng: 139.7109001,
    },
    googlePlaceId: "ChIJ3eBDQF2NGGARTQMrXdJ1NyE",
    mapReference: {
      en: "Public station reference, not the Airbnb building. Members can view the exact stay location after signing in.",
      zh: "公开车站参考点，并非民宿楼栋。旅行成员登录后可查看准确住宿位置。",
    },
    mapQuery: "Ikebukuro Station, Tokyo, Japan",
  },
  garaku: {
    coordinates: {
      lat: 43.0583997,
      lng: 141.3588997,
    },
    googlePlaceId: "ChIJQ21rhoMpC18RmzhfndITzug",
    mapQuery:
      "Soup Curry GARAKU Sapporo Main Restaurant, Sapporo, Hokkaido, Japan",
  },
  shingen: {
    coordinates: {
      lat: 43.0522777,
      lng: 141.3475432,
    },
    googlePlaceId: "ChIJq6qlKY8pC18RozmCF8HX7Jw",
    mapQuery: "Ramen Shingen minami 6 jo branch, Sapporo, Hokkaido, Japan",
  },
  "sapporo-rail": {
    coordinates: {
      lat: 43.0686606,
      lng: 141.3507553,
    },
    googlePlaceId: "ChIJA_nD0nQpC18RpUdK3Yyx4qU",
    mapQuery: "Sapporo Station, Sapporo, Hokkaido, Japan",
  },
};
