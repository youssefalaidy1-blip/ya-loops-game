"use strict";
/* ===== Clear back-to-C++ button inside the English course =====
   Visible on every English screen (home / level / lesson / quiz / result)
   whenever #english is shown; hidden everywhere else.
   Clicking it returns to the C++ home (closeEnglish -> renderHome). */
(function () {
  function label() {
    return document.documentElement.lang === "en"
      ? "Back to C++"
      : "رجوع لـ C++";
  }

  function init() {
    var english = document.getElementById("english");
    if (!english || document.getElementById("backToCppBtn")) return;

    var btn = document.createElement("button");
    btn.id = "backToCppBtn";
    btn.type = "button";
    btn.className = "back-to-cpp";
    btn.hidden = true;
    btn.setAttribute("aria-label", label());
    btn.innerHTML = '<span class="back-arrow" aria-hidden="true">⬅️</span><span class="back-label"></span>';
    btn.querySelector(".back-label").textContent = label();
    document.body.appendChild(btn);

    btn.addEventListener("click", function () {
      if (typeof closeEnglish === "function") {
        closeEnglish();
      } else {
        english.classList.add("hidden");
        ["game", "result"].forEach(function (id) {
          var el = document.getElementById(id);
          if (el) el.classList.add("hidden");
        });
        var home = document.getElementById("home");
        if (home) home.classList.remove("hidden");
        window.scrollTo({ top: 0 });
      }
      sync();
    });

    function sync() {
      var open = !english.classList.contains("hidden");
      btn.hidden = !open;
      btn.querySelector(".back-label").textContent = label();
      btn.setAttribute("aria-label", label());
    }

    /* English screens re-render #english and toggle .hidden on it;
       watch that class (and the page language) to stay in sync. */
    new MutationObserver(sync).observe(english, { attributes: true, attributeFilter: ["class"] });
    new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    sync();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
