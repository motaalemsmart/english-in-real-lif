(() => {
  "use strict";
  const topics = window.REAL_LIFE_TOPICS || [];
  const lessons = window.REAL_LIFE_LESSONS || [];
  const $ = (s, root=document) => root.querySelector(s);
  const storeKey = "motaalemsmart-real-life-a1-v1";
  let progress = loadProgress();
  let activeTopic = null;
  let activeLesson = null;
  const topicIcons = ["👋","☀️","🏠","☕","🛍️","🧭","🎨","✈️","💼","🆘"];
  function loadProgress(){try{return JSON.parse(localStorage.getItem(storeKey))||{completed:[],scores:{}}}catch{return {completed:[],scores:{}}}}
  function saveProgress(){try{localStorage.setItem(storeKey,JSON.stringify(progress))}catch{toast("تعذر حفظ التقدم في هذا المتصفح.")} updateProgress()}
  function toast(msg){const n=document.createElement("div");n.className="toast";n.textContent=msg;document.body.append(n);setTimeout(()=>n.remove(),2600)}
  function topicLessons(id){return lessons.filter(x=>x.topicId===id)}
  function updateProgress(){
    const done=progress.completed.length, pct=Math.round(done/50*100);
    $("#progressText").textContent=done+" من 50 درسًا";
    $("#progressPercent").textContent=pct+"% مكتمل";
    $("#progressBar").style.width=pct+"%";
    document.querySelectorAll("[data-topic-progress]").forEach(el=>{const id=Number(el.dataset.topicProgress);el.textContent=topicLessons(id).filter(x=>progress.completed.includes(x.id)).length+"/5 مكتملة"});
  }
  function renderTopics(){
    $("#topics").innerHTML=topics.map((t,i)=>{const done=topicLessons(t.id).filter(x=>progress.completed.includes(x.id)).length;return `<article class="topic-card"><div class="topic-icon">${topicIcons[i]}</div><div><h3>${t.title}</h3><p>${t.description}</p></div><span class="topic-progress" data-topic-progress="${t.id}">${done}/5 مكتملة</span><button type="button" data-open-topic="${t.id}">عرض الدروس الخمسة ←</button></article>`}).join("");
    updateProgress();
  }
  function openTopic(id){activeTopic=id;const t=topics.find(x=>x.id===id);const list=topicLessons(id);$("#lessonView").hidden=false;$("#lessonView").innerHTML=`<div class="lesson-top"><button class="back-btn" id="backTopics">← كل الموضوعات</button><span class="count-chip">${list.length} دروس</span></div><div class="lesson-card"><span class="lesson-kicker">A1 · TOPIC ${String(id).padStart(2,"0")}</span><h2>${t.title}</h2><p class="lesson-intro">${t.description}</p><div class="topic-lessons">${list.map((l,i)=>`<article class="exercise"><p>${progress.completed.includes(l.id)?"✓ ":""}الدرس ${i+1}: ${l.title}</p><small class="translation">${l.scene}</small><div class="lesson-actions"><button class="primary-btn" data-open-lesson="${l.id}">${progress.completed.includes(l.id)?"مراجعة الدرس":"ابدأ الدرس"} ←</button></div></article>`).join("")}</div>${id===3||id===4||id===5||id===6||id===7||id===8||id===9||id===10? "" : ""}</div>`;$("#lessonView").scrollIntoView({behavior:"smooth"});}
  function section(title,content){return `<section class="lesson-section"><h3>${title}</h3>${content}</section>`}
  function renderLesson(id){
    const l=lessons.find(x=>x.id===id);if(!l)return;activeLesson=id;activeTopic=l.topicId;
    const story=l.story.map(s=>`<p><bdi dir="ltr">${s.en}</bdi><br><span class="translation">${s.ar}</span></p>`).join("");
    const dialogue=l.dialogue.map(d=>`<div class="dialogue-line"><b>${d.who} · <bdi dir="ltr">${d.en}</bdi></b><span class="translation">${d.ar}</span><button class="speak-btn" data-speak="${encodeURIComponent(d.en)}">استمع للنطق 🔊</button></div>`).join("");
    const expressions=l.expressions.map(e=>`<div class="expression"><bdi dir="ltr"><b>${e.en}</b></bdi><small>${e.ar} · ${e.use}</small><button class="speak-btn" data-speak="${encodeURIComponent(e.en)}">🔊 نطق</button></div>`).join("");
    const vocab=l.vocab.map(v=>`<div class="vocab"><bdi dir="ltr"><b>${v.en}</b></bdi><small>${v.ar} · ${v.example}</small></div>`).join("");
    const exercises=l.quiz.map((q,i)=>`<div class="exercise" data-question="${i}"><p>${i+1}. ${q.q}</p><div class="answer-options">${q.options.map((o,j)=>`<button type="button" data-answer="${j}" data-correct="${q.answer}">${o}</button>`).join("")}</div><div class="feedback" aria-live="polite"></div></div>`).join("");
    $("#lessonView").hidden=false;
    $("#lessonView").innerHTML=`<div class="lesson-top"><button class="back-btn" id="backTopic">← العودة إلى ${topics.find(t=>t.id===l.topicId).title}</button><span class="count-chip">الدرس ${l.id} من 50</span></div><article class="lesson-card"><span class="lesson-kicker">ENGLISH IN REAL LIFE · A1</span><h2>${l.title}</h2><p class="lesson-intro">${l.scene}</p>
    ${section("1. القصة القصيرة · The Story",`<div class="story-box">${story}</div>`)}
    ${section("2. حوار من الحياة اليومية · Real Dialogue",`<div class="dialogue">${dialogue}</div>`)}
    ${section("3. تعبيرات تستخدمها كل يوم",`<div class="expression-list">${expressions}</div>`)}
    ${section("4. مفردات في السياق · Vocabulary",`<div class="vocab-grid">${vocab}</div>`)}
    ${section("5. استمع وكرر · Listen & Repeat",`<div class="task-box"><p>اضغط على زر النطق بجوار الجمل، ثم كررها بصوت واضح. النطق يستخدم صوت اللغة الإنجليزية المتاح في جهازك.</p><button class="speak-btn" data-speak="${encodeURIComponent(l.repeat)}">🔊 استمع إلى جملة التدريب</button></div>`)}
    ${section("6. اختبر فهمك · Quick Check",exercises)}
    ${section("7. تحدث واكتب · Your Turn",`<div class="task-box"><p><b>تحدث:</b> ${l.speak}</p><p><b>اكتب:</b> ${l.write}</p></div>`)}
    <div class="lesson-actions"><button class="primary-btn" id="completeLesson">✓ ${progress.completed.includes(l.id)?"تم إكمال هذا الدرس":"إنهاء الدرس وحفظ التقدم"}</button><button class="secondary-btn" id="showTopicReview">قائمة الدروس</button></div></article><div class="lesson-nav"><button class="secondary-btn" id="prevLesson" ${l.id===1?"disabled":""}>→ الدرس السابق</button><button class="primary-btn" id="nextLesson" ${l.id===50?"disabled":""}>الدرس التالي ←</button></div>`;
    $("#lessonView").scrollIntoView({behavior:"smooth"});
  }
  function speak(text){if(!("speechSynthesis" in window)){toast("ميزة النطق غير مدعومة في هذا المتصفح.");return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="en-US";u.rate=.86;const voices=speechSynthesis.getVoices();const voice=voices.find(v=>v.lang.toLowerCase().startsWith("en-us"))||voices.find(v=>v.lang.toLowerCase().startsWith("en"));if(voice)u.voice=voice;speechSynthesis.speak(u)}
  document.addEventListener("click",e=>{
    const topic=e.target.closest("[data-open-topic]");if(topic){openTopic(Number(topic.dataset.openTopic));return}
    const lesson=e.target.closest("[data-open-lesson]");if(lesson){renderLesson(Number(lesson.dataset.openLesson));return}
    const answer=e.target.closest("[data-answer]");if(answer){const box=answer.closest("[data-question]");if(box.dataset.answered)return;box.dataset.answered="1";const correct=Number(answer.dataset.correct),chosen=Number(answer.dataset.answer);box.querySelectorAll("button").forEach((b,i)=>{b.disabled=true;if(i===correct)b.classList.add("correct")});if(chosen!==correct)answer.classList.add("wrong");box.querySelector(".feedback").textContent=chosen===correct?"أحسنت! إجابة صحيحة.":"ليست هذه الإجابة. راجع الاختيار الصحيح المميز.";return}
    const audio=e.target.closest("[data-speak]");if(audio){speak(decodeURIComponent(audio.dataset.speak));return}
    if(e.target.id==="backTopics"){ $("#lessonView").hidden=true;$("#topics").scrollIntoView({behavior:"smooth"});return}
    if(e.target.id==="backTopic"){openTopic(activeTopic);return}
    if(e.target.id==="completeLesson"){if(!progress.completed.includes(activeLesson))progress.completed.push(activeLesson);saveProgress();e.target.textContent="✓ تم حفظ إكمال الدرس";toast("تم حفظ تقدمك على هذا الجهاز.");return}
    if(e.target.id==="showTopicReview"){openTopic(activeTopic);return}
    if(e.target.id==="nextLesson"&&activeLesson<50){renderLesson(activeLesson+1);return}
    if(e.target.id==="prevLesson"&&activeLesson>1){renderLesson(activeLesson-1);return}
  });
  $("#resetProgress").addEventListener("click",()=>{if(confirm("هل تريد حذف تقدمك ونتائجك المحفوظة على هذا الجهاز؟")){progress={completed:[],scores:{}};saveProgress();renderTopics();toast("تمت إعادة ضبط التقدم.");}});
  $("#themeToggle").addEventListener("click",()=>{document.body.classList.toggle("dark");try{localStorage.setItem("real-life-theme",document.body.classList.contains("dark")?"dark":"light")}catch{}});
  try{if(localStorage.getItem("real-life-theme")==="dark")document.body.classList.add("dark")}catch{}
  renderTopics();
})();