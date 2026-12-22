import assert from "node:assert/strict";
import { test } from "node:test";
import { itineraryShareUrl } from "../src/lib/itineraryShare";

test("each public itinerary route shares its exact page", () => {
  for (const path of ["/itinerary", "/itinerary/dec-22", "/itinerary/dec-22/stops/street"]) {
    assert.equal(itineraryShareUrl(path, ""), "https://japan2026.jinkystudio.com" + path);
  }
});

test("shared links preserve the selected plan but discard unnecessary or private query values", () => {
  assert.equal(itineraryShareUrl("/itinerary/dec-28", "?plan=B&token=not-shared&source=test"), "https://japan2026.jinkystudio.com/itinerary/dec-28?plan=B");
  assert.equal(itineraryShareUrl("/itinerary/dec-28/stops/dinner", "?plan=A"), "https://japan2026.jinkystudio.com/itinerary/dec-28/stops/dinner?plan=A");
  assert.equal(itineraryShareUrl("/itinerary", "?plan=B"), "https://japan2026.jinkystudio.com/itinerary");
});

test("non-itinerary routes are not shared from this control", () => {
  for (const path of ["/expenses", "/bookings", "/accommodation/ikebukuro", "//other.site", "/itinerary/../expenses"]) {
    assert.equal(itineraryShareUrl(path, ""), null);
  }
});
