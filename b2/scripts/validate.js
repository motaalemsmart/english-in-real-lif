const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const context = { window: {} };
vm.runInNewContext(fs.readFileSync("b2/lessons.js", "utf8"), context);
const topics = context.window.REAL_LIFE_TOPICS;
const lessons = context.window.REAL_LIFE_LESSONS;
assert.equal(topics.length, 10, "B2 must contain ten topics.");
assert.equal(lessons.length, 50, "B2 must contain fifty lessons.");
assert.equal(new Set(lessons.map(x => x.id)).size, 50);
assert.equal(new Set(lessons.map(x => x.title)).size, 50);
for (const topic of topics) assert.equal(lessons.filter(x => x.topicId === topic.id).length, 5);
for (const lesson of lessons) {
 assert.ok(lesson.title && lesson.scene);
 assert.equal(lesson.story.length, 3);
 for (const line of lesson.story) assert.ok(line.en && line.ar);
 assert.equal(lesson.dialogue.length, 3);
 for (const turn of lesson.dialogue) assert.ok(turn.who && turn.en && turn.ar);
 assert.equal(lesson.expressions.length, 3);
 for (const x of lesson.expressions) assert.ok(x.en && x.ar && x.use);
 assert.equal(lesson.vocab.length, 3);
 for (const x of lesson.vocab) assert.ok(x.en && x.ar && x.example);
 assert.ok(lesson.speak && lesson.write && lesson.repeat);
 assert.equal(lesson.quiz.length, 1);
 for (const q of lesson.quiz) {
  assert.ok(q.q); assert.equal(q.options.length, 3);
  assert.equal(new Set(q.options).size, 3);
  assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 3);
 }
}
assert.equal(new Set(lessons.flatMap(x=>x.story.map(s=>s.en))).size,150);
assert.equal(new Set(lessons.flatMap(x=>x.dialogue.map(d=>d.en))).size,150, "Every B2 dialogue turn must be distinct.");
assert.equal(new Set(lessons.flatMap(x=>x.expressions.map(e=>e.en))).size,150, "Every B2 expression must be contextual and distinct.");
assert.equal(new Set(lessons.map(x=>x.quiz[0].q)).size,50);
assert.ok(new Set(lessons.map(x=>x.quiz[0].answer)).size>=2);
console.log("PASS B2: 10 topics, 50 bilingual lessons, 150 story lines, 150 dialogue turns, vocabulary, expressions, practice tasks and comprehension checks.");
