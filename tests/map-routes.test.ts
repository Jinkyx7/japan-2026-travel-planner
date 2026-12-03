import test from "node:test";
import assert from "node:assert/strict";
import { itinerary } from "../src/data/itinerary";
import { places } from "../src/data/places";
import { directionsUrl } from "../src/services/mapService";
test("Odori walk uses its checked venue and hotel identities without an invented waypoint", () => {
  const item = itinerary[0].items.find((i) => i.id === "return")!;
  const origin = places[item.transport!.originId];
  const destination = places[item.transport!.destinationId];
  const route = new URL(directionsUrl(origin, destination, "walking"));
  assert.equal(route.searchParams.get("origin_place_id"), origin.googlePlaceId);
  assert.equal(
    route.searchParams.get("destination_place_id"),
    destination.googlePlaceId,
  );
  assert.equal(route.searchParams.get("origin"), origin.mapQuery);
  assert.equal(route.searchParams.get("travelmode"), "walking");
  assert.equal(route.searchParams.has("waypoints"), false);
});
test("rail legs use JR Sapporo, while public Airbnb maps explicitly identify station references", () => {
  const airport = itinerary
    .find((d) => d.id === "dec-25")!
    .items.find((i) => i.id === "airbnb-to-airport")!;
  assert.equal(airport.transport!.originId, "sapporo-rail");
  for (const id of ["susukino", "ikebukuro"]) {
    assert.ok(places[id].googlePlaceId);
    assert.match(places[id].mapReference!.en, /station reference/i);
  }
  for (const day of itinerary)
    for (const item of day.items) {
      if (!item.transport) continue;
      assert.ok(places[item.transport.originId]);
      assert.ok(places[item.transport.destinationId]);
    }
});
