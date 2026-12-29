"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import { reverseIncludedWage } from "@/lib/calculations/holidayPay";
import { formatWon } from "@/lib/format";

function amount(value: number) {
  return value.toLocaleString("ko-KR", { maximumFractionDigits: 2 }) + "원";
}

export default function IncludedWageCalculator() {
  const [input, setInput] = useState("12600");
  const result = reverseIncludedWage(Number(input));

  return (
    <Card className="mt-6 space-y-4 p-5 sm:p-6">
      <h2 className="text-lg text-text">주휴수당을 빼면 내 시급은?</h2>
      <p className="text-sm leading-relaxed text-sub">
        주 5일, 하루 8시간을 개근해 주휴 8시간분만 포함된 경우예요.
        공고에 적힌 시급을 입력하면 바로 비교할 수 있어요.
      </p>
      <label className="block text-xs font-bold text-sub">
        주휴수당 포함 시급
        <span className="mt-1 flex items-center gap-1 rounded-lg border border-border px-3 py-2.5 focus-within:border-primary">
          <input className="min-w-0 flex-1 text-sm text-text outline-none" inputMode="numeric"
            placeholder="예: 12,600" value={input}
            onChange={e => setInput(e.target.value.replace(/,/g, "").trim())} />
          원
        </span>
      </label>
      <div aria-live="polite" className="space-y-3">
        {result && /^\d+$/.test(input) ? (
          <>
            <div className="rounded-xl bg-neutral-bg/50 p-4">
              <p className="text-xs font-bold text-sub">역산한 기본 시급</p>
              <p className="mt-1 text-2xl font-extrabold text-primary">{amount(result.base)}</p>
              <p className="mt-1 text-xs text-sub">{formatWon(Number(input))} ÷ 1.2 · 시간당 주휴수당 {amount(Number(input) - result.base)}</p>
            </div>
            {result.comparisons.map(({ year, minimum, includedMinimum, difference }) => (
              <div key={year} className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 text-sm">
                <div>
                  <p className="font-bold text-text">{year}년 최저시급 {formatWon(minimum)}</p>
                  <p className="mt-1 text-xs text-sub">주휴 포함 기준 {formatWon(includedMinimum)}</p>
                </div>
                <strong className={difference < 0 ? "text-danger" : "text-primary"}>
                  {difference === 0 ? "최저시급과 같아요" : amount(Math.abs(difference)) + (difference < 0 ? " 부족" : " 높음")}
                </strong>
              </div>
            ))}
          </>
        ) : <p className="text-sm text-sub">포함 시급을 1원 이상의 정수로 입력해주세요.</p>}
      </div>
      <p className="text-xs leading-relaxed text-sub">
        기본 시급은 포함 시급 × 40 ÷ 48로 계산해요. 다른 수당이 포함됐거나 근무 조건이 다르면 결과가 달라져요.
        최저임금 위반 여부는 근로계약서와 급여명세서를 함께 확인하세요.
      </p>
    </Card>
  );
}
