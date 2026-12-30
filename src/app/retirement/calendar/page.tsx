import Link from "next/link";
import Calendar from "./Calendar";

export const metadata = {
  title: "퇴사일별 예상 수령액 비교",
  alternates: { canonical: "/retirement/calendar" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-5">
      <Link href="/retirement" className="text-sm font-bold text-primary">← 퇴직금 계산기</Link>
      <h1 className="mt-3 text-2xl text-text sm:text-3xl">언제 퇴사하면 가장 유리할까요?</h1>
      <p className="mt-3 mb-6 text-sm leading-relaxed text-sub">
        희망 퇴사일과 다른 날짜의 퇴직금·연차수당·상여금을 비교해 보세요.
        퇴사일은 마지막 근무일 다음 날이에요.
      </p>
      <Calendar />
      <div className="mt-6 space-y-2 text-xs leading-relaxed text-sub">
        <h2 className="text-base text-text">계산 기준과 한계</h2>
        <p>계속근로 1년 이상이고 4주 평균 주 소정근로시간이 15시간 이상인 경우를 가정해요.
          입사 1주년 전에는 퇴직금 0원으로, 이후에는 1일 기준임금 × 30 × 재직일수 ÷ 365로 계산해요.</p>
        <p>입력한 임금과 연차수당은 모든 날짜에 동일하게 적용해요. 날짜별 평균임금 변동, 추가 연차 발생, 마지막 월급, 세금, 퇴직연금 DC형은 반영하지 않아요. 실제 지급 조건은 회사에 확인하세요.</p>
        <a className="inline-block underline" href="https://1350.moel.go.kr/home/hp/retirementpaycal/retirementpaycal.jsp">고용노동부 퇴직금 계산 기준 확인하기</a>
      </div>
    </div>
  );
}
