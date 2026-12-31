"use client";
import Link from "next/link";
import { Details, ProfileDialog } from "./Directory";
import Image from "next/image";
import { useState, useEffect } from "react";
import { questions, types, resultIndex } from "./game.mjs";
import { prepareKakao, resultFile, share } from "./share";

const primary =
  "w-full rounded-2xl bg-[#302957] px-4 py-4 text-base font-bold text-white transition hover:bg-[#50438a] active:scale-[.98] disabled:opacity-60";
const panel =
  "overflow-hidden rounded-[28px] border border-[#302957]/10 bg-white shadow-sm [word-break:keep-all]";
function Animal({ id, style = "" }: { id: number; style?: string }) {
  return (
    <Image
      unoptimized
      priority
      src={"/play/" + types[id][0] + ".webp"}
      width={240}
      height={240}
      alt={types[id][1]}
      className={style}
    />
  );
}

function Result({ id, reset }: { id: number; reset: () => void }) {
  const [, name, quote, , , color] = types[id];
  const [view, open] = useState<number | null>(null);
  const [file, ready] = useState<File | null>(null);
  const [message, tell] = useState("");
  useEffect(() => {
    let active = true;
    prepareKakao();
    resultFile(id)
      .then((f) => {
        if (active) ready(f);
      })
      .catch(() => {
        if (active)
          tell("이미지를 만들지 못했어요. 결과 문구를 공유할 수 있어요.");
      });
    return () => {
      active = false;
    };
  }, [id]);
  function save() {
    if (!file) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(file);
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  }
  return (
    <section className={panel}>
      <div style={{ backgroundColor: color }} className="p-6 text-center">
        <p className="text-sm font-bold">나의 직장인 유형</p>
        <Animal id={id} style="mx-auto w-52" />
        <h2 className="text-3xl">{name}</h2>
        <p className="mt-3 font-bold">“{quote}”</p>
      </div>
      <div className="space-y-5 p-6 sm:p-8">
        <Details id={id} open={open} />
        {view !== null && (
          <ProfileDialog id={view} close={() => open(null)} open={open} />
        )}
        <Link
          href="/play/characters"
          target="_blank"
          rel="noopener"
          className="block rounded-xl bg-[#eeeafb] p-4 text-center font-bold text-[#5946b5]"
        >
          캐릭터 도감 전체 보기 ↗
        </Link>
        <div className="grid gap-2 sm:grid-cols-2">
          <button className={primary} disabled={!file} onClick={save}>
            결과 이미지 저장
          </button>
          <button
            className="rounded-2xl bg-[#fee500] px-3 py-4 font-bold text-[#331c1b]"
            onClick={async () => {
              try {
                tell(await share(id, file));
              } catch (e) {
                if ((e as Error).name !== "AbortError")
                  tell(
                    "공유가 열리지 않으면 이미지를 저장해 카카오톡으로 보내 주세요.",
                  );
              }
            }}
          >
            카카오톡으로 공유
          </button>
        </div>
        <p className="text-center text-xs text-slate-600" role="status">
          {message ||
            "공유 메뉴에서 카카오톡을 선택하세요. 메뉴가 없으면 결과 문구를 복사해요."}
        </p>
        <button
          className="w-full py-2 text-sm font-bold underline"
          onClick={reset}
        >
          다시 해보기
        </button>
      </div>
    </section>
  );
}

export default function Quiz() {
  const [answers, set] = useState<number[] | null>(null);
  function start(next: number[] | null) {
    set(next);
    window.scrollTo(0, 0);
  }
  if (!answers)
    return (
      <section className={panel}>
        <div
          className="relative overflow-hidden bg-[#e6e2ff] px-4 pt-10 text-center"
          style={{
            backgroundImage: "radial-gradient(#cfc8f6 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          <p className="mx-auto mb-5 w-fit -rotate-3 rounded-md border-2 border-[#302957] bg-[#fff49f] px-4 py-1 text-sm font-extrabold">
            직장인 유형 테스트
          </p>
          <h2 className="text-[34px] leading-tight tracking-tight sm:text-[44px]">
            회사에서 나는
            <br />
            어떤 동물일까?
          </h2>
          <div className="mx-auto mt-4 flex max-w-lg items-end justify-center">
            <Animal id={0} style="w-[36%] -rotate-12 translate-y-4" />
            <Animal id={2} style="z-10 -mx-[8%] w-[44%] translate-y-2" />
            <Animal id={6} style="w-[36%] rotate-12 translate-y-5" />
          </div>
        </div>
        <div className="space-y-5 p-6 text-center sm:px-12">
          <p className="leading-relaxed">
            월요일 아침 엘리베이터부터 퇴근 7분 전까지.
            <br />
            평소 내 모습에 더 가까운 쪽을 골라 보세요.
          </p>
          <button onClick={() => start([])} className={primary}>
            출근하기　→
          </button>
          <p className="text-sm text-slate-600">
            9문항　·　약 1분　·　캐릭터 8종
          </p>
          <Link
            href="/play/characters"
            className="block rounded-2xl bg-[#f6f5fc] p-3 text-sm font-bold text-[#5946b5]"
          >
            직장인 캐릭터 도감 보기 →
            <span className="flex justify-center">
              {types.map((t, i) => (
                <Animal key={t[0]} id={i} style="w-[12%] max-w-14" />
              ))}
            </span>
          </Link>
        </div>
      </section>
    );
  const step = answers.length;
  if (step === questions.length)
    return <Result id={resultIndex(answers)} reset={() => start(null)} />;
  const [, time, prompt, a, b] = questions[step];
  return (
    <section key={step} className={panel + " p-6 sm:p-10"} aria-live="polite">
      <div className="flex justify-between text-sm font-bold">
        <span>{String(time)}</span>
        <span>{step + 1} / 9</span>
      </div>
      <div className="mt-3 flex gap-1">
        {questions.map((_, i) => (
          <span
            key={i}
            className={
              "h-2 flex-1 rounded-full " +
              (i <= step ? "bg-[#6752d6]" : "bg-[#eeeafb]")
            }
          />
        ))}
      </div>
      <Animal id={(step * 3 + 1) % 8} style="mx-auto mt-5 w-32" />
      <h2 className="mx-auto mb-7 max-w-md text-center text-xl leading-relaxed sm:text-2xl">
        {String(prompt)}
      </h2>
      {[a, b].map((v, i) => (
        <button
          key={i}
          onClick={() => start([...answers, i])}
          className="mb-3 flex w-full items-center gap-3 rounded-2xl border-2 border-[#e4e0fa] p-4 text-left font-bold hover:border-[#6752d6] hover:bg-[#f5f3ff]"
        >
          <span className="rounded-lg bg-[#eeeafb] px-3 py-2 text-[#5946b5]">
            {i ? "B" : "A"}
          </span>
          {String(v)}
        </button>
      ))}
      <button
        className="mt-3 py-2 text-sm text-slate-600"
        onClick={() => start(step ? answers.slice(0, -1) : null)}
      >
        ← {step ? "이전 질문" : "처음으로"}
      </button>
    </section>
  );
}
