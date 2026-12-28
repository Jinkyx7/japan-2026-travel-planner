import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { preferredLanguage } from "../src/lib/language";
import { itinerary } from "../src/data/itinerary";
import { flights } from "../src/data/flights";
import { stopPhoto } from "../src/data/stopPhoto";

test("first visit follows Chinese locales with English fallback; explicit choice wins", () => {
  for (const locale of ["zh-CN", "zh-TW", "zh-Hant-HK", "zh"])
    assert.equal(preferredLanguage(null, locale), "zh");
  for (const locale of ["en-NZ", "ja-JP", "fr-FR", ""])
    assert.equal(preferredLanguage(null, locale), "en");
  assert.equal(preferredLanguage("en", "zh-CN"), "en");
  assert.equal(preferredLanguage("zh", "en-NZ"), "zh");
  assert.equal(preferredLanguage("invalid", "zh-CN"), "zh");
});
test("airport transfers surround flights in travel order and carry route instructions", () => {
  const ids = (date: string) =>
    itinerary.find((d) => d.id === date)!.items.map((i) => i.id);
  assert.ok(
    ids("dec-19").indexOf("airport-to-hotel") >
      ids("dec-19").indexOf("arrival"),
  );
  const tokyo = itinerary.find((d) => d.id === "dec-25")!.items;
  const flight = tokyo.findIndex((i) => i.flightId === "cts-nrt");
  assert.ok(tokyo.findIndex((i) => i.id === "airbnb-to-airport") < flight);
  assert.ok(tokyo.findIndex((i) => i.id === "narita-to-airbnb") > flight);
  const transfers = itinerary
    .flatMap((d) => d.items)
    .filter((i) => i.transferSteps);
  assert.equal(transfers.length, 4);
  for (const item of transfers) {
    assert.ok(item.transport);
    assert.ok(item.transferSteps!.length >= 3);
    assert.ok(item.transportSources!.length);
  }
  assert.equal(
    flights.some((f) => f.number === "NZ0289"),
    false,
  );
});
test("Tokyo airport legs allow the approved 2.5 hours at New Chitose and 3 hours 25 minutes at Narita", () => {
  const minutes = (clock: string) => {
    const [hours, mins] = clock.split(":").map(Number);
    return hours * 60 + mins;
  };
  for (const [dayId, transferId, flightId, bufferMinutes] of [
    ["dec-25", "airbnb-to-airport", "cts-nrt", 150],
    ["dec-29", "checkout", "nrt-pvg", 205],
  ] as const) {
    const day = itinerary.find(({ id }) => id === dayId)!;
    const transfer = day.items.find(({ id }) => id === transferId)!;
    const flight = flights.find(({ id }) => id === flightId)!;
    const flightStop = day.items.find((item) => item.flightId === flightId)!;
    const [start, end] = transfer.time!.split("–").map(minutes);
    assert.equal(flightStop.time, flight.departure.time);
    assert.ok(day.items.indexOf(transfer) < day.items.indexOf(flightStop));
    assert.ok(start < end, dayId);
    assert.ok(minutes(flight.departure.time) - end >= bufferMinutes, dayId);
  }
});
test("every stop detail resolves to a bundled photograph", () => {
  for (const day of itinerary)
    for (const item of day.items) {
      const photo = stopPhoto(day, item);
      assert.ok(photo.src && photo.alt);
      assert.ok(existsSync("public" + photo.src), item.id);
    }
});

test("Dec 29 booked car replaces trains, with customs before 11:20 bag drop", () => {
  const day = itinerary.find(d => d.id === "dec-29")!;
  const car = day.items.find(i => i.id === "checkout")!;
  assert.equal(car.kind, "taxi");
  assert.equal(car.time, "08:45–10:25");
  assert.deepEqual(car.transport, { originId: "ikebukuro", destinationId: "nrt-t2" });
  assert.match(car.summary!.zh, /已预约包车.*10:00–10:25/);
  assert.match(car.transferSteps![2].zh, /托运前.*海关/);
  assert.match(car.transferSteps![3].zh, /11:20.*托运/);
  assert.doesNotMatch(JSON.stringify(day), /Skyliner|日暮里|07:35|09:35/);
});
