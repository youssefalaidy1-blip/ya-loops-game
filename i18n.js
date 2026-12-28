"use strict";
/* ===== Arabic / English UI toggle (dictionary in i18n-data.js: I18N_DICT) =====
   Translates the interface (buttons, headings, level names, game UI).
   Lesson/question content itself stays as written (C++ explanations are
   in Arabic; the English course is bilingual by design). */
(function () {
  const KEY = "ya_lang";
  const EXTRA = {
    "🎬 فيديوهات الشرح — درس لكل مستوى": "🎬 Lesson Videos — One per Level",
    "← رجوع لكورس C++": "← Back to the C++ Course",
    "↺ تصفير تقدم الإنجليزي": "↺ Reset English Progress",
    "← كل المستويات": "← All Levels",
    "← دروس المستوى": "← Level Lessons",
    "📝 اختبار المستوى": "📝 Level Quiz",
    "ابدأ الاختبار ▶": "Start the Quiz ▶",
    "📚 الشرح": "📚 Explanation",
    "🔤 كلمات الدرس — دوس 🔊 واسمع وكرر": "🔤 Lesson Words — Tap 🔊, Listen & Repeat",
    "💬 أمثلة — اسمع وكرر بصوت عالي": "💬 Examples — Listen & Repeat Out Loud",
    "✅ خلصت الدرس ده": "✅ I Finished This Lesson",
    "✅ الدرس مخلّص": "✅ Lesson Done",
    "✅ خلصته": "✅ Done",
    "الدرس اللي بعده ←": "Next Lesson ←",
    "→ الدرس اللي قبله": "→ Previous Lesson",
    "📝 ادخل الاختبار": "📝 Take the Quiz",
    "📝 اختبار إنجليزي": "📝 English Quiz",
    "السؤال اللي بعده ←": "Next Question ←",
    "شوف النتيجة 🏁": "See the Result 🏁",
    "↺ العب الاختبار تاني": "↺ Play the Quiz Again",
    "📚 دروس المستوى": "📚 Level Lessons",
    "🗺️ كل المستويات": "🗺️ All Levels",
    "✖ اقفل": "✖ Close",
    "ذِكْرٌ وَآيَة": "Dhikr & Verse",
    "ذكر تاني ↻": "Another Dhikr ↻",
    "تصفير العدّاد": "Reset counter"
  };
  const dict = Object.assign({}, (typeof I18N_DICT !== "undefined" ? I18N_DICT : {}), EXTRA);
  const originals = new WeakMap();
  let lang = "ar";
  try { lang = localStorage.getItem(KEY) === "en" ? "en" : "ar"; } catch (e) {}
  let observer = null;

  function translateNode(node) {
    const raw = node.nodeValue;
    if (!raw || !/[\u0600-\u06FF]/.test(raw)) return;
    if (!originals.has(node)) originals.set(node, raw);
    const orig = originals.get(node);
    const trimmed = orig.trim();
    if (dict[trimmed]) {
      node.nodeValue = orig.replace(trimmed, dict[trimmed]);
      return;
    }
    /* fragment replacement for dynamic strings with numbers interpolated */
    let out = orig, changed = false;
    for (const k in dict) {
      if (k.length >= 4 && out.includes(k)) { out = out.split(k).join(dict[k]); changed = true; }
    }
    if (changed) node.nodeValue = out;
  }
  function walk(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => {
        const p = n.parentNode;
        if (!p || /SCRIPT|STYLE|TEXTAREA/.test(p.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(translateNode);
  }
  function restore(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => { if (originals.has(n)) n.nodeValue = originals.get(n); });
  }
  function apply() {
    const btn = document.getElementById("langToggleBtn");
    if (observer) observer.disconnect();
    if (lang === "en") {
      document.documentElement.lang = "en";
      document.documentElement.dir = "ltr";
      document.title = "YA C++ | Learn C++ from Zero, the Easy Way — Youssef Alaidy";
      walk(document.body);
      if (btn) btn.textContent = "🇪🇬 عربي";
      observer = new MutationObserver(muts => {
        observer.disconnect();
        muts.forEach(m => m.addedNodes.forEach(n => {
          if (n.nodeType === 3) translateNode(n);
          else if (n.nodeType === 1) walk(n);
        }));
        observer.observe(document.body, { childList: true, subtree: true });
      });
      observer.observe(document.body, { childList: true, subtree: true });
    } else {
      document.documentElement.lang = "ar";
      document.documentElement.dir = "rtl";
      document.title = "YA C++\u200e | تعلم C++\u200e من الصفر بطريقة سهلة — Youssef Alaidy";
      restore(document.body);
      if (btn) btn.textContent = "🇬🇧 EN";
    }
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }
  window.toggleLang = function () {
    lang = lang === "en" ? "ar" : "en";
    apply();
  };
  function init() { if (lang === "en") apply(); }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();
})();
