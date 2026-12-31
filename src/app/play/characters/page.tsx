import Directory from "../Directory";
export const metadata = {
  title: "직장인 캐릭터 도감 | 직장인 놀이터",
  alternates: { canonical: "/play/characters" },
};
export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 text-[#302957] sm:py-14">
      <h1 className="text-center text-3xl">직장인 캐릭터 도감</h1>
      <p className="mb-8 mt-3 text-center text-sm text-slate-600">
        동료와 닮은 얼굴을 골라 보세요. 능력치와 궁합을 확인할 수 있어요.
      </p>
      <Directory />
    </div>
  );
}
