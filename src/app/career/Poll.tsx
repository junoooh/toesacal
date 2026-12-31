"use client";
import { useEffect, useState } from "react";
import type { weekly } from "@/lib/weekly.mjs";
type Result = ReturnType<typeof weekly> & { counts: number[] };
const storage = (id: string) => "toesacal:poll:" + id;
async function request(data?: object): Promise<Result> {
  const res = await fetch(
    "/api/poll",
    data
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      : { cache: "no-store" },
  );
  if (!res.ok)
    throw Error(
      res.status === 409
        ? "다음 주 투표가 시작됐어요. 새로고침해 주세요."
        : "투표에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.",
    );
  return res.json();
}
export default function Poll() {
  const [poll, show] = useState<Result>(),
    [done, mark] = useState(false),
    [choice, pick] = useState(-1),
    [busy, lock] = useState(false),
    [error, fail] = useState("");
  useEffect(() => {
    request()
      .then((data) => {
        show(data);
        try {
          mark(localStorage.getItem(storage(data.id)) === "done");
        } catch {
          fail("참여하려면 브라우저 저장을 허용해 주세요.");
        }
      })
      .catch((e) => fail(e.message));
  }, []);
  if (!poll)
    return (
      <div className="sheet" role="status">
        {error || "이번 주 질문을 불러오는 중이에요."}
        {error && (
          <button className="secondary ml-3" onClick={() => location.reload()}>
            새로고침
          </button>
        )}
      </div>
    );
  const total = poll.counts.reduce((a, b) => a + b, 0);
  async function vote(data: Result) {
    lock(true);
    fail("");
    try {
      const key = storage(data.id);
      const token = localStorage.getItem(key) || crypto.randomUUID();
      if (token !== "done") localStorage.setItem(key, token);
      const next = await request(
        token === "done" ? undefined : { id: data.id, choice, token },
      );
      if (next.id !== data.id) {
        location.reload();
        return;
      }
      show(next);
      mark(true);
      localStorage.setItem(key, "done");
    } catch (e) {
      fail(
        e instanceof Error && e.message.includes("투표")
          ? e.message
          : "제출을 확인하지 못했어요. 브라우저 저장 및 연결 상태를 확인해 주세요.",
      );
    } finally {
      lock(false);
    }
  }
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <section className="sheet">
        <p className="text-sm font-bold text-primary-dark">
          {poll.id} 시작 · {total.toLocaleString("ko-KR")}표
        </p>
        <h2 className="mt-3 mb-6 text-2xl leading-snug text-slate-900">
          {poll.title}
        </h2>
        <div className="space-y-3">
          {poll.options.map((option, i) => {
            const n = poll.counts[i],
              pct = total ? Math.round((n / total) * 1000) / 10 : 0;
            return done ? (
              <div className="rounded-xl bg-bg p-4" key={option}>
                <div className="mb-3 flex justify-between gap-2">
                  <strong>{option}</strong>
                  <span className="shrink-0">
                    {n}표 · {pct}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: pct + "%" }}
                  />
                </div>
              </div>
            ) : (
              <label
                key={option}
                className="flex cursor-pointer items-center gap-4 rounded-xl border border-border p-5 font-bold has-checked:border-primary has-checked:bg-blue-50 has-checked:text-primary-dark"
              >
                <input
                  type="radio"
                  className="size-5 shrink-0 accent-primary"
                  name="poll"
                  disabled={busy}
                  checked={choice === i}
                  onChange={() => pick(i)}
                />
                {option}
              </label>
            );
          })}
        </div>
        {done ? (
          <p role="status" className="mt-5 font-bold text-primary-dark">
            이번 주 투표에 참여했어요.
          </p>
        ) : (
          <button
            className="primary mt-6 w-full"
            disabled={choice < 0 || busy}
            onClick={() => vote(poll)}
          >
            {busy ? "집계 중…" : "투표하고 결과 보기"}
          </button>
        )}
        {error && (
          <p role="alert" className="mt-3 text-danger">
            {error} <button onClick={() => location.reload()}>새로고침</button>
          </p>
        )}
        <p className="note mt-5">
          다음 투표는 {poll.next} 0시(한국 시간)에 시작해요. 자발적인 참여
          결과이며 전체 직장인을 대표하지 않아요.
        </p>
      </section>
      <p className="note">
        이 브라우저에서 주 1회 참여할 수 있어요. 제출 후에는 변경할 수 없어요.
        중복 확인용 무작위 번호와 선택지별 합계는 따로 보관해요.{" "}
        <a className="underline" href="/privacy">
          개인정보처리방침
        </a>
      </p>
      <a className="block font-bold text-primary-dark" href="/stats">
        퇴사 경험이 있다면 익명 설문 5문항에 참여하기 →
      </a>
    </div>
  );
}
