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

test("ride payment screenshot prioritizes total fare over line-item charges and screenshot header", () => {
  const r = parseReceipt(
    "9:00\n4 History Details\nSome map label\nFare Details\n¥2,100\nAdd a tip\nFare ¥1,700\nPickup fee ¥300\nGO App charge ¥100\nDate and time of use Tue, Nov 17, 2026 18:12\nPayment Method GO Pay\nMeter Fare",
  );
  assert.equal(r.description, "GO Taxi");
  assert.equal(r.currency, "JPY");
  assert.equal(r.amount, 2100);
  assert.equal(r.date, "2026-11-17");
  assert.equal(r.category, "transport");
});

test("generic successful payment screenshot uses explicit merchant, amount and date", () => {
  const r = parseReceipt(
    "交易详情\n支付成功\n¥58.80\n收款方：上海咖啡\n2026-11-17\n余额 100.00",
    "chi_sim+eng",
  );
  assert.equal(r.description, "上海咖啡");
  assert.equal(r.amount, 58.8);
  assert.equal(r.currency, "CNY");
  assert.equal(r.date, "2026-11-17");
});

test("payment screenshots do not treat app header or balance as merchant or amount", () => {
  const r = parseReceipt(
    "Transaction Details\nPayment successful\nNZD\nAvailable balance NZ$1,234.50\n17 November 2026",
    "eng",
  );
  assert.equal(r.description, undefined);
  assert.equal(r.amount, undefined);
  assert.equal(r.date, "2026-11-17");
  assert.equal(
    parseReceipt("Payment successful\n¥100\n退款", "chi_sim+eng").amount,
    undefined,
  );
});
