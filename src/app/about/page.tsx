import { current, previous } from "@/lib/calculations/benefitPolicy.mjs";
import type { Metadata } from "next";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Disclaimer from "@/components/ui/Disclaimer";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "소개",
  description:
    "퇴사계산기가 어떤 서비스인지, 퇴직금·실업급여·주휴수당 계산을 어떤 기준과 정보 출처로 제공하는지, 정보를 어떻게 최신 상태로 관리하는지 안내합니다.",
  alternates: { canonical: "/about" },
};

type SourceLink = {
  label: string;
  description: string;
  href: string;
};

const SOURCES: SourceLink[] = [
  {
    label: "고용노동부",
    description: "퇴직금·근로기준·임금체불 등 노동정책 주무 부처",
    href: "https://www.moel.go.kr",
  },
  {
    label: "고용보험 (근로복지공단·고용센터)",
    description: "실업급여(구직급여) 수급 요건과 신청 절차 안내",
    href: "https://www.ei.go.kr",
  },
  {
    label: "국가법령정보센터",
    description: "근로기준법·근로자퇴직급여보장법·고용보험법 원문 확인",
    href: "https://www.law.go.kr",
  },
  {
    label: "최저임금위원회",
    description: "연도별 최저임금 고시 및 심의 자료",
    href: "https://www.minimumwage.go.kr",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-12">
      <p className="text-sm font-bold text-primary">소개</p>
      <h1 className="mt-2 text-2xl text-text sm:text-3xl">
        {SITE_NAME}는 어떤 서비스인가요?
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-sub">
        {SITE_NAME}는 퇴사를 앞두고 있거나 이미 퇴사한 분들이 퇴직금, 실업급여,
        주휴수당을 스스로 확인할 수 있도록 돕는 비회원 계산기 서비스입니다.
        회원가입이나 로그인 없이 누구나 바로 이용할 수 있고, 계산기에 입력한 정보는
        서버로 전송되지 않고 이용자의 브라우저에만 저장됩니다.
      </p>

      <section className="mt-12">
        <h2 className="text-xl text-text">이 서비스를 만든 이유</h2>
        <div className="mt-4 flex flex-col gap-4 text-sm leading-relaxed text-text">
          <p>
            퇴사 과정에서 받아야 할 돈과 챙겨야 할 권리는 생각보다 복잡합니다.
            퇴직금은 평균임금을 어떻게 계산하는지에 따라 금액이 달라지고,
            실업급여는 피보험단위기간과 이직 사유 등을 함께 따져야
            하며, 주휴수당은 4주 평균 소정근로시간과 해당 주 개근 여부를 함께
            이해해야 합니다.
          </p>
          <p>
            이런 계산을 매번 검색해 가며 직접 하기는 번거롭습니다.{" "}
            {SITE_NAME}는 필요한 값만 입력하면 예상 금액과 조건 충족 여부를
            바로 확인할 수 있도록 만들어, 퇴사 전후에 무엇을 챙겨야 하는지
            빠르게 감을 잡을 수 있게 돕는 것을 목표로 합니다.
          </p>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl text-text">계산은 어떤 기준으로 하나요?</h2>
        <div className="mt-4 flex flex-col gap-4 text-sm leading-relaxed text-text">
          <p>
            모든 계산기는 관련 법령과 공식 고시 수치를 기준으로 만들어졌습니다.
            주요 근거는 다음과 같습니다.
          </p>
          <ul className="flex flex-col gap-2.5">
            {[
              "퇴직금: 근로자퇴직급여보장법에 따른 '1일 평균임금 × 30일 × (재직일수 ÷ 365)' 공식을 사용하며, 산입 대상 연간 상여금·연차수당의 3/12을 평균임금에 반영합니다.",
              "실업급여: 고용보험법에 따른 '이직일 이전 18개월 중 피보험단위기간 180일 이상'과 비자발적 이직 요건을 기준으로 수급 가능성을 점검합니다.",
              "주휴수당: 4주간(근로기간이 짧으면 해당 기간) 평균 주 소정근로시간이 15시간 이상인지와 해당 주 개근 여부를 따로 봅니다. 금액은 주 40시간·5일제에 비례한 대상 주 근무시간 ÷ 5(최대 8시간) × 시급의 예시입니다.",
              "최저시급은 2026년 10,320원, 2027년 10,700원입니다. " + previous + " " + current,
            ].map((item) => (
              <li key={item} className="flex gap-2.5">
                <span
                  aria-hidden
                  className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl text-text">정보 출처</h2>
        <p className="mt-3 text-sm leading-relaxed text-sub">
          계산 기준과 정보글 내용은 아래 공식 기관의 자료를 참고해
          작성했습니다. 개별 사안의 정확한 판단이 필요하다면 아래 기관에서 직접
          확인하시길 권합니다.
        </p>
        <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
          {SOURCES.map((source) => (
            <a
              key={source.href}
              href={source.href}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="group flex flex-col gap-1 rounded-2xl border border-border bg-surface p-4 transition hover:border-primary"
            >
              <span className="text-sm font-bold text-text group-hover:text-primary">
                {source.label}
              </span>
              <span className="text-xs leading-relaxed text-sub">
                {source.description}
              </span>
            </a>
          ))}
        </div>
      </section>

      <section id="editorial" className="mt-12 scroll-mt-24">
        <h2 className="text-xl text-text">정보글 작성·검증 원칙</h2>
        <div className="mt-4 space-y-4 text-sm leading-relaxed text-text">
          <p>퇴사계산기 운영자가 콘텐츠를 관리합니다. 초안 작성과 코드 점검에 생성형 AI를 활용합니다. 개별 글에 별도 표시가 없다면 노무사나 세무사의 감수를 받은 자료가 아닙니다.</p>
          <p><strong>근거 확인</strong>　법령의 시행일과 부칙을 먼저 살피고, 정부 안내와 상담 사례는 해당 조건에 맞춰 참고합니다. 개별 상담의 결론은 다른 사업장에 그대로 적용되지 않을 수 있습니다.</p>
          <p><strong>계산 예시</strong>　시뮬레이션은 가상 입력값을 실제 계산 함수에 넣어 만듭니다. 표와 그래프는 같은 결과를 쓰고, 본문에 비교 조건과 제외 항목을 밝힙니다. 스스로 참여한 익명 응답은 전체 직장인을 대표하지 않습니다.</p>
          <p><strong>정정 절차</strong>　글 주소, 문제가 된 문장과 근거 자료를 보내주세요. 개인정보는 빼주세요. 원문과 적용 시점을 대조하고 계산 오류는 같은 입력으로 재현한 뒤 관련 글과 FAQ를 함께 수정합니다.</p>
          <h3 className="pt-2 text-base">주요 변경 이력</h3>
          <p>2027년 1월 1일 · 퇴직급여의 4주 평균 기준, 1년 계약 종료 시 연차, 사직 통고의 효력과 고용24 이용 안내를 정리했습니다. 정보글의 점검일은 편집 검토 날짜이며 법령 시행일과 다릅니다.</p>
        </div>
        <h2 className="mt-10 text-xl text-text">정보는 어떻게 관리하나요?</h2>
        <div className="mt-4 flex flex-col gap-4 text-sm leading-relaxed text-text">
          <p>
            최저임금, 구직급여 상·하한액 같은 정책 수치는 매년 바뀝니다.{" "}
            {SITE_NAME}는 관련 고시가 발표되면 계산기와 정보글의 수치를 최신
            연도 기준으로 갱신하고 있습니다. 다만 개정 직후에는 반영이 다소
            늦어질 수 있으니, 중요한 판단이 필요할 때는 공식 채널에서 한 번 더
            확인해주세요.
          </p>
          <p>
            계산 결과나 정보 내용에 오류가 있다고 생각되면 언제든 알려주세요.
            검토 후 빠르게 반영하겠습니다. 문의는{" "}
            <Link href="/contact" className="font-bold text-primary hover:underline">
              문의 페이지
            </Link>
            에서 확인하실 수 있습니다.
          </p>
        </div>
      </section>

      <Card className="mt-12 p-6">
        <h2 className="text-base text-text">한눈에 보기</h2>
        <dl className="mt-4 flex flex-col gap-3 text-sm">
          <div className="flex gap-3">
            <dt className="w-24 flex-shrink-0 font-bold text-sub">서비스명</dt>
            <dd className="text-text">{SITE_NAME}</dd>
          </div>
          <div className="flex gap-3">
            <dt className="w-24 flex-shrink-0 font-bold text-sub">제공 기능</dt>
            <dd className="text-text">
              퇴직금 계산, 실업급여 조건 체크, 주휴수당 계산, 통합 결과 정리, 퇴사일·이직 조건 비교, 익명 통계와 투표
            </dd>
          </div>
          <div className="flex gap-3">
            <dt className="w-24 flex-shrink-0 font-bold text-sub">이용 방식</dt>
            <dd className="text-text">회원가입 없이 무료 · 계산 결과는 브라우저에 저장하고, 자발적으로 제출한 설문과 투표는 서버에서 집계합니다.</dd>
          </div>
          <div className="flex gap-3">
            <dt className="w-24 flex-shrink-0 font-bold text-sub">문의</dt>
            <dd className="text-text">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-primary hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </dd>
          </div>
        </dl>
      </Card>

      <div className="mt-12">
        <Disclaimer />
      </div>
    </div>
  );
}
