import type { Metadata } from "next";
import Link from "next/link";
import Card from "@/components/ui/Card";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "문의",
  description:
    "퇴사계산기 이용 중 궁금한 점, 계산 오류 제보, 개선 제안 등을 보내실 수 있는 문의 안내 페이지입니다.",
  alternates: { canonical: "/contact" },
};

const TOPICS: { title: string; description: string }[] = [
  {
    title: "계산 결과 오류 제보",
    description:
      "계산 결과가 실제와 다르거나 잘못된 것 같다면, 어떤 계산기에서 어떤 값을 입력했을 때 문제가 있었는지 함께 알려주시면 확인이 빠릅니다.",
  },
  {
    title: "정보글 내용 관련 문의",
    description:
      "정보글의 설명이 최신 법령·정책과 다르거나 보완이 필요한 부분이 있다면 알려주세요. 검토 후 반영하겠습니다.",
  },
  {
    title: "기능 제안 및 기타 의견",
    description:
      "추가로 있었으면 하는 계산기나 개선 아이디어, 이용 중 불편했던 점 등 어떤 의견이든 환영합니다.",
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-12">
      <p className="text-sm font-bold text-primary">문의</p>
      <h1 className="mt-2 text-2xl text-text sm:text-3xl">
        무엇이든 편하게 문의해주세요
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-sub">
        {SITE_NAME} 이용 중 궁금한 점이나 개선 의견이 있다면 아래 이메일로
        보내주세요. 운영자가 직접 확인하고 답변드립니다.
      </p>

      <Card className="mt-8 p-6">
        <h2 className="text-base text-text">이메일</h2>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="mt-2 inline-block text-lg font-bold text-primary hover:underline"
        >
          {CONTACT_EMAIL}
        </a>
        <p className="mt-3 text-sm leading-relaxed text-sub">
          문의 내용에 따라 확인과 답변에 며칠 정도 걸릴 수 있습니다. 계산 오류
          제보는 재현에 필요한 정보를 함께 적어주시면 더 빠르게 확인할 수
          있습니다.
        </p>
      </Card>

      <section className="mt-10">
        <h2 className="text-xl text-text">이런 내용을 보내주세요</h2>
        <div className="mt-4 flex flex-col gap-3">
          {TOPICS.map((topic) => (
            <Card key={topic.title} className="p-5">
              <h3 className="text-base font-bold text-text">{topic.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-sub">
                {topic.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-border bg-neutral-bg/40 p-5">
        <h2 className="text-base text-text">문의 전에 확인해보세요</h2>
        <p className="mt-2 text-sm leading-relaxed text-sub">
          이용 방법이나 데이터 처리 방식에 대한 궁금증은{" "}
          <Link href="/faq" className="font-bold text-primary hover:underline">
            자주 묻는 질문
          </Link>
          과{" "}
          <Link href="/guide" className="font-bold text-primary hover:underline">
            이용 가이드
          </Link>
          에서 먼저 답을 찾으실 수 있습니다. 개별 사안의 법적 판단이 필요한
          경우에는 고용노동부 상담센터(국번없이 1350)나 노무사·변호사 등
          전문가 상담을 이용하시는 것이 정확합니다.
        </p>
      </section>
    </div>
  );
}
