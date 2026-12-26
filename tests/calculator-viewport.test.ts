import test from "node:test";
import assert from "node:assert/strict";
import { calculatorScrollDelta } from "../src/lib/calculatorViewport";
test("keep all split rows visible when there is room above the calculator",()=>{
  assert.equal(calculatorScrollDelta({top:610,bottom:654},{top:550,bottom:700},80,480),220);
});
test("if the group does not fit, reveal just the active field",()=>{
  assert.equal(calculatorScrollDelta({top:630,bottom:675},{top:250,bottom:700},100,480),195);
});
test("do not shift a field already visible",()=>{
  assert.equal(calculatorScrollDelta({top:160,bottom:204},{top:135,bottom:250},80,480),0);
});
test("reveal top of field that is scrolled off the visible area",()=>{
  assert.equal(calculatorScrollDelta({top:25,bottom:69},{top:20,bottom:80},100,480),-80);
});
