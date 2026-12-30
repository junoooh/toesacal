import test from "node:test";
import assert from "node:assert/strict";
import { calendar, estimate, shiftMonth } from "../src/lib/calculations/resignationCalendar.ts";

const s = {hire:"2026-03-15", reference:"2027-03-10", daily:100000, leave:200000, bonus:500000, bonusDate:"2027-03-20"};
test("one year cliff and reference difference",()=>{
  assert.equal(estimate(s,s.hire),null);
  assert.equal(estimate(s,"2027-03-14").total,200000);
  assert.equal(estimate(s,"2027-03-15").total-estimate(s,s.reference).total,3000000);
});
test("bonus requires staying through the specified day",()=>{
  assert.equal(estimate(s,s.bonusDate).bonus,0);
  assert.equal(estimate(s,"2027-03-21").bonus,500000);
  assert.equal(calendar(s,"2027-03").best.total,3831507);
});
test("leap year and month navigation",()=>{
  assert.equal(shiftMonth("2027-12",1),"2028-01");
  assert.equal(calendar(s,"2028-02").days.length,29);
  assert.equal(calendar(s,"2027-03").offset,1);
  assert.equal(estimate({...s,hire:"2027-03-01"},"2028-02-29").severance,0);
  assert.equal(estimate({...s,hire:"2027-03-01"},"2028-03-01").severance,3008219);
});
test("earliest tied date excludes hire day",()=>{
  assert.equal(calendar(s,"2026-03").best.date,"2026-03-16");
  assert.equal(calendar(s,"2026-02").best,null);
});
