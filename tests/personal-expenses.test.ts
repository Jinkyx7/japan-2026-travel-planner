import test from "node:test";
import assert from "node:assert/strict";
import { personalExpenseFromRow, personalExpenseToRow } from "../src/lib/personalExpenses";
import { possibleDuplicateExpenses, expenseSummary } from "../src/lib/expenses";
import type { Expense } from "../src/types";
const sample: Expense = {id:"a",description:"UNIQLO",amount:9800,currency:"JPY",category:"shopping",date:"2026-12-26",paidBy:"self",participantIds:["self","friend"],linkedItemId:"stop:dec-27:montbell",itemPaidInFull:true,note:"",version:2};
test("personal rows cannot carry shared participants, payment links or payer", () => {
  const row = personalExpenseToRow(sample);
  assert.deepEqual(Object.keys(row).sort(), ["id","description","amount","currency","category","date","note"].sort());
  assert.equal(row.amount, 9800);
  const reconstructed = personalExpenseFromRow({...row, owner_uid:"owner",version:2,created_at:"",updated_at:""}, "self");
  assert.deepEqual(reconstructed.participantIds, ["self"]);
  assert.equal(reconstructed.paidBy, "self");
  assert.equal(reconstructed.linkedItemId, undefined);
  assert.equal(reconstructed.itemPaidInFull, undefined);
  assert.equal(reconstructed.version,2);
});
test("personal duplicates are compared with the supplied private ledger; shared totals remain isolated", () => {
  const e = {...sample, participantIds:["self"],linkedItemId:undefined,itemPaidInFull:false};
  assert.equal(possibleDuplicateExpenses({...e,id:"b"},[e]).length, 1);
  const travellers=[{id:"self",displayName:"Self",color:"#ffffff"},{id:"friend",displayName:"Friend",color:"#ffffff"}];
  const shared={...sample,amount:1200};
  assert.equal(expenseSummary([shared],travellers).totals.JPY,1200);
  assert.equal(expenseSummary([e],travellers).totals.JPY,9800);
});
