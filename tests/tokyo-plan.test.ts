import test from "node:test";
import assert from "node:assert/strict";
import { itinerary } from "../src/data/itinerary";
import { tokyoPois, tokyoPoiById } from "../src/data/tokyoCatalog";
import {
  mainTokyoPlaceIds,
  tokyoPlaceMode,
  tokyoPlan,
} from "../src/lib/tokyoPlan";

test("the Tokyo Tower sighting and manual override choose the December 28 plan", () => {
  assert.equal(tokyoPlan(""), "B");
  assert.equal(tokyoPlan("not-yet"), "B");
  assert.equal(tokyoPlan("seen"), "A");
  assert.equal(tokyoPlan("seen", "B"), "B");
  assert.equal(tokyoPlan("not-yet", "A"), "A");
  assert.ok(!mainTokyoPlaceIds(itinerary, "A").has("tokyo-tower"));
  assert.ok(mainTokyoPlaceIds(itinerary, "B").has("tokyo-tower"));
});

test("Tokyo event venues, optional shopping and the fireworks cutoff stay distinct", () => {
  assert.equal(new Set(tokyoPois.map(({ id }) => id)).size, tokyoPois.length);
  const day = itinerary.find(({ id }) => id === "dec-26")!;
  const mainIds = mainTokyoPlaceIds([day], "A");
  assert.equal(
    tokyoPlaceMode(tokyoPoiById["montbell-okachimachi"], mainIds),
    "main",
  );
  const nearbyMontbell = tokyoPoiById["montbell-ikebukuro"];
  assert.equal(nearbyMontbell.dates.length, 0);
  assert.ok(nearbyMontbell.coordinates);
  assert.equal(tokyoPlaceMode(nearbyMontbell, mainIds), "extra");
  assert.equal(
    tokyoPlaceMode(tokyoPoiById["montbell-machida"], mainIds),
    "extra",
  );
  assert.equal(
    tokyoPlaceMode(tokyoPoiById["radio-kaikan"], mainIds),
    "optional",
  );
  assert.equal(tokyoPlaceMode(tokyoPoiById["fujiya"], mainIds), "extra");
  assert.deepEqual(
    day.items
      .filter(({ emphasis }) => emphasis === "deadline")
      .map(({ time }) => time),
    ["15:30", "17:00", "18:00"],
  );
  assert.equal(
    day.items.find(({ emphasis }) => emphasis === "must-do")?.time,
    "19:00–19:05",
  );
  assert.deepEqual(
    tokyoPoiById["odaiba-fireworks"].coordinates,
    tokyoPoiById["odaiba-park"].coordinates,
  );
  assert.equal(tokyoPoiById["odaiba-fireworks"].relatedVenueId, "odaiba-park");
});
