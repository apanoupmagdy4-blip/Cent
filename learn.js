(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const K='dmaa.v5',day=()=>new Date().toISOString().slice(0,10),ago=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let S={xp:0,streak:0,last:'',lessons:[],srs:{},mine:[],mist:[],min:0};
try{Object.assign(S,JSON.parse(localStorage.getItem(K)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
const ui={tab:'lessons',les:null,q:'',n:60,noAr:false};
const W=(window.WORDS||[]).map(a=>({de:a[0],art:a[1],pl:a[2],ar:a[3],ex:a[4],pg:a[5],sub:a[6],k:a[1]+'|'+a[0]+'|'+a[5]}));
const full=w=>(w.art?w.art+' ':'')+w.de,gc=a=>a=='der'?'m':a=='die'?'f':a=='das'?'n':'';
const L=window.LESSONS||[];
const shuf=a=>{const o=a[1].map((x,i)=>[x,i]).sort(()=>Math.random()-.5);return{q:a[0],o:o.map(z=>z[0]),c:o.findIndex(z=>z[1]==a[2])}};
const sec=s=>`<h3>${s.h}</h3>${s.p?`<p class="lead">${s.p}</p>`:''}${s.t?`<div class="tw"><table dir="ltr">${s.t.map((r,i)=>`<tr>${r.map(c=>`<${i?'td':'th'}>${c}</${i?'td':'th'}>`).join('')}</tr>`).join('')}</table></div>`:''}${(s.ex||[]).map(e=>`<div class="ex" data-say="${esc(e[0])}"><span dir="ltr">🔊 ${esc(e[0])}</span><small>${e[1]}</small></div>`).join('')}`;
function toast(t){let d=$('#toast');if(!d){d=document.createElement('div');d.id='toast';document.body.appendChild(d)}d.textContent=t;d.className='show';clearTimeout(toast.t);toast.t=setTimeout(()=>d.className='',2200)}
let voice;const hasTTS='speechSynthesis'in window;
function pick(){voice=speechSynthesis.getVoices().find(v=>/^de/i.test(v.lang))}
if(hasTTS){pick();speechSynthesis.onvoiceschanged=pick}
function say(t){if(!hasTTS)return toast('جهازك لا يدعم النطق الصوتي');speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(t).replace(/\(sich\)|\(pl\.\)|\//g,' '));u.lang='de-DE';if(voice)u.voice=voice;u.rate=.85;speechSynthesis.speak(u);if(!voice&&!speechSynthesis.getVoices().length)toast('ثبّت صوتًا ألمانيًا من إعدادات الجهاز')}
function touch(){const t=day();if(S.last!==t){S.streak=S.last===ago(-1)?S.streak+1:1;S.last=t}}
function xp(n){touch();S.xp+=n;save();stats()}
const pool=()=>W.filter(w=>w.ar).concat(S.mine.filter(m=>m.c).map(m=>({k:'c|'+m.de,de:m.de,art:'',ar:m.ar,ex:'',pl:''})));
const inMine=k=>S.mine.some(m=>m.k===k);
function stats(){const b=$$('.stats article b');if(!b[0])return;const learned=Object.values(S.srs).filter(s=>s.b>=1).length,st=(S.last===day()||S.last===ago(-1))?S.streak:0;[S.lessons.length,learned,S.xp,S.min].forEach((v,i)=>b[i].textContent=v);$('.streak b').textContent=st+' يوم';const p=$('.levels+p');if(p)p.textContent=S.lessons.length?`أكملت ${S.lessons.length} من ${L.length} دروس.`:'ابدأ أول درس لفتح مسار تقدمك.';const e=$('#home .empty');if(e){const due=pool().filter(w=>!S.srs[w.k]||S.srs[w.k].d<=day()).length,nx=L.find(l=>!S.lessons.includes(l.id));e.innerHTML=`✦<b>مهمة اليوم</b><p>${nx?'الدرس التالي: '+nx.t:'أكملت كل الدروس المتاحة'}<br>${due} بطاقة مراجعة بانتظارك</p><button class="btn" data-go="lessons">ابدأ</button>`}}
const row=w=>`<div class="vr ${gc(w.art)}${w.sub?' sub':''}"><button class="say" data-say="${esc(full(w))}" aria-label="نطق">🔊</button><div class="vw" data-say="${esc(full(w))}"><b dir="ltr">${w.art?`<i>${w.art}</i> `:''}${esc(w.de)}</b>${w.pl?`<small dir="ltr"> ${esc(w.pl)}</small>`:''}<span class="ar${w.ar?'':' none'}">${w.ar?esc(w.ar):'المعنى العربي قيد المراجعة'}</span>${w.ex?`<em dir="ltr" data-say="${esc(w.ex)}">${esc(w.ex)}</em>`:''}</div><button class="star${inMine(w.k)?' on':''}" data-act="star" data-k="${esc(w.k)}" aria-label="إضافة لقاموسي">★</button></div>`;
const crow=x=>`<div class="vr"><button class="say" data-say="${esc(x.de)}">🔊</button><div class="vw" data-say="${esc(x.de)}"><b dir="ltr">${esc(x.de)}</b><span class="ar">${esc(x.ar)}</span></div><button class="star on" data-act="del" data-k="${esc(x.k)}" aria-label="حذف">✕</button></div>`;
function vlist(){const q=ui.q.trim().toLowerCase(),f=W.filter(w=>(!ui.noAr||!w.ar)&&(!q||w.de.toLowerCase().includes(q)||(w.ar||'').includes(q)));const box=$('#vlist');if(!box)return;box.innerHTML=f.slice(0,ui.n).map(row).join('')+(f.length>ui.n?`<button class="btn ghost" data-act="more">عرض المزيد (${f.length-ui.n})</button>`:'')+(f.length?'':'<p class="none">لا نتائج.</p>')}
function qz(items,box,done){let i=0,ok=0;const step=()=>{if(i>=items.length){box.innerHTML=`<div class="res"><b>${ok}/${items.length}</b><p>${ok==items.length?'ممتاز ✦':'راجع أخطاءك في دفتر الأخطاء'}</p></div>`;done&&done(ok,items.length);return}const it=items[i];box.innerHTML=`<div class="qn"><small>${i+1}/${items.length}</small><h3 dir="auto">${esc(it.q)}</h3>${it.say?`<button class="say" data-say="${esc(it.say)}">🔊</button>`:''}${it.o.map((o,j)=>`<button class="opt" data-j="${j}" dir="auto">${esc(o)}</button>`).join('')}</div>`;const bs=$$('.opt',box);bs.forEach(b=>b.onclick=()=>{const j=+b.dataset.j;bs.forEach(x=>x.disabled=true);bs[it.c].classList.add('ok');if(j==it.c){ok++;xp(5)}else{b.classList.add('bad');S.mist.unshift({q:it.q,a:it.o[it.c],say:it.say||'',t:day()});S.mist=S.mist.slice(0,100);save();mistakes()}setTimeout(()=>{i++;step()},850)});};step()}
function normAnswer(v){return String(v||'').toLowerCase().trim().replace(/[.!?,،؛:]/g,'').replace(/\s+/g,' ').replace(/ß/g,'ss').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue')}
function renderA1Quiz(items,box,done){
 let i=0,correct=0,completed=0,locked=false;
 const finish=()=>{box.innerHTML=`<div class="res"><b>${correct}/${items.length}</b><p>أكملت ${completed} سؤالًا من ${items.length}.</p><p>${correct>=items.length-3?'أداء ممتاز!':'راجع الإجابات والتفسيرات ثم أعد التدريب.'}</p><button class="btn" id="a1retry">إعادة الاختبار</button></div>`;$('#a1retry',box).onclick=()=>renderA1Quiz(items,box,done);if(done)done(correct,items.length)};
 const show=()=>{
  if(i>=items.length)return finish();
  const q=items[i];locked=false;
  let controls='';
  if(q.t==='choice'||q.t==='match')controls=(q.o||[]).map((v,j)=>`<button class="opt" data-a1choice="${j}" dir="auto">${esc(v)}</button>`).join('');
  else if(q.t==='tf')controls=`<div class="two"><button class="btn" data-a1value="صح">صح</button><button class="btn ghost" data-a1value="خطأ">خطأ</button></div>`;
  else controls=`<textarea id="a1answer" rows="${q.t==='write'?4:2}" placeholder="${q.t==='write'?'اكتب إجابتك هنا…':'اكتب الإجابة بالألمانية…'}" dir="auto"></textarea><button class="btn" id="a1submit">${q.t==='write'?'تسليم ومراجعة':'تحقق من الإجابة'}</button>`;
  box.innerHTML=`<div class="qn"><div class="qmeta"><small>السؤال ${i+1} من ${items.length}</small><small>${({choice:'اختيار',text:'إكمال / ترجمة',order:'ترتيب',tf:'صح أم خطأ',match:'توصيل',write:'كتابة'})[q.t]||'تدريب'}</small></div><div class="qprogress"><span style="width:${(i/items.length)*100}%"></span></div><h3 dir="auto">${esc(q.q)}</h3>${controls}<div id="a1feedback" aria-live="polite"></div></div>`;
  const submit=(value)=>{
   if(locked)return;locked=true;let ok=false,answer='';
   if(q.t==='write') {ok=null;answer='إجابة كتابية مفتوحة؛ راجع النموذج والمعايير ثم قيّم إجابتك بنفسك.'}
   else {const accepted=(Array.isArray(q.a)?q.a:[q.a]).map(normAnswer);ok=accepted.includes(normAnswer(value));answer=Array.isArray(q.a)?q.a[0]:q.a;}
   completed++;if(ok===true){correct++;xp(3)}else if(ok===false){S.mist.unshift({q:q.q,a:answer,say:'',t:day()});S.mist=S.mist.slice(0,100);save();mistakes()}
   const fb=$('#a1feedback',box);fb.innerHTML=`<div class="a1feedback ${ok===true?'good':ok===false?'bad':'review'}"><b>${ok===true?'إجابة صحيحة ✓':ok===false?'راجع الإجابة':'مراجعة ذاتية ✎'}</b><p>${esc(ok===null?answer:(ok?'أحسنت.':'الإجابة النموذجية: '+answer))}</p>${q.note?`<p>${esc(q.note)}</p>`:''}<button class="btn" id="a1next">${i===items.length-1?'إنهاء الاختبار':'السؤال التالي'}</button></div>`;
   $('#a1next',box).onclick=()=>{i++;show()};
  };
  $$('[data-a1choice]',box).forEach(b=>b.onclick=()=>submit(q.o[+b.dataset.a1choice]));
  $$('[data-a1value]',box).forEach(b=>b.onclick=()=>submit(b.dataset.a1value));
  $('#a1submit',box)?.addEventListener('click',()=>{const v=$('#a1answer',box).value.trim();if(!v){toast('اكتب إجابتك أولًا');return}submit(v)});
 };
 show();
}
function vtest(){const P=W.filter(w=>w.ar),rnd=()=>P[Math.random()*P.length|0];if(P.length<4)return;const items=[...Array(10)].map(()=>{const w=rnd(),d=new Set([w.ar]);while(d.size<4)d.add(rnd().ar);const o=[...d].sort(()=>Math.random()-.5);return{q:'ما معنى: '+full(w)+'؟',say:full(w),o,c:o.indexOf(w.ar)}});qz(items,$('#vt'),()=>$('#vt').insertAdjacentHTML('beforeend','<button class="btn" data-act="again">اختبار جديد</button>'))}
function cardsView(){const t=day(),due=pool().filter(w=>!S.srs[w.k]||S.srs[w.k].d<=t).sort((a,b)=>((S.srs[a.k]||{}).t||0)-((S.srs[b.k]||{}).t||0));if(!due.length)return '<div class="res"><b>✓</b><p>لا توجد بطاقات مستحقة الآن. ارجع غدًا للمراجعة.</p></div>';const w=due[0];ui.cur=w.k;return `<small>المتبقي: ${due.length}</small><div class="fc" data-act="flip"><b dir="ltr">${esc(full(w))}</b><button class="say" data-say="${esc(full(w))}">🔊</button><div class="back" hidden><span class="ar">${esc(w.ar)}</span>${w.ex?`<em dir="ltr" data-say="${esc(w.ex)}">${esc(w.ex)}</em>`:''}</div><small class="hint">اضغط لإظهار المعنى</small></div><div class="two"><button class="btn bad" data-act="no">لم أعرفها</button><button class="btn" data-act="yes">عرفتها</button></div>`}
const B=[0,1,3,7,14];
function grade(ok){const k=ui.cur,s=S.srs[k]||{b:0};s.b=ok?Math.min(s.b+1,4):0;s.d=ok?ago(B[s.b]):day();s.t=Date.now();S.srs[k]=s;xp(2);render()}
function mineView(){const it=S.mine.map(m=>m.c?{de:m.de,ar:m.ar,c:1,k:m.k}:W.find(w=>w.k==m.k)).filter(Boolean);return `<form id="addw" class="add"><input name="de" placeholder="Deutsch" dir="ltr" required><input name="ar" placeholder="المعنى بالعربي" required><button class="btn">إضافة</button></form>`+(it.length?it.map(x=>x.c?crow(x):row(x)).join(''):'<p class="none">قاموسك فارغ. اضغط ★ بجانب أي كلمة، أو أضف كلمتك من الأعلى.</p>')}
function render(){const lab=$('#lab');if(!lab)return;const T=[['lessons','الدروس'],['vocab','مفردات A1'],['cards','Flashcards'],['mine','قاموسي'],['test','اختبار']];lab.innerHTML=`<div class="tabs">${T.map(t=>`<button data-act="tab" data-t="${t[0]}" class="${ui.tab==t[0]?'on':''}">${t[1]}</button>`).join('')}</div><div id="pane"></div>`;const p=$('#pane');
if(ui.tab=='lessons'){if(ui.les==null)p.innerHTML=L.map((l,i)=>`<article class="ls" data-act="open" data-i="${i}"><small>${l.lv}</small><b>${l.t}</b>${S.lessons.includes(l.id)?'<span>✓</span>':''}</article>`).join('');else{const l=L[ui.les];p.innerHTML=`<button class="btn ghost" data-act="back">→ الدروس</button><h2>${l.t}</h2>${l.s.map(sec).join('')}<h3>اختبار الدرس</h3><p class="lead">${window.A1_ASSESSMENTS?.[l.id]?`${window.A1_ASSESSMENTS[l.id].length} سؤالًا متنوعًا؛ لن تقتصر على الاختيار من متعدد.`:'تدريب مراجعة على محتوى الدرس.'}</p><div id="lq"></div>`;const assess=window.A1_ASSESSMENTS?.[l.id];if(assess)renderA1Quiz(assess,$('#lq'),()=>{if(!S.lessons.includes(l.id)){S.lessons.push(l.id);xp(20);toast('+20 XP · تم إكمال الدرس')}});else qz(l.qz.map(shuf),$('#lq'),()=>{if(!S.lessons.includes(l.id)){S.lessons.push(l.id);xp(20);toast('+20 XP · تم إكمال الدرس')}})}}
else if(ui.tab=='vocab'){const m=window.WORDS_META||{};const translated=W.filter(w=>w.ar).length;p.innerHTML=`<div class="notice src">◈　<b>قائمة Goethe-Institut A1 (Wortliste VS_02_280312، ص ${m.pages})</b><p>تم استخراج ${m.total} مدخلًا (${m.main} رئيسيًا و${m.sub} مشتقًا) وهي <b>قيد المراجعة</b> ولم يتأكد اكتمالها بعد. المعنى العربي متوفر حاليًا لـ ${translated} من ${W.length} مدخلًا، والمعاني والأمثلة التعليمية إضافة من التطبيق وليست من المعهد. اضغط أي كلمة أو جملة لسماعها.</p></div><div class="add"><input id="q" placeholder="ابحث بالألمانية أو العربية" value="${esc(ui.q)}"><label class="chk"><input type="checkbox" id="na" ${ui.noAr?'checked':''}> بدون معنى</label></div><div id="vlist"></div>`;vlist()}
else if(ui.tab=='cards')p.innerHTML=cardsView();
else if(ui.tab=='mine')p.innerHTML=mineView();
else{p.innerHTML='<div id="vt"></div>';vtest()}}
function mistakes(){const b=$('#mistakes .emptybox');let l=$('#mlist');if(!S.mist.length)return;if(b)b.hidden=true;if(!l){l=document.createElement('div');l.id='mlist';$('#mistakes').appendChild(l)}l.innerHTML=S.mist.map(m=>`<div class="vr"><button class="say" data-say="${esc(m.say||m.a)}">🔊</button><div class="vw"><b dir="auto">${esc(m.q)}</b><span class="ar">✓ ${esc(m.a)}</span></div></div>`).join('')}
function go(tab){ui.tab=tab;ui.les=null;showPage('academy');render()}
document.addEventListener('click',e=>{const s=e.target.closest('[data-say]');if(s)say(s.dataset.say);const g=e.target.closest('[data-go]');if(g)return go(g.dataset.go);const a=e.target.closest('[data-act]');if(!a)return;const x=a.dataset.act;
if(x=='flip'){if(s)return;$('.back',a).hidden=false;$('.hint',a).hidden=true}
else if(x=='tab'){ui.tab=a.dataset.t;ui.les=null;render()}
else if(x=='open'){ui.les=+a.dataset.i;render()}else if(x=='back'){ui.les=null;render()}
else if(x=='more'){ui.n+=60;vlist()}else if(x=='again')vtest();
else if(x=='yes'||x=='no')grade(x=='yes');
else if(x=='star'){const k=a.dataset.k;if(inMine(k))S.mine=S.mine.filter(m=>m.k!==k);else S.mine.push({k});save();a.classList.toggle('on');toast(a.classList.contains('on')?'أُضيفت إلى قاموسي':'حُذفت من قاموسي')}
else if(x=='del'){S.mine=S.mine.filter(m=>m.k!==a.dataset.k);save();render()}});
document.addEventListener('input',e=>{if(e.target.id=='q'){ui.q=e.target.value;ui.n=60;vlist()}});
document.addEventListener('change',e=>{if(e.target.id=='na'){ui.noAr=e.target.checked;ui.n=60;vlist()}});
document.addEventListener('submit',e=>{if(e.target.id!='addw')return;e.preventDefault();const f=new FormData(e.target),de=f.get('de').trim(),ar=f.get('ar').trim();if(de&&ar&&!S.mine.some(m=>m.k=='c|'+de)){S.mine.push({c:1,de,ar,k:'c|'+de});save();render()}});
function init(){const ac=$('#academy');ac.querySelector('.notice')?.remove();const lc=$('.levelcards',ac);lc.insertAdjacentHTML('afterend','<div id="lab" class="lab"></div>');$$('article',lc).forEach((c,i)=>c.onclick=()=>{if(i<2){ui.tab='lessons';ui.les=null;render()}else toast('محتوى هذا المستوى سيُضاف على مراحل؛ لا نعرضه كمكتمل الآن.')});const gn=$('#goethe .notice');if(gn)gn.innerHTML='◈　<b>Wortschatz A1</b><p>اختبر نفسك في مفردات قائمة Goethe A1 التي لها معنى عربي.</p><button class="btn" data-go="test">ابدأ اختبار المفردات</button>';$('.sidebottom small:last-child').textContent='VERSION 5.5 · KI TUTOR';render();stats();mistakes();setInterval(()=>{if(!document.hidden){S.min++;save();stats()}},60000)}
init();
})();
