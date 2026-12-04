import assert from "node:assert/strict";
import { test } from "node:test";
import { mapboxLabelLanguage, preferredLanguage } from "../src/lib/language";

test("Mapbox labels use the app language, including saved preferences", () => {
  assert.equal(mapboxLabelLanguage(preferredLanguage("zh", "en-NZ")), "zh-Hans");
  assert.equal(mapboxLabelLanguage(preferredLanguage("en", "zh-CN")), "en");
  assert.equal(mapboxLabelLanguage(preferredLanguage(undefined, "zh-TW")), "zh-Hans");
  assert.equal(mapboxLabelLanguage(preferredLanguage(undefined, "en-NZ")), "en");
});
