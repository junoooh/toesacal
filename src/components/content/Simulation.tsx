import Link from "next/link";
import type { Study } from "@/lib/mock/simulations";

const won = (x: number) => Math.round(x).toLocaleString("ko-KR") + "원";
export default function Simulation({ study: s }: { study: Study }) {
  const max = Math.max(...s.rows.map((r) => r[2]));
  const source =
    s.link === "/holiday-pay"
      ? [
          "근로기준법 제18조",
          "https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1029727865",
        ]
      : s.link === "/retirement/calendar"
        ? [
            "고용노동부 퇴직금 계산기",
            "https://1350.moel.go.kr/home/hp/retirementpaycal/retirementpaycal.jsp",
          ]
        : null;
  return (
    <section className="my-2 overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="p-4 sm:p-6">
        <h2 className="text-lg">{s.columns[2]} 비교</h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">
          퇴사계산기로 계산한 가상 사례예요. 금액은 원 단위로 반올림했어요.
        </p>
        <figure className="mt-5 space-y-3">
          {s.rows.map(([key, , value]) => (
            <div key={key}>
              <div className="flex justify-between gap-2 text-sm tabular-nums">
                <span>{key}</span>
                <strong>{won(value)}</strong>
              </div>
              <div aria-hidden="true" className="mt-1 h-2.5 rounded-full bg-bg">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: (value / max) * 100 + "%" }}
                />
              </div>
            </div>
          ))}
          <figcaption className="text-xs text-slate-500">
            막대는 0원부터 시작하고 가장 큰 금액이 전체 너비예요.
          </figcaption>
        </figure>
      </div>
      <table className="w-full text-right text-xs tabular-nums sm:text-sm">
        <caption className="sr-only">{s.title} 조건별 계산 결과</caption>
        <thead className="bg-bg">
          <tr>
            {s.columns.map((c, i) => (
              <th
                scope="col"
                key={c}
                className={"px-2 py-3 sm:px-4 " + (!i ? "text-left" : "")}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {s.rows.map(([key, detail, value]) => (
            <tr key={key} className="border-b border-border">
              <th
                scope="row"
                className="px-2 py-3 text-left font-medium sm:px-4"
              >
                {key}
              </th>
              <td className="px-2 sm:px-4">{detail}</td>
              <td className="whitespace-nowrap px-2 font-bold sm:px-4">
                {won(value)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="p-4 sm:p-6">
        <h3>계산 기준</h3>
        <p className="mt-1 text-sm leading-relaxed">{s.method}</p>
        {source && (
          <a className="mt-2 block text-xs underline" href={source[1]}>
            {source[0]} ↗
          </a>
        )}
        <Link
          href={s.link}
          className="mt-4 block rounded-xl bg-primary px-3 py-3 text-center font-bold text-white hover:bg-primary-dark"
        >
          {s.link === "/holiday-pay"
            ? "주휴수당 계산하기"
            : s.link === "/retirement/calendar"
              ? "내 퇴사일 비교하기"
              : "내 이직 조건 비교하기"}{" "}
          →
        </Link>
      </div>
    </section>
  );
}
