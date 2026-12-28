"use strict";
/* Why-wrong: after a wrong answer, explicitly say what you picked,
   why it is wrong, and what the correct answer is (C++ + English). */
(function(){
  const escW=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  function box(chosen,correct,exp){
    return `<div class="why-wrong"><b>❌ ليه إجابتك غلط؟</b><br>`+
      (chosen?`إنت اخترت: <bdi dir="auto">${escW(chosen)}</bdi><br>`:`إنت ما جاوبتش في الوقت.<br>`)+
      `الصح: <span class="right"><bdi dir="auto">${escW(correct)}</bdi></span><br>`+
      `<b>السبب:</b> ${escW(exp)}</div>`;
  }
  if(typeof answerMCQ==="function"){
    const orig=answerMCQ;
    answerMCQ=function(sel,timeout){
      const was=typeof cur!=="undefined"&&cur&&cur.answered;
      orig(sel,timeout);
      if(was||typeof cur==="undefined"||!cur)return;
      const q=LEVELS[cur.level].qs[cur.idx],order=cur.optionOrder||q.options.map((_,i)=>i);
      const selOrig=sel>=0?order[sel]:-1;
      if(selOrig===q.answer)return;
      const fb=document.getElementById("fb");
      if(fb&&!fb.querySelector(".why-wrong"))
        fb.insertAdjacentHTML("beforeend",box(selOrig>=0?q.options[selOrig]:null,q.options[q.answer],q.exp));
    };
  }
  if(typeof selfCheck==="function"){
    const orig=selfCheck;
    selfCheck=function(ok){
      orig(ok);
      if(ok||typeof cur==="undefined"||!cur)return;
      const q=LEVELS[cur.level].qs[cur.idx],fb=document.getElementById("fb");
      if(fb&&!fb.querySelector(".why-wrong"))
        fb.insertAdjacentHTML("beforeend",`<div class="why-wrong"><b>❌ ليه الحل محتاج مراجعة؟</b><br><b>السبب:</b> ${escW(q.exp)}<br>قارن كودك بالحل النموذجي سطر سطر: المتغيرات، الشرط/اللوب، والطباعة.</div>`);
    };
  }
  if(typeof answerEnQ==="function"){
    const orig=answerEnQ;
    answerEnQ=function(k){
      const was=typeof enQuiz!=="undefined"&&enQuiz&&enQuiz.answered;
      orig(k);
      if(was||typeof enQuiz==="undefined"||!enQuiz)return;
      const q=EN_LEVELS[enQuiz.level].quiz[enQuiz.idx];
      if(k===q.answer)return;
      const fb=document.getElementById("enFeedback");
      if(fb&&!fb.querySelector(".why-wrong"))
        fb.insertAdjacentHTML("beforeend",box(q.options[k],q.options[q.answer],q.exp));
    };
  }
})();
