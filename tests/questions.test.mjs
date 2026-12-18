import test from "node:test";import assert from "node:assert/strict";import {questions,chapters} from "../questions.js";
test("all question IDs are unique",()=>assert.equal(new Set(questions.map(q=>q.id)).size,questions.length));
test("each question has a valid answer and full explanation",()=>{for(const q of questions){assert.ok(q.chapter&&q.question&&q.hint);assert.ok(["Easy","Medium","Hard"].includes(q.difficulty));assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4);assert.ok(q.steps.length>=1);}});
test("chapter list covers all questions",()=>assert.deepEqual(chapters,[...new Set(questions.map(q=>q.chapter))]));
test("starter bank covers 13 chapters",()=>assert.equal(chapters.length,13));
