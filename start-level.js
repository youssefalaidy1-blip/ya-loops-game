"use strict";
/* Start-level choice: beginner / medium / hard.
   Choosing unlocks a sensible starting point in BOTH courses,
   never erases stars/progress, and can be changed anytime. */
(function(){
  const KEY="ya_start_level";
  const MAP={beginner:{cpp:1,en:1,label:"مبتدئ 🌱",desc:"من الصفر خالص"},
             medium:{cpp:10,en:5,label:"متوسط 🔥",desc:"عارف الأساسيات"},
             hard:{cpp:19,en:9,label:"صعب 🏆",desc:"عايز تحديات وشغل"}};
  let choice=null; try{choice=localStorage.getItem(KEY);}catch(e){}
  function apply(key,announce){
    const m=MAP[key]; if(!m)return;
    choice=key; try{localStorage.setItem(KEY,key);}catch(e){}
    if(typeof save!=="undefined"){save.unlocked=Math.max(save.unlocked||1,Math.min(m.cpp,LEVELS.length)); if(typeof persist==="function")persist();}
    if(typeof enSave!=="undefined"){enSave.unlocked=Math.max(enSave.unlocked||1,Math.min(m.en,EN_LEVELS.length)); if(typeof enPersist==="function")enPersist();}
    if(typeof renderHome==="function")renderHome();
    document.querySelectorAll(".start-level button[data-start]").forEach(b=>b.classList.toggle("sel",b.dataset.start===key));
    const note=document.querySelector(".start-level small");
    if(note&&announce)note.textContent=`تمام، هتبدأ ${m.label}: C++ من المستوى ${m.cpp} وإنجليزي من المستوى ${m.en}. تقدمك ونجومك زي ما هم، وتقدر تغيّر اختيارك أي وقت.`;
  }
  window.chooseStartLevel=key=>apply(key,true);
  function build(){
    const home=document.getElementById("home");
    if(!home||document.getElementById("startLevel"))return;
    const sec=document.createElement("section");
    sec.className="start-level"; sec.id="startLevel";
    sec.innerHTML=`<h3>🎯 هتبدأ منين؟ اختار مستواك</h3>
      <p>مبتدئ ولا متوسط ولا صعب؟ الاختيار بيفتحلك نقطة البداية المناسبة في C++ والإنجليزي.</p>
      <div class="row">${Object.entries(MAP).map(([k,m])=>
        `<button type="button" data-start="${k}" class="${choice===k?"sel":""}" onclick="chooseStartLevel('${k}')">${m.label}<br><small>${m.desc}</small></button>`).join("")}</div>
      <small>${choice?`اختيارك الحالي: ${MAP[choice].label} — تقدر تغيّره أي وقت من غير ما تخسر تقدمك.`:"لسه ما اخترتش — دوس على مستواك وابدأ من المكان الصح."}</small>`;
    const levels=document.getElementById("levels");
    if(levels)levels.parentNode.insertBefore(sec,levels);
    else home.appendChild(sec);
    if(choice&&MAP[choice])apply(choice,false);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);
  else build();
})();
