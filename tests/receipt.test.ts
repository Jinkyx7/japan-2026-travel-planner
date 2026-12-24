import test from "node:test";
import assert from "node:assert/strict";
import { parseReceipt } from "../src/lib/receipt";

test("Japanese receipt uses billed total, not tax, change or cash", () => {
  const r = parseReceipt(
    "レシート\n若鶏時代なると\n2026年12月24日 12:31\n若鶏 1,190円\n小計 2,164円\n消費税 216円\n合 計 ￥２，３８０\nお預り 3,000円\nお釣り 620円",
  );
  assert.equal(r.description, "若鶏時代なると");
  assert.equal(r.amount, 2380);
  assert.equal(r.currency, "JPY");
  assert.equal(r.date, "2026-12-24");
  assert.equal(r.category, "food");
});

test("Chinese receipt distinguishes CNY from yen and reads payment total", () => {
  const r = parseReceipt(
    "收据\n上海餐厅\n2026-12-24\n小计 86.00\n实付金额 CNY 88.50\n找零 0",
    "chi_sim+eng",
  );
  assert.equal(r.description, "上海餐厅");
  assert.equal(r.amount, 88.5);
  assert.equal(r.currency, "CNY");
});

test("English receipt recognises NZD and decimal amount excluding subtotal/GST", () => {
  const r = parseReceipt(
    "TAX INVOICE\nHarbour Cafe\n24/12/2026\nSUBTOTAL 12.00\nGST 1.80\nTOTAL NZ$13.80\nCASH TENDERED 20.00\nCHANGE 6.20",
    "eng",
  );
  assert.equal(r.description, "Harbour Cafe");
  assert.equal(r.currency, "NZD");
  assert.equal(r.amount, 13.8);
  assert.equal(r.date, "2026-12-24");
});

test("next-line total and explicit paid amount take priority", () => {
  assert.equal(
    parseReceipt("日本円\n合計 2000\nお支払金額\n¥ 1,900").amount,
    1900,
  );
});

test("uncertain total and unsupported currency are not guessed", () => {
  assert.equal(parseReceipt("合計\n1000円\n合計 2000円").amount, undefined);
  const usd = parseReceipt("CAFE\nTOTAL USD 100.00", "eng");
  assert.equal(usd.amount, undefined);
  assert.equal(usd.currencyWarning, true);
  assert.equal(parseReceipt("CAFE\nTOTAL $100.00", "eng").amount, undefined);
  assert.equal(parseReceipt("合計 2.50円").amount, undefined);
});

test("ambiguous or invalid date remains unset", () => {
  assert.equal(
    parseReceipt("JPY\nTOTAL 100\n01/02/2026", "eng").date,
    undefined,
  );
  assert.equal(parseReceipt("JPY\nTOTAL 100\n2026-02-31").date, undefined);
});

test("does not use item prices when total is absent", () => {
  assert.equal(
    parseReceipt("お店\n小計 1000円\n消費税 100円\nお釣り 900円").amount,
    undefined,
  );
});
