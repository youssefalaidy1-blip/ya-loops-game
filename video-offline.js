"use strict";
/* Offline video notice (separate file).
   Videos (36 files, ~73MB) are deliberately NOT cached by sw.js, so offline
   the player would be empty. Wrap every <video> (C++ modal + English lessons,
   both created dynamically) and show «الفيديو محتاج إنترنت» inside it when
   offline or when the video fails to load. Poster = app icon. */
(function () {
  function msgText() {
    var en = document.documentElement.lang === "en";
    return en
      ? "📡 This video needs internet<small>Lessons and questions still work offline.</small>"
      : "📡 الفيديو محتاج إنترنت<small>الشرح والأسئلة شغالين أوفلاين عادي.</small>";
  }
  function refresh(wrap) {
    var off = !navigator.onLine || wrap.dataset.failed === "1";
    wrap.classList.toggle("is-offline", off);
    var m = wrap.querySelector(".vid-offline-msg");
    if (m) m.innerHTML = msgText();
  }
  function refreshAll() {
    document.querySelectorAll(".vid-offline-wrap").forEach(refresh);
  }
  function wrapVideo(v) {
    if (v.closest(".vid-offline-wrap")) return;
    if (!v.getAttribute("poster")) v.setAttribute("poster", "icon-512.png");
    var wrap = document.createElement("div");
    wrap.className = "vid-offline-wrap";
    v.parentNode.insertBefore(wrap, v);
    wrap.appendChild(v);
    var m = document.createElement("div");
    m.className = "vid-offline-msg";
    m.setAttribute("role", "status");
    wrap.appendChild(m);
    v.addEventListener("error", function () { wrap.dataset.failed = "1"; refresh(wrap); }, true);
    v.addEventListener("canplay", function () { delete wrap.dataset.failed; refresh(wrap); });
    v.addEventListener("playing", function () { delete wrap.dataset.failed; refresh(wrap); });
    refresh(wrap);
  }
  function scan(root) {
    (root || document).querySelectorAll("video").forEach(wrapVideo);
  }
  var mo = new MutationObserver(function (muts) {
    muts.forEach(function (mu) {
      mu.addedNodes.forEach(function (n) {
        if (n.nodeType !== 1) return;
        if (n.tagName === "VIDEO") wrapVideo(n);
        else if (n.querySelectorAll) scan(n);
      });
    });
  });
  function start() {
    scan(document);
    mo.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("offline", refreshAll);
    window.addEventListener("online", function () {
      document.querySelectorAll(".vid-offline-wrap").forEach(function (w) {
        delete w.dataset.failed;
        var v = w.querySelector("video");
        if (v && v.networkState === 3) v.load(); /* NETWORK_NO_SOURCE: retry */
      });
      refreshAll();
    });
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", start);
  else start();
})();
