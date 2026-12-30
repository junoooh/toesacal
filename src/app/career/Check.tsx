"use client";
import { useState } from "react";
import { scores } from "./math.mjs";
import Copy from "./Copy";

const groups = [
  {
    name: "재정",
    link: "/retirement/calendar",
    action: "퇴사일별 금액 비교",
    items: [
      "한 달 필수 생활비를 계산했나요?",
      "수입 없이 지낼 수 있는 기간을 확인했나요?",
      "퇴사 후 정산받을 금액과 시기를 확인했나요?",
      "예상하지 못한 지출에 대비했나요?",
    ],
  },
  {
    name: "다음 계획",
    link: "/career/compare",
    action: "이직 조건 비교",
    items: [
      "퇴사 후 첫 한 달의 계획을 세웠나요?",
      "희망 직무나 휴식 등 다음 목표를 정했나요?",
      "다음 목표에 필요한 자료와 일정을 준비했나요?",
      "계획이 늦어질 때의 대안을 마련했나요?",
    ],
  },
  {
    name: "마음 정리",
    link: "/career/talk",
    action: "퇴사 면담 준비",
    items: [
      "퇴사를 생각한 이유를 정리했나요?",
      "현재 직장에서 바꿀 수 있는 조건을 검토했나요?",
      "고민을 나눌 사람이나 도움받을 곳을 찾았나요?",
    ],
  },
  {
    name: "인수인계·서류",
    link: "/career/docs",
    action: "서류 작성",
    items: [
      "회사 퇴사 절차와 일정을 확인했나요?",
      "인수인계할 업무를 정리했나요?",
      "필요한 증명서와 요청 방법을 확인했나요?",
      "반납할 장비와 정리할 계정을 확인했나요?",
    ],
  },
];
const questions = groups.flatMap((g) => g.items);
function saveCard(total: number, points: number[]) {
  const c = document.createElement("canvas");
  c.width = 960;
  c.height = 1040;
  const ctx = c.getContext("2d");
  if (!ctx) return;
  ctx.fillStyle = "#143364";
  ctx.fillRect(0, 0, 960, 1040);
  ctx.fillStyle = "#fff";
  ctx.font = "bold 50px sans-serif";
  ctx.fillText("나의 퇴사 준비도", 72, 120);
  ctx.font = "bold 96px sans-serif";
  ctx.fillText(total + "점", 72, 260);
  groups.forEach(({ name }, i) => {
    const y = 398 + 128 * i;
    ctx.font = "bold 36px sans-serif";
    ctx.fillStyle = "#fff";
    ctx.fillText(name, 72, y);
    ctx.fillText(points[i] + "점", 755, y);
    ctx.fillStyle = "#325080";
    ctx.fillRect(72, y + 24, 816, 18);
    ctx.fillStyle = "#71dccc";
    ctx.fillRect(72, y + 24, 8.16 * points[i], 18);
  });
  ctx.fillStyle = "#fff";
  ctx.font = "32px sans-serif";
  ctx.fillText("퇴사계산기   toesacal.kr/career/check", 72, 960);
  const a = document.createElement("a");
  a.href = c.toDataURL();
  a.download = "퇴사준비도.png";
  a.click();
}
export default function Check() {
  const [answers, set] = useState<number[]>([]),
    [step, go] = useState(0),
    [msg, notice] = useState("");
  const offset = groups.slice(0, step).reduce((n, g) => n + g.items.length, 0);
  const group = groups[step];
  if (group)
    return (
      <section className="sheet">
        <div className="flex items-center justify-between">
          <h2 className="text-lg">
            {step + 1}. {group.name}
          </h2>
          <span>{answers.filter((n) => n !== undefined).length} / 15</span>
        </div>
        <progress
          className="my-4 h-2 w-full accent-primary"
          value={answers.filter((n) => n !== undefined).length}
          max={15}
          aria-label="응답한 문항 수"
        />
        {group.items.map((q, j) => (
          <fieldset key={q} className="mb-6">
            <legend className="mb-2 font-medium">{q}</legend>
            <div className="grid grid-cols-3 gap-2">
              {["아직", "일부 준비", "완료"].map((t, k) => (
                <label
                  key={t}
                  className="cursor-pointer rounded-xl border border-border py-3 text-center text-sm has-checked:border-primary has-checked:bg-blue-50 has-checked:font-bold has-checked:text-primary-dark has-focus-visible:outline"
                >
                  <input
                    type="radio"
                    className="sr-only"
                    name={"q" + (offset + j)}
                    checked={answers[offset + j] === k}
                    onChange={() => {
                      const next = answers.slice();
                      next[offset + j] = k;
                      set(next);
                    }}
                  />
                  {t}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <div className="flex justify-between">
          <button
            disabled={!step}
            className="secondary"
            onClick={() => go(step - 1)}
          >
            이전
          </button>
          <button
            className="primary"
            disabled={group.items.some(
              (_, j) => answers[offset + j] === undefined,
            )}
            onClick={() => {
              go(step + 1);
              window.scrollTo(0, 0);
            }}
          >
            {step === 3 ? "결과 보기" : "다음"}
          </button>
        </div>
        <p className="note mt-5">
          각 문항은 0·1·2점이며, 총 30점을 100점으로 환산해요. 퇴사 여부를
          결정하는 진단이 아닌 자체 점검표예요.
        </p>
      </section>
    );
  const points = scores(
    groups.map((g, i) => {
      const start = groups
        .slice(0, i)
        .reduce((n, item) => n + item.items.length, 0);
      return answers.slice(start, start + g.items.length);
    }),
  );
  const total = scores([answers])[0];
  const todo = questions
    .map((q, i) => ({ q, n: answers[i] }))
    .filter((x) => x.n < 2)
    .sort((a, b) => a.n - b.n);
  const text =
    "나의 퇴사 준비도 " +
    total +
    "점\n" +
    groups.map((g, i) => g.name + " " + points[i] + "점").join("\n") +
    "\nhttps://toesacal.kr/career/check";
  return (
    <section className="sheet space-y-5">
      <h2 className="text-xl">
        나의 준비도{" "}
        <strong className="text-4xl text-primary-dark">{total}점</strong>
      </h2>
      {groups.map((g, i) => (
        <div key={g.name}>
          <div className="mb-1 flex justify-between text-sm">
            <span>
              {g.name} · {points[i]}점
            </span>
            <a
              className="font-bold text-primary-dark"
              href={g.link}
              target="_blank"
              rel="noopener"
            >
              {g.action} ↗
            </a>
          </div>
          <div className="h-2 rounded-full bg-bg">
            <div
              style={{ width: points[i] + "%" }}
              className="h-full rounded-full bg-primary"
            />
          </div>
        </div>
      ))}
      <div className="rounded-xl bg-blue-50 p-5">
        <h3>
          {todo.length ? "먼저 확인할 항목" : "15개 항목을 모두 준비했어요."}
        </h3>
        {todo.slice(0, 3).map((x) => (
          <p className="mt-2 text-sm" key={x.q}>
            {x.q}
          </p>
        ))}
      </div>
      <p className="note">
        직접 표시한 준비 상태를 요약한 결과예요. 점수만으로 퇴사를 결정하지
        마세요. 공유 시 총점과 분야별 점수만 포함돼요.
      </p>
      <div className="flex flex-wrap gap-2">
        <button className="primary" onClick={() => saveCard(total, points)}>
          이미지 저장
        </button>
        {typeof navigator !== "undefined" &&
        typeof navigator.share === "function" ? (
          <button
            className="secondary"
            onClick={() =>
              navigator
                .share({ text })
                .catch(() => notice("공유를 완료하지 않았어요."))
            }
          >
            결과 공유
          </button>
        ) : (
          <Copy text={text} />
        )}
        <button
          className="secondary"
          onClick={() => {
            set([]);
            go(0);
            notice("");
          }}
        >
          다시 하기
        </button>
      </div>
      <p role="status">{msg}</p>
    </section>
  );
}
