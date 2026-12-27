import { accommodations } from "../data/accommodations";
import { itinerary } from "../data/itinerary";
import { places } from "../data/places";
import { tokyoPoiById } from "../data/tokyoCatalog";
import { dinners } from "../data/dining";
import type { TimelineItem, Area, ExpenseCategory } from "../types";
import {
  expenseTargets,
  stayExpenseId,
  type ExpenseTarget,
} from "./expenseLinks";
import type { ReceiptFields } from "./receipt";

const normalize = (s: string) =>
  s
    .normalize("NFKC")
    .toLocaleLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, "");
function matches(input: string, name: string) {
  const a = normalize(input),
    b = normalize(name);
  // Never infer a merchant from a city, single short word or partial name.
  return b.length >= 4 && (a === b || a.includes(b));
}

const merchantAliases: Record<string, string[]> = {
  "stop:dec-21:dinner": ["ひげのうし", "Hige no Ushi", "ひげの牛"],
  "stop:dec-23:dinner": ["焼鳥どん", "烧鸟どん", "Yakitori Don"],
  "stop:dec-24:dinner": ["ノアの箱舟", "Noah's Ark", "诺亚方舟", "諾亞方舟"],
  "stop:dec-25:futago-dinner": [
    "ふたご六本木",
    "Futago Roppongi",
    "Futago",
    "ふたご",
  ],
  "stop:dec-28:dinner-and-pack": [
    "池袋寿司個室空",
    "寿司空",
    "Sushi Sora",
    "池袋寿司空",
  ],
  "stop:dec-22:to-street": [
    "若鶏時代",
    "若鳥時代",
    "なると本店",
    "Wakadori Jidai",
    "Naruto",
    "三角市場",
  ],
  "stop:dec-22:street": [
    "小樽洋菓子舗ルタオ本店",
    "LeTAO Main Store",
    "ルタオ本店",
  ],
  "stop:dec-22:street-character-shops": [
    "LeTAO Pathos",
    "ルタオパトス",
    "ルタオパトス店",
    "かま栄",
    "いか太郎",
  ],
  "stop:dec-27:shinjuku-lunch": ["Fuunji Shinjuk", "Fuunji", "風雲児 新宿", "风云儿 新宿"],
  "stop:dec-27:pit-inn": ["Pit Inn", "ピットイン"],
  "stop:dec-27:montbell": ["Montbell", "モンベル"],
  "stop:dec-27:outdoor-gear": ["Alpen Tokyo", "アルペントーキョー"],
  "stop:dec-28:cosme": ["@cosme Tokyo", "アットコスメトーキョー"],
};

function placeNames(id: string | undefined) {
  const p = id && (places[id] ?? tokyoPoiById[id]);
  return p ? [p.nameEn, p.nameZh, p.nameJa, p.nameRomaji ?? ""] : [];
}

function matchesEndpoint(input: string, id: string) {
  // A short station name is valid for an independently extracted route endpoint,
  // never for a merchant. Require exact name or a full station name in the text.
  const aliases: Record<string, string[]> = {
    "sapporo-rail": [
      "札幌駅",
      "JR札幌駅",
      "札幌",
      "Sapporo Station",
      "Sapporo",
    ],
    "otaru-station": ["小樽駅", "JR小樽駅", "小樽", "Otaru Station", "Otaru"],
    "tv-tower": [
      "札幌テレビ塔",
      "さっぽろテレビ塔",
      "Sapporo TV Tower",
      "札幌电视塔",
    ],
    susukino: ["すすきの", "薄野", "Susukino"],
  };
  return [...placeNames(id), ...(aliases[id] ?? [])].some((name) => {
    const a = normalize(input),
      b = normalize(name);
    return b.length >= 2 && (a === b || (b.length >= 4 && a.includes(b)));
  });
}

