"use strict";
/* ===== Top course toggle (header only) =====
   In C++ the top button says English course; inside the English course
   the same top button becomes C++. No bottom/floating buttons. */
(function () {
  function isEnglishOpen() {
    var el = document.getElementById("english");
    return !!el && !el.classList.contains("hidden");
  }
  function sync() {
    var btn = document.getElementById("courseToggleBtn");
    if (!btn) return;
    var en = document.documentElement.lang === "en";
    var open = isEnglishOpen();
    btn.textContent = open
      ? (en ? "💻 C++ Course" : "💻 كورس C++")
      : (en ? "🇬🇧 English Course" : "🇬🇧 كورس إنجليزي");
    btn.classList.toggle("course-toggle-cpp", open);
    btn.setAttribute("aria-label", btn.textContent);
  }
  window.toggleCourse = function () {
    if (isEnglishOpen()) {
      if (typeof closeEnglish === "function") closeEnglish();
    } else if (typeof openEnglish === "function") {
      openEnglish();
    }
    sync();
  };
  function init() {
    var english = document.getElementById("english");
    if (english) {
      new MutationObserver(sync).observe(english, { attributes: true, attributeFilter: ["class"] });
    }
    new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    /* brand logo returns to C++ home */
    var brand = document.querySelector(".brand");
    if (brand) brand.addEventListener("click", function () { setTimeout(sync, 0); });
    sync();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
