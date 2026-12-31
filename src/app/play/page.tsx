import Quiz from "./Quiz";
export const metadata = {
  title: "직장인 놀이터 | 나는 회사에서 어떤 동물일까?",
  description:
    "점심 메뉴부터 퇴근 직전 오타까지, 회사에서의 하루로 알아보는 8가지 직장인 유형 테스트",
  alternates: { canonical: "/play" },
};
export default function Play() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-9 text-[#282442] sm:py-14">
      <h1 className="mb-5 text-center text-lg font-extrabold tracking-tight">
        직장인 놀이터
      </h1>
      <Quiz />
      <p className="mx-auto mt-6 max-w-md text-center text-xs leading-relaxed text-slate-600">
        재미로 보는 자체 제작 테스트예요. 심리 진단이나 업무 능력 평가에
        사용하지 마세요. 답변은 서버에 보내거나 저장하지 않아요.
      </p>
    </div>
  );
}
