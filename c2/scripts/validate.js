const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const c={window:{}};vm.runInNewContext(fs.readFileSync("c2/lessons.js","utf8"),c);
const topics=c.window.REAL_LIFE_TOPICS,lessons=c.window.REAL_LIFE_LESSONS;
const hasArabic=s=>Array.from(s).some(ch=>{const n=ch.charCodeAt(0);return n>=1536&&n<=1791;});
assert.equal(topics.length,10);assert.equal(lessons.length,50);
assert.equal(new Set(lessons.map(x=>x.id)).size,50);assert.equal(new Set(lessons.map(x=>x.title)).size,50);
for(const t of topics)assert.equal(lessons.filter(x=>x.topicId===t.id).length,5);
for(const l of lessons){
 assert.ok(l.title&&l.scene);assert.equal(l.story.length,3);
 for(const s of l.story){assert.ok(s.en&&s.ar);assert.ok(!hasArabic(s.en),"Story English must not contain Arabic");}
 assert.equal(l.dialogue.length,3);
 for(const d of l.dialogue){assert.ok(d.who&&d.en&&d.ar);assert.ok(!hasArabic(d.en),"Dialogue English must not contain Arabic");}
 assert.equal(l.expressions.length,3);
 for(const e of l.expressions){assert.ok(e.en&&e.ar&&e.use);assert.ok(!hasArabic(e.en),"Expression English must not contain Arabic");}
 assert.equal(l.vocab.length,3);
 for(const v of l.vocab){assert.ok(v.en&&v.ar&&v.example.includes(v.en));assert.ok(!hasArabic(v.example),"Vocabulary examples must be English");}
 assert.ok(l.speak&&l.write&&l.repeat);
 const q=l.quiz[0];assert.ok(q.q&&!hasArabic(q.q),"Quiz question must be English");
 assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);
 assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<3);
}
assert.equal(new Set(lessons.flatMap(x=>x.story.map(s=>s.en))).size,150);
assert.equal(new Set(lessons.flatMap(x=>x.dialogue.map(s=>s.en))).size,150);
assert.equal(new Set(lessons.flatMap(x=>x.expressions.map(e=>e.en))).size,150);
assert.equal(new Set(lessons.flatMap(x=>x.vocab.map(v=>v.en))).size,150);
assert.equal(new Set(lessons.map(x=>x.quiz[0].q)).size,50);
assert.equal(new Set(lessons.map(x=>x.quiz[0].answer)).size,3);
console.log("PASS C2: 10 topics, 50 lessons, bilingual story/dialogue, 150 unique expressions and vocabulary items, English-only language fields, and varied quiz answers.");