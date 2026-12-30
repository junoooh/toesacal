import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { onRequest } from "../functions/api/survey.js";

function fixture() {
  const sql = new DatabaseSync(":memory:");
  sql.exec(readFileSync(new URL("../survey.sql", import.meta.url), "utf8"));
  const db = {
    prepare(query) {
      const stmt = sql.prepare(query);
      return { bind: (...args) => () => stmt.run(...args), all: () => ({ results: stmt.all() }) };
    },
    batch(commands) {
      sql.exec("BEGIN");
      try { commands.forEach(run => run()); sql.exec("COMMIT"); }
      catch (error) { sql.exec("ROLLBACK"); throw error; }
    },
  };
  const url = "https://example.org/api/survey";
  const run = request => onRequest({request, env:{SURVEY:db}});
  return {
    get: async () => (await (await run(new Request(url))).json()).rows,
    post(token, answers = [0,1,2,1,4], origin = "https://example.org") {
      const body = JSON.stringify({token,answers});
      return run(new Request(url, { method:"POST", body, headers:{
        Origin:origin, "Content-Type":"application/json", "Content-Length":String(body.length),
      }}));
    },
  };
}

test("응답 10건마다 공개하며 중복 요청은 합산하지 않는다", async () => {
  const {get,post} = fixture();
  const id = crypto.randomUUID();
  for (let i=0;i<8;i++) await post(crypto.randomUUID());
  await post(id);
  await post(id);
  assert.ok((await get()).flat().every(n => n === 0));
  await post(crypto.randomUUID());
  const rows = await get();
  assert.deepEqual(rows.map(r=>r.reduce((a,b)=>a+b)),[10,10,10,10,10]);
  assert.equal(rows[4][4],10);
  await post(crypto.randomUUID());
  assert.deepEqual(await get(),rows);
});

test("잘못된 선택지와 외부 사이트 제출을 거부한다", async () => {
  const {post} = fixture();
  for (const answers of [[],[0,0,0,3,0],[0,1,1,-1,2],[0,0,0,1,"0"]])
    assert.equal((await post(crypto.randomUUID(),answers)).status,400);
  assert.equal((await post("name")).status,400);
  assert.equal((await post(crypto.randomUUID(),undefined,"https://other.org")).status,403);
});
