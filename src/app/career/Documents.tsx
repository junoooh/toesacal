"use client";
import { useState } from "react";
import Copy from "./Copy";
const types = [
  "사직서",
  "업무 인수인계서",
  "퇴사 인사 메일",
  "경력증명서 발급 요청서",
  "급여 정산 내역 확인 요청서",
];
const prompts = [
  "퇴사 사유",
  "진행 중인 업무, 기한, 담당자 및 자료 위치",
  "동료에게 전할 말",
  "필요한 기재 항목과 용도",
  "확인할 정산 기간과 항목",
];
const defaults = [
  "개인 사정",
  "1. 진행 업무\n2. 남은 일정\n3. 인계 담당자\n4. 자료 위치",
  "함께 일하며 많이 배웠습니다. 앞으로도 늘 건강하시고 좋은 일 가득하시길 바랍니다.",
  "근무 기간, 소속 및 직위 (이직 서류 제출용)",
  "마지막 급여의 산정 기간, 수당 및 공제 항목",
];
export default function Documents() {
  const [kind, choose] = useState(0),
    [name, setName] = useState(""),
    [team, setTeam] = useState(""),
    [to, setTo] = useState(""),
    [last, setLast] = useState(""),
    [date, setDate] = useState("");
  const [body, write] = useState(defaults);
  const who = name.trim() || "[이름]",
    when = last || "[마지막 근무일]";
  const content = [
    "아래와 같이 사직 의사를 제출합니다.\n\n희망 마지막 근무일　" +
      when +
      "\n사직 사유　" +
      body[0],
    "마지막 근무일　" +
      when +
      "\n\n" +
      body[1] +
      "\n\n인수자　　　　　　　　　(서명)",
    "안녕하세요. " +
      who +
      "입니다.\n" +
      when +
      "을 마지막으로 인사드립니다.\n\n" +
      body[2] +
      "\n\n그동안 감사했습니다.",
    "경력증명서 발급을 부탁드립니다.\n\n마지막 근무일　" +
      when +
      "\n요청 사항　" +
      body[3] +
      "\n\n가능한 발급 일정과 수령 방법을 알려주시면 감사하겠습니다.",
    "퇴사에 따른 급여 정산 내역 확인을 부탁드립니다.\n\n마지막 근무일　" +
      when +
      "\n확인 요청 사항　" +
      body[4] +
      "\n\n산정 근거와 지급 일정을 함께 안내해 주시면 감사하겠습니다.",
  ][kind];
  const text =
    (to.trim() || "[수신인]") +
    " 귀하\n보낸 사람　" +
    [team.trim(), who].filter(Boolean).join(" ") +
    "\n\n" +
    content +
    "\n\n" +
    (date || "[작성일]") +
    "\n" +
    who +
    (kind === 2 ? " 드림" : "　　　　　　　　　(서명)");
  const full = types[kind] + "\n\n" + text;
  return (
    <div>
      <div className="sheet no-print mb-5 space-y-4">
        <label className="block font-bold">
          서류 종류
          <select value={kind} onChange={(e) => choose(+e.target.value)}>
            {types.map((v, i) => (
              <option key={v} value={i}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <div className="grid gap-4 text-sm sm:grid-cols-2">
          <label>
            이름
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="홍길동"
            />
          </label>
          <label>
            소속·직위 (선택)
            <input
              value={team}
              onChange={(e) => setTeam(e.target.value)}
              placeholder="영업팀 대리"
            />
          </label>
          <label className="sm:col-span-2">
            수신인
            <input
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder="인사팀"
            />
          </label>
          <label>
            마지막 근무일
            <input
              type="date"
              value={last}
              onChange={(e) => setLast(e.target.value)}
            />
          </label>
          <label>
            작성일
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
        </div>
        <label className="block text-sm">
          {prompts[kind]}
          <textarea
            rows={4}
            value={body[kind]}
            onChange={(e) => {
              const copy = body.slice();
              copy[kind] = e.target.value;
              write(copy);
            }}
          />
        </label>
        <p className="note">
          작성 내용은 이 화면에서만 사용해요. 새로고침하면 지워져요.
          주민등록번호와 비밀번호는 입력하지 마세요. 제출 전 회사 양식과 빈칸을
          확인해 주세요.
        </p>
      </div>
      <article className="sheet paper">
        <h2 className="my-6 text-center text-2xl">{types[kind]}</h2>
        <p className="whitespace-pre-wrap leading-loose">{text}</p>
      </article>
      <div className="no-print mt-4 flex flex-wrap gap-3">
        <Copy text={full} />
        <button className="secondary" onClick={() => window.print()}>
          인쇄 / PDF 저장
        </button>
        <button
          className="secondary"
          onClick={() => {
            const url = URL.createObjectURL(
              new Blob(["\uFEFF", full], { type: "text/plain;charset=utf-8" }),
            );
            const a = document.createElement("a");
            a.href = url;
            a.download = types[kind] + ".txt";
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 1500);
          }}
        >
          텍스트 저장
        </button>
      </div>
    </div>
  );
}
