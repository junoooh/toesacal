import Survey from "./Survey";

export const metadata = {
  title: "익명 퇴사 통계 | 생활비와 재취업 기간",
  alternates: { canonical: "/stats" },
};

export default function Stats() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-12 text-text">
      <p className="text-sm font-bold text-primary">익명 퇴사 통계</p>
      <h1 className="mt-2 text-2xl sm:text-3xl">다른 사람들은 퇴사 후 어떻게 지냈을까요?</h1>
      <p className="mt-3 mb-6 text-sm leading-relaxed">퇴사할 때 모아둔 돈부터 다시 일하기까지 걸린 시간까지, 먼저 퇴사한 분들의 경험을 살펴보세요.</p>
      <Survey />
    </div>
  );
}
