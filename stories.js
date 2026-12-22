/* Geschichtenwelt: original A1 comic stories, written for Deutsch mit Abanoub. */
(()=>{
const root=document.getElementById('stories-app');if(!root)return;
const episodes=[
{title:'Ein neuer Anfang',ar:'بداية جديدة',level:'A1 · الحلقة 1',intro:'آدم يصل إلى ألمانيا ويقابل ليو لأول مرة في محطة القطار.',scenes:[
{art:'🚉',place:'Am Bahnhof · في محطة القطار',who:'Adam',de:'Hallo! Ich heiße Adam.',ar:'مرحبًا! اسمي آدم.',words:[['Hallo','مرحبًا'],['heißen','يُدعى / اسمه']]},
{art:'🧑🏻‍🦱',place:'Ein neuer Freund · صديق جديد',who:'Leo',de:'Hallo, Adam! Ich bin Leo.',ar:'مرحبًا يا آدم! أنا ليو.',words:[['ich bin','أنا أكون / أنا'],['neu','جديد']]},
{art:'🧳',place:'Die Frage · السؤال',who:'Adam',de:'Kommst du aus Deutschland?',ar:'هل أنت من ألمانيا؟',words:[['kommen aus','يأتي من'],['Deutschland','ألمانيا']]},
{art:'🙂',place:'Die Antwort · الإجابة',who:'Leo',de:'Ja. Und du? Woher kommst du?',ar:'نعم. وأنت؟ من أين أنت؟',words:[['ja','نعم'],['woher','من أين']]},
{art:'🌍',place:'Ein Gespräch · محادثة',who:'Adam',de:'Ich komme aus Ägypten. Ich lerne Deutsch.',ar:'أنا من مصر. أتعلم الألمانية.',words:[['Ägypten','مصر'],['lernen','يتعلم']]}
],quiz:[['Adam kommt aus Ägypten.','صح','صح'],['Leo heißt Adam.','خطأ','خطأ'],['ما معنى Woher kommst du?',['من أين أنت؟','أين تسكن؟','كم عمرك؟'],'من أين أنت؟']]},
{title:'Die neue Wohnung',ar:'الشقة الجديدة',level:'A1 · الحلقة 2',intro:'يصل آدم إلى الشقة ويتعرف على صاحبة السكن ويصف غرفته.',scenes:[
{art:'🏠',place:'Vor dem Haus · أمام المنزل',who:'Frau Müller',de:'Guten Tag! Sind Sie Adam?',ar:'نهارك سعيد! هل حضرتك آدم؟',words:[['das Haus','المنزل'],['sind','تكون / حضرتك تكون']]},
{art:'👋',place:'Die Vorstellung · التعارف',who:'Adam',de:'Ja, ich bin Adam. Freut mich!',ar:'نعم، أنا آدم. تشرفت بمعرفتك!',words:[['freut mich','تشرفت']]},
{art:'🗝️',place:'Das Zimmer · الغرفة',who:'Frau Müller',de:'Das ist Ihr Zimmer. Es ist klein, aber hell.',ar:'هذه غرفتك. إنها صغيرة لكنها مضيئة.',words:[['das Zimmer','الغرفة'],['klein','صغير'],['hell','مضيء']]},
{art:'🛏️',place:'Im Zimmer · داخل الغرفة',who:'Adam',de:'Das Zimmer ist schön. Hier ist mein Bett.',ar:'الغرفة جميلة. هنا سريري.',words:[['schön','جميل'],['das Bett','السرير']]},
{art:'😊',place:'Danke! · شكرًا',who:'Adam',de:'Vielen Dank, Frau Müller!',ar:'شكرًا جزيلًا يا سيدة مولر!',words:[['vielen Dank','شكرًا جزيلًا']]}
],quiz:[['Das Zimmer ist groß.','خطأ','خطأ'],['Adam sagt: Vielen Dank.','صح','صح'],['ما معنى das Bett؟',['السرير','النافذة','المطبخ'],'السرير']]},
{title:'Ein Kaffee, bitte!',ar:'قهوة من فضلك!',level:'A1 · الحلقة 3',intro:'يذهب آدم إلى مقهى قريب ويحاول طلب مشروب باللغة الألمانية.',scenes:[
{art:'☕',place:'Im Café · في المقهى',who:'Kellnerin',de:'Guten Morgen! Was möchten Sie?',ar:'صباح الخير! ماذا تود؟',words:[['das Café','المقهى'],['möchten','يود']]},
{art:'🤔',place:'Die Bestellung · الطلب',who:'Adam',de:'Ich hätte gern einen Kaffee, bitte.',ar:'أريد قهوة من فضلك.',words:[['hätte gern','أود'],['der Kaffee','القهوة']]},
{art:'🥛',place:'Noch etwas? · شيء آخر؟',who:'Kellnerin',de:'Möchten Sie auch Wasser?',ar:'هل تريد ماءً أيضًا؟',words:[['auch','أيضًا'],['das Wasser','الماء']]},
{art:'🙂',place:'Die Antwort · الإجابة',who:'Adam',de:'Ja, ein Wasser, bitte.',ar:'نعم، ماء من فضلك.',words:[['ein Wasser','ماء']]},
{art:'💶',place:'Die Rechnung · الحساب',who:'Kellnerin',de:'Das macht fünf Euro.',ar:'الحساب خمسة يورو.',words:[['das macht','الحساب / يصبح'],['fünf','خمسة']]}
],quiz:[['Adam bestellt einen Kaffee.','صح','صح'],['Die Kellnerin bietet Wasser an.','صح','صح'],['كم قيمة الحساب؟',['3 يورو','5 يورو','8 يورو'],'5 يورو']]}
];
let current=0,showArabic=true;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function say(t){if(!('speechSynthesis'in window))return; speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='de-DE';u.rate=.82;speechSynthesis.speak(u)}
function draw(){const e=episodes[current];root.innerHTML=`<div class="story-head"><div><small>ORIGINAL A1 COMIC SERIES</small><h2>Geschichtenwelt</h2><p>اتعلم الألمانية من خلال قصة مستمرة وشخصيات هتتعرف عليها.</p></div><span>📚</span></div><div class="story-tabs">${episodes.map((x,i)=>`<button data-ep="${i}" class="${i===current?'on':''}">${i+1}. ${x.ar}</button>`).join('')}</div><article class="story-intro"><small>${e.level}</small><h2>${e.title} · ${e.ar}</h2><p>${e.intro}</p></article><div class="comic-grid">${e.scenes.map((s,i)=>`<article class="comic-panel"><div class="comic-art"><span>${s.art}</span><small>${i+1}</small></div><div class="comic-caption"><small>${s.place}</small><b>${s.who}</b><div class="speech" dir="ltr">${s.de}</div><button class="story-say" data-say="${esc(s.de)}">🔊 استمع للجملة</button>${showArabic?`<p class="story-ar">${s.ar}</p>`:''}<div class="story-words">${s.words.map(w=>`<span><b dir="ltr">${w[0]}</b> · ${w[1]}</span>`).join('')}</div></div></article>`).join('')}</div><div class="story-tools"><button id="toggle-ar">${showArabic?'إخفاء الترجمة':'إظهار الترجمة'}</button><button id="read-all">🔊 استمع للحلقة كاملة</button></div><section class="story-quiz"><small>VERSTEHEN · اختبر فهمك</small><h3>هل فهمت أحداث القصة؟</h3>${e.quiz.map((q,i)=>`<div class="story-q"><b>${i+1}. ${q[0]}</b><div>${q[1]==='صح'||q[1]==='خطأ'?['صح','خطأ'].map(v=>`<button data-q="${i}" data-v="${v}">${v}</button>`).join(''):q[1].map(v=>`<button data-q="${i}" data-v="${v}">${v}</button>`).join('')}</div><small id="story-fb-${i}"></small></div>`).join('')}<p class="story-note">هذه قصة أصلية من إعداد Deutsch mit Abanoub، وليست مقتبسة من مسلسل أو كتاب محمي بحقوق النشر.</p></section>`;
root.querySelectorAll('[data-ep]').forEach(b=>b.onclick=()=>{current=+b.dataset.ep;draw()});root.querySelectorAll('[data-say]').forEach(b=>b.onclick=()=>say(b.dataset.say));root.querySelector('#toggle-ar').onclick=()=>{showArabic=!showArabic;draw()};root.querySelector('#read-all').onclick=()=>say(e.scenes.map(s=>s.de).join(' '));root.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const i=+b.dataset.q,q=e.quiz[i],fb=root.querySelector('#story-fb-'+i);const ok=b.dataset.v===q[2];fb.textContent=ok?'إجابة صحيحة ✓':'حاول مرة أخرى. راجع المشهد المرتبط بالسؤال.';fb.className=ok?'good':'bad';});}
draw();
})();
