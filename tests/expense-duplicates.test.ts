import { test } from "node:test";
import assert from "node:assert/strict";
import { possibleDuplicateExpenses } from "../src/lib/expenses";
import type { Expense } from "../src/types";

const draft: Expense = {
  id: "new", category: "transport", description: "GO Taxi", amount: 900,
  currency: "JPY", paidBy: "traveller-1", date: "2026-12-24",
  participantIds: ["traveller-1", "traveller-2"],
};
const entry = (id: string, fields: Partial<Expense> = {}): Expense => ({...draft, id, ...fields});
test("same day and original amount matches across travellers and categories", () => {
  assert.deepEqual(possibleDuplicateExpenses(draft, [
    entry("other", { paidBy: "traveller-2", category: "food", description: "Snack" }),
    entry("exact"),
    entry("currency", { currency: "CNY" }),
    entry("different", { amount: 901 }),
    draft,
  ]).map(e => e.id), ["exact", "other"]);
});
test("nearby dates only match similar context, not unrelated equal fares", () => {
  assert.deepEqual(possibleDuplicateExpenses(draft, [
    entry("same merchant", { date: "2026-12-23", description: "go-taxi" }),
    entry("different merchant", { date: "2026-12-23", description: "Metro" }),
    entry("old", { date: "2026-12-20" }),
  ]).map(e => e.id), ["same merchant"]);
});
test("decimal comparison and linked itinerary date mistake", () => {
  const d = {...draft, currency: "CNY" as const, amount: 12.3, linkedItemId: "stop:demo"};
  assert.deepEqual(possibleDuplicateExpenses(d, [
    {...d, id: "match", amount: 12.300000000001, description: "Taxi", date: "2026-12-25"},
    {...d, id: "other", amount: 12.31},
  ]).map(e => e.id), ["match"]);
});
