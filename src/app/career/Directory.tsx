import Link from "next/link";
import { tools } from "./tools";

export default function Directory() {
  return (
    <section id="career" className="scroll-mt-20 pt-12">
      <h2 className="mb-5 text-2xl">퇴사·이직 도구</h2>
      <div className="grid overflow-hidden rounded-3xl border border-border bg-white md:grid-cols-[2fr_3fr]">
        <Link
          href="/career/compare"
          className="group flex flex-col justify-between bg-[#e1edff] p-7 text-[#133561] sm:p-9"
        >
          <div>
            <h3 className="text-2xl leading-snug">
              연봉이 올라도
              <br />
              시간당 보상은 줄어들까요?
            </h3>
            <p className="mt-3 text-sm">
              두 회사의 근무시간과 복지, 교통비를 비교해 보세요.
            </p>
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 280 130"
            className="my-3 w-full max-w-72 self-center"
          >
            <ellipse cx="137" cy="116" rx="124" ry="8" fill="#cbdfff" />
            <path d="M41 114V72h42v42" fill="#87b5ff" />
            <path d="M94 114V52h42v62" fill="#508ef5" />
            <path d="M147 114V25h42v89" fill="#205acb" />
            <path
              d="M34 54 90 27l26 3 33-20m-15 0h15v14"
              fill="none"
              stroke="#173d73"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              cx="207"
              cy="78"
              r="41"
              fill="white"
              stroke="#163e7b"
              strokeWidth="6"
            />
            <path
              d="M207 51v27l18 10"
              stroke="#163e7b"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="207" cy="78" r="5" fill="#ff9355" />
          </svg>
          <span className="font-bold text-primary-dark group-hover:underline">
            이직 조건 비교하기 →
          </span>
        </Link>
        <div className="divide-y divide-border px-5 sm:px-8">
          {tools.slice(1).map(([id, title, desc, path]) => (
            <Link
              className="group flex items-center gap-4 py-5"
              key={id}
              href={"/career/" + id}
            >
              <svg
                className="size-6 shrink-0 text-primary"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={path} />
              </svg>
              <div>
                <h3 className="group-hover:text-primary-dark">{title}</h3>
                <p className="mt-1 text-sm text-slate-500">{desc}</p>
              </div>
              <span aria-hidden className="ml-auto text-xl text-slate-400">
                ›
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
