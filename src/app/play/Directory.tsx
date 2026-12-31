"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { types } from "./game.mjs";
import { profiles, axes } from "./profiles.mjs";

function Icon({ id, size }: { id: number; size: string }) {
  return (
    <Image
      src={"/play/" + types[id][0] + ".webp"}
      unoptimized
      width={240}
      height={240}
      alt=""
      className={size}
    />
  );
}

export function Details({
  id,
  open,
}: {
  id: number;
  open: (id: number) => void;
}) {
  const p = profiles[id],
    peak = Math.max(...p.stats);
  return (
    <div className="space-y-7 text-[#302957] [word-break:keep-all]">
      <div className="space-y-3 leading-7">
        <p>{types[id][3]}</p>
        <p>{p.habit}</p>
      </div>
      <section className="rounded-2xl bg-[#f6f5fc] p-5">
        <h3 className="mb-4 text-lg">회사 생활 능력치</h3>
        {axes.map((label, i) => (
          <div
            key={label}
            className="my-3 grid grid-cols-[6rem_1fr_2rem] items-center gap-2 text-sm"
          >
            <span>{label}</span>
            <div
              className="h-3 overflow-hidden rounded-full bg-[#e5e2f4]"
              aria-hidden
            >
              <div
                className={
                  "h-full rounded-full " +
                  (p.stats[i] === peak ? "bg-[#f07459]" : "bg-[#7662cf]")
                }
                style={{ width: p.stats[i] + "%" }}
              />
            </div>
            <strong className="text-right tabular-nums">{p.stats[i]}</strong>
          </div>
        ))}
        <p className="mt-4 text-xs text-slate-600">
          100점 만점으로 설정한 캐릭터별 재미 점수예요. 실제 업무 평가와는
          무관해요.
        </p>
      </section>
      <dl className="space-y-4 text-sm leading-6">
        {["사직서 폴더를 여는 순간", "퇴사 D-1", "내일의 나에게"].map(
          (t, i) => (
            <div key={t} className="border-l-4 border-[#e0daf9] pl-4">
              <dt className="font-extrabold">{t}</dt>
              <dd className="mt-1">{[p.rage, p.exit, types[id][4]][i]}</dd>
            </div>
          ),
        )}
      </dl>
      <section>
        <h3 className="mb-3 text-lg">같은 팀이 된다면?</h3>
        {[id ^ 5, id ^ 3].map((other, i) => (
          <button
            type="button"
            key={other}
            onClick={() => open(other)}
            className={
              "mb-3 block w-full rounded-2xl p-4 text-left transition hover:ring-2 hover:ring-violet-300 " +
              (i ? "bg-[#fff1e9]" : "bg-[#e3f7ef]")
            }
          >
            <span className="flex items-center gap-3">
              <Icon id={other} size="w-16 shrink-0" />
              <span>
                <span
                  className={
                    "block text-xs font-bold " +
                    (i ? "text-[#a43c1d]" : "text-[#116448]")
                  }
                >
                  {i ? "환장의 조합" : "찰떡 동료"}
                </span>
                <strong>{types[other][1]}</strong>
              </span>
              <span className="ml-auto text-xl" aria-hidden>
                →
              </span>
            </span>
            <span className="mt-2 block text-sm leading-6">
              {i ? p.clash : p.good}
            </span>
          </button>
        ))}
      </section>
    </div>
  );
}

export function ProfileDialog({
  id,
  close,
  open,
}: {
  id: number;
  close: () => void;
  open: (id: number) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <dialog
      ref={(node) => {
        ref.current = node;
        if (node && !node.open) node.showModal();
      }}
      onCancel={close}
      aria-labelledby="animal-name"
      className="fixed m-auto max-h-[88dvh] w-[94vw] max-w-xl overscroll-contain rounded-[26px] bg-white text-[#302957] backdrop:bg-[#1b173b]/60"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-black/5 bg-white px-5 py-2">
        <strong>직장인 캐릭터 도감　{id + 1} / 8</strong>
        <button
          className="rounded-lg bg-slate-100 px-4 py-3 text-sm font-bold"
          onClick={close}
        >
          닫기 ✕
        </button>
      </div>
      <div className="p-6 text-center" style={{ background: types[id][5] }}>
        <Icon id={id} size="mx-auto w-40" />
        <h2 id="animal-name" className="text-2xl">
          {types[id][1]}
        </h2>
        <p className="mt-2 font-bold">“{types[id][2]}”</p>
      </div>
      <div className="p-5 sm:p-7">
        <Details
          id={id}
          open={(other) => {
            open(other);
            ref.current?.scrollTo(0, 0);
          }}
        />
        <div className="mt-4 flex justify-between">
          <button
            className="p-3 font-bold"
            onClick={() => {
              open((id + 7) % 8);
              ref.current?.scrollTo(0, 0);
            }}
          >
            ← 이전 캐릭터
          </button>
          <button
            className="p-3 font-bold"
            onClick={() => {
              open((id + 1) % 8);
              ref.current?.scrollTo(0, 0);
            }}
          >
            다음 캐릭터 →
          </button>
        </div>
      </div>
    </dialog>
  );
}

export default function Directory() {
  const [id, open] = useState<number | null>(null);
  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {types.map((t, i) => (
          <button
            key={t[0]}
            onClick={() => open(i)}
            aria-haspopup="dialog"
            className="group overflow-hidden rounded-2xl border border-[#302957]/10 bg-white pb-4 text-left shadow-sm transition hover:border-violet-400 focus-visible:ring-4 focus-visible:ring-violet-300"
          >
            <span
              style={{ background: t[5] }}
              className="block overflow-hidden pt-3"
            >
              <span className="ml-3 text-xs font-extrabold opacity-60">
                NO. 0{i + 1}
              </span>
              <Icon
                id={i}
                size="mx-auto w-4/5 max-w-40 transition-transform motion-safe:group-hover:-rotate-6"
              />
            </span>
            <strong className="mt-4 block px-3 text-sm sm:text-base">
              {t[1]}
            </strong>
            <span className="mt-1 block px-3 text-xs text-slate-600">
              {profiles[i].badge}
            </span>
          </button>
        ))}
      </div>
      {id !== null && (
        <ProfileDialog id={id} close={() => open(null)} open={open} />
      )}
      <Link
        className="mx-auto mt-7 block max-w-sm rounded-2xl bg-[#302957] px-5 py-4 text-center font-bold text-white"
        href="/play"
      >
        내 캐릭터 찾으러 가기 →
      </Link>
    </>
  );
}
