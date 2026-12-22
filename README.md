# Deutsch mit Abanoub — Version 5.1 / Stage 3

تطوير تراكمي مبني على مشروع Stage 3 الأصلي، مع الحفاظ على واجهته وخصائصه الأساسية.

## ما تم تطويره في هذه المرحلة
- **German Academy:** إضافة 3 دروس جديدة إلى بداية مسار Goethe A1: `Sich kennenlernen` (البيانات الشخصية والتهجئة)، `Am Arbeitsplatz` (التعارف في العمل)، و`Hallo, wie geht's?` (السؤال عن الحال). الدروس تحتوي شرحًا عربيًا وأمثلة مترجمة واختبارات قصيرة.
- **Goethe Academy:** إضافة تدريب تفاعلي أصلي لمهارات Hören وLesen وSchreiben وSprechen، مع تصحيح وتفسير ونتيجة. التدريبات من إعداد التطبيق وليست مواد رسمية من Goethe.
- **Berufswelt:** إضافة سيناريوهات تفاعلية للمستشفى والمختبر ومقابلة التدريب المهني ومواقف Ausbildung، مع ترجمة عربية.
- **قاموس A1:** إضافة 112 معنى عربيًا مُراجعًا إلى الكلمات التي كانت بلا ترجمة. التغطية الآن 373 من 681؛ لا ندّعي اكتمال ترجمة القائمة. أمثلة القاموس الألمانية ما زالت تحتاج ترجمة عربية منهجية.
- إصلاح البحث عندما تكون خانة المعنى العربي فارغة، وتحديث رقم الإصدار وذاكرة التخزين المؤقت.
- الحفاظ على German World المطوّر في المرحلة السابقة.

## ما لم يكتمل بعد
- ترجمة بقية 308 مداخل في قائمة A1 ومراجعة الجمع وأدوات التعريف لكل مدخل.
- ترجمة أمثلة القاموس الـ681.
- بناء محتوى A2 وB1 وB2 الفعلي؛ بطاقات المستويات لا تعني أن تلك المستويات مكتملة.
- اختبار شامل على أجهزة Android وiOS ومتصفحات فعلية.

## التشغيل
شغّل المشروع عبر HTTPS أو localhost (مثل `python3 -m http.server`) حتى يعمل Service Worker. يحتاج النطق إلى دعم SpeechSynthesis وصوت ألماني متاح على الجهاز.

## Version 5.2 – Deutschland entdecken

Added a complete interactive city-discovery area (`discover.js`) with 24 German cities. It includes:
- Search by city, Arabic name, state, or city theme.
- Filters for modern cities, culture/history, waterfront cities, nature, favorites, and explored cities.
- Individual city pages with Arabic introductions, notable places, practical notes, German vocabulary, and a travel phrase.
- Browser German text-to-speech for vocabulary and travel phrases (availability depends on the device/browser voice package).
- A local favorites list and a virtual travel passport with explored-city stamps, stored in browser localStorage.
- Responsive layouts for desktop and mobile, including a mobile navigation shortcut.

### City photography and attribution
City photographs are served from Wikimedia Commons using each file's Special:FilePath endpoint. The city detail page displays the photographer/creator and the stated license, and links to the original Commons file page. The city image inventory and attribution details were sourced from the city-photography index at https://vergabezone.de/bilder/en/ (section “Germany in pictures”), which lists the Commons source files, creators, and licenses. Images require an internet connection; the app shell and learning code remain available through the existing service-worker cache. Please retain the per-city attribution shown in the app when redistributing or modifying this build, and check each original file page for any additional license conditions.

### Notes
- The city guide currently contains 24 cities as an initial curated collection, not a complete directory of all German cities or all 16 federal states.
- Explored cities and favorites are stored locally in the browser on the current device; they are not synced between devices.
- City photographs are external resources and are not bundled into the ZIP, keeping the PWA package small.


## A1 Learning Upgrade (22 Dec 2026)
- Expanded the seven existing A1 lessons with additional original Arabic explanations, tables, vocabulary contexts, and dialogues.
- Added 20 mixed-format questions to each of the seven A1 lessons (140 questions total): multiple choice, typed completion/translation, sentence ordering, true/false, matching-style selection, and open writing tasks.
- Added immediate objective feedback, model answers, a self-review step for open writing, progress display, and error-book integration.
- Added `a1_content.js` and `a1_assessments.js`; both are loaded only within the existing learning academy.
- Goethe references guide the A1 scope; all new explanations and practice questions are original learning content, not copied Goethe exam items.


## A1 Podcast & Hörtraining (v5.3)
- Added a dedicated Podcast page in desktop and mobile navigation.
- Embeds the official Deutsche Welle Nicos Weg A1 episode "Hallo!" from the DW YouTube channel.
- Links to the official DW Nicos Weg course and the original episode manuscript/vocabulary PDF.
- Includes original Arabic-supported practice dialogue, clickable German TTS, vocabulary, and a quick comprehension check.
- DW video and transcript remain hosted by DW/YouTube; the app does not rehost or reproduce their full transcript.
- `podcast.js` is included in the service-worker core cache.


### A1 Audio Podcast
- The Podcast section now uses a native HTML5 MP3 audio player for a real A1 audio episode (not a YouTube video).
- The publisher hosts the audio; the full transcript opens on the publisher page. Short in-app phrases, Arabic meanings, vocabulary, and TTS pronunciation are provided for study.


## A1 expansion and Geschichtenwelt (v5.4)
- Added four expanded original A1 lessons: family, food and drink, time and appointments, shopping and clothes. Each includes a 20-item mixed-format assessment.
- Added Geschichtenwelt: an original illustrated-comic-style A1 serial with three episodes, sentence audio, optional Arabic translation, vocabulary, and comprehension checks.
- Added direct access to Goethe-Institut official A1 adult exam-training page, which hosts three practice sets, listening audio, and online practice. Copyrighted PDFs/audio remain hosted by Goethe-Institut; the app links to the official source rather than redistributing them.


## Version 5.5 — KI Tutor (experimental)

- Added a new KI Tutor page with Arabic/German chat UI.
- Uses `@wllama/wllama` 4.1.0 in the browser with WebAssembly CPU inference (`n_gpu_layers: 0`); no API key or inference server is used.
- First run downloads the Qwen2.5-0.5B-Instruct GGUF Q4_K_M model (approximately 491 MB) from the official Hugging Face model repository. The model is not bundled in the ZIP.
- Wllama uses browser-local model caching where supported. The first download requires internet; inference is intended to run locally after the model is loaded.
- CPU performance and browser storage vary widely. This integration is an experimental first pass and has not been tested on a physical Android device.
