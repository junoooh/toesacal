"use client";
import { useState } from "react";
import { compareJob, breakEven } from "./math.mjs";

const fields: [string, string, number, number, number][] = [
  ["세전 연봉", "만원", 1, 1000000, 1],
  ["하루 근무", "시간", 0.1, 24, 0.1],
  ["연간 근무", "일", 1, 366, 1],
  ["왕복 통근", "분", 0, 1440, 1],
  ["추가 성과급", "만원", 0, 1000000, 1],
  ["복지 환산액", "만원", 0, 1000000, 1],
  ["통근·식비 지출", "만원", 0, 1000000, 1],
  ["재택근무", "일", 0, 366, 1],
];
const sample = [
  [3600, 8, 240, 30, 0, 0, 0, 0],
  [4200, 9, 240, 120, 0, 0, 0, 0],
].map((row) => row.map(String));
const fmt = (n: number) => Math.round(n).toLocaleString("ko-KR");
const names = ["현재 회사", "이직할 회사"];
export default function Compare() {
  const [values, set] = useState(sample);
  const rows = values.map((row) => row.map(Number));
  const [a, b] = rows.map(compareJob);
  const invalid = rows.some(
    (row, r) =>
      row.some(
        (v, i) =>
          !values[r][i] ||
          v < fields[i][2] ||
          v > fields[i][3] ||
          Math.abs(v / fields[i][4] - Math.round(v / fields[i][4])) > 0.00001,
      ) ||
      row[7] > row[2] ||
      (row[7] < row[2] && row[1] + row[3] / 60 > 24),
  );
  const delta = b.hourly - a.hourly;
  const diff = (n: number) => (Math.round(n) > 0 ? "+" : "") + fmt(n);
  function inputs(start: number, end: number) {
    return fields.slice(start, end).map(([name, unit, min, max, step], j) => {
      const i = start + j;
      return (
        <div
          className="grid grid-cols-[1fr_1fr_1fr] items-center gap-2 py-1.5 text-sm sm:gap-4"
          key={name}
        >
          <div>
            {name}
            <span className="block text-xs text-slate-500">{unit}</span>
          </div>
          {values.map((row, r) => (
            <input
              key={r}
              type="number"
              required
              step={step}
              min={min}
              max={max}
              aria-label={names[r] + " " + name + " (" + unit + ")"}
              className="text-right"
              value={row[i]}
              onChange={(e) => {
                const next = values.map((v) => v.slice());
                next[r][i] = e.target.value;
                set(next);
              }}
            />
          ))}
        </div>
      );
    });
  }
  return (
    <div className="space-y-5">
      <div className="sheet">
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="note">예시 금액을 내 조건으로 바꿔보세요.</p>
          <button
            onClick={() => set(sample)}
            className="shrink-0 text-sm text-primary-dark"
          >
            예시로 복원
          </button>
        </div>
        <div className="grid grid-cols-3 text-center text-sm font-bold">
          <span />
          <span>{names[0]}</span>
          <span className="text-primary-dark">{names[1]}</span>
        </div>
        {inputs(0, 4)}
        <details className="mt-3 border-t border-border pt-4">
          <summary className="cursor-pointer font-bold">
            성과급·복지·지출·재택근무 반영
          </summary>
          <p className="note my-3">
            연간 합계로 입력하세요. 연봉에 포함된 항목은 빼고, 재택 일수는 연간
            근무일 안에서 입력해 주세요.
          </p>
          {inputs(4, 8)}
        </details>
      </div>
      <section
        aria-live="polite"
        className="rounded-3xl bg-[#123263] p-6 text-white sm:p-8"
      >
        {invalid ? (
          <p>
            입력값과 추가 조건을 확인해 주세요. 재택 일수는 근무일 이내, 근무와
            통근의 합은 하루 24시간 이내여야 해요.
          </p>
        ) : (
          <>
            <h2 className="text-xl sm:text-2xl">
              이직하면 시간당 보상이{" "}
              {Math.round(delta) === 0
                ? "같아요"
                : fmt(Math.abs(delta)) +
                  "원 " +
                  (delta > 0 ? "늘어요" : "줄어요")}
            </h2>
            <div className="my-6 space-y-4">
              {[a, b].map((job, i) => (
                <div key={i}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span>{names[i]}</span>
                    <strong>{fmt(job.hourly)}원</strong>
                  </div>
                  <div className="h-2 rounded-full bg-white/10">
                    <div
                      className={
                        "h-full rounded-full " +
                        (i ? "bg-[#69dfce]" : "bg-[#8cbaff]")
                      }
                      style={{
                        width:
                          (100 * Math.max(0, job.hourly)) /
                            Math.max(1, a.hourly, b.hourly) +
                          "%",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="grid gap-2 border-t border-white/20 pt-4 text-sm sm:grid-cols-2">
              <span>
                연간 보상 차이　{diff((b.value - a.value) / 10000)}만원
              </span>
              <span>연간 소요 시간 차이　{diff(b.time - a.time)}시간</span>
            </div>
            <p className="mt-4 text-sm text-blue-100">
              현재 시간당 보상 이상을 받기 위한 이직 연봉은{" "}
              <strong className="text-white">{fmt(breakEven(a, b))}만원</strong>
              부터예요.
            </p>
          </>
        )}
      </section>
      <p className="note">
        시간당 보상은 연봉에 추가 성과급과 복지를 더하고 지출을 뺀 금액을 연간
        근무·출퇴근 시간으로 나눈 값이에요. 재택일에는 통근 시간을 제외해요.
        세금과 공제는 반영하지 않으며, 입력값은 저장하지 않아요.
      </p>
    </div>
  );
}
