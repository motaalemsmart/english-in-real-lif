const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const context = { window: {} };
vm.runInNewContext(fs.readFileSync("c1/lessons.js", "utf8"), context);
const topics=context.window.REAL_LIFE_TOPICS, lessons=context.window.REAL_LIFE_LESSONS;
assert.equal(topics.length,10); assert.equal(lessons.length,50);
assert.equal(new Set(lessons.map(x=>x.id)).size,50); assert.equal(new Set(lessons.map(x=>x.title)).size,50);
for(const topic of topics) assert.equal(lessons.filter(x=>x.topicId===topic.id).length,5);
for(const l of lessons){assert.ok(l.title&&l.scene);assert.equal(l.story.length,3);for(const s of l.story)assert.ok(s.en&&s.ar);assert.equal(l.dialogue.length,3);for(const d of l.dialogue)assert.ok(d.who&&d.en&&d.ar);assert.equal(l.expressions.length,3);for(const e of l.expressions)assert.ok(e.en&&e.ar&&e.use);assert.equal(l.vocab.length,3);for(const v of l.vocab)assert.ok(v.en&&v.ar&&v.example);assert.ok(l.speak&&l.write&&l.repeat);assert.equal(l.quiz.length,1);for(const q of l.quiz){assert.ok(q.q);assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<3)}}
assert.equal(new Set(lessons.flatMap(x=>x.story.map(s=>s.en))).size,150);assert.equal(new Set(lessons.flatMap(x=>x.dialogue.map(d=>d.en))).size,150);assert.equal(new Set(lessons.flatMap(x=>x.expressions.map(e=>e.en))).size,150);assert.equal(new Set(lessons.map(x=>x.quiz[0].q)).size,50);assert.equal(new Set(lessons.flatMap(x=>x.expressions.map(e=>e.en))).size,150,"Expressions must be distinct.");assert.equal(new Set(lessons.flatMap(x=>x.dialogue.map(d=>d.en))).size,150,"Dialogue turns must be distinct.");assert.equal(new Set(lessons.flatMap(x=>x.story.map(s=>s.en))).size,150,"Story lines must be distinct.");assert.equal(new Set(lessons.flatMap(x=>x.vocab.map(v=>v.en))).size,150,"Vocabulary targets must be distinct.");assert.ok(new Set(lessons.map(x=>x.quiz[0].answer)).size===3,"Correct answer positions must vary.");
assert.ok(lessons.every(x=>x.story.every(s=>!s.en.includes("undefined")&&!s.ar.includes("undefined")&&!s.en.includes("I I "))));
console.log("PASS C1: 10 topics, 50 lessons, 150 bilingual story lines, 150 dialogue turns, 150 expressions, 150 vocabulary entries, 50 comprehension checks, speaking and writing tasks.");