const cityNames: Record<Area, string[]> = {
  Sapporo: ["札幌", "Sapporo", "さっぽろ", "すすきの", "薄野"],
  Otaru: ["小樽", "Otaru", "おたる"],
  Jozankei: ["定山渓", "定山溪", "Jozankei"],
  "Asahikawa / Biei": ["旭川", "Asahikawa", "美瑛", "Biei", "富良野", "Furano"],
  Tokyo: [
    "東京",
    "东京",
    "Tokyo",
    "池袋",
    "Ikebukuro",
    "新宿",
    "Shinjuku",
    "六本木",
    "Roppongi",
    "渋谷",
    "涩谷",
    "Shibuya",
    "成田",
    "Narita",
    "台場",
    "台场",
    "Odaiba",
  ],
};
function areasOf(input: string) {
  const key = normalize(input);
  return (Object.keys(cityNames) as Area[]).filter((area) =>
    cityNames[area].some((name) => key.includes(normalize(name))),
  );
}

// Plans stayed on their original page dates at the traveller's request,
// but Dec 22 and Dec 24 daytime visits were actually swapped after JR disruption.
function switchedDay(date: string, dayId: string, stopId: string) {
  return (
    (date === "2026-12-24" && dayId === "dec-22" && stopId !== "dinner") ||
    (date === "2026-12-22" && dayId === "dec-24" && stopId !== "dinner")
  );
}
function clock(value?: string) {
  if (!value || !/^\d{2}:\d{2}$/.test(value)) return undefined;
  const [h, m] = value.split(":").map(Number);
  return h < 24 && m < 60 ? h * 60 + m : undefined;
}
function timeDistance(item: TimelineItem, time?: string) {
  const minute = clock(time);
  if (minute === undefined) return Infinity;
  const times = item.time?.match(/\d{2}:\d{2}/g) ?? [];
  const start = clock(times[0]);
  if (start === undefined) return Infinity;
  let end = clock(times[1]) ?? start;
  if (end < start) end += 1440;
  const m = end >= 1440 && minute < start ? minute + 1440 : minute;
  return Math.max(start - m, m - end, 0);
}
function timePoints(distance: number) {
  return distance === 0
    ? 5
    : distance <= 15
      ? 4
      : distance <= 30
        ? 2
        : distance <= 60
          ? 1
          : 0;
}
function addressMatches(receipt: string, address: string) {
  // Compare public address down to the street/block, not merely city/district.
  // Standardize common Japanese numbering and separators, strip building/floor suffix.
  const core = (s: string) =>
    s
      .normalize("NFKC")
      .toLowerCase()
      .replace(/\s+(?:[a-z]+\s+)?\d+[f階].*$/i, "")
      .replace(/条(?=[西東南北])/g, "")
      .replace(/(?:丁目|番地|番|号)/g, "-")
      .replace(/[‐‑–—−ー]/g, "-")
      .replace(/\s+/g, "")
      .match(/[^0-9]*[0-9]+(?:[-条西東南北][0-9]+)+/)?.[0] ?? "";
  const a = core(receipt),
    b = core(address);
  if (!a || !b || a.length < 5 || b.length < 5) return false;
  return (
    a === b ||
    (a.length >= 7 && b.endsWith(a)) ||
    (b.length >= 7 && a.endsWith(b))
  );
}
function modeMatches(
  item: TimelineItem,
  mode?: ReceiptFields["transportMode"],
) {
  return (
    !!mode &&
    (mode === item.kind || (mode === "metro" && item.kind === "train"))
  );
}
type Candidate = {
  target: ExpenseTarget;
  dateMatches: boolean;
  autoSelect: boolean;
  score: number;
  reason: "name" | "route" | "time-place" | "connection";
};
export type ReceiptMatch = Omit<Candidate, "score">;
export function suggestReceiptTarget(
  fields: ReceiptFields,
): ReceiptMatch | undefined {
  if (!fields.date) return;
  const description = fields.description ?? "";
  const inferredMode =
    fields.transportMode ??
    (/taxi|タクシー|出租车|的士|打车/i.test(description)
      ? "taxi"
      : /subway|metro|地下鉄|地铁/i.test(description)
        ? "metro"
        : /\bJR\b|train|鉄道|铁路|新幹線|skyliner/i.test(description)
          ? "train"
          : /\bbus\b|バス|巴士|公交/i.test(description)
            ? "bus"
            : undefined);
  const locality = [
    fields.location,
    fields.merchantAddress,
    fields.routeFrom,
    fields.routeTo,
  ]
    .filter(Boolean)
    .join(" ");
  const knownAreas = areasOf(locality);
  const candidates: Candidate[] = [];
  for (const target of expenseTargets) {
    let dateMatches = target.date === fields.date;
    let strong = false;
    let score = 0;
    let reason: Candidate["reason"] = "name";
    if (target.kind === "stay") {
      if (fields.category !== "accommodation") continue;
      const stay = accommodations.find((s) => stayExpenseId(s) === target.id);
      if (!stay) continue;
      if (!placeNames(stay.placeId).some((name) => matches(description, name)))
        continue;
      dateMatches =
        fields.date >= stay.checkInDate && fields.date <= stay.checkOutDate;
      strong = true;
      score = 12 + (dateMatches ? 5 : 0);
    } else {
      const day = itinerary.find((d) => d.id === target.dayId);
      const item = day?.items.find(
        (i) => target.id === `stop:${day.id}:${i.id}`,
      );
      if (!day || !item) continue;
      const swapped = switchedDay(fields.date, day.id, item.id);
      const nearDay = dateMatches || swapped;
      const place = item.placeId
        ? (places[item.placeId] ?? tokyoPoiById[item.placeId])
        : undefined;
      const area = place?.area ?? day.area;
      const possibleAreas = [area];
      if (fields.category === "transport") {
        possibleAreas.push(day.area);
        for (const id of [
          item.transport?.originId,
          item.transport?.destinationId,
        ]) {
          const endpoint = id && (places[id] ?? tokyoPoiById[id]);
          if (endpoint) possibleAreas.push(endpoint.area);
        }
      }
      const areaMatch = knownAreas.some((candidate) =>
        possibleAreas.includes(candidate),
      );
      const areaConflict = knownAreas.length > 0 && !areaMatch;
      const distance = timeDistance(item, fields.time);
      const timeScore = nearDay ? timePoints(distance) : 0;
      if (fields.category === "transport") {
        reason = "route";
        const route = item.transport;
        const from =
          route &&
          fields.routeFrom &&
          matchesEndpoint(fields.routeFrom, route.originId);
        const to =
          route &&
          fields.routeTo &&
          matchesEndpoint(fields.routeTo, route.destinationId);
        const reversed =
          route &&
          fields.routeFrom &&
          fields.routeTo &&
          matchesEndpoint(fields.routeFrom, route.destinationId) &&
          matchesEndpoint(fields.routeTo, route.originId);
        if (reversed) continue;
        // One endpoint is useful only with a plausible time. A taxi to a railway
        // station can connect to a different planned mode; offer this, don't auto-select.
        const connection =
          route &&
          fields.routeTo &&
          matchesEndpoint(fields.routeTo, route.originId);
        const endPlace =
          fields.routeTo &&
          item.placeId &&
          matchesEndpoint(fields.routeTo, item.placeId);
        const nearbyPlace =
          fields.location &&
          ((item.placeId && matchesEndpoint(fields.location, item.placeId)) ||
            (route &&
              (matchesEndpoint(fields.location, route.originId) ||
                matchesEndpoint(fields.location, route.destinationId))));
        const transportStop = target.category === "transport";
        if (!transportStop) continue;
        if (from && to) {
          score = 14;
          strong = true;
        } else if (nearDay && (from || to) && distance <= 60) {
          score = 7;
        } else if (nearDay && (connection || endPlace) && distance <= 60) {
          score = 5;
          if (connection) reason = "connection";
        } else if (nearDay && nearbyPlace && distance <= 30) {
          score = 5;
          reason = "time-place";
        } else if (
          nearDay &&
          !areaConflict &&
          inferredMode &&
          modeMatches(item, inferredMode) &&
          distance <= 15
        ) {
          score = 4;
          reason = "time-place";
        } else continue;
        if (modeMatches(item, inferredMode)) score += 2;
        // Weakly matching a train's departure to a taxi payment never authorizes auto-link.
        if (inferredMode && !modeMatches(item, inferredMode)) strong = false;
      } else {
        const specificAliases = merchantAliases[target.id] ?? [];
        const venueAliases =
          target.category !== "transport" &&
          place &&
          ["restaurant", "cafe", "attraction", "shopping"].includes(
            place.category,
          )
            ? placeNames(item.placeId)
            : [];
        const exact =
          specificAliases.some(
            (name) =>
              matches(description, name) ||
              (normalize(name).length >= 3 &&
                normalize(description) === normalize(name)),
          ) || venueAliases.some((name) => matches(description, name));
        const address =
          dinners[`${day.id}/${item.id}`]?.address ??
          (item.placeId ? tokyoPoiById[item.placeId]?.address : undefined);
        const addressMatch =
          !!fields.merchantAddress &&
          !!address &&
          addressMatches(fields.merchantAddress, address);
        const venueMatch =
          fields.location &&
          venueAliases.some((name) => matches(fields.location!, name));
        if (exact) {
          score += 12;
          strong = true;
        }
        if (addressMatch) {
          score += 10;
          strong = strong || distance <= 30;
        }
        if (venueMatch && nearDay && target.category !== "transport")
          score += 6;
        if (
          !score &&
          nearDay &&
          areaMatch &&
          fields.category === target.category &&
          distance <= 15
        ) {
          score += 4;
          reason = "time-place";
        }
        if (!score) continue;
        if (areaConflict && !addressMatch) continue;
        if (fields.category === target.category) score += 1;
      }
      // A cross-date candidate must have strong evidence or be from the
      // traveller's known swapped day. Don't infer by time across unrelated days.
      if (!nearDay && !strong) continue;
      if (areaConflict && !strong) continue;
      score +=
        timeScore + (dateMatches ? 5 : swapped ? 4 : 0) + (areaMatch ? 2 : 0);
      if (reason === "name" && !strong) reason = "time-place";
    }
    candidates.push({
      target,
      dateMatches,
      autoSelect: strong && dateMatches,
      score,
      reason,
    });
  }
  candidates.sort((a, b) => b.score - a.score);
  const [best, next] = candidates;
  if (!best) return;
  const margin = next ? best.score - next.score : Infinity;
  if (margin < 2) return; // indistinguishable
  const { score: _score, ...match } = best;
  return { ...match, autoSelect: best.autoSelect && margin >= 3 };
}

