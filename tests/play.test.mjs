import {test} from "node:test";
import assert from "node:assert/strict";
import {existsSync} from "node:fs";
import {types,questions,resultIndex} from "../src/app/play/game.mjs";

test("모든 답변 조합에서 8가지 동물이 균등하게 나온다",()=>{
 const counts=types.map(()=>0);
 for(let mask=0;mask<512;mask++){
   counts[resultIndex(questions.map((_,i)=>(mask>>i)&1))]++;
 }
 assert.deepEqual(counts,Array(8).fill(64));
 assert.throws(()=>resultIndex([1]));
});
test("캐릭터별 이미지와 짝이 존재한다",()=>{
 assert.equal(new Set(types.map(t=>t[0])).size,8);
 types.forEach(([animal],i)=>{
  assert.ok(existsSync(new URL("../public/play/"+animal+".webp",import.meta.url)));
  assert.ok(types[i^5]);
 });
});

import { profiles, axes } from "../src/app/play/profiles.mjs";
test("8종의 능력치와 궁합 설명이 모두 채워지고 중복되지 않는다",()=>{
 assert.equal(profiles.length,types.length);
 for(const key of ["badge","habit","rage","exit","good","clash"]){
  assert.equal(new Set(profiles.map(p=>p[key])).size,8);
 }
 profiles.forEach((p,i)=>{
  assert.equal(p.stats.length,axes.length);
  assert.ok(p.stats.every(n=>Number.isInteger(n)&&n>=0&&n<=100));
  assert.ok(p.good.includes(types[i^5][1].split(" ").at(-1)));
  assert.ok(p.clash.includes(types[i^3][1].split(" ").at(-1)));
 });
});
