import { policySources } from "@/lib/calculations/benefitPolicy.mjs";
import type { Metadata } from "next";
import AdSlot from "@/components/ui/AdSlot";
import UnemploymentCalculator from "@/components/calculators/UnemploymentCalculator";
import CalculatorGuide from "@/components/content/CalculatorGuide";
import Disclaimer from "@/components/ui/Disclaimer";
import { UNEMPLOYMENT_GUIDE } from "./guide-content";

export const metadata: Metadata = {
  title: "실업급여 조건 체크",
  description:
    "근무 기간과 퇴사 사유를 정리하고 실업급여 신청 전 확인할 항목을 살펴보세요. 수급 조건(피보험단위기간 180일·비자발적 이직), 신청 서류, 자주 묻는 질문까지 정리했습니다.",
  alternates: { canonical: "/unemployment" },
};

export default function UnemploymentPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <p className="text-sm font-bold text-primary">실업급여 조건 체크</p>
      <h1 className="mt-2 text-2xl text-text sm:text-3xl">
        실업급여 신청 전 확인할 조건을 정리해보세요
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-sub">
        정확히 모르는 항목은 &ldquo;모르겠음&rdquo;을 선택해도 괜찮아요. 회원가입
        없이 비회원으로 바로 확인할 수 있습니다.
      </p>

      <div className="mt-8">
        <UnemploymentCalculator />
      </div>

      <CalculatorGuide
        sections={UNEMPLOYMENT_GUIDE.sections}
        faqs={UNEMPLOYMENT_GUIDE.faqs}
        relatedCategories={["unemployment", "recommended-resignation"]}
      />

      <p className="mt-6 text-sm text-sub">
        {policySources.map(({label,url}) => <a key={url} className="mb-2 block underline" href={url}>{label}</a>)}
        근거: <a href="https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1033136393" target="_blank" rel="noopener noreferrer" className="underline">고용보험법 제40조(구직급여의 수급 요건)</a> ·{" "}
        <a href="https://1350.moel.go.kr/rtmview.do?id=1000333483" target="_blank" rel="noopener noreferrer" className="underline">고용노동부 1350 통근 곤란 상담 사례</a>
      </p>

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
