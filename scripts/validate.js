const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const context = { window: {} };
vm.runInNewContext(fs.readFileSync("lessons.js", "utf8"), context);
const topics = context.window.REAL_LIFE_TOPICS;
const lessons = context.window.REAL_LIFE_LESSONS;
assert.equal(topics.length, 10, "Expected 10 topics");
assert.equal(lessons.length, 50, "Expected 50 lessons");
assert.equal(new Set(lessons.map(x => x.id)).size, 50, "Lesson IDs must be unique");
for (const topic of topics) {
  const group = lessons.filter(x => x.topicId === topic.id);
  assert.equal(group.length, 5, `Topic ${topic.id} must have 5 lessons`);
}
for (const lesson of lessons) {
  assert.ok(lesson.title && lesson.scene, `Lesson ${lesson.id} needs a title and scene`);
  assert.equal(lesson.story.length, 3, `Lesson ${lesson.id} needs 3 story lines`);
  assert.equal(lesson.dialogue.length, 3, `Lesson ${lesson.id} needs 3 dialogue turns`);
  assert.equal(lesson.expressions.length, 3, `Lesson ${lesson.id} needs 3 expressions`);
  assert.equal(lesson.vocab.length, 3, `Lesson ${lesson.id} needs 3 vocabulary items`);
  assert.ok(lesson.quiz.length >= 1, `Lesson ${lesson.id} needs a quiz`);
  for (const q of lesson.quiz) {
    assert.equal(q.options.length, 3, `Lesson ${lesson.id} quiz needs 3 options`);
    assert.ok(q.answer >= 0 && q.answer < q.options.length, `Lesson ${lesson.id} answer index is invalid`);
  }
}
console.log("PASS: 10 topics, 50 lessons, all lesson structures and quiz answers are valid.");
