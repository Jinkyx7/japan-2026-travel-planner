import test from "node:test";
import assert from "node:assert/strict";
import { suggestReceiptTarget } from "../src/lib/receiptLink";
import { validateVisionReceipt } from "../api/receipt";

test("same-date Japanese restaurant receipt auto-selects verified stop", () => {
  for (const [date, description, id] of [
    ["2026-12-23", "焼鳥どん 札幌すすきの店", "stop:dec-23:dinner"],
    ["2026-12-24", "北の海鮮炙り ノアの箱舟", "stop:dec-24:dinner"],
    [
      "2026-12-25",
      "大阪焼肉ホルモン ふたご 六本木店",
      "stop:dec-25:futago-dinner",
    ],
  ]) {
    const result = suggestReceiptTarget({
      date,
      description,
      category: "food",
    });
    assert.equal(result?.target.id, id);
    assert.equal(result?.dateMatches, true);
  }
});
test("receipt from moved Otaru day is suggested but not automatically assigned", () => {
  const result = suggestReceiptTarget({
    date: "2026-12-24",
    description: "若鶏時代なると",
    category: "food",
  });
  assert.equal(result?.target.id, "stop:dec-22:to-street");
  assert.equal(result?.dateMatches, false);
});
test("generic restaurant, generic taxi, missing date, and ambiguous venue do not match", () => {
  assert.equal(
    suggestReceiptTarget({
      date: "2026-12-24",
      description: "Restaurant",
      category: "food",
    }),
    undefined,
  );
  assert.equal(
    suggestReceiptTarget({
      date: "2026-12-23",
      description: "GO Taxi",
      category: "transport",
    }),
    undefined,
  );
  assert.equal(
    suggestReceiptTarget({ description: "焼鳥どん", category: "food" }),
    undefined,
  );
  assert.equal(
    suggestReceiptTarget({
      date: "2026-12-24",
      description: "白い恋人パーク",
      category: "activities",
    }),
    undefined,
  );
});
test("public route endpoints distinguish outbound and return", () => {
  const outbound = suggestReceiptTarget({
    date: "2026-12-22",
    description: "JR",
    category: "transport",
    routeFrom: "札幌駅",
    routeTo: "小樽駅",
  });
  assert.equal(outbound?.target.id, "stop:dec-22:jr");
  const inbound = suggestReceiptTarget({
    date: "2026-12-24",
    description: "JR",
    category: "transport",
    routeFrom: "小樽駅",
    routeTo: "札幌駅",
  });
  assert.equal(inbound?.target.id, "stop:dec-22:return");
  assert.equal(inbound?.dateMatches, false);
});
test("matched stay can be linked during the stay; generic Airbnb is not matched", () => {
  const result = suggestReceiptTarget({
    date: "2026-12-21",
    description: "花もみじ",
    category: "accommodation",
  });
  assert.equal(result?.target.id, "stay:hanamomiji:2026-12-20");
  assert.equal(result?.dateMatches, true);
  assert.equal(
    suggestReceiptTarget({
      date: "2026-12-21",
      description: "Airbnb",
      category: "accommodation",
    }),
    undefined,
  );
});
test("vision only returns paired route fields on valid transport receipts", () => {
  assert.deepEqual(
    validateVisionReceipt({
      status: "paid",
      category: "transport",
      description: "JR",
      currency: "JPY",
      amount: 800,
      routeFrom: "札幌駅",
      routeTo: "小樽駅",
    }),
    {
      category: "transport",
      description: "JR",
      currency: "JPY",
      amount: 800,
      routeFrom: "札幌駅",
      routeTo: "小樽駅",
    },
  );
  assert.equal(
    validateVisionReceipt({
      status: "paid",
      category: "food",
      routeFrom: "札幌駅",
      routeTo: "小樽駅",
    }).routeFrom,
    undefined,
  );
  assert.deepEqual(
    validateVisionReceipt({
      status: "invalid",
      category: "transport",
      routeFrom: "札幌駅",
      routeTo: "小樽駅",
    }),
    {},
  );
});
