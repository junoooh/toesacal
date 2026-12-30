"use client";
import { useState } from "react";
import Link from "next/link";
import Copy from "./Copy";
const scripts = [
  [
    "첫 면담 요청",
    "퇴사 의사를 말씀드리고 향후 일정을 상의하고 싶습니다. 오늘 잠시 면담이 가능하실까요?",
    "고민 끝에 퇴사를 결정했어요. 편하실 때 잠깐 이야기 나눌 수 있을까요?",
    "퇴사를 결정했습니다. 오늘 중으로 퇴사 일정과 인수인계를 논의하고 싶습니다.",
  ],
  [
    "이유를 계속 물을 때",
    "개인적인 사정으로 내린 결정입니다. 구체적인 사유는 말씀드리기 어려운 점 양해 부탁드립니다.",
    "걱정해 주셔서 감사해요. 개인적인 부분이라 이 정도로만 말씀드리고 싶어요.",
    "구체적인 이유는 공개하지 않겠습니다. 남은 업무에 대해 이야기하고 싶습니다.",
  ],
  [
    "연봉 인상으로 붙잡을 때",
    "제안에 감사드립니다. 여러 조건을 고려한 끝에 기존 결정을 유지하기로 했습니다.",
    "좋게 봐주셔서 감사해요. 오래 고민한 만큼 계획대로 마무리하고 싶어요.",
    "제안은 정중히 사양하겠습니다. 퇴사 결정에는 변함이 없습니다.",
  ],
  [
    "후임자를 기다려 달라고 할 때",
    "일정 연장은 어렵습니다. 후임자 채용 전까지 업무를 이어받으실 분을 지정해 주시면 자료를 전달하겠습니다.",
    "후임자가 아직 없어 걱정되실 것 같아요. 남은 기간에 바로 쓸 수 있는 안내서를 만들어 둘게요.",
    "후임자 채용까지 기한 없이 기다리기는 어렵습니다. 인수인계 담당자를 정해 주세요.",
  ],
  [
    "마지막 근무일 협의",
    "희망하는 마지막 근무일은 {date}입니다. 업무 마감 일정을 함께 검토해 주시겠습니까?",
    "{date}까지 근무하면 좋겠어요. 그전에 마칠 업무를 함께 정리해 볼까요?",
    "{date}까지 근무할 수 있습니다. 협의한 일정은 메일로 확인 부탁드립니다.",
  ],
  [
    "마지막 출근 인사",
    "오늘을 마지막으로 인사드립니다. 함께 일하며 배운 것을 소중히 간직하겠습니다. 진심으로 감사합니다.",
    "덕분에 많이 배우고 즐겁게 일했어요. 앞으로도 좋은 일 가득하시길 바라요!",
    "오늘로 업무를 마무리합니다. 그동안 함께해 주셔서 감사합니다.",
  ],
];
export default function Talk() {
  const [scene, choose] = useState(0),
    [tone, set] = useState(1),
    [date, change] = useState("");
  const text = scripts[scene][tone + 1].replace(
    "{date}",
    date || "[희망 날짜]",
  );
  return (
    <div className="sheet">
      <h2 className="mb-3">어떤 상황인가요?</h2>
      <div className="grid gap-2 sm:grid-cols-2">
        {scripts.map(([label], i) => (
          <button
            key={label}
            aria-pressed={i === scene}
            onClick={() => choose(i)}
            className="rounded-xl border border-border p-3 text-left text-sm aria-pressed:border-primary aria-pressed:bg-blue-50 aria-pressed:text-primary-dark"
          >
            {label}
          </button>
        ))}
      </div>
      {scene === 4 && (
        <label className="mt-4 block">
          희망하는 마지막 근무일
          <input
            type="date"
            value={date}
            onChange={(e) => change(e.target.value)}
          />
        </label>
      )}
      <div className="my-5 flex gap-4">
        {["격식 있게", "부드럽게", "단호하게"].map((label, i) => (
          <button
            key={label}
            aria-pressed={i === tone}
            onClick={() => set(i)}
            className="border-b-2 border-transparent text-sm aria-pressed:border-primary aria-pressed:text-primary-dark"
          >
            {label}
          </button>
        ))}
      </div>
      <blockquote
        aria-live="polite"
        className="mb-5 select-all rounded-2xl rounded-tl-none bg-blue-50 p-6 text-lg leading-relaxed text-[#153e7c]"
      >
        {text}
      </blockquote>
      <Copy text={text} />
      <Link
        href="/career/docs"
        className="ml-4 inline-block py-3 text-sm font-bold text-primary-dark"
      >
        서류 작성하기 →
      </Link>
    </div>
  );
}
