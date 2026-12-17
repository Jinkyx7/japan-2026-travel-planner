import { test } from "node:test";
import assert from "node:assert/strict";
import { expenseSummary, convertedExpenseTotal } from "../src/lib/expenses";
import type { Expense } from "../src/types";

const people = ["a", "b", "c"].map((id) => ({
  id,
  displayName: id,
  color: "#ffffff",
}));
const expenses: Expense[] = [
  {
    id: "test",
    amount: 300,
    currency: "CNY",
    category: "food",
    description: "Dinner",
    paidBy: "a",
    participantIds: ["a", "b", "c"],
    date: "2026-12-21",
    note: "",
  },
];

test("a partial repayment reduces only the remaining debt", () => {
  const before = expenseSummary(expenses, people, "CNY");
  const result = expenseSummary(expenses, people, "CNY", [
    { from: "b", to: "a", amount: 30, currency: "CNY" },
  ]);
  assert.deepEqual(result.settlements, [
    { from: "b", to: "a", amount: 70 },
    { from: "c", to: "a", amount: 100 },
  ]);
  assert.deepEqual(result.totals, before.totals);
  assert.deepEqual(result.balances, before.balances);
  assert.equal(result.total, 300);
  assert.equal(convertedExpenseTotal(expenses, "CNY"), 300);
});

test("repayments use the existing FX rates and can fully clear the balance", () => {
  const result = expenseSummary(expenses, people, "CNY", [
    { from: "b", to: "a", amount: 2100, currency: "JPY" },
    { from: "c", to: "a", amount: 100, currency: "CNY" },
  ]);
  assert.deepEqual(result.settlements, []);
});

test("overpayment produces a credit, rather than dropping the difference", () => {
  const result = expenseSummary(expenses, people, "CNY", [
    { from: "b", to: "a", amount: 120, currency: "CNY" },
  ]);
  assert.deepEqual(result.settlements, [
    { from: "c", to: "a", amount: 80 },
    { from: "c", to: "b", amount: 20 },
  ]);
});
