import StudyScene, { SharedScene } from "./StudyScene";
import type { Study } from "@/lib/mock/simulations";

// 상세 비교표에서 요약할 두 행과 각 행의 추가 조건
const pairs: Record<string, [number, number, string, string, string, string]> = {
  "raise-and-commute": [0, 3, "현재 연봉", "제안 연봉", "3,600만원", "4,200만원"],
  "remote-days": [0, 2, "매일 출근", "주 2일 재택", "주 5일 통근", "주 3일 통근"],
  "bonus-risk": [0, 3, "고정 연봉", "성과급 50% 수령", "기본 4,500만원", "기본 4,100만원"],
  "benefit-budget": [0, 1, "연봉 3,800만원", "연봉 4,000만원", "식사·셔틀 제공", "식비·교통비 본인 부담"],
  anniversary: [1, 2, "3월 14일 퇴사", "3월 15일 퇴사", "입사 1주년 전날", "입사 1주년 당일"],
  "bonus-cutoff": [1, 2, "3월 20일 퇴사", "3월 21일 퇴사", "19일까지 재직", "20일까지 재직"],
  "ten-more-days": [0, 3, "1일 기준임금", "1일 기준임금", "8만원", "15만원"],
  "same-hourly-rate": [0, 2, "주휴수당 포함", "주휴수당 별도", "시급 13,200원", "시급 13,200원"],
  "fifteen-hours": [0, 1, "주 14시간", "주 15시간", "하루 2시간 48분", "하루 3시간"],
  "rotating-shifts": [0, 1, "4주 합계 59시간", "4주 합계 60시간", "둘째 주 19시간", "둘째 주 20시간"],
};

const won = (v: number) => Math.round(v).toLocaleString("ko-KR") + "원";

export default function StudyCard({ study }: { study: Study }) {
  const pair = pairs[study.slug];
  if (!pair) return null;
  const [a, b, left, right, first, second] = pair;
  const rows = [study.rows[a], study.rows[b]];
  const delta = Math.round(rows[1][2]) - Math.round(rows[0][2]);
  const shared = ["ten-more-days", "fifteen-hours", "rotating-shifts"].includes(study.slug);
  return (
    <figure className="mt-6 rounded-3xl border border-blue-100 bg-[#eef5ff] p-3 sm:p-5">
      <figcaption className="flex items-center justify-between gap-1 px-2 pb-3">
        <div>
          <p className="text-xs font-bold text-primary-dark">가상 사례 · {study.columns[2]} 비교</p>
          <p className="mt-1 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            {delta === 0 ? "시간당 보상 동일" : won(Math.abs(delta)) + (delta > 0 ? " 증가" : " 감소")}
          </p>
        </div>
      </figcaption>
      {shared && <SharedScene slug={study.slug}/> }
      <div className="grid grid-cols-2 gap-x-2 sm:gap-x-3">
        {rows.map(([label, detail, value], i) => (
          <div key={label} className="row-span-4 grid grid-rows-subgrid rounded-2xl bg-white px-2 py-4 text-center shadow-sm sm:px-4">
            <p className="break-keep text-sm font-bold text-slate-800">{i ? right : left}</p>
            <p className="mt-1 mb-3 break-keep text-sm font-bold text-primary-dark sm:text-lg">{i ? second : first}</p>
            <div className="mb-3 break-keep text-xs leading-5 text-slate-600">
              {!shared && <StudyScene slug={study.slug} second={i === 1} />}
              <div className="mt-1" />
              <p>{study.slug === "ten-more-days" ? "열흘 뒤 퇴직금" : study.columns[1]} {detail}</p>
            </div>
            <p className={`border-t border-slate-100 pt-3 text-base font-extrabold tracking-tight sm:text-xl ${i ? "text-primary-dark" : "text-slate-800"}`}><span className="block text-xs font-medium text-slate-600">{study.columns[2]}</span>{won(value)}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}
