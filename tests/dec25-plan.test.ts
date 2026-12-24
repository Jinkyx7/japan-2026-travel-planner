import test from "node:test";
import assert from "node:assert/strict";
import { itinerary } from "../src/data/itinerary";
import { tokyoPoiById } from "../src/data/tokyoCatalog";
test("Dec 25 lunch is at the arrival airport, no Airbnb stroll, lights precede booked dinner", () => {
  const day = itinerary.find((d) => d.id === "dec-25")!;
  const idx = (id: string) => day.items.findIndex((i) => i.id === id);
  assert.ok(
    idx("arrival") < idx("late-lunch") &&
      idx("late-lunch") < idx("narita-to-airbnb"),
  );
  assert.equal(day.items[idx("late-lunch")].placeId, "nrt");
  assert.equal(idx("explore-ikebukuro"), -1);
  assert.match(
    day.items[idx("narita-to-airbnb")].transferSteps![1].zh,
    /13:42.*14:18/,
  );
  assert.equal(day.items[idx("roppongi-market")].time, "18:05–18:30");
  const lights = day.items[idx("keyakizaka")];
  assert.ok(lights.relatedPlaceIds?.includes("tokyo-midtown"));
  assert.match(lights.note!.zh, /19:10–19:40/);
  assert.ok(idx("keyakizaka") < idx("futago-dinner"));
  assert.equal(day.items[idx("futago-dinner")].time, "20:00");
  assert.match(tokyoPoiById["tokyo-midtown"].website!, /event\/8187/);
  assert.match(
    tokyoPoiById["tokyo-midtown"].specialHolidayHours!.zh,
    /17:00–23:00/,
  );
  assert.ok(
    lights.transportSources!.some((x) =>
      x.url.includes("destination=Tokyo+Midtown+Garden"),
    ),
  );
  assert.ok(
    lights.transportSources!.some((x) =>
      x.url.includes("origin=Tokyo+Midtown+Garden"),
    ),
  );
});

test("Dec 25 morning uses the later JR, bag drop before shopping, and accessible Nippori transfer", () => {
  const day = itinerary.find(d => d.id === "dec-25")!;
  const stop = (id: string) => day.items.find(i => i.id === id)!;
  assert.equal(stop("wake").time, "06:00–06:30");
  assert.equal(stop("checkout").time, "06:30–06:55");
  assert.equal(stop("airbnb-to-airport").time, "07:07–07:47");
  assert.match(stop("airbnb-to-airport").note!.zh, /07:21–08:01/);
  assert.equal(stop("checkin").time, "08:20–09:50");
  assert.match(stop("checkin").note!.zh, /08:20–08:40.*08:40–09:15.*09:15–09:50/);
  assert.match(stop("narita-to-airbnb").transferSteps![1].zh, /B 换乘闸口.*11 号站台.*不用出到街上/);
});
