import test from "node:test";
import assert from "node:assert/strict";
import { classifyReceipt, suggestReceiptTarget } from "../src/lib/receiptLink";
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
test("vision only returns route fields on valid transport receipts", () => {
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

test("time, mode and an approximate public endpoint suggest the unique morning airport transfer", () => {
  const result = suggestReceiptTarget({
    date: "2026-12-23",
    time: "07:19",
    description: "GO Taxi",
    category: "transport",
    transportMode: "taxi",
    routeTo: "札幌テレビ塔",
    location: "札幌市",
  });
  assert.equal(result?.target.id, "stop:dec-23:to-meeting");
  assert.equal(result?.autoSelect, false);
});
test("both endpoints confirm the taxi to the TV Tower", () => {
  const result = suggestReceiptTarget({
    date: "2026-12-23",
    time: "07:20",
    description: "GO Taxi",
    category: "transport",
    transportMode: "taxi",
    routeFrom: "すすきの",
    routeTo: "札幌テレビ塔",
  });
  assert.equal(result?.target.id, "stop:dec-23:to-meeting");
  assert.equal(result?.autoSelect, true);
});
test("a taxi to Otaru station near the actual return is a connection suggestion, not a train charge or random event", () => {
  const result = suggestReceiptTarget({
    date: "2026-12-24",
    time: "18:08",
    description: "Taxi fare",
    category: "transport",
    transportMode: "taxi",
    routeFrom: "小樽運河",
    routeTo: "小樽駅",
    location: "小樽市",
  });
  assert.equal(result?.target.id, "stop:dec-22:return");
  assert.equal(result?.reason, "connection");
  assert.equal(result?.dateMatches, false);
  assert.equal(result?.autoSelect, false);
});
test("restaurant with a printed public street address and dinner time identifies a match despite generic merchant", () => {
  const result = suggestReceiptTarget({
    date: "2026-12-25",
    time: "20:15",
    description: "Yakiniku",
    category: "food",
    location: "六本木",
    merchantAddress: "東京都港区六本木4丁目9番1号",
  });
  assert.equal(result?.target.id, "stop:dec-25:futago-dinner");
  assert.equal(result?.autoSelect, true);
});
test("nearby place and time guide a generic restaurant receipt but not an automatic choice", () => {
  const result = suggestReceiptTarget({
    date: "2026-12-25",
    time: "12:59",
    description: "Udon",
    category: "food",
    location: "成田空港",
  });
  assert.equal(result?.target.id, "stop:dec-25:late-lunch");
  assert.equal(result?.autoSelect, false);
});
test("when a venue has multiple nearby stops, time separates the visit from shopping", () => {
  const result = suggestReceiptTarget({
    date: "2026-12-22",
    time: "10:24",
    description: "白い恋人パーク",
    category: "activities",
    location: "札幌",
  });
  assert.equal(result?.target.id, "stop:dec-24:park");
  assert.equal(result?.dateMatches, false);
  assert.equal(result?.autoSelect, false);
});
test("vision safely extracts time, an approximate public location and a single route endpoint", () => {
  const result = validateVisionReceipt({
    status: "paid",
    category: "transport",
    transportMode: "taxi",
    time: "18:08",
    location: "小樽市",
    routeTo: "小樽駅",
    merchantAddress: "should not be returned for transport",
  });
  assert.equal(result.time, "18:08");
  assert.equal(result.transportMode, "taxi");
  assert.equal(result.routeTo, "小樽駅");
  assert.equal(result.merchantAddress, undefined);
  assert.equal(
    validateVisionReceipt({ status: "paid", time: "38:90" }).time,
    undefined,
  );
});

test("recognized Noah's Ark dinner cannot be incorrectly filed as shopping", () => {
  for (const category of ["shopping", "other", undefined] as const) {
    const input = { date: "2026-12-24", description: "ノアの箱舟", currency: "JPY" as const, amount: 21890, category };
    const corrected = classifyReceipt(input);
    assert.equal(corrected.category, "food");
    assert.equal(corrected.amount, 21890);
    assert.equal(suggestReceiptTarget(corrected)?.target.id, "stop:dec-24:dinner");
    assert.equal(suggestReceiptTarget(corrected)?.autoSelect, true);
  }
});
test("category correction does not treat weak matches, mixed venues or taxi connections as food", () => {
  for (const input of [
    { date: "2026-12-25", description: "Gift purchase", category: "shopping" as const, time: "20:15", location: "六本木" },
    { date: "2026-12-22", description: "白い恋人パーク", category: "shopping" as const, time: "10:24", location: "札幌" },
    { date: "2026-12-24", description: "Taxi fare", category: "transport" as const, time: "18:08", routeTo: "小樽駅", transportMode: "taxi" as const },
  ]) assert.equal(classifyReceipt(input).category, input.category);
});

test("romanized ramen merchant identifies food and the correct lunch stop", () => {
  const fields = classifyReceipt({
    description: "FUUNJI SHINJUK HONGTEN", amount: 1600, currency: "JPY",
    date: "2026-12-27", time: "13:49", category: "shopping", pendingPayment: true,
  });
  assert.equal(fields.category, "food");
  assert.equal(suggestReceiptTarget(fields)?.target.id, "stop:dec-27:shinjuku-lunch");
});