/** A confirmed restaurant's identity is stronger evidence than a generic AI
 * payment category (e.g. a card terminal "shopping" classification).
 * Never derive category from a weak time/place suggestion or mixed-use venue.
 */
export function classifyReceipt(fields: ReceiptFields): ReceiptFields {
  const description = fields.description ?? "";
  const explicitTransport = !!fields.transportMode || !!fields.routeFrom || !!fields.routeTo;
  const dinnerMerchant = Object.keys(dinners).some((key) => {
    const aliases = merchantAliases[`stop:${key.replace("/", ":")}`] ?? [];
    return aliases.some((alias) => matches(description, alias) ||
      (normalize(alias).length >= 3 && normalize(description) === normalize(alias)));
  });
  let category: ExpenseCategory | undefined = fields.category;
  if ((dinnerMerchant || /\bfuunji\b/i.test(description) || /風雲児|风云儿/.test(description)) && !explicitTransport) {
    category = "food";
  } else {
    const suggestion = suggestReceiptTarget(fields);
    if (suggestion?.autoSelect && !explicitTransport && suggestion.target.category === "food") {
      const day = itinerary.find(d => d.id === suggestion.target.dayId);
      const item = day?.items.find(i => suggestion.target.id === `stop:${day.id}:${i.id}`);
      const place = item?.placeId && (places[item.placeId] ?? tokyoPoiById[item.placeId]);
      // Mixed shopping/food attractions or a weak association must not change
      // the receipt's own category. Only a clearly identified dining venue can.
      const dinner = day && item && dinners[`${day.id}/${item.id}`];
      const diningVenue = place && ["restaurant", "cafe"].includes(place.category) &&
        placeNames(item?.placeId).some(name => matches(description, name));
      if (dinner || diningVenue) category = "food";
    }
  }
  return category === fields.category ? fields : { ...fields, category };
}
