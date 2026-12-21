import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Camera, Footprints } from "lucide-react";
import { itinerary } from "../src/data/itinerary";
import { timelineIcon } from "../src/lib/timelineIcon";
import type { TimelineItem } from "../src/types";

test("Otaru's activity stops and every itinerary stop have a renderable timeline icon", () => {
  assert.ok(itinerary.find((day) => day.id === "dec-22")?.items.some((item) => item.kind === "activity"));
  assert.equal(timelineIcon("activity"), Camera);
  for (const day of itinerary) {
    for (const item of day.items) {
      assert.match(renderToStaticMarkup(createElement(timelineIcon(item.kind))), /<svg/);
    }
  }
});

test("an unrecognised or omitted timeline kind cannot crash the page", () => {
  assert.equal(timelineIcon("future-kind" as TimelineItem["kind"]), Footprints);
  assert.equal(timelineIcon(undefined), Footprints);
});
