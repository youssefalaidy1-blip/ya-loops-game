"use strict";
/* ===== English course engine (data in english-data.js: EN_LEVELS) =====
   Beginner course for Youssef and his classmates: levels -> lessons
   (video + points + vocab with pronunciation + examples) -> quiz.
   Progress saved on device, separate from C++ progress. */
const EN_KEY = "ya_english_v1";
let enSave = { unlocked: 1, best: {}, stars: {}, lessonsDone: {} };
try {
  const p = JSON.parse(localStorage.getItem(EN_KEY) || "null");
  if (p && typeof p === "object" && !Array.isArray(p))
    enSave = {
      unlocked: Math.max(1, parseInt(p.unlocked) || 1),
      best: (p.best && typeof p.best === "object") ? p.best : {},
      stars: (p.stars && typeof p.stars === "object") ? p.stars : {},
      lessonsDone: (p.lessonsDone && typeof p.lessonsDone === "object") ? p.lessonsDone : {}
    };
} catch (e) { /* keep defaults */ }
function enPersist() { try { localStorage.setItem(EN_KEY, JSON.stringify(enSave)); } catch (e) {} }
const enEl = id => document.getElementById(id);
function enEsc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
/* wrap Latin runs so RTL text does not flip them */
function enMix(s) {
  return enEsc(s).replace(/([A-Za-z][A-Za-z0-9 ,;:'’\-+()./]*[A-Za-z0-9.)])/g,
    '<span class="en-text" dir="ltr">$1</span>');
}
let enQuiz = null; // {level, idx, score, correct, answered, wrong[]}

function openEnglish() {
  ["home", "game", "result"].forEach(id => enEl(id).classList.add("hidden"));
  enEl("english").classList.remove("hidden");
  renderEnglishHome();
  window.scrollTo({ top: 0 });
}
function closeEnglish() {
  enEl("english").classList.add("hidden");
  if (typeof renderHome === "function") renderHome();
  window.scrollTo({ top: 0 });
}
function enTotalLessons() { return EN_LEVELS.reduce((a, l) => a + l.lessons.length, 0); }
function enTotalQuiz() { return EN_LEVELS.reduce((a, l) => a + l.quiz.length, 0); }

function renderEnglishHome() {
  const doneLessons = Object.keys(enSave.lessonsDone).length;
  const totalScore = Object.values(enSave.best).reduce((a, b) => a + b, 0);
  enEl("english").innerHTML = `
    <div class="en-hero">
      <div style="font-size:52px">🇬🇧</div>
      <h2>كورس <span class="blue">English</span> من الصفر</h2>
      <p class="en-sub">إنجليزي ببساطة وبالعربي: ${EN_LEVELS.length} مستويات، ${enTotalLessons()} درس بفيديو شرح ونطق،
      و${enTotalQuiz()} سؤال تدريبي. امشِ بالترتيب: شوف فيديو الدرس، اقرا الكلمات وكرر النطق، وبعد دروس المستوى حل الاختبار.</p>
      <div class="en-stats">
        <div class="stat"><b>${totalScore}</b><span>🏆 مجموع نقاطك</span></div>
        <div class="stat"><b>${doneLessons} / ${enTotalLessons()}</b><span>📚 دروس خلصتها</span></div>
        <div class="stat"><b>${enTotalQuiz()}</b><span>❓ سؤال تدريبي</span></div>
      </div>
      <div class="en-actions" style="justify-content:center">
        <button class="btn ghost" onclick="closeEnglish()">← رجوع لكورس C++</button>
        <button class="btn ghost" onclick="enReset()">↺ تصفير تقدم الإنجليزي</button>
      </div>
    </div>
    <div class="en-levels">
      ${EN_LEVELS.map((lv, i) => {
        const locked = i + 1 > enSave.unlocked;
        const st = Math.max(0, Math.min(3, parseInt(enSave.stars[i]) || 0));
        const best = enSave.best[i];
        const doneCount = lv.lessons.filter((_, j) => enSave.lessonsDone[i + "-" + j]).length;
        return `<button class="en-level" ${locked ? "disabled" : ""} onclick="openEnLevel(${i})">
          <span class="num">${i + 1}</span><span class="icon">${locked ? "🔒" : lv.icon}</span>
          <h3>${enEsc(lv.name)}</h3><p>${enMix(lv.desc)}</p>
          <div class="meta"><span>${lv.lessons.length} دروس بفيديو · ${lv.quiz.length} أسئلة · خلصت ${doneCount}/${lv.lessons.length} دروس</span>
          <span class="stars">${"★".repeat(st)}${"☆".repeat(3 - st)}</span></div>
          <div class="meta"><span>${locked ? "خلّص اختبار اللي قبله عشان تفتحه" : best !== undefined ? "أفضل نتيجة: " + best + " نقطة · ادخل تاني" : "جاهز؟ دوس وابدأ ▶"}</span></div>
        </button>`;
      }).join("")}
    </div>`;
}
function enReset() {
  if (confirm("متأكد؟ هيتمسح تقدمك في كورس الإنجليزي بس.")) {
    enSave = { unlocked: 1, best: {}, stars: {}, lessonsDone: {} };
    enPersist(); renderEnglishHome();
  }
}

function openEnLevel(i) {
  const lv = EN_LEVELS[i];
  enEl("english").innerHTML = `
    <button class="btn ghost en-back" onclick="renderEnglishHome();window.scrollTo({top:0})">← كل المستويات</button>
    <h2 class="section-title">${lv.icon} ${enEsc(lv.name)}</h2>
    <p class="section-sub">${enMix(lv.desc)} شوف الدروس بالترتيب، وبعدين حل الاختبار عشان تفتح المستوى اللي بعده.</p>
    <div class="en-lessons">
      ${lv.lessons.map((ls, j) => `
        <button class="en-lesson" onclick="openEnLesson(${i},${j})">
          <span class="n">${j + 1}</span>
          <span><h4>🎬 ${enEsc(ls.title)}</h4><p>${enMix(ls.goal)}</p></span>
          ${enSave.lessonsDone[i + "-" + j] ? '<span class="done">✅ خلصته</span>' : ""}
        </button>`).join("")}
    </div>
    <div class="en-card" style="text-align:center">
      <h3>📝 اختبار المستوى</h3>
      <p class="en-sub">${lv.quiz.length} أسئلة على دروس المستوى. هات ٥٠٪ على الأقل عشان تفتح المستوى اللي بعده، و٩٠٪ يعني ٣ نجوم ⭐</p>
      <div class="en-actions" style="justify-content:center">
        <button class="btn en-btn-blue" onclick="startEnQuiz(${i})">ابدأ الاختبار ▶</button>
      </div>
    </div>`;
  window.scrollTo({ top: 0 });
}

function openEnLesson(i, j) {
  const lv = EN_LEVELS[i], ls = lv.lessons[j];
  const done = !!enSave.lessonsDone[i + "-" + j];
  enEl("english").innerHTML = `
    <button class="btn ghost en-back" onclick="openEnLevel(${i})">← دروس المستوى</button>
    <div class="en-card">
      <h3>🎬 الدرس ${j + 1}: ${enEsc(ls.title)}</h3>
      <p class="en-goal">🎯 ${enMix(ls.goal)}</p>
      <video class="en-video" controls preload="metadata" playsinline src="videos/en-${i + 1}-${j + 1}.mp4"></video>
      <h3 style="margin-top:22px">📚 الشرح</h3>
      <ul class="en-points">${ls.points.map(p => `<li>${enMix(p)}</li>`).join("")}</ul>
      <h3 style="margin-top:22px">🔤 كلمات الدرس — دوس 🔊 واسمع وكرر</h3>
      <div class="en-vocab">
        ${ls.vocab.map((v, k) => `<div class="en-word"><b dir="ltr">${enEsc(v[0])}</b><span>${enEsc(v[1])}</span>
          <button class="en-speak" type="button" onclick="enSpeakWord(${i},${j},${k})" aria-label="اسمع النطق">🔊</button></div>`).join("")}
      </div>
      <h3 style="margin-top:22px">💬 أمثلة — اسمع وكرر بصوت عالي</h3>
      ${ls.examples.map((ex, k) => `<div class="en-example">
          <div class="sent"><span dir="ltr">${enEsc(ex[0])}</span>
          <button class="en-speak" type="button" onclick="enSpeakExample(${i},${j},${k})" aria-label="اسمع النطق">🔊</button></div>
          <div class="tr">${enMix(ex[1])}</div></div>`).join("")}
      <div class="en-actions">
        <button class="btn ${done ? "ghost" : "green"}" onclick="enMarkLesson(${i},${j})">${done ? "✅ الدرس مخلّص" : "✅ خلصت الدرس ده"}</button>
        ${j + 1 < lv.lessons.length
          ? `<button class="btn en-btn-blue" onclick="openEnLesson(${i},${j + 1})">الدرس اللي بعده ←</button>`
          : `<button class="btn en-btn-blue" onclick="startEnQuiz(${i})">📝 ادخل الاختبار</button>`}
        ${j > 0 ? `<button class="btn ghost" onclick="openEnLesson(${i},${j - 1})">→ الدرس اللي قبله</button>` : ""}
      </div>
    </div>`;
  window.scrollTo({ top: 0 });
}
function enMarkLesson(i, j) {
  enSave.lessonsDone[i + "-" + j] = 1; enPersist(); openEnLesson(i, j);
}
function enSpeak(text) {
  try {
    if (!("speechSynthesis" in window)) { alert("النطق مش متاح في المتصفح ده، شوف فيديو الدرس فيه النطق 🎬"); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US"; u.rate = 0.88;
    const v = speechSynthesis.getVoices().find(v => /^en/i.test(v.lang));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch (e) { /* ignore */ }
}
function enSpeakWord(i, j, k) { enSpeak(EN_LEVELS[i].lessons[j].vocab[k][0]); }
function enSpeakExample(i, j, k) { enSpeak(EN_LEVELS[i].lessons[j].examples[k][0]); }

/* ===== Quiz ===== */
function startEnQuiz(i) {
  enQuiz = { level: i, idx: 0, score: 0, correct: 0, answered: false, wrong: [] };
  renderEnQ();
}
function renderEnQ() {
  const lv = EN_LEVELS[enQuiz.level], q = lv.quiz[enQuiz.idx];
  enQuiz.answered = false;
  enEl("english").innerHTML = `
    <div class="en-hud">
      <button class="btn ghost" onclick="openEnLevel(${enQuiz.level})">← خروج</button>
      <span class="pill">🇬🇧 ${enEsc(lv.name.split(":")[0])} · سؤال ${enQuiz.idx + 1}/${lv.quiz.length}</span>
      <span class="pill">🏆 ${enQuiz.score}</span>
    </div>
    <div class="en-progress"><i style="width:${(enQuiz.idx / lv.quiz.length) * 100}%"></i></div>
    <div class="en-card" aria-live="polite">
      <span class="qtype">📝 اختبار إنجليزي</span>
      <h3 style="margin-top:12px">${enMix(q.q)}</h3>
      <div class="options">
        ${q.options.map((o, k) => `<button class="en-quiz-opt" onclick="answerEnQ(${k})">
          <span class="optnum">${k + 1}</span> ${enMix(o)}</button>`).join("")}
      </div>
      <div class="feedback" id="enFeedback"></div>
      <div class="en-actions" id="enNextWrap"></div>
    </div>`;
  window.scrollTo({ top: 0 });
}
function answerEnQ(k) {
  if (!enQuiz || enQuiz.answered) return;
  enQuiz.answered = true;
  const lv = EN_LEVELS[enQuiz.level], q = lv.quiz[enQuiz.idx];
  const ok = k === q.answer;
  if (ok) { enQuiz.score += 100; enQuiz.correct++; }
  else enQuiz.wrong.push(q);
  document.querySelectorAll(".en-quiz-opt").forEach((b, idx) => {
    b.disabled = true;
    if (idx === q.answer) b.classList.add("correct");
    else if (idx === k) b.classList.add("wrong");
  });
  const fb = enEl("enFeedback");
  fb.className = "feedback show " + (ok ? "ok" : "bad");
  fb.innerHTML = `<b class="head">${ok ? "✅ برافو! +100" : "❌ مش دي، الصح متعلّم بالأخضر"}</b><br>${enMix(q.exp)}`;
  const last = enQuiz.idx + 1 >= lv.quiz.length;
  enEl("enNextWrap").innerHTML =
    `<button class="btn en-btn-blue" onclick="nextEnQ()">${last ? "شوف النتيجة 🏁" : "السؤال اللي بعده ←"}</button>`;
}
function nextEnQ() {
  enQuiz.idx++;
  if (enQuiz.idx >= EN_LEVELS[enQuiz.level].quiz.length) return finishEnQuiz();
  renderEnQ();
}
function finishEnQuiz() {
  const i = enQuiz.level, lv = EN_LEVELS[i];
  const max = lv.quiz.length * 100, pct = enQuiz.score / max;
  const passed = pct >= 0.5;
  const stars = !passed ? 0 : pct >= 0.9 ? 3 : pct >= 0.75 ? 2 : 1;
  if (enSave.best[i] === undefined || enQuiz.score > enSave.best[i]) enSave.best[i] = enQuiz.score;
  if (stars > (enSave.stars[i] || 0)) enSave.stars[i] = stars;
  if (passed && i + 2 > enSave.unlocked && i + 1 < EN_LEVELS.length) enSave.unlocked = i + 2;
  enPersist();
  const last = i === EN_LEVELS.length - 1;
  enEl("english").innerHTML = `
    <div class="en-card result">
      <div class="big">${passed ? (last ? "🏆" : "🎉") : "💪"}</div>
      <h2>${passed ? (last ? "خلصت كورس الإنجليزي كله يا بطل!" : "أحسنت! فتحت المستوى اللي بعده") : "قربت! محتاج ٥٠٪ على الأقل"}</h2>
      <div class="stars" style="font-size:34px">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</div>
      <p>نتيجتك: <b style="color:#fff">${enQuiz.score} / ${max}</b> نقطة (${Math.round(pct * 100)}٪)<br>
      إجابات صح: ${enQuiz.correct} من ${lv.quiz.length}</p>
      ${enQuiz.wrong.length
        ? `<div class="mistakes"><b>📌 راجع دول:</b><br>${enQuiz.wrong.map(q => "• " + enMix(q.q) + "<br>الصح: " + enMix(q.options[q.answer])).join("<br>")}</div>`
        : `<div class="mistakes">🌟 مفيش غلطات. ممتاز!</div>`}
      <div class="en-actions" style="justify-content:center">
        <button class="btn ghost" onclick="startEnQuiz(${i})">↺ العب الاختبار تاني</button>
        <button class="btn ghost" onclick="openEnLevel(${i})">📚 دروس المستوى</button>
        ${passed && !last ? `<button class="btn en-btn-blue" onclick="openEnLevel(${i + 1})">المستوى اللي بعده ←</button>` : ""}
        <button class="btn ${passed && !last ? "ghost" : "en-btn-blue"}" onclick="renderEnglishHome();window.scrollTo({top:0})">🗺️ كل المستويات</button>
      </div>
      <p style="margin-top:18px">عايز تكمل تعلم؟ تابعني على <a href="https://t.me/youssef_alaidy" target="_blank" rel="noopener" style="color:var(--silver);font-weight:800">تيليجرام @youssef_alaidy ✈️</a></p>
    </div>`;
  window.scrollTo({ top: 0 });
}
/* brand logo (goHome) must also hide the English course */
document.addEventListener("DOMContentLoaded", () => {
  const brand = document.querySelector(".brand");
  if (brand) brand.addEventListener("click", () => enEl("english").classList.add("hidden"));
});
