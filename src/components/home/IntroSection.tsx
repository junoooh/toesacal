import Link from "next/link";

const POINTS: { title: string; body: string }[] = [
  {
    title: "퇴사 전후에 꼭 필요한 계산을 한곳에서",
    body: "퇴직금은 얼마나 되는지, 실업급여는 받을 수 있는지, 이번 주 주휴수당은 얼마인지 — 흩어져 있던 계산을 한 사이트에서 순서대로 확인할 수 있어요. 통합 결과 페이지에서는 계산한 내용을 모아 퇴사 체크리스트와 함께 볼 수 있습니다.",
  },
  {
    title: "회원가입 없이, 정보는 저장하지 않고",
    body: "이용을 위해 이름·이메일·전화번호 같은 개인정보를 요구하지 않아요. 계산기에 입력한 값은 서버로 전송되지 않고 이용자 브라우저에만 저장되며, 브라우저 데이터를 지우면 함께 사라집니다.",
  },
  {
    title: "법령과 공식 수치에 기반한 계산",
    body: "근로기준법·근로자퇴직급여보장법·고용보험법과 매년 고시되는 최저임금·구직급여 상하한액을 반영해 계산합니다. 계산 기준과 정보 출처는 소개 페이지에서 확인할 수 있어요.",
  },
];

export default function IntroSection() {
  return (
    <section className="bg-neutral-bg/40">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-2xl text-text">
          퇴사할 때 놓치기 쉬운 돈, 스스로 확인하세요
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-sub">
          퇴사 과정에서는 받아야 할 돈과 챙겨야 할 권리가 생각보다 많습니다.
          퇴직금 지급 조건과 평균임금 계산, 실업급여 수급 요건, 주휴수당 발생
          조건은 각각 기준이 달라 헷갈리기 쉽습니다. 퇴사계산기는 복잡한 계산을
          대신 처리해, 내가 받을 수 있는 금액과 조건을 빠르게 확인하도록 돕는
          것을 목표로 합니다.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {POINTS.map((point) => (
            <div
              key={point.title}
              className="rounded-2xl border border-border bg-surface p-5"
            >
              <h3 className="text-base font-bold text-text">{point.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-sub">
                {point.body}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-sub">
          서비스 운영 방식과 정보 출처가 궁금하다면{" "}
          <Link href="/about" className="font-bold text-primary hover:underline">
            소개 페이지
          </Link>
          를, 이용 중 궁금한 점은{" "}
          <Link href="/faq" className="font-bold text-primary hover:underline">
            자주 묻는 질문
          </Link>
          을 확인해보세요.
        </p>
      </div>
    </section>
  );
}
