import test from "node:test";
import assert from "node:assert/strict";
import { splitAmounts, validateCustomSplit, calculateSplitExpression } from "../src/lib/customSplit";
import { expenseSummary } from "../src/lib/expenses";
import { initialTravellers } from "../src/data/travellers";
import type { Expense } from "../src/types";
const ids=initialTravellers.map(t=>t.id);
const base: Expense={id:"test",amount:9600,currency:"JPY",category:"food",description:"Example dinner",paidBy:ids[0],date:"2026-12-27",participantIds:ids};
test("exact custom amounts are compatible with existing weighted settlement",()=>{
  const s=validateCustomSplit(9600,"JPY",ids,{[ids[0]]:4200,[ids[1]]:3000,[ids[2]]:2400});
  assert.equal(s.valid,true);
  const record={...base,participantIds:s.participantIds,shares:s.shares};
  assert.deepEqual(splitAmounts(record),s.shares);
  const summary=expenseSummary([record],initialTravellers);
  assert.equal(summary.total,9600);
  assert.deepEqual(summary.balances.map(t=>t.owed),[4200,3000,2400]);
  assert.deepEqual(summary.settlements,[{from:ids[1],to:ids[0],amount:3000},{from:ids[2],to:ids[0],amount:2400}]);
  const converted=expenseSummary([record],initialTravellers,"CNY");
  assert.equal(Math.abs(Math.round(converted.balances.reduce((n,b)=>n+b.net,0)*100)),0);
});
test("zero amounts exclude non-participants, even if payer is excluded",()=>{
  const s=validateCustomSplit(9600,"JPY",ids,{[ids[0]]:0,[ids[1]]:5000,[ids[2]]:4600});
  assert.equal(s.valid,true);
  assert.deepEqual(s.participantIds,ids.slice(1));
  assert.deepEqual(s.shares,{[ids[1]]:5000,[ids[2]]:4600});
  assert.deepEqual(expenseSummary([{...base,participantIds:s.participantIds,shares:s.shares}],initialTravellers).balances.map(t=>t.net),[9600,-5000,-4600]);
});
test("exact cent validation rejects excess, missing, invalid, and fractional yen",()=>{
  assert.equal(validateCustomSplit(100.1,"CNY",ids,{[ids[0]]:33.33,[ids[1]]:33.33,[ids[2]]:33.44}).valid,true);
  assert.equal(validateCustomSplit(100,"JPY",ids,{[ids[0]]:40,[ids[1]]:59}).remaining,1);
  assert.equal(validateCustomSplit(100,"JPY",ids,{[ids[0]]:40,[ids[1]]:61}).remaining,-1);
  assert.equal(validateCustomSplit(100,"JPY",ids,{[ids[0]]:40.5,[ids[1]]:59.5}).valid,false);
  assert.equal(validateCustomSplit(100,"JPY",ids,{[ids[0]]:-1,[ids[1]]:101}).valid,false);
});
test("equal mode and historical weight allocation remain compatible",()=>{
  assert.deepEqual(Object.values(splitAmounts({...base,amount:100})),[34,33,33]);
  assert.deepEqual(Object.values(splitAmounts({...base,amount:100,participantIds:ids.slice(1),shares:{[ids[1]]:1,[ids[2]]:3}})),[25,75]);
});
test("four operators, precedence, rounding and zero",()=>{
  assert.equal(calculateSplitExpression("1200 + 1500 × 2","JPY"),4200);
  assert.equal(calculateSplitExpression("100−10÷2","JPY"),95);
  assert.equal(calculateSplitExpression("10÷3","JPY"),3);
  assert.equal(calculateSplitExpression("10÷3","NZD"),3.33);
  assert.equal(calculateSplitExpression(".1+.2","CNY"),0.3);
  assert.equal(calculateSplitExpression("20−20","JPY"),0);
});
test("reject malformed, negative, infinite or executable expressions",()=>{
  for(const input of ["1+","1÷0","1−2","1.2.3","1++2","alert(1)","1e3","1000000001",""]) assert.equal(calculateSplitExpression(input,"JPY"),null,input);
});
