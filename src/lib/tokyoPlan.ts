import type { TripDay } from "../types";
import type { TokyoPoi } from "../data/tokyoCatalog";
import { readStored } from "../services/storage";

export const towerSightingKey = "tokyo-tower-sighting";
export type TowerSighting = "seen" | "not-yet" | "";
export type TokyoPlaceMode = "all" | "main" | "optional" | "extra";
export type TokyoPlan = "A" | "B";

export function readTowerSighting(): TowerSighting {
  try {
    const saved = readStored<unknown>(towerSightingKey, "");
    return saved === "seen" || saved === "not-yet" ? saved : "";
  } catch {
    return "";
  }
}

export function tokyoPlan(
  sighting: TowerSighting,
  override?: string | null,
): TokyoPlan {
  if (override === "A" || override === "B") return override;
  return sighting === "seen" ? "A" : "B";
}

export function mainTokyoPlaceIds(days: TripDay[], plan: TokyoPlan) {
  return new Set(
    days
      .filter((day) => day.area === "Tokyo")
      .flatMap(({ items }) =>
        items
          .filter((item) => !item.plan || item.plan === plan)
          .flatMap(({ placeId, relatedPlaceIds }) => [
            ...(placeId ? [placeId] : []),
            ...(relatedPlaceIds ?? []),
          ]),
      ),
  );
}

export function tokyoPlaceMode(
  place: TokyoPoi,
  mainIds: Set<string>,
): Exclude<TokyoPlaceMode, "all"> {
  if (!place.dates.length) return "extra";
  return mainIds.has(place.id) ? "main" : "optional";
}
