/* Deutsch mit Abanoub · A1 audio podcast
   Audio is streamed from its publisher. The full transcript remains on the publisher's page.
   The in-app Arabic-supported practice lines are original learning material, not a copied transcript. */
(()=>{
 const root=document.getElementById('podcast-app'); if(!root)return;
 const episode={
  title:'First coffee mix-up',level:'A1 Anfänger',duration:'8:39',topic:'التعارف وطلب المشروبات في المقهى',
  audio:'https://copycatcafe.com/audio/german-audio-course/german-01-first-coffee-mix-up-v1.mp3',
  source:'https://copycatcafe.com/german-audio-course',
  phrases:[
   ['Guten Morgen!','صباح الخير!'],
   ['Ich bin neu hier.','أنا جديد هنا.'],
   ['Ja, ich bin Nora.','نعم، أنا نورا.'],
   ['Und Sie?','وحضرتك؟ (صيغة رسمية)'],
   ['Das ist mein Kaffee?','هل هذا قهوتي؟'],
   ['Das ist Tee.','هذا شاي.'],
   ['Ihr Kaffee ist hier.','قهوتك حضرتك هنا.']
  ],
  words:[['der Kaffee','القهوة'],['der Tee','الشاي'],['neu','جديد'],['hier','هنا'],['willkommen','أهلًا وسهلًا'],['der Barista','مُعدّ القهوة'],['Ihr','لك / خاصتك (رسمي)']]
 };
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 root.innerHTML=`
  <div class="pod-intro"><div><span class="pod-kicker">HÖREN · VERSTEHEN · SPRECHEN</span><h2>بودكاست ألماني A1</h2><p>حلقات صوتية فعلية، مش فيديوهات. شغّل الحلقة من هنا واقرأ الجمل والمفردات المساعدة.</p></div><div class="pod-headphones">🎧</div></div>
  <div class="pod-layout">
   <article class="pod-player">
    <div class="pod-label">A1 AUDIO · EPISODE 01</div>
    <h3>${esc(episode.title)}</h3>
    <p>${esc(episode.level)} · ${esc(episode.duration)} · ${esc(episode.topic)}</p>
    <div class="pod-audio-card"><div class="pod-audio-icon">♫</div><div class="pod-audio-heading"><b>استمع إلى الحلقة الصوتية</b><small>ملف MP3 · تشغيل مباشر داخل التطبيق</small></div>
     <audio class="pod-audio" controls preload="none"><source src="${episode.audio}" type="audio/mpeg">متصفحك لا يدعم مشغل الصوت. <a href="${episode.audio}" target="_blank" rel="noopener">افتح ملف الصوت</a>.</audio>
    </div>
    <div class="pod-actions"><a class="pod-btn" href="${episode.audio}" target="_blank" rel="noopener" download>تحميل ملف MP3 ↧</a><a class="pod-btn secondary" href="${episode.source}" target="_blank" rel="noopener">النص الكامل للحلقة ↗</a></div>
    <p class="pod-summary">الحلقة للمبتدئين: حوار بسيط في مقهى، تتدرّب فيه على التحية والتعريف بنفسك والتأكد من طلبك.</p>
    <small class="pod-rights">الصوت مستضاف لدى ناشره الأصلي ويُشغّل من مصدره. النص الكامل متاح على صفحة الحلقة الأصلية؛ الجمل المعروضة هنا مختارات قصيرة للتعلّم وليست تفريغًا كاملًا.</small>
   </article>
   <article class="pod-study">
    <div class="pod-tabs"><button class="pod-tab active" data-podtab="text">الجمل الألمانية</button><button class="pod-tab" data-podtab="words">المفردات</button></div>
    <div id="pod-text"><div class="pod-note">اقرأ الجمل أثناء الاستماع. اضغط 🔊 لسماع نطق كل جملة ببطء.</div>${episode.phrases.map(([de,ar])=>`<div class="pod-line"><button class="pod-say" data-podsay="${esc(de)}" aria-label="استمع للنطق">🔊</button><div><b dir="ltr">${esc(de)}</b><small>${esc(ar)}</small></div></div>`).join('')}
     <div class="pod-mini-test"><b>تأكد من الفهم</b><p>ماذا تعني <span dir="ltr">Ich bin neu hier</span>؟</p><button class="pod-reveal" type="button">إظهار الإجابة</button><p class="pod-answer" hidden>أنا جديد هنا.</p></div>
    </div>
    <div id="pod-words" hidden>${episode.words.map(([de,ar])=>`<div class="pod-word"><button class="pod-say" data-podsay="${esc(de)}">🔊</button><b dir="ltr">${esc(de)}</b><span>${esc(ar)}</span></div>`).join('')}</div>
   </article>
  </div>
  <div class="pod-disclaimer">ملحوظة: الحلقة مجانية للاستماع من صفحة الناشر. قد يتطلب تشغيلها اتصالًا بالإنترنت. لن نستبدل البودكاست الصوتي بروابط يوتيوب.</div>`;
 root.querySelectorAll('[data-podtab]').forEach(b=>b.addEventListener('click',()=>{root.querySelectorAll('[data-podtab]').forEach(x=>x.classList.toggle('active',x===b));root.querySelector('#pod-text').hidden=b.dataset.podtab!=='text';root.querySelector('#pod-words').hidden=b.dataset.podtab!=='words'}));
 root.querySelectorAll('[data-podsay]').forEach(b=>b.addEventListener('click',()=>speak(b.dataset.podsay)));
 root.querySelector('.pod-reveal').addEventListener('click',()=>{root.querySelector('.pod-answer').hidden=false});
 function speak(text){if(!('speechSynthesis'in window)){alert('النطق غير مدعوم على هذا الجهاز.');return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='de-DE';u.rate=.86;speechSynthesis.speak(u)}
})();
