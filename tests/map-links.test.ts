import test from "node:test";
import assert from "node:assert/strict";
import { places } from "../src/data/places";
import { mapLocations } from "../src/data/mapLocations";
import {
  mapsPlaceUrl,
  directionsUrl,
  coordinateQuery,
  directionsQuery,
} from "../src/services/mapService";
import {
  memberPlaces,
  type PrivateStayLocation,
} from "../src/lib/stayLocations";
import { itinerary } from "../src/data/itinerary";

test("every place link has a specific venue ID or a labelled single coordinate pin", () => {
  assert.equal(Object.keys(places).length, 42);
  for (const place of Object.values(places)) {
    const url = new URL(place.googleMapsUrl);
    assert.equal(url.origin, "https://www.google.com");
    assert.equal(url.searchParams.get("api"), "1");
    assert.equal(
      url.searchParams.get("query"),
      coordinateQuery(mapLocations[place.id].coordinates),
    );
    if (place.googlePlaceId)
      assert.equal(url.searchParams.get("query_place_id"), place.googlePlaceId);
    else assert.ok(place.mapReference?.en && place.mapReference.zh);
  }
});
test("all itinerary direction endpoints use checked identity and coordinate fallbacks", () => {
  for (const day of itinerary)
    for (const item of day.items) {
      if (!item.transport || item.flightId || item.transport.confirmed)
        continue;
      const origin = places[item.transport.originId],
        destination = places[item.transport.destinationId];
      const url = new URL(
        directionsUrl(
          origin,
          destination,
          item.kind === "taxi"
            ? "driving"
            : item.kind === "walk"
              ? "walking"
              : "transit",
        ),
      );
      for (const [key, place] of [
        ["origin", origin],
        ["destination", destination],
      ] as const) {
        assert.equal(url.searchParams.get(key), directionsQuery(place));
        assert.equal(
          url.searchParams.get(key + "_place_id"),
          place.googlePlaceId ?? null,
        );
      }
    }
});
test("private member pins and route endpoints never mutate the public reference catalog", () => {
  const publicUrl = places.susukino.googleMapsUrl;
  const privateStay: PrivateStayLocation = {
    placeId: "susukino",
    targetId: "stay:susukino:2026-12-21",
    address: "Synthetic apartment 101",
    coordinates: { lat: 40, lng: 140 },
    googlePlaceId: "synthetic-private-building",
    verifiedAt: "2026-11-14",
  };
  const member = memberPlaces(places, [privateStay]);
  assert.equal(member.susukino.googleMapsUrl, mapsPlaceUrl(privateStay));
  assert.equal(member.susukino.mapReference, undefined);
  assert.equal(member.gracery, places.gracery);
  assert.equal(places.susukino.googleMapsUrl, publicUrl);
  assert.ok(places.susukino.mapReference);
  const route = new URL(directionsUrl(member.susukino, member["sapporo-rail"]));
  assert.equal(
    route.searchParams.get("origin_place_id"),
    "synthetic-private-building",
  );
  assert.equal(route.searchParams.get("origin"), "Synthetic apartment 101");
  assert.ok(!member.susukino.googleMapsUrl.includes("101"));
  assert.equal(memberPlaces(places, []), places);
});
