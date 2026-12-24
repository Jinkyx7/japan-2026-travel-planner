import type { Currency, Expense, Traveller } from "../types";
import { exchangeRates } from "../data/exchangeRates";
export type TripTransferInput = {
  from: string;
  to: string;
  amount: number;
  currency: Currency;
};
export const currencyDigits = (c: Currency) => (c === "JPY" ? 0 : 2);
export function money(n: number, c: Currency = "JPY", lang = "en") {
  const formatter = new Intl.NumberFormat(lang === "zh" ? "zh-CN" : "en-NZ", {
    style: "currency",
    currencyDisplay: "narrowSymbol",
    currency: c,
    maximumFractionDigits: currencyDigits(c),
  });
  if (c === "NZD") return formatter.format(n);
  const symbol = c === "JPY" ? "JP¥" : "CN¥";
  return formatter
    .formatToParts(n)
    .map((part) => (part.type === "currency" ? symbol : part.value))
    .join("");
}
/** Match original currency and amount, not exchange-rate conversions.
 * Expense records have calendar dates, not transaction timestamps.
 */
export function possibleDuplicateExpenses(draft: Expense, expenses: Expense[]) {
  const normalise = (value: string) => value.normalize("NFKC").toLowerCase().replace(/[\s\p{P}]+/gu, "");
  const description = normalise(draft.description);
  const minorUnits = (e: Expense) => Math.round(e.amount * 10 ** currencyDigits(e.currency));
  const match = (e: Expense) => {
    if (e.id === draft.id || e.currency !== draft.currency || minorUnits(e) !== minorUnits(draft)) return false;
    if (e.date === draft.date) return true;
    // Also flag a possible one-day date entry mistake, but only with matching context.
    const nearby = Math.abs(Date.parse(e.date) - Date.parse(draft.date)) <= 86_400_000;
    return nearby && (
      (description !== "" && normalise(e.description) === description) ||
      (!!draft.linkedItemId && draft.linkedItemId === e.linkedItemId)
    );
  };
  const priority = (e: Expense) =>
    Number(e.date === draft.date) * 4 +
    Number(description !== "" && normalise(e.description) === description) * 2 +
    Number(e.paidBy === draft.paidBy);
  return expenses.filter(match).sort((a, b) => priority(b) - priority(a) || a.id.localeCompare(b.id));
}

export function convertedExpenseTotal(expenses: Expense[], currency: Currency) {
  // Convert original amounts directly and round only the final display total.
  const total = expenses.reduce(
    (sum, expense) =>
      sum +
      (expense.amount * exchangeRates.rates[expense.currency]) /
        exchangeRates.rates[currency],
    0,
  );
  const scale = 10 ** currencyDigits(currency);
  return Math.round((total + Number.EPSILON) * scale) / scale;
}
export function expenseSummary(
  expenses: Expense[],
  travellers: Traveller[],
  currency: Currency = "JPY",
  transfers: TripTransferInput[] = [],
) {
  // Allocate integer minor units (cents for CNY) so transfers balance exactly.
  const scale = 10 ** currencyDigits(currency);
  const totals: Record<Currency, number> = { JPY: 0, NZD: 0, CNY: 0 };
  const balances = travellers.map((t) => ({ ...t, paid: 0, owed: 0, net: 0 }));
  for (const e of expenses) {
    totals[e.currency] += e.amount;
    const amount = Math.round(
      ((e.amount * exchangeRates.rates[e.currency]) /
        exchangeRates.rates[currency]) *
        scale,
    );
    const payer = balances.find((t) => t.id === e.paidBy);
    if (payer) payer.paid += amount;
    const participants = e.participantIds;
    const weights = participants.map((id) => e.shares?.[id] ?? 1);
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    if (!participants.length || totalWeight <= 0) continue;
    const raw = weights.map((w) => (amount * w) / totalWeight);
    const shares = raw.map(Math.floor);
    let remainder = amount - shares.reduce((a, b) => a + b, 0);
    const order = raw
      .map((v, i) => ({ i, r: v - shares[i] }))
      .sort((a, b) => b.r - a.r);
    for (const { i } of order) {
      if (remainder-- <= 0) break;
      shares[i]++;
    }
    participants.forEach((id, i) => {
      const t = balances.find((t) => t.id === id);
      if (t) t.owed += shares[i];
    });
  }
  balances.forEach((t) => (t.net = t.paid - t.owed));
  // Repayments change what's still owed, never what anyone spent on the trip.
  const remaining = new Map(balances.map((t) => [t.id, t.net]));
  for (const transfer of transfers) {
    const from = remaining.get(transfer.from);
    const to = remaining.get(transfer.to);
    if (from === undefined || to === undefined || transfer.from === transfer.to)
      continue;
    const amount = Math.round(
      (transfer.amount * exchangeRates.rates[transfer.currency] * scale) /
        exchangeRates.rates[currency],
    );
    remaining.set(transfer.from, from + amount);
    remaining.set(transfer.to, to - amount);
  }
  const creditors = [...remaining]
    .filter(([, n]) => n > 0)
    .map(([id, n]) => ({ id, n }));
  const debtors = [...remaining]
    .filter(([, n]) => n < 0)
    .map(([id, n]) => ({ id, n: -n }));
  const settlements: { from: string; to: string; amount: number }[] = [];
  for (const debtor of debtors)
    for (const creditor of creditors) {
      const amount = Math.min(debtor.n, creditor.n);
      if (amount > 0) {
        settlements.push({ from: debtor.id, to: creditor.id, amount });
        debtor.n -= amount;
        creditor.n -= amount;
      }
    }
  return {
    totals,
    currency,
    balances: balances.map((t) => ({
      ...t,
      paid: t.paid / scale,
      owed: t.owed / scale,
      net: t.net / scale,
    })),
    settlements: settlements.map((s) => ({ ...s, amount: s.amount / scale })),
    total: balances.reduce((sum, t) => sum + t.paid, 0) / scale,
  };
}
