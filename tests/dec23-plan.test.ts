import test from "node:test";
import assert from "node:assert/strict";
import { itinerary } from "../src/data/itinerary";
import { places } from "../src/data/places";
import { directionsUrl } from "../src/services/mapService";
test("December 23 taxi, tour meeting and confirmed yakitori dinner", () => {
  const day = itinerary.find((d) => d.id === "dec-23")!;
  const get = (id: string) => day.items.find((i) => i.id === id)!;
  assert.equal(get("wake").time, "06:40");
  assert.equal(get("to-meeting").kind, "taxi");
  assert.equal(get("to-meeting").time, "07:10–07:30");
  assert.match(get("meet").note!.zh, /07:40/);
  assert.equal(get("depart").time, "07:50");
  assert.equal(get("return").placeId, "tv-tower");
  assert.equal(get("dinner").time, "19:30");
  assert.equal(
    places[get("dinner").placeId!].nameJa,
    "焼鳥どん 札幌すすきの店",
  );
  assert.equal(
    new URL(
      directionsUrl(places.susukino, places["tv-tower"], "driving"),
    ).searchParams.get("travelmode"),
    "driving",
  );
});
