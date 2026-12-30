export type Scenario = {
  hire: string;
  reference: string;
  daily: number;
  leave: number;
  bonus: number;
  bonusDate: string;
};

export function shiftMonth(month: string, offset: number) {
  const date = new Date(month + "-01");
  date.setUTCMonth(date.getUTCMonth() + offset);
  return date.toISOString().slice(0, 7);
}

export function estimate(s: Scenario, date: string) {
  const days = (Date.parse(date) - Date.parse(s.hire)) / 86400000;
  if (!(days > 0)) return null;
  const anniversary = String(Number(s.hire.slice(0, 4)) + 1) + s.hire.slice(4);
  const severance = date >= anniversary ? Math.round(s.daily * 30 * days / 365) : 0;
  // 퇴사일 전날까지 재직하므로 지급 기준일 당일 퇴사는 제외합니다.
  const bonus = s.bonusDate && date > s.bonusDate && s.bonusDate >= s.hire ? s.bonus : 0;
  return { date, days, severance, bonus, total: severance + s.leave + bonus };
}

export function calendar(s: Scenario, month: string) {
  const start = new Date(month + "-01");
  const count = (Date.parse(shiftMonth(month, 1) + "-01") - start.getTime()) / 86400000;
  const days = Array.from({ length: count }, (_, i) =>
    estimate(s, month + "-" + String(i + 1).padStart(2, "0")));
  const best = days.reduce((top, day) =>
    day && (!top || day.total > top.total) ? day : top, null);
  return { days, best, offset: start.getUTCDay() };
}
