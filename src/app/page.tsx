import Link from "next/link";
import Image from "next/image";
import { studies } from "@/lib/mock/simulations";
import Directory from "./career/Directory";
import HeroSection from "@/components/home/HeroSection";
import FeatureCard from "@/components/home/FeatureCard";
import IntroSection from "@/components/home/IntroSection";
import WhatYouCanDo from "@/components/home/WhatYouCanDo";
import SiteJsonLd from "@/components/seo/SiteJsonLd";
import AdSlot from "@/components/ui/AdSlot";
import Disclaimer from "@/components/ui/Disclaimer";
import {
  CalculatorIcon,
  ShieldCheckIcon,
  ClockIcon,
} from "@/components/ui/icons";

const FEATURES = [
  {
    icon: <CalculatorIcon />,
    title: "퇴직금 계산기",
    description:
      "입사일·퇴사일과 최근 급여를 입력하면 예상 퇴직금을 바로 계산해드려요.",
    href: "/retirement",
  },
  {
    icon: <ShieldCheckIcon />,
    title: "실업급여 조건 체크",
    description:
      "근무 기간과 퇴사 사유를 정리하고 실업급여 신청 전 확인할 항목을 살펴보세요.",
    href: "/unemployment",
  },
  {
    icon: <ClockIcon />,
    title: "주휴수당 계산기",
    description:
      "시급, 근무시간, 근무일수를 입력하면 이번 주 주휴수당을 계산해드려요.",
    href: "/holiday-pay",
  },
];

export default function Home() {
  return (
    <>
      <SiteJsonLd />
      <HeroSection />

      <section id="features" className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-5 sm:grid-cols-3">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.href} {...feature} />
          ))}
        </div>
        <section aria-labelledby="study-title" className="mt-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 id="study-title" className="text-xl text-text">계산기로 비교한 시뮬레이션</h2>
            <Link href="/articles#simulation" className="text-sm font-bold text-primary hover:underline">
              분석글 {studies.length}편 모두 보기 →
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["raise-and-commute", "이직 · 출퇴근"],
              ["anniversary", "퇴사일 · 퇴직금"],
              ["fifteen-hours", "근무시간 · 주휴수당"],
            ].map(([slug, label]) => {
              const study = studies.find(item => item.slug === slug)!;
              return (
                <Link key={slug} href={`/articles/simulation/${slug}`}
                  className="rounded-2xl border border-border bg-surface p-5 shadow-sm transition-colors hover:border-primary">
                  <span className="text-xs font-bold text-primary">{label}</span>
                  <h3 className="mt-2 break-keep text-base leading-relaxed text-text">{study.title}</h3>
                </Link>
              );
            })}
          </div>
        </section>
        <Directory />
        <Link href="/play" className="mt-5 flex items-center justify-between gap-3 overflow-hidden rounded-2xl bg-[#e6e2ff] px-6 py-3 text-[#302957] hover:bg-[#ddd7ff]">
          <div><span className="text-xs font-bold">직장인 놀이터</span><h2 className="my-1 text-xl">회사에서 나는 어떤 동물일까?</h2><span className="text-sm">1분 유형 테스트 시작하기 →</span></div>
          <Image src="/play/panda.webp" unoptimized width={106} height={106} className="w-20 sm:w-28" alt=""/>
        </Link>
        <a href="/stats" className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-5 shadow-sm hover:border-primary">
          <span><strong className="text-primary">익명 퇴사 설문·통계</strong>
            <span className="mt-1 block text-sm text-text">퇴사 후 생활비와 재취업 경험을 5문항으로 나눠주세요. 설문에 참여하지 않아도 공개된 결과를 볼 수 있어요.</span>
          </span><span aria-hidden="true" className="text-primary">→</span>
        </a>
      </section>

      <div className="mx-auto max-w-6xl px-5">
        <AdSlot />
      </div>

      <IntroSection />

      <WhatYouCanDo />

      <div className="mx-auto max-w-6xl px-5 pb-16">
        <Disclaimer />
      </div>
    </>
  );
}
