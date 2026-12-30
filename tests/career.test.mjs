import {test} from "node:test";
import assert from "node:assert/strict";
import {compareJob,breakEven,scores} from "../src/app/career/math.mjs";
import {weekly} from "../src/lib/weekly.mjs";
import {onRequest} from "../functions/api/poll.js";
import {DatabaseSync} from "node:sqlite";
import {readFileSync} from "node:fs";

test("연봉이 더 높아도 통근과 근무 시간이 길면 시간당 보상 감소",()=>{
 const a=compareJob([3600,8,240,30,0,0,0,0]);
 const b=compareJob([4200,9,240,120,0,0,0,0]);
 assert.equal(Math.round(a.hourly),17647);
 assert.equal(Math.round(b.hourly),15909);
 assert.equal(b.time-a.time,600);
 assert.equal(breakEven(a,b),4659);
 assert.equal(breakEven(a,a),3600);
});
test("재택일 통근 제외 및 추가 보상, 지출 반영",()=>{
 const job=compareJob([4200,8,200,120,100,200,300,100]);
 assert.equal(job.time,1800);
 assert.equal(job.value,42000000);
});
test("준비도 0점, 중간 점수, 만점과 반올림",()=>{
 assert.deepEqual(scores([[0,0],[0,1,2],Array(15).fill(2),[1,2,2]]),[0,50,100,83]);
});
test("한국 시간 월요일 0시에 질문 교체",()=>{
 const sun=weekly(Date.parse("2027-01-03T23:59:59+09:00"));
 const mon=weekly(Date.parse("2027-01-04T00:00:00+09:00"));
 assert.equal(sun.next,mon.id);
 assert.equal(mon.id,"2027-01-04");
 assert.notEqual(sun.title,mon.title);
});
test("익명 주간 투표 중복 및 잘못된 요청 방지",async()=>{
 const sql=new DatabaseSync(":memory:");
 sql.exec(readFileSync(new URL("../survey.sql",import.meta.url),"utf8"));
 const db={
  prepare(q){const st=sql.prepare(q);return {bind:(...args)=>({run:()=>st.run(...args),all:()=>({results:st.all(...args)})})}},
  batch(cmds){sql.exec("BEGIN");try{cmds.forEach(c=>c.run());sql.exec("COMMIT")}catch(e){sql.exec("ROLLBACK");throw e}}
 };
 const token=crypto.randomUUID(),id=weekly().id;
 const vote=(choice,week=id,origin="https://example.org")=>{
 const body=JSON.stringify({token,id:week,choice});
 return onRequest({env:{SURVEY:db},request:new Request("https://example.org/api/poll",{method:"POST",body,headers:{Origin:origin,"Content-Length":String(body.length),"Content-Type":"application/json"}})});
 };
 assert.equal((await vote(0,"old")).status,409);
 assert.equal((await vote(1,id,"https://other.org")).status,403);
 assert.equal((await vote(-1)).status,400);
 assert.equal((await vote(0)).status,200);
 assert.deepEqual((await (await vote(1)).json()).counts.slice(0,2),[1,0]);
 sql.close();
});
