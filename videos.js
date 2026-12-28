"use strict";
/* ===== C++ lesson videos (data in cpp-videos-data.js: CPP_VIDEOS) =====
   Injects a videos section into the home page + a player modal.
   One video per level (18), same order as the levels. */
(function () {
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/C\+\+/g, '<bdi dir="ltr">C++</bdi>');
  }
  let current = 0;

  function buildSection() {
    const levels = document.getElementById("levels");
    if (!levels || document.getElementById("cppVideos")) return;
    const sec = document.createElement("section");
    sec.id = "cppVideos";
    sec.innerHTML = `
      <h2 class="section-title">🎬 فيديوهات الشرح — درس لكل مستوى</h2>
      <p class="section-sub">١٨ فيديو بيغطوا <bdi dir="ltr">C++</bdi> كلها بنفس ترتيب المستويات: شوف فيديو الدرس الأول، وبعدين حل أسئلة مستواه تحت. الفكرة بسيطة!</p>
      <div class="vid-grid">
        ${CPP_VIDEOS.map((v, i) => `
          <button class="vid-card" type="button" onclick="openCppVideo(${i})">
            <span class="num">${i + 1}</span><span class="play">🎬</span>
            <h3>${esc(v.title)}</h3><p>${esc(v.goal)}</p>
          </button>`).join("")}
      </div>`;
    levels.parentNode.insertBefore(sec, levels.nextSibling);

    const modal = document.createElement("div");
    modal.className = "vid-modal"; modal.id = "vidModal";
    modal.setAttribute("role", "dialog"); modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `<div class="vid-box" id="vidBox"></div>`;
    modal.addEventListener("click", e => { if (e.target === modal) closeCppVideo(); });
    document.body.appendChild(modal);
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && modal.classList.contains("open")) closeCppVideo();
    });
  }

  window.openCppVideo = function (i) {
    current = i;
    const v = CPP_VIDEOS[i];
    const box = document.getElementById("vidBox");
    box.innerHTML = `
      <h3>🎬 ${esc(v.title)}</h3>
      <p class="goal">🎯 ${esc(v.goal)}</p>
      <video controls autoplay playsinline preload="metadata" src="videos/cpp-${String(i + 1).padStart(2, "0")}.mp4"></video>
      <div class="vid-actions">
        ${i > 0 ? `<button class="btn ghost" type="button" onclick="openCppVideo(${i - 1})">→ الدرس اللي قبله</button>` : ""}
        ${i + 1 < CPP_VIDEOS.length ? `<button class="btn" type="button" onclick="openCppVideo(${i + 1})">الدرس اللي بعده ←</button>` : ""}
        <button class="btn ghost" type="button" onclick="closeCppVideo()">✖ اقفل</button>
      </div>`;
    document.getElementById("vidModal").classList.add("open");
  };
  window.closeCppVideo = function () {
    const modal = document.getElementById("vidModal");
    const vid = modal.querySelector("video");
    if (vid) { vid.pause(); vid.removeAttribute("src"); vid.load(); }
    modal.classList.remove("open");
  };

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", buildSection);
  else buildSection();
})();
