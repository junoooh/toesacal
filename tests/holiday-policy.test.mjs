import assert from "node:assert/strict";
import test from "node:test";
import { calculateHolidayPay, koreaYear } from "../src/lib/calculations/holidayPay.ts";

const calc = (options) => calculateHolidayPay({
  dailyHours: [4, 4, 4, 4, 4, 0, 0], hourlyWage: 10700,
  hadAbsence: "no", absenceDays: 0, workType: "partTime",
  wageIncludesHolidayPay: "no", ...options,
});

test("Korean midnight changes the wage year", () => {
  assert.equal(koreaYear(new Date("2026-12-31T14:59:59Z")), 2026);
  assert.equal(koreaYear(new Date("2026-12-31T15:00:00Z")), 2027);
});

for (const [payYear, hourlyWage, warn] of [
  [2026, 10500, false], [2027, 10500, true],
  [2027, 10699, true], [2027, 10700, false],
]) {
  test(payYear + " wage " + hourlyWage, () => {
    const result = calc({ payYear, hourlyWage });
    assert.equal(result.belowMinimumWage, warn);
    assert.equal(result.notes.some(n => n.includes("미달 여부")), warn);
  });
}

test("eligibility average is separate from the target week estimate", () => {
  const yes = calc({ scheduledWeeks: [10, 20, 10, 20] });
  assert.equal(yes.averageScheduledHours, 15);
  assert.equal(yes.status, "success");
  assert.equal(yes.weeklyHolidayPay, 42800);
  const no = calc({ scheduledWeeks: [10, 20, 10, 19] });
  assert.equal(no.averageScheduledHours, 14.75);
  assert.equal(no.status, "danger");
  assert.equal(no.weeklyHolidayPay, 0);
});

test("incomplete history, shorter contract and attendance", () => {
  assert.equal(calc({ scheduledWeeks: [20] }).label, "추가 확인 필요");
  assert.equal(calc({ scheduledWeeks: [10, 20], periodWeeks: 2 }).status, "success");
  assert.equal(calc({ hadAbsence: "yes", absenceDays: 1 }).weeklyHolidayPay, 0);
  assert.equal(calc({ hadAbsence: "unknown" }).label, "추가 확인 필요");
});
