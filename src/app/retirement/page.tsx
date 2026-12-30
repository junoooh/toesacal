import type { Metadata } from "next";
import Link from "next/link";
import AdSlot from "@/components/ui/AdSlot";
import RetirementCalculator from "@/components/calculators/RetirementCalculator";
import CalculatorGuide from "@/components/content/CalculatorGuide";
import Disclaimer from "@/components/ui/Disclaimer";
import { RETIREMENT_GUIDE } from "./guide-content";

export const metadata: Metadata = {
  title: "퇴직금 계산기",
  description:
    "입사일과 퇴사일, 최근 급여를 입력해 예상 퇴직금을 바로 계산해보세요. 퇴직금 계산식(1일 평균임금 × 30일 × 재직일수/365)과 지급 조건, 자주 묻는 질문까지 정리했습니다.",
  alternates: { canonical: "/retirement" },
};

export default function RetirementPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <p className="text-sm font-bold text-primary">퇴직금 계산기</p>
      <h1 className="mt-2 text-2xl text-text sm:text-3xl">
        예상 퇴직금을 확인해보세요
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-sub">
        입사일·퇴사일과 급여 정보를 입력하면 예상 퇴직금을 바로 계산해드려요.
        회원가입 없이 비회원으로 이용할 수 있습니다.
      </p>

      <Link className="mt-5 inline-block text-sm font-bold text-primary" href="/retirement/calendar">
        언제 퇴사하면 유리할까요? 퇴사일별 수령액 비교하기 →
      </Link>
      <div className="mt-8">
        <RetirementCalculator />
      </div>

      <CalculatorGuide
        sections={RETIREMENT_GUIDE.sections}
        faqs={RETIREMENT_GUIDE.faqs}
        relatedCategories={["retirement", "resignation-checklist"]}
      />

      <div className="mt-14">
        <Disclaimer />
      </div>

      <aside aria-label="광고" className="mt-12 border-t border-border pt-8">
        <p className="mb-3 text-center text-xs text-sub">광고</p>
        <AdSlot className="-mx-5 min-h-[250px] sm:mx-0" />
      </aside>
    </div>
  );
}
