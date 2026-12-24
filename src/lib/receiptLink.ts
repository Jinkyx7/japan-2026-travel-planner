import { accommodations } from "../data/accommodations";
import { itinerary } from "../data/itinerary";
import { places } from "../data/places";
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
  "stop:dec-27:pit-inn": ["Pit Inn", "ピットイン"],
  "stop:dec-27:montbell": ["Montbell", "モンベル"],
  "stop:dec-27:outdoor-gear": ["Alpen Tokyo", "アルペントーキョー"],
  "stop:dec-28:cosme": ["@cosme Tokyo", "アットコスメトーキョー"],
};

function placeNames(id: string | undefined) {
  const p = id && places[id];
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

type ReceiptMatch = { target: ExpenseTarget; dateMatches: boolean };
export function suggestReceiptTarget(
  fields: ReceiptFields,
): ReceiptMatch | undefined {
  if (!fields.date) return;
  const description = fields.description ?? "";
  const candidates: ReceiptMatch[] = [];
  for (const target of expenseTargets) {
    let matched = false;
    let dateMatches = target.date === fields.date;
    if (target.kind === "stay") {
      if (fields.category !== "accommodation") continue;
      const stay = accommodations.find((s) => stayExpenseId(s) === target.id);
      if (!stay) continue;
      matched = placeNames(stay.placeId).some((name) =>
        matches(description, name),
      );
      dateMatches =
        fields.date >= stay.checkInDate && fields.date <= stay.checkOutDate;
    } else {
      const day = itinerary.find((d) => d.id === target.dayId);
      const item = day?.items.find(
        (i) => target.id === `stop:${day.id}:${i.id}`,
      );
      if (!item) continue;
      if (fields.category === "transport") {
        const route = item.transport;
        matched = Boolean(
          route &&
          fields.routeFrom &&
          fields.routeTo &&
          ["train", "bus", "taxi", "flight", "walk"].includes(
            item.kind ?? "",
          ) &&
          matchesEndpoint(fields.routeFrom, route.originId) &&
          matchesEndpoint(fields.routeTo, route.destinationId),
        );
      } else {
        const place = item.placeId && places[item.placeId];
        const specificAliases = merchantAliases[target.id] ?? [];
        // Venue names are evidence only for visits/payments, never a train/bus
        // passing the venue; mixed stops with explicit merchant aliases are allowed.
        const venueAliases =
          target.category !== "transport" &&
          place &&
          ["restaurant", "cafe", "attraction", "shopping"].includes(
            place.category,
          )
            ? placeNames(item.placeId)
            : [];
        matched =
          specificAliases.some(
            (name) =>
              matches(description, name) ||
              (normalize(name).length >= 3 &&
                normalize(description) === normalize(name)),
          ) || venueAliases.some((name) => matches(description, name));
      }
    }
    if (matched) candidates.push({ target, dateMatches });
  }
  const sameDate = candidates.filter((x) => x.dateMatches);
  // Two plausible stops are not a reliable choice. If the merchant is unique
  // but on a different plan date, offer the suggestion without auto-selecting.
  if (sameDate.length === 1) return sameDate[0];
  if (sameDate.length === 0 && candidates.length === 1) return candidates[0];
  return undefined;
}
