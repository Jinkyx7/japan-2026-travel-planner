import test from "node:test";
import assert from "node:assert/strict";
import { itinerary } from "../src/data/itinerary";
import { tokyoPois, tokyoPoiById } from "../src/data/tokyoCatalog";
import {
  mainTokyoPlaceIds,
  tokyoPlaceMode,
  tokyoPlan,
} from "../src/lib/tokyoPlan";

test("legacy plan preferences cannot restore cancelled Tokyo stops", () => {
  assert.equal(tokyoPlan(""), "B");
  assert.equal(tokyoPlan("not-yet"), "B");
  assert.equal(tokyoPlan("seen"), "A");
  assert.equal(tokyoPlan("seen", "B"), "B");
  assert.equal(tokyoPlan("not-yet", "A"), "A");
  assert.ok(!mainTokyoPlaceIds(itinerary, "A").has("tokyo-tower"));
  assert.ok(!mainTokyoPlaceIds(itinerary, "B").has("tokyo-tower"));
  for (const plan of ["A", "B"] as const) {
    const ids = mainTokyoPlaceIds(itinerary, plan);
    for (const id of [
      "shibuya-sky",
      "oi-flea",
      "montbell-okachimachi",
      "shiba-park",
      "uniqlo-ginza",
      "muji-ginza",
    ])
      assert.ok(!ids.has(id), id);
  }
});

test("Tokyo event venues, optional shopping and the fireworks cutoff stay distinct", () => {
  assert.equal(new Set(tokyoPois.map(({ id }) => id)).size, tokyoPois.length);
  const day = itinerary.find(({ id }) => id === "dec-26")!;
  const mainIds = mainTokyoPlaceIds([day], "A");
  assert.equal(tokyoPlaceMode(tokyoPoiById["sunshine-city"], mainIds), "main");
  const nearbyMontbell = tokyoPoiById["montbell-ikebukuro"];
  assert.equal(nearbyMontbell.dates.length, 0);
  assert.ok(nearbyMontbell.coordinates);
  assert.equal(tokyoPlaceMode(nearbyMontbell, mainIds), "extra");
  assert.equal(
    tokyoPlaceMode(tokyoPoiById["montbell-machida"], mainIds),
    "extra",
  );
  assert.equal(tokyoPoiById["radio-kaikan"], undefined);
  assert.equal(tokyoPlaceMode(tokyoPoiById["fujiya"], mainIds), "extra");
  assert.deepEqual(
    day.items
      .filter(({ emphasis }) => emphasis === "deadline")
      .map(({ time }) => time),
    ["15:45–17:00", "18:30–19:00"],
  );
  assert.equal(day.items.find(({ id }) => id === "arrive-odaiba")?.time, "17:00–18:30");
  assert.match(day.items.find(({ id }) => id === "after-fireworks")!.summary!.zh, /19:05.*19:35.*20:30.*21:30/);
  assert.ok(day.items.find(({ id }) => id === "viewing-position")!.transportSources?.some(({ url }) => url.includes("ChIJ67k6Ig6LGGARvxPB5UPVm6w")));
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

test("shopping dates and the new neighborhood route agree with map pins", () => {
  const shinjuku = itinerary.find(({ id }) => id === "dec-27")!;
  assert.equal(shinjuku.items[0].time, "07:10");
  assert.equal(shinjuku.items[1].placeId, "anytime-ikebukuro");
  assert.equal(shinjuku.items[1].time, "07:25–08:45");
  assert.equal(shinjuku.items.find(({ id }) => id === "montbell")?.time, "10:00–11:00");
  assert.equal(shinjuku.items.find(({ id }) => id === "asics")?.time, "15:20–15:55");
  assert.equal(shinjuku.items.find(({ id }) => id === "pit-inn-doors")?.time, "19:00");
  assert.equal(shinjuku.items.at(-1)?.id, "return-ikebukuro");
  assert.ok(shinjuku.items.some(({ placeId }) => placeId === "alpen"));
  const jazz = shinjuku.items.find(({ id }) => id === "pit-inn")!;
  assert.equal(jazz.id, "pit-inn");
  assert.equal(jazz.emphasis, "confirmed-booking");
  for (const id of ["montbell-shinjuku", "alpen"]) {
    assert.equal(shinjuku.items.find(({ placeId }) => placeId === id)!.emphasis, undefined);
    assert.equal(tokyoPoiById[id].priority, "P2");
  }
  assert.ok(shinjuku.items.findIndex(({ id }) => id === "compare-cameras") < shinjuku.items.indexOf(jazz));
  for (const lang of ["en", "zh"] as const) {
    assert.match(jazz.summary![lang], /18:00.*19:00.*19:30.*¥16,500/);
    assert.match(jazz.note![lang], /Visa.*Mastercard/);
  }
  assert.match(tokyoPoiById["pit-inn"].website!, /pit-inn\.com/);
  const walk = itinerary.find(({ id }) => id === "dec-28")!;
  assert.deepEqual(
    walk.items.filter(({ placeId }) => placeId).map(({ placeId }) => placeId),
    [
      "daikanyama-tsite",
      "tennis-846",
      "minami-aoyama",
      "2nd-street-omote",
      "cosme-tokyo",
    ],
  );
  for (const day of ["dec-26", "dec-27", "dec-28"]) {
    const tripDay = itinerary.find(({ id }) => id === day)!;
    for (const item of tripDay.items) {
      for (const id of [item.placeId, ...(item.relatedPlaceIds ?? [])].filter(
        Boolean,
      ) as string[]) {
        const poi = tokyoPoiById[id];
        assert.ok(poi, id);
        assert.ok(
          poi.dates.includes(tripDay.date as (typeof poi.dates)[number]),
          `${day}: ${id}`,
        );
        assert.ok(poi.coordinates, id);
      }
    }
  }
});
