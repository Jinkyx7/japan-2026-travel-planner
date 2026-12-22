import test from "node:test";
import assert from "node:assert/strict";
import { itinerary } from "../src/data/itinerary";
import { dinners, formatYen } from "../src/data/dining";

test("confirmed dinner courses match their itinerary stops, group totals and public menus", () => {
  const expected = [
    ["dec-21", "dinner", "19:00", "", "menu_honten/"],
    ["dec-23", "dinner", "19:30", "", "food/"],
    ["dec-24", "dinner", "19:30", "¥19,800", "course_cnod01/"],
    ["dec-25", "futago-dinner", "20:00", "¥21,420", "course_cnod06/"],
    ["dec-28", "dinner-and-pack", "19:30", "¥26,334", "plan11992101"],
  ];
  assert.equal(Object.keys(dinners).length, expected.length);
  for (const [dayId, itemId, time, total, source] of expected) {
    const item = itinerary
      .find(({ id }) => id === dayId)
      ?.items.find(({ id }) => id === itemId);
    assert.equal(item?.time, time);
    assert.equal(item?.kind, "food");
    const dinner = dinners[`${dayId}/${itemId}`]!;
    assert.equal(dinner.guests, 3);
    if (dayId === "dec-21" || dayId === "dec-23") {
      assert.equal(dinner.perPerson, null);
      assert.match(dinner.budget?.zh ?? "", /预算约/);
      assert.match(
        item?.title.zh ?? "",
        dayId === "dec-21" ? /ひげのうし/ : /焼鳥どん/,
      );
    } else {
      assert.ok(dinner.perPerson !== null);
      assert.equal(formatYen(dinner.perPerson * dinner.guests), total);
    }
    assert.ok(
      dinner.menu.length >= 3 && dinner.menu.every(({ en, zh }) => en && zh),
    );
    assert.ok(dinner.courseUrl.endsWith(source));
    assert.equal(new URL(dinner.courseUrl).search, "");
  }
});

test("the last Tokyo shopping stop leaves 30 minutes before dinner", () => {
  const day = itinerary.find(({ id }) => id === "dec-28")!;
  assert.match(
    day.items.find(({ id }) => id === "cosme")?.time ?? "",
    /19:00$/,
  );
  assert.equal(
    day.items.find(({ id }) => id === "dinner-and-pack")?.time,
    "19:30",
  );
});
