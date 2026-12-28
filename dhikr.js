"use strict";
/* ===== Dhikr card: rotating verses + istighfar + tap counter =====
   Injected under the hero. Counter saved on device. */
(function () {
  const items = [
    { text: "أستغفر الله العظيم الذي لا إله إلا هو الحي القيوم وأتوب إليه", source: "" },
    { text: "اللهم صلِّ وسلِّم على نبينا محمد ﷺ", source: "" },
    { text: "﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾", source: "سورة طه — الآية 114" },
    { text: "﴿إِنَّ مَعَ الْعُسْرِ يُسْرًا﴾", source: "سورة الشرح — الآية 6" },
    { text: "سبحان الله وبحمده، سبحان الله العظيم", source: "" },
    { text: "﴿فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ﴾", source: "سورة البقرة — الآية 152" },
    { text: "لا حول ولا قوة إلا بالله", source: "" },
    { text: "﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾", source: "سورة الرعد — الآية 28" },
    { text: "﴿وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ﴾", source: "سورة هود — الآية 88" },
    { text: "﴿وَقُل رَّبِّ اشْرَحْ لِي صَدْرِي * وَيَسِّرْ لِي أَمْرِي﴾", source: "سورة طه — الآيتان 25، 26" },
    { text: "﴿إِنَّ اللَّهَ مَعَ الصَّابِرِينَ﴾", source: "سورة البقرة — الآية 153" },
    { text: "﴿وَقُلِ اعْمَلُوا فَسَيَرَى اللَّهُ عَمَلَكُمْ وَرَسُولُهُ وَالْمُؤْمِنُونَ﴾", source: "سورة التوبة — الآية 105" }
  ];
  const KEY = "ya_dhikr_count";
  let count = 0;
  try { count = Math.max(0, parseInt(localStorage.getItem(KEY)) || 0); } catch (e) {}
  let index = Math.floor(Math.random() * items.length);
  let timer = 0;
  const reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function build() {
    const hero = document.querySelector(".hero");
    if (!hero || document.getElementById("dhikrCard")) return;
    const card = document.createElement("section");
    card.className = "dhikr-card"; card.id = "dhikrCard";
    card.setAttribute("aria-live", "polite");
    card.innerHTML = `
      <div class="dhikr-title">ذِكْرٌ وَآيَة</div>
      <div class="dhikr-text" id="dhikrText"></div>
      <div class="dhikr-source" id="dhikrSource"></div>
      <div class="dhikr-actions">
        <button class="dhikr-count-btn" type="button" id="dhikrCountBtn">أستغفر الله · <span id="dhikrCount">${count}</span></button>
        <button class="dhikr-next-btn" type="button" id="dhikrNextBtn">ذكر تاني ↻</button>
      </div>
      <button class="dhikr-reset" type="button" id="dhikrResetBtn">تصفير العدّاد</button>`;
    hero.parentNode.insertBefore(card, hero.nextSibling);

    const textEl = card.querySelector("#dhikrText");
    const sourceEl = card.querySelector("#dhikrSource");
    const show = i => { textEl.textContent = items[i].text; sourceEl.textContent = items[i].source; };
    const next = () => {
      index = (index + 1) % items.length;
      if (reduced) { show(index); return; }
      card.classList.add("is-fading");
      setTimeout(() => { show(index); card.classList.remove("is-fading"); }, 500);
    };
    const start = () => { stop(); timer = setInterval(next, 7000); };
    const stop = () => { if (timer) clearInterval(timer); timer = 0; };
    show(index); start();
    document.addEventListener("visibilitychange", () => { document.hidden ? stop() : start(); });
    card.querySelector("#dhikrNextBtn").addEventListener("click", () => { next(); start(); });
    card.querySelector("#dhikrCountBtn").addEventListener("click", () => {
      count++;
      card.querySelector("#dhikrCount").textContent = count;
      try { localStorage.setItem(KEY, String(count)); } catch (e) {}
    });
    card.querySelector("#dhikrResetBtn").addEventListener("click", () => {
      if (!confirm("تصفير عدّاد الاستغفار؟")) return;
      count = 0;
      card.querySelector("#dhikrCount").textContent = count;
      try { localStorage.setItem(KEY, "0"); } catch (e) {}
    });
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", build);
  else build();
})();
