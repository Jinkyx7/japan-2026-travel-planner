import test from "node:test";
import assert from "node:assert/strict";
import { filterAndSortExpenses } from "../src/lib/expenseList";
import type { Expense } from "../src/types";

const base: Expense = {id:"a",description:"Ramen",amount:1000,currency:"JPY",category:"food",date:"2026-12-28",paidBy:"self",participantIds:["self"],createdAt:"2026-12-28T01:00:00Z"};
const entries = [
  base,
  {...base,id:"b",description:"Train",date:"2026-12-27",createdAt:"2026-12-29T01:00:00Z",amount:20,currency:"NZD" as const},
  {...base,id:"c",description:"Coffee",createdAt:"2026-12-28T02:00:00Z",amount:500,note:"Tokyo station"},
  {...base,id:"d",description:"Unknown",createdAt:undefined,amount:1},
];
const ids = (e: Expense[]) => e.map(x => x.id);
test("expense date and addition time are independent, with stable same-day ordering", () => {
  assert.deepEqual(ids(filterAndSortExpenses(entries,"date-desc")),["c","a","d","b"]);
  assert.deepEqual(ids(filterAndSortExpenses(entries,"date-asc")),["b","c","a","d"]);
  assert.deepEqual(ids(filterAndSortExpenses(entries,"added-desc")),["b","c","a","d"]);
  assert.deepEqual(ids(filterAndSortExpenses(entries,"added-asc")),["a","c","b","d"]);
  assert.deepEqual(ids(entries),["a","b","c","d"]);
});
test("amount uses trip exchange rates rather than raw currency numbers", () => {
  assert.deepEqual(ids(filterAndSortExpenses(entries,"amount-desc")),["b","a","c","d"]);
  assert.deepEqual(ids(filterAndSortExpenses(entries,"amount-asc")),["d","c","a","b"]);
});
test("date and case-insensitive text filters combine", () => {
  assert.deepEqual(ids(filterAndSortExpenses(entries,"date-desc",["2026-12-28"]," TOKYO ")),["c"]);
  assert.deepEqual(ids(filterAndSortExpenses(entries,"date-desc",["2026-12-27"],"Tokyo")),[]);
});
