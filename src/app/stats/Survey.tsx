"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Card from "@/components/ui/Card";
import { questions, batchSize } from "@/lib/survey.mjs";

const example = [[4, 6, 7, 3, 0], [3, 8, 6, 2, 1], [5, 6, 3, 2, 4], [12, 5, 3], [9, 6, 3, 1, 1]];
const action = "block w-full rounded-xl bg-primary p-3 text-center font-bold text-white hover:bg-primary-dark disabled:opacity-50";
const key = "toesacal:survey:v1";

function Charts({ rows }: { rows: number[][] }) {
  return <div className="space-y-4">
    {questions.map(({title, options}, i) => {
      const total = rows[i].reduce((a,b) => a+b,0);
      return <Card key={title} className="space-y-4 p-5">
        <h2 className="font-bold">{title}</h2>
        {options.map((option,j) => {
          const count = rows[i][j];
          const percent = Math.round(count * 1000 / total) / 10;
          return <div key={option}>
            <div className="mb-1 flex justify-between gap-2 text-sm">
              <span>{option}</span><span>{count}건 · <strong className="text-primary-dark">{percent}%</strong></span>
            </div>
            <div className="h-2 rounded-full bg-bg"><div className="h-full rounded-full bg-primary" style={{width: percent + "%"}} /></div>
          </div>;
        })}
      </Card>;
    })}
  </div>;
}

export default function Survey() {
  const [rows, setRows] = useState<number[][] | null>(null);
  const [failed, setFailed] = useState(false);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(false);

  function refresh() {
    return fetch("/api/survey", {cache: "no-store"})
      .then(response => {
        if (!response.ok) throw Error();
        return response.json();
      })
      .then(data => {
        setRows(data.rows);
        setFailed(false);
      })
      .catch(() => setFailed(true));
  }

  useEffect(() => {
    void refresh().then(() => {
      try { if (localStorage.getItem(key) === "done") setDone(true); } catch { /* checked again on submit */ }
    });
  }, []);

  const total = rows?.[0].reduce((a,b) => a+b,0);
  return <div className="space-y-5">
    <Card className="space-y-3 p-5">
      <div aria-live="polite" className="text-lg font-bold">
        {failed ? "통계를 불러오지 못했어요." : total === undefined ? "통계를 불러오고 있어요…" :
          total ? "누적 공개 응답 " + total.toLocaleString("ko-KR") + "건" : "첫 " + batchSize + "건을 모으고 있어요"}
      </div>
      <p className="text-sm">자발적으로 참여한 분들의 응답으로 전체 퇴사자를 대표하지 않아요. {batchSize}건이 모일 때마다 결과를 갱신해요.</p>
      {failed && <button className="underline" onClick={refresh}>다시 불러오기</button>}
      {done ? <p role="status" className="font-bold text-primary-dark">참여해 주셔서 감사합니다. <Link className="block underline" href="/career/poll">이번 주 직장인 투표도 보기 →</Link></p>
        : <a className={action} href="#participate">내 퇴사 경험 나누기 · 5문항</a>}
    </Card>
    {rows && !!total ? <Charts rows={rows} /> :
      <div>
        <button className="mb-3 text-sm font-bold text-primary-dark" aria-expanded={preview} onClick={() => setPreview(!preview)}>
          {preview ? "예시 접기 ↑" : "통계 화면 예시 보기 ↓"}
        </button>
        {preview && <div className="rounded-2xl bg-bg p-3">
          <p className="sticky top-20 z-10 mb-3 rounded-xl bg-warning-bg p-3 text-center text-sm font-bold">화면 예시 · 가상 응답 20건</p>
          <Charts rows={example} />
        </div>}
      </div>}
    {!done && <form id="participate" className="scroll-mt-24 space-y-5" onSubmit={async e => {
      e.preventDefault();
      if (busy) return;
      const form = new FormData(e.currentTarget);
      const answers = questions.map((_,i) => Number(form.get(String(i))));
      setBusy(true);
      setError("");
      try {
        const token = localStorage.getItem(key) || crypto.randomUUID();
        if (token !== "done") {
          localStorage.setItem(key, token);
          const result = await fetch("/api/survey", {
            method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify({token,answers}),
          });
          if (!result.ok || !(await result.json()).ok) throw Error();
          localStorage.setItem(key,"done");
        }
        setDone(true);
        setPreview(false);
        window.scrollTo(0,0);
        await refresh();
      } catch {
        setError("제출을 확인하지 못했어요. 브라우저 저장 허용 여부와 네트워크를 확인하고 다시 시도해 주세요.");
      } finally { setBusy(false); }
    }}>
      <h2 className="text-xl font-bold">내 퇴사 경험 나누기</h2>
      <p className="text-sm">가장 최근 퇴사를 기준으로 한 번만 참여해 주세요. 제출 전에는 답변이 전송되지 않아요.</p>
      {questions.map(({title,options},i) => <Card key={title} className="p-5">
        <fieldset>
          <legend className="mb-3 font-bold"><span className="text-primary">{i+1}. </span>{title}</legend>
          {options.map((option,j) => <label key={option} className="flex cursor-pointer items-center gap-3 rounded-xl p-3 text-sm hover:bg-bg has-checked:bg-primary/10">
            <input type="radio" className="size-4 accent-primary" name={String(i)} value={j} required />{option}
          </label>)}
        </fieldset>
      </Card>)}
      <p className="text-xs leading-relaxed">선택한 답변과 중복 방지용 무작위 번호를 전송해요. 서버에는 항목별 건수와 번호를 따로 저장해 개인별 응답을 다시 찾거나 수정할 수 없어요. 브라우저에는 참여 여부를 남겨요. <a className="underline" href="/privacy">개인정보처리방침</a></p>
      {error && <p role="alert" className="text-sm text-danger">{error}</p>}
      <button type="submit" className={action} disabled={busy || !rows || failed}>{busy ? "제출 중…" : "익명으로 제출하기"}</button>
    </form>}
  </div>;
}
