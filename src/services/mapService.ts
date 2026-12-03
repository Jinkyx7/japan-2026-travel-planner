import type { Place } from "../types";

type MapLocation = {
  coordinates: { lat: number; lng: number };
  googlePlaceId?: string;
};
export const coordinateQuery = (coordinates: MapLocation["coordinates"]) =>
  `${coordinates.lat},${coordinates.lng}`;

/** A single place record, with a single coordinate pin as its fallback. */
export function mapsPlaceUrl(location: MapLocation) {
  const params = new URLSearchParams({
    api: "1",
    query: coordinateQuery(location.coordinates),
  });
  if (location.googlePlaceId)
    params.set("query_place_id", location.googlePlaceId);
  return `https://www.google.com/maps/search/?${params}`;
}
export function directionsQuery(place: Place) {
  return (
    place.mapQuery ??
    (place.coordinates ? coordinateQuery(place.coordinates) : place.nameJa)
  );
}
export function directionsUrl(
  origin: Place,
  destination: Place,
  mode = "transit",
) {
  const params = new URLSearchParams({
    api: "1",
    origin: directionsQuery(origin),
    destination: directionsQuery(destination),
    travelmode: mode,
  });
  if (origin.googlePlaceId) params.set("origin_place_id", origin.googlePlaceId);
  if (destination.googlePlaceId)
    params.set("destination_place_id", destination.googlePlaceId);
  return `https://www.google.com/maps/dir/?${params}`;
}
