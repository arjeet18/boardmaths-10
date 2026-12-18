import test from "node:test";import assert from "node:assert/strict";import {questions} from "../questions.js";import {lessons} from "../lessons.js";
test("every practice question has a detailed lesson",()=>{for(const q of questions){const l=lessons[q.id];assert.ok(l,"Missing lesson for "+q.id);assert.ok(l.method&&l.given&&l.mistake);assert.ok(l.steps.length>=4);for(const step of l.steps){assert.equal(step.length,2);assert.ok(step[0].length>5);assert.ok(step[1].length>10);}}});
test("no orphaned lessons",()=>assert.deepEqual(Object.keys(lessons).sort(),questions.map(q=>q.id).sort()));
