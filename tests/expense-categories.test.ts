import test from "node:test";
import assert from "node:assert/strict";
import { categorySpending } from "../src/lib/expenseCategories";
import { convertedExpenseTotal } from "../src/lib/expenses";
import type { Expense } from "../src/types";
const e = (overrides: Partial<Expense>): Expense => ({id:"demo", description:"demo", date:"2026-12-25", category:"food", amount:1000, currency:"JPY", paidBy:"jinky", participantIds:["jinky"], ...overrides});
test("category breakdown counts each recorded expense once, converting mixed currencies", () => {
 const expenses = [e({amount:1500}),e({amount:100,currency:"CNY",category:"food"}),e({amount:100,currency:"NZD",category:"accommodation"}),e({amount:2200,category:"transport"})];
 const result = categorySpending(expenses,"JPY");
 assert.equal(result.total,14800);
 assert.deepEqual(result.rows.map(r=>[r.id,r.amount]),[["accommodation",9000],["food",3600],["transport",2200]]);
 assert.ok(Math.abs(result.rows.reduce((s,r)=>s+r.percent,0)-100)<1e-10);
 for (const currency of ["JPY","CNY","NZD"] as const) {
   const r = categorySpending(expenses,currency);
   assert.equal(Math.round(r.rows.reduce((s,row)=>s+row.amount,0)*100),Math.round(convertedExpenseTotal(expenses,currency)*100));
 }
});
test("empty ledger has zero total and no segments",()=>assert.deepEqual(categorySpending([],"JPY"),{total:0,rows:[]}));
