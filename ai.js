/* KI Tutor — private, on-device inference via WebAssembly (CPU-only fallback). */
const root = document.getElementById('ki-tutor-app');
if (root) {
  const MODEL = {
    repo: 'Qwen/Qwen2.5-0.5B-Instruct-GGUF',
    file: 'Qwen2.5-0.5B-Instruct-Q4_K_M.gguf',
    approx: '491 MB'
  };
  const state = { engine: null, ready: false, busy: false, messages: [] };
  const systemPrompt = `You are KI Tutor inside Deutsch mit Abanoub, a careful German teacher for Arabic-speaking learners. Reply primarily in clear Egyptian Arabic, and use correct German examples. Adapt to the learner's stated level; if unknown, assume A1. Teach one point at a time. When correcting German, show: (1) the learner's sentence, (2) corrected sentence, (3) a short Arabic explanation, (4) one simple example. Explain noun articles (der/die/das), plural, verb conjugation and word order when relevant. Never invent Goethe rules or claim certainty when unsure. Keep answers concise, supportive, age-appropriate, and educational. If asked something unrelated to German learning, politely steer back to German.`;

  root.innerHTML = `
    <div class="ki-hero">
      <div class="ki-hero-icon">🤖</div>
      <div><span class="ki-kicker">ON-DEVICE AI · WASM</span><h2>مدرّسك الألماني الخاص</h2><p>المحادثة بتتولد على جهازك. مفيش API key، ومفيش إرسال لرسائلك إلى خدمة ذكاء اصطناعي.</p></div>
    </div>
    <div class="ki-model-card">
      <div class="ki-model-top"><div><b>نموذج Qwen2.5 · 0.5B · Q4</b><small>تشغيل محلي على CPU باستخدام WebAssembly</small></div><span class="ki-status" id="ki-status">لم يتم تحميل النموذج</span></div>
      <p class="ki-model-note">التنزيل الأول حوالي <b>${MODEL.approx}</b>. يُفضّل استخدام Wi-Fi وتوفير مساحة تخزين وذاكرة كافية. النموذج صغير وتجريبي؛ جودة إجاباته أقل من ChatGPT وقد يكون بطيئًا على بعض الهواتف.</p>
      <div class="ki-progress-wrap" id="ki-progress-wrap" hidden><div class="ki-progress"><i id="ki-progress-bar"></i></div><small id="ki-progress-label">جارٍ التحضير…</small></div>
      <div class="ki-actions"><button class="ki-primary" id="ki-load">تنزيل وتشغيل المدرّس</button><button class="ki-quiet" id="ki-retry" hidden>إعادة المحاولة</button></div>
      <small class="ki-storage" id="ki-storage">بعد التنزيل، يحاول التطبيق الاحتفاظ بالنموذج محليًا لتقليل إعادة التنزيل.</small><small class="ki-storage">المحرك: <a href="https://github.com/ngxson/wllama" target="_blank" rel="noopener">Wllama</a> · النموذج: <a href="https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF" target="_blank" rel="noopener">Qwen2.5-0.5B-Instruct</a> (Apache 2.0)</small>
    </div>
    <div class="ki-chat" id="ki-chat">
      <div class="ki-chat-head"><div><b>محادثة التدريب</b><small>عربي · Deutsch</small></div><button id="ki-clear" type="button">مسح المحادثة</button></div>
      <div class="ki-messages" id="ki-messages"><div class="ki-welcome"><span>👋</span><b>Hallo! جاهز نتعلم؟</b><p>حمّل النموذج أولًا، وبعدها اسأله عن قاعدة أو اكتب جملة ألمانية عشان يصححها.</p></div></div>
      <div class="ki-suggestions"><button type="button">اشرح لي الفرق بين haben و sein</button><button type="button">صحح: Ich gehen zur Schule</button><button type="button">اعمل لي حوار في المخبز A1</button></div>
      <form class="ki-compose" id="ki-form"><textarea id="ki-input" rows="2" maxlength="1200" placeholder="اكتب سؤالك بالعربي أو بالألماني…" disabled></textarea><button id="ki-send" type="submit" disabled>إرسال ↑</button></form>
      <small class="ki-footnote">تنبيه: النموذج مساعد للتدريب وليس مرجعًا معصومًا. راجع القواعد المهمة مع محتوى المنهج.</small>
    </div>`;

  const $ = (id) => root.querySelector(`#${id}`);
  const statusEl = $('ki-status');
  const loadBtn = $('ki-load');
  const retryBtn = $('ki-retry');
  const progressWrap = $('ki-progress-wrap');
  const progressBar = $('ki-progress-bar');
  const progressLabel = $('ki-progress-label');
  const input = $('ki-input');
  const sendBtn = $('ki-send');
  const messagesEl = $('ki-messages');
  const form = $('ki-form');

  function setStatus(text, kind='') {
    statusEl.textContent = text;
    statusEl.className = `ki-status ${kind}`;
  }
  function bytes(n) {
    if (!Number.isFinite(n)) return '';
    return n > 1024**3 ? `${(n/1024**3).toFixed(1)} GB` : `${Math.round(n/1024**2)} MB`;
  }
  async function showStorage() {
    const el = $('ki-storage');
    try {
      if (!navigator.storage?.estimate) return;
      const est = await navigator.storage.estimate();
      if (est.quota && est.usage != null) el.textContent = `المساحة المتاحة التقديرية: ${bytes(Math.max(0, est.quota-est.usage))}. التخزين الفعلي يختلف حسب المتصفح والجهاز.`;
      if (navigator.storage.persist) await navigator.storage.persist();
    } catch (_) { /* storage estimate is optional */ }
  }
  function appendMessage(role, text) {
    const welcome = messagesEl.querySelector('.ki-welcome');
    if (welcome) welcome.remove();
    const item = document.createElement('div');
    item.className = `ki-message ${role}`;
    const who = document.createElement('small');
    who.textContent = role === 'user' ? 'أنت' : 'KI Tutor';
    const body = document.createElement('p');
    body.textContent = text;
    item.append(who, body);
    messagesEl.append(item);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return body;
  }
  function setBusy(busy) {
    state.busy = busy;
    sendBtn.disabled = busy || !state.ready;
    input.disabled = busy || !state.ready;
    sendBtn.textContent = busy ? 'يفكر…' : 'إرسال ↑';
  }
  async function loadModel() {
    if (state.ready || state.busy) return;
    if (!('WebAssembly' in window)) {
      setStatus('المتصفح لا يدعم WebAssembly', 'error');
      return;
    }
    state.busy = true;
    loadBtn.disabled = true;
    retryBtn.hidden = true;
    progressWrap.hidden = false;
    progressBar.style.width = '0%';
    progressLabel.textContent = 'جارٍ تحميل محرك التشغيل…';
    setStatus('تهيئة المحرك…', 'loading');
    try {
      const [{ Wllama }, wasmConfig] = await Promise.all([
        import('https://cdn.jsdelivr.net/npm/@wllama/wllama@4.1.0/esm/index.js'),
        import('https://cdn.jsdelivr.net/npm/@wllama/wllama@4.1.0/esm/wasm-from-cdn.js')
      ]);
      state.engine = new Wllama(wasmConfig.default);
      setStatus('تنزيل النموذج أو استعادته…', 'loading');
      progressLabel.textContent = `النموذج ${MODEL.approx} — قد يستغرق التنزيل بعض الوقت.`;
      await state.engine.loadModelFromHF(
        { repo: MODEL.repo, file: MODEL.file },
        {
          n_gpu_layers: 0,
          n_threads: (self.crossOriginIsolated && (navigator.hardwareConcurrency || 1) >= 4) ? 2 : 1,
          progressCallback: ({ loaded, total }) => {
            const pct = total > 0 ? Math.min(100, Math.round(loaded / total * 100)) : 0;
            progressBar.style.width = `${pct}%`;
            progressLabel.textContent = total > 0 ? `تنزيل النموذج: ${pct}% (${bytes(loaded)} من ${bytes(total)})` : `تنزيل النموذج: ${bytes(loaded)}`;
          }
        }
      );
      state.ready = true;
      setStatus('جاهز على جهازك', 'ready');
      progressBar.style.width = '100%';
      progressLabel.textContent = 'اكتمل تحميل النموذج. تقدر تبدأ المحادثة.';
      loadBtn.textContent = 'تم تحميل النموذج ✓';
      input.disabled = false;
      sendBtn.disabled = false;
      input.focus();
    } catch (err) {
      console.error('KI Tutor load error:', err);
      state.engine = null;
      setStatus('تعذّر تحميل النموذج', 'error');
      progressLabel.textContent = `حصل خطأ أثناء التحميل: ${err?.message || 'خطأ غير معروف'}. تأكد من الاتصال والمساحة، ثم أعد المحاولة.`;
      retryBtn.hidden = false;
    } finally {
      state.busy = false;
      loadBtn.disabled = state.ready;
    }
  }
  async function sendMessage(text) {
    const prompt = text.trim();
    if (!prompt || !state.ready || state.busy) return;
    input.value = '';
    appendMessage('user', prompt);
    state.messages.push({ role: 'user', content: prompt });
    if (state.messages.length > 10) state.messages = state.messages.slice(-10);
    setBusy(true);
    const answerNode = appendMessage('assistant', 'جاري التفكير على جهازك…');
    setStatus('يكتب الإجابة…', 'loading');
    try {
      const result = await state.engine.createChatCompletion({
        messages: [{ role: 'system', content: systemPrompt }, ...state.messages],
        max_tokens: 220,
        temperature: 0.35,
        top_p: 0.85,
        top_k: 30
      });
      const answer = result?.choices?.[0]?.message?.content?.trim() || 'لم أتمكن من تكوين إجابة واضحة. جرّب صياغة السؤال بطريقة أبسط.';
      answerNode.textContent = answer;
      state.messages.push({ role: 'assistant', content: answer });
      if (state.messages.length > 10) state.messages = state.messages.slice(-10);
      setStatus('جاهز على جهازك', 'ready');
    } catch (err) {
      console.error('KI Tutor inference error:', err);
      answerNode.textContent = 'حصلت مشكلة أثناء توليد الإجابة. جرّب سؤالًا أقصر أو أعد تحميل القسم.';
      setStatus('حدث خطأ أثناء الإجابة', 'error');
    } finally {
      setBusy(false);
      input.focus();
    }
  }

  loadBtn.addEventListener('click', loadModel);
  retryBtn.addEventListener('click', loadModel);
  form.addEventListener('submit', (e) => { e.preventDefault(); sendMessage(input.value); });
  root.querySelectorAll('.ki-suggestions button').forEach(btn => btn.addEventListener('click', () => sendMessage(btn.textContent)));
  $('ki-clear').addEventListener('click', () => {
    state.messages = [];
    messagesEl.innerHTML = '<div class="ki-welcome"><span>👋</span><b>Hallo! جاهز نتعلم؟</b><p>اكتب سؤالك بالعربي أو بالألماني.</p></div>';
  });
  showStorage();
}
