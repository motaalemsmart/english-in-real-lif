const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");

const context = { window: {} };
vm.runInNewContext(fs.readFileSync("b1/lessons.js", "utf8"), context);
const topics = context.window.REAL_LIFE_TOPICS;
const lessons = context.window.REAL_LIFE_LESSONS;

assert.equal(topics.length, 10, "B1 must contain ten topics.");
assert.equal(lessons.length, 50, "B1 must contain fifty lessons.");
assert.equal(new Set(lessons.map(x => x.id)).size, 50, "Lesson IDs must be unique.");
assert.equal(new Set(lessons.map(x => x.title)).size, 50, "Lesson titles must be unique.");

for (const topic of topics) {
  assert.equal(lessons.filter(lesson => lesson.topicId === topic.id).length, 5,
    `Topic ${topic.id} must contain five lessons.`);
}

for (const lesson of lessons) {
  assert.ok(lesson.title && lesson.scene, `Lesson ${lesson.id} needs a title and scene.`);
  assert.equal(lesson.story.length, 3);
  for (const line of lesson.story) assert.ok(line.en && line.ar, `Lesson ${lesson.id} has an incomplete story line.`);
  assert.equal(lesson.dialogue.length, 3);
  for (const turn of lesson.dialogue) assert.ok(turn.who && turn.en && turn.ar, `Lesson ${lesson.id} has an incomplete dialogue turn.`);
  assert.equal(lesson.expressions.length, 3);
  for (const item of lesson.expressions) assert.ok(item.en && item.ar && item.use, `Lesson ${lesson.id} has an incomplete expression.`);
  assert.equal(lesson.vocab.length, 3);
  for (const item of lesson.vocab) assert.ok(item.en && item.ar && item.example, `Lesson ${lesson.id} has incomplete vocabulary.`);
  assert.ok(lesson.speak && lesson.write && lesson.repeat, `Lesson ${lesson.id} needs speaking, writing and repeat practice.`);
  assert.equal(lesson.quiz.length, 1);
  for (const quiz of lesson.quiz) {
    assert.ok(quiz.q);
    assert.equal(quiz.options.length, 3);
    assert.equal(new Set(quiz.options).size, 3, `Lesson ${lesson.id} has duplicate answer choices.`);
    assert.ok(Number.isInteger(quiz.answer) && quiz.answer >= 0 && quiz.answer < quiz.options.length);
  }
}

assert.equal(new Set(lessons.flatMap(x => x.story.map(s => s.en))).size, 150,
  "Every B1 story sentence should be original within the level.");
assert.equal(new Set(lessons.flatMap(x => x.dialogue.map(d => d.en))).size, 150,
  "Every B1 dialogue turn should be distinct.");
assert.equal(new Set(lessons.map(x => x.quiz[0].q)).size, 50,
  "Every B1 comprehension question should be distinct.");
assert.ok(new Set(lessons.map(x => x.quiz[0].answer)).size >= 2,
  "Correct answer positions should vary.");

console.log("PASS B1: 10 topics, 50 complete bilingual lessons, 150 distinct story lines, 150 distinct dialogue turns, contextual vocabulary, speaking/writing practice and valid comprehension checks.");
