import type { Currency, Expense, ExpenseCategory } from "../types";
import { exchangeRates } from "../data/exchangeRates";
import { convertedExpenseTotal, currencyDigits } from "./expenses";

export const spendingCategories = [
  { id: "food", en: "Food", zh: "餐饮", color: "#467a69" },
  { id: "transport", en: "Transport", zh: "交通", color: "#7596b3" },
  { id: "accommodation", en: "Accommodation", zh: "住宿", color: "#b58c68" },
  { id: "shopping", en: "Shopping", zh: "购物", color: "#c98d9d" },
  { id: "activities", en: "Activities", zh: "活动", color: "#a59bc2" },
  { id: "other", en: "Other", zh: "其他", color: "#a5ada6" },
] as const satisfies ReadonlyArray<{id: ExpenseCategory; en: string; zh: string; color: string}>;

/** Each selected ledger is grouped independently. Currency conversion uses the same
 * reference rates as the displayed trip total, with rounding reconciled to that total. */
export function categorySpending(expenses: Expense[], currency: Currency) {
  const scale = 10 ** currencyDigits(currency);
  const total = convertedExpenseTotal(expenses, currency);
  const rows = spendingCategories.map(category => {
    const exact = expenses.filter(e => e.category === category.id).reduce(
      (sum, e) => sum + e.amount * exchangeRates.rates[e.currency] / exchangeRates.rates[currency], 0);
    const minor = Math.floor(exact * scale);
    return { ...category, exact, minor, fraction: exact * scale - minor };
  });
  const exactTotal = rows.reduce((sum, row) => sum + row.exact, 0);
  let remaining = Math.round(total * scale) - rows.reduce((sum,row) => sum + row.minor, 0);
  for (const row of [...rows].sort((a,b) => b.fraction - a.fraction)) {
    if (remaining <= 0) break;
    row.minor++;
    remaining--;
  }
  return { total, rows: rows.filter(row => row.exact > 0)
    .sort((a,b) => b.exact - a.exact)
    .map(({exact, minor, fraction: _fraction, ...row}) => ({
      ...row, amount: minor / scale, percent: exactTotal > 0 ? exact / exactTotal * 100 : 0,
    })) };
}
