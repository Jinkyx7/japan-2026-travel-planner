import type { Place } from "../types";
import { mapsPlaceUrl } from "../services/mapService";

export type PrivateStayLocation = {
  placeId: string;
  targetId: string;
  address: string;
  coordinates: { lat: number; lng: number };
  googlePlaceId?: string;
  verifiedAt: string;
};

/** Derive member locations without mutating the public catalog or storing addresses. */
export function memberPlaces(
  publicPlaces: Record<string, Place>,
  stays: PrivateStayLocation[],
) {
  if (!stays.length) return publicPlaces;
  const result = { ...publicPlaces };
  for (const stay of stays) {
    const place = result[stay.placeId];
    if (!place || place.category !== "hotel") continue;
    result[stay.placeId] = {
      ...place,
      coordinates: stay.coordinates,
      googlePlaceId: stay.googlePlaceId,
      googleMapsUrl: mapsPlaceUrl(stay),
      mapQuery: stay.address,
      mapReference: undefined,
      notes: {
        en: "Exact building location from your reservation. The full booking address is on the accommodation page.",
        zh: "预订确认单中的准确楼栋位置；完整预订地址见住宿页面。",
      },
    };
  }
  return result;
}
