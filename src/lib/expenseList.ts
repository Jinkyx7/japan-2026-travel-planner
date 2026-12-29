import type { Expense } from "../types";
import { exchangeRates } from "../data/exchangeRates";

export type ExpenseSort = "date-desc" | "date-asc" | "added-desc" | "added-asc" | "amount-desc" | "amount-asc";

function compareAdded(a: Expense, b: Expense, ascending: boolean) {
  const first = Date.parse(a.createdAt ?? "");
  const second = Date.parse(b.createdAt ?? "");
  // Unknown creation times always go last.
  if (!Number.isFinite(first)) return Number.isFinite(second) ? 1 : 0;
  if (!Number.isFinite(second)) return -1;
  return ascending ? first - second : second - first;
}

export function filterAndSortExpenses(expenses: Expense[], sort: ExpenseSort, dates: string[] = [], search = ""): Expense[] {
  const query = search.normalize("NFKC").trim().toLowerCase();
  const dateDescending = (a: Expense, b: Expense) => b.date.localeCompare(a.date);
  const amountInJpy = (e: Expense) => e.amount * exchangeRates.rates[e.currency];
  return expenses.filter(e =>
    (!dates.length || dates.includes(e.date)) &&
    (!query || [e.description, e.note ?? ""].some(value => value.normalize("NFKC").toLowerCase().includes(query)))
  ).sort((a, b) => {
    let order: number;
    switch (sort) {
      case "date-asc": order = -dateDescending(a, b); break;
      case "added-desc": order = compareAdded(a, b, false); break;
      case "added-asc": order = compareAdded(a, b, true); break;
      case "amount-desc": order = amountInJpy(b) - amountInJpy(a); break;
      case "amount-asc": order = amountInJpy(a) - amountInJpy(b); break;
      default: order = dateDescending(a, b);
    }
    return order || dateDescending(a, b) || compareAdded(a, b, false) || a.id.localeCompare(b.id);
  });
}
