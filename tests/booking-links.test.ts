import assert from "node:assert/strict";
import test from "node:test";
import { bookingPortals, confirmationHref } from "../src/data/bookingLinks";
import { accommodations } from "../src/data/accommodations";
import { flights } from "../src/data/flights";
import { itinerary } from "../src/data/itinerary";

test("official links match real booking stops and contain no private booking data", () => {
  const keys = new Set([
    ...accommodations.map((stay) => "stay:" + stay.placeId),
    ...flights.map((flight) => "flight:" + flight.id),
    ...itinerary.flatMap((day) =>
      day.items.map((item) => "stop:" + day.id + "/" + item.id),
    ),
  ]);
  for (const [key, portal] of Object.entries(bookingPortals)) {
    assert.ok(keys.has(key), key);
    assert.ok(portal);
    const url = new URL(portal.url);
    assert.equal(url.protocol, "https:");
    assert.equal(url.search + url.hash + url.username + url.password, "");
    assert.notEqual(url.hostname, "mail.google.com");
  }
  assert.equal(Object.keys(bookingPortals).length, 16);
  assert.equal(bookingPortals["stop:dec-22/otaru-candle-night"], undefined);
});

test("confirmation links only accept Gmail message identifiers", () => {
  assert.equal(
    confirmationHref("aaaabbbbccccdddd"),
    "https://mail.google.com/mail/u/0/#all/aaaabbbbccccdddd",
  );
  for (const value of [
    null,
    "javascript:alert(1)",
    "aaaaaaaaaaaaaaaa?x=1",
    "example.com",
  ])
    assert.equal(confirmationHref(value), null);
});
