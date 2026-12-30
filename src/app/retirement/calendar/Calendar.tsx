"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { formatWon } from "@/lib/format";
import { calendar, estimate, shiftMonth, type Scenario } from "@/lib/calculations/resignationCalendar";

const sample: Scenario = {
  hire: "2026-03-15", reference: "2027-03-10", daily: 100000,
  leave: 200000, bonus: 500000, bonusDate: "2027-03-20",
};
const field = "mt-1 block w-full min-w-0 rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text";
const delta = (n: number) => (n > 0 ? "+" : "") + formatWon(n);
const compact = (n: number) => Math.abs(n) >= 10000
  ? (n / 10000).toLocaleString("ko-KR", { maximumFractionDigits: 1 }) + "만"
  : n.toLocaleString("ko-KR");
const short = (d: string) => d.slice(5).replace("-", "/");

export default function Calendar() {
  const [scenario, setScenario] = useState(sample);
  const [example, setExample] = useState(true);
  const [month, setMonth] = useState(sample.reference.slice(0, 7));
  const [selected, setSelected] = useState(sample.reference);
  const [error, setError] = useState("");
  const { days, best, offset } = calendar(scenario, month);
  const base = estimate(scenario, scenario.reference)!;
  const current = estimate(scenario, selected)!;
  const ties = days.filter(d => d?.total === best?.total).length;
  const diff = current.total - base.total;

  function move(next: string) {
    const top = calendar(scenario, next).best;
    if (!top) return;
    setMonth(next);
    setSelected(top.date);
  }

  return (
    <div className="space-y-5">
      <Card className="p-5 sm:p-6">
        <form className="space-y-4" onSubmit={e => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          const next = {
            hire: String(data.get("hire")), reference: String(data.get("reference")),
            daily: Number(data.get("daily")), leave: Number(data.get("leave")),
            bonus: Number(data.get("bonus")), bonusDate: String(data.get("bonusDate")),
          };
          if (next.reference <= next.hire) return setError("퇴사일은 입사일 이후로 선택하세요.");
          if (next.bonus && (!next.bonusDate || next.bonusDate < next.hire))
            return setError("상여금이 있다면 입사일 이후의 재직 기준일을 입력하세요.");
          setScenario(next);
          setExample(false);
          setMonth(next.reference.slice(0, 7));
          setSelected(next.reference);
          setError("");
        }}>
          <div className="grid gap-4 text-xs font-bold text-sub sm:grid-cols-2">
            <label>입사일<input className={field} type="date" name="hire" min="1900-01-01" max="2100-12-30" required /></label>
            <label>희망 퇴사일<input className={field} type="date" name="reference" min="1900-01-02" max="2100-12-31" required /></label>
            <label>1일 기준임금 (원)<input className={field} type="number" name="daily" min="1" max="100000000" placeholder="예: 100000" required />
              <span className="mt-1 block font-normal">1일 평균임금과 1일 통상임금 중 큰 금액</span>
            </label>
            <label>퇴사 시 받을 연차수당 (원, 선택)<input className={field} type="number" name="leave" min="0" max="10000000000" placeholder="0" /></label>
            <label>예정 상여금 (원, 선택)<input className={field} type="number" name="bonus" min="0" max="10000000000" placeholder="0" /></label>
            <label>상여금 재직 기준일 (선택)<input className={field} type="date" name="bonusDate" min="1900-01-01" max="2100-12-31" />
              <span className="mt-1 block font-normal">이날까지 재직해야 받는 금액만 입력하세요.</span>
            </label>
          </div>
          {error && <p role="alert" className="text-sm text-danger">{error}</p>}
          <Button type="submit" className="w-full">퇴사일별 수령액 비교하기</Button>
        </form>
      </Card>
      <Card className="space-y-4 p-3 sm:p-6">
        <p className="text-xs font-bold text-primary">{example ? "예시 달력 · 내 조건을 입력하고 비교하기를 눌러주세요" : "내 조건으로 비교 · 세전 예상액"}</p>
        <p className="text-xs leading-relaxed text-sub">입사 {scenario.hire} · 1일 {formatWon(scenario.daily)} · 연차수당 {formatWon(scenario.leave)}
          {scenario.bonus > 0 && " · " + scenario.bonusDate + "까지 재직 시 상여금 " + formatWon(scenario.bonus)}</p>
        <div className="flex items-center justify-between">
          <button aria-label="이전 달" className="px-3 py-2 disabled:opacity-30" disabled={month <= "1900-01" || month + "-01" <= scenario.hire || !calendar(scenario, shiftMonth(month,-1)).best} onClick={() => move(shiftMonth(month,-1))}>←</button>
          <h2 className="text-lg">{month.slice(0,4)}년 {Number(month.slice(5))}월</h2>
          <button aria-label="다음 달" className="px-3 py-2 disabled:opacity-30" disabled={month >= "2100-12"} onClick={() => move(shiftMonth(month,1))}>→</button>
        </div>
        {best && <button className="w-full rounded-xl bg-primary/10 p-3 text-left text-sm font-bold text-primary" onClick={() => setSelected(best.date)}>
          {ties > 1 ? "이달 최고액 첫날 " : "이달 최고액 "} {short(best.date)} · {formatWon(best.total)}
          <span className="mt-1 block text-xs font-normal">희망일 대비 {delta(best.total - base.total)}{ties > 1 && " · 같은 금액 " + ties + "일"}</span>
        </button>}
        <button className="text-left text-xs font-bold text-sub underline" onClick={() => {setMonth(base.date.slice(0,7));setSelected(base.date);}}>
          희망일 {base.date} · {formatWon(base.total)}로 돌아가기
        </button>
        <div className="grid grid-cols-7 gap-0.5 text-center text-xs sm:gap-1">
          {"일월화수목금토".split("").map(w => <span key={w} className="pb-2 text-sub">{w}</span>)}
          {days.map((day,i) => {
            const active = day?.date === selected;
            const gap = day ? day.total - base.total : 0;
            return <button key={i} disabled={!day} style={i === 0 ? { gridColumnStart: offset + 1 } : undefined}
              aria-pressed={active} aria-label={day ? day.date + " " + formatWon(day.total) + " 희망일 대비 " + delta(gap) : "선택 불가"}
              onClick={() => day && setSelected(day.date)}
              className={"min-w-0 rounded-lg py-2 disabled:opacity-30 " + (active ? "bg-primary text-white" : day && day.total === best?.total ? "bg-primary/10 text-primary" : "bg-neutral-bg/50 text-text")}>
              <span className="block font-bold">{i+1}{day?.date === base.date && "•"}</span>
              {day && <span className="block break-words text-[10px] leading-4 sm:text-xs">{compact(day.total)}<br/>
                <span className={active ? "" : gap < 0 ? "text-danger" : "text-primary"}>{gap === 0 ? "동일" : (gap > 0 ? "+" : "") + compact(gap)}</span>
              </span>}
            </button>;
          })}
        </div>
        <p className="text-xs text-sub">• 희망일 · 위는 세전 예상액, 아래는 희망일 대비 차이예요. 만원 단위는 반올림하며 날짜를 누르면 원 단위로 보여요.</p>
        <div aria-live="polite" className="space-y-2 rounded-xl bg-neutral-bg/60 p-4 text-sm">
          <p>{selected} 퇴사 · 재직 {current.days}일</p>
          <p className="text-xl font-extrabold text-primary">{formatWon(current.total)}</p>
          <p className="font-bold">희망일 대비 {delta(diff)}</p>
          <p>퇴직금 {formatWon(current.severance)} · 연차수당 {formatWon(scenario.leave)} · 상여금 {formatWon(current.bonus)}</p>
          {!current.severance && <p className="text-xs text-sub">계속근로 1년 전이라 퇴직금을 제외했어요.</p>}
        </div>
      </Card>
    </div>
  );
}
