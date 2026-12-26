import type { Currency } from "../types";
// Fixed trip reference rates. JPY/NZD retained; JPY/CNY uses Wise mid-market 2026-12-26.
export const exchangeRates: {
  base: Currency;
  rates: Record<Currency, number>;
} = { base: "JPY", rates: { JPY: 1, NZD: 90, CNY: 1 / 0.0412875 } };
