<a id="arabic"></a>

<div align="center">

<img src="docs/images/dawa-banner.svg" alt="دواء — مساعد صيدلية بالعربية والإنجليزية" width="100%" />

# دواء · DAWA

**اعرف سعر المنتج، وتتبّع طلبك، وراجع السياسة التي يستند إليها الرد.**

العربية والإنجليزية · OpenAI وGemini · مشروع هندسة تطبيقات النماذج اللغوية الكبيرة في أكاديمية سدايا

[**جرّب دواء ↗**](https://dawa-sdaia.mithaq-app.workers.dev/) · [**استعرض اللاب**](labs/DAWA_SDAIA_LAP3.ipynb) · [**English ↓**](#english)

![JavaScript](https://img.shields.io/badge/JavaScript-171821?style=flat-square&logo=javascript&logoColor=FFBB7C)
![Node.js](https://img.shields.io/badge/Node.js-171821?style=flat-square&logo=nodedotjs&logoColor=FFBB7C)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-171821?style=flat-square&logo=cloudflareworkers&logoColor=FFBB7C)
![Jupyter](https://img.shields.io/badge/Jupyter-171821?style=flat-square&logo=jupyter&logoColor=FFBB7C)

</div>

<div dir="rtl">

## فكرة المشروع

«كم سعر علبتين؟» سؤال يجيب عنه سجل المنتجات. أما «هل أقدر أسترجع المبلغ؟» فإجابته في سياسات الصيدلية.

يستقبل **دواء** السؤالين في المحادثة نفسها، لكن مصدر الإجابة يختلف. يختار النموذج اللغوي الأداة المناسبة، ثم يبحث التطبيق في السجلات أو يسترجع فقرات من السياسات ويعرض مصدر الإجابة مع الرد.

## التجربة المباشرة

[**افتح دواء ↗**](https://dawa-sdaia.mithaq-app.workers.dev/) وجرّب الأسئلة التالية بعد توصيل أحد النماذج:

| اسأل | ما الذي تلاحظه؟ |
| --- | --- |
| كم سعر علبتين بنادول؟ | سعر العلبة الافتراضي 12 ريالًا، فيكون الإجمالي 24 ريالًا. |
| وين طلبي 1002؟ | يبيّن سجل الطلبات أن الطلب متأخر. |
| كم المدة المسموحة لطلب الاسترداد؟ | افتح تفاصيل الإجابة وقارن المرجع المذكور بنص السياسة في قائمة السياسات. |
| طلبي 1002 تأخر وأبي أسترجع المبلغ | راجع رقم الطلب ونوع الشكوى وطلب الاسترداد قبل التأكيد. |

**جرّب تغيير البيانات:** افتح قائمة ☰ ثم «قاعدة البيانات»، وغيّر سعر علبة بنادول إلى 15 ريالًا. أعد السؤال الأول. المفترض أن يصبح الإجمالي 30 ريالًا دون إعادة تدريب النموذج. تبقى التعديلات في جلسة علامة التبويب الحالية فقط.

> **تجربة تعليمية:** المنتجات والأسعار والطلبات والسياسات افتراضية. تأكيد الشكوى يضيفها إلى قائمة مراجعة تجريبية فقط. لا تُرسل إلى صيدلي ولا تُسترد مبالغ فعلية. لا تُدخل معلومات شخصية أو طبية. لا يقدّم دواء استشارات طبية.

## ماذا يمكنك أن تفعل؟

- **اسأل بالعربية أو الإنجليزية.** غيّر لغة الواجهة من القائمة. يوحّد التطبيق بعض صيغ الكتابة العربية قبل مطابقة النصوص.
- **استعلم عن المنتجات والطلبات.** تحقّق من المخزون، واحسب الإجمالي، أو تتبّع الطلبات التجريبية من 1001 إلى 1004.
- **راجع السياسات.** ابحث في دليل الصيدلية وقارن المرجع المذكور في الإجابة بالفقرة الأصلية.
- **راجع الشكوى.** أكّد بيانات التذكرة أو ألغها. إذا نقصت معلومة، قد يطرح المساعد سؤالًا إضافيًا.
- **افحص تفاصيل الرد.** اختر OpenAI أو Gemini، ثم افتح التفاصيل لمعرفة الأداة المستخدمة وزمن الاستجابة وعدد المحاولات واستهلاك التوكنات عند توفّرها.

**مسار السؤال:** طرح السؤال ← اختيار الأداة ← التحقّق من المصدر ← الإجابة أو طلب المراجعة

## لقطات الشاشة

<table>
  <tr>
    <td width="50%"><a href="docs/images/home.png"><img src="docs/images/home.png" alt="صفحة دواء بالعربية مع حقل السؤال والاختصارات" width="100%" /></a><br /><sub>ابدأ بسؤال مقترح بالعربية.</sub></td>
    <td width="50%"><a href="docs/images/lang.png"><img src="docs/images/lang.png" alt="واجهة دواء بالإنجليزية وقائمة النماذج" width="100%" /></a><br /><sub>غيّر اللغة إلى الإنجليزية واختر النموذج.</sub></td>
  </tr>
  <tr>
    <td width="50%"><a href="docs/images/policy.png"><img src="docs/images/policy.png" alt="سياسات الصيدلية وأرقام المراجع" width="100%" /></a><br /><sub>اقرأ نص السياسة وتحقّق من مرجعها.</sub></td>
    <td width="50%"><a href="docs/images/db.png"><img src="docs/images/db.png" alt="جدول أسعار المنتجات والكميات المتاحة" width="100%" /></a><br /><sub>عدّل الأسعار والكميات لجلستك الحالية.</sub></td>
  </tr>
</table>

## نظام التصميم

**كحلي داكن وعنبر وأبيض دافئ.** تميّز الكبسولة المضيئة شاشة البداية، ويبرز اللون العنبري زر الإرسال. تضم القائمة أدوات المخزون والسياسات.

![ألوان واجهة دواء](docs/images/dawa-palette.svg)

| اللون | الرمز | الاستخدام |
| --- | --- | --- |
| كحلي داكن | `#090A10` | خلفية المحادثة |
| فحمي | `#14151D` | النوافذ والتفاصيل |
| رمادي داكن | `#171821` | عناصر التحكّم |
| عنبري | `#FFBB7C` | الإجراءات الرئيسية |
| أبيض دافئ | `#FAF7F2` | النصوص |

**الخطوط:** تستخدم الواجهة خط ثمانية إذا كان مثبتًا على الجهاز، وإلا تستخدم Arial أو خط النظام غير المذيّل. تظهر اللقطات بخط ثمانية، ولا تتضمن الحزمة ملفات الخط.

## التقنيات المستخدمة

| الطبقة | التقنيات |
| --- | --- |
| الواجهة | HTML وCSS وJavaScript، مع دعم اتجاهَي الكتابة |
| بيانات الجلسة | تخزين المتصفح `sessionStorage` وسجلات افتراضية أولية |
| واجهة البرمجة | Node.js محليًا وCloudflare Workers للنشر |
| النماذج اللغوية | OpenAI وGemini، واستدعاء الأدوات وJSON Schema وبث الرد تدريجيًا |
| الاسترجاع | توحيد النص العربي وترتيب النتائج بالكلمات المفتاحية عبر BM25 ومراجع الفقرات |
| اللابات | Python وJupyter وpandas وPydantic وTransformers |

## نظرة تقنية

```mermaid
flowchart TD
  Q["سؤال المستخدم"] --> R["فحص نطاق السؤال واختيار الأداة"]
  R --> D["البحث في المخزون أو الطلبات"]
  R --> P["البحث في السياسات باستخدام BM25"]
  R --> T["التحقق من حقول الشكوى"]
  D --> A["الإجابة من البيانات المسترجعة"]
  P --> A
  T --> C["طلب التأكيد"]
  C -->|تأكيد| H["قائمة المراجعة في الجلسة"]
  R -->|تحتاج إلى مراجعة| H
```

ينفّذ المتصفح عمليات البحث في بيانات الجلسة، بينما يحتفظ الخادم بمفاتيح المزوّدين ويتحقّق من مدخلات الأدوات. يمكن التحقّق من أن المرجع المذكور كان ضمن الفقرات المقدّمة للنموذج، لكن ذلك لا يثبت صحة كل ادعاء في الرد. يستخدم الموقع البحث بالكلمات المفتاحية، أما دمج نتائج البحث الهجين فهو تمرين مستقل في اللاب.

| الملف | المسؤولية |
| --- | --- |
| [index.html](index.html) و[theme.css](theme.css) | تخطيط المحادثة وعناصر التحكّم والمظهر |
| [app.js](app.js) و[locale.js](locale.js) | سجلات الجلسة والبحث في السياسات وإعدادات اللغة ومسار الشكاوى |
| [router.js](router.js) | اختيار المزوّد وبث الرد وإعادة المحاولة |
| [api/chat.js](api/chat.js) | طلبات المزوّدين وتعريف الأدوات والتحقّق من المدخلات وتسجيل الاستهلاك |
| [local.cjs](local.cjs) و[build.py](build.py) | خادم HTTP المحلي وتجهيز نسخة Cloudflare Worker |
| [DAWA_SDAIA_LAP3.ipynb](labs/DAWA_SDAIA_LAP3.ipynb) | تكلفة التوكنات ومخططات البيانات ومحاولات التصحيح وتقييم الاسترجاع وفحص المراجع |

### الاختبارات

شغّل الأوامر التالية من المجلد الرئيسي للمستودع باستخدام Python 3 وNode.js 24:

```sh
python build.py
node tests/stream.mjs
node tests/schema.mjs
```

تحاكي الاختبارات ردود المزوّدين وتفحص البث والانتقال إلى نموذج بديل وقبول المخرجات الصحيحة ورفض الخاطئة عند اختيار الأدوات وإنشاء التذاكر. لا تحتاج إلى مفاتيح API ولا تتحقّق من توفر خدمات المزوّدين فعليًا.

## تشغيل المشروع

لا تحتاج إلى بناء الواجهة أو تثبيت حزم npm. شغّل الأوامر من المجلد الرئيسي للمستودع:

```sh
cp .env.example .env
# أدخل المفتاح ومعرّف النموذج لمزوّد واحد على الأقل قبل تشغيل الخادم
node --env-file-if-exists=.env local.cjs
```

على Windows، انسخ ملف `.env.example` باسم `.env`، وأدخل الإعدادات ثم انقر مرتين على `start.cmd`. افتح [الموقع المحلي](http://127.0.0.1:3000). يمكنك تصفّح الواجهة دون إعداد مزوّد، لكن طلبات المحادثة العادية ستذهب إلى قائمة المراجعة التجريبية.

| الإعداد | القيمة |
| --- | --- |
| `OPENAI_API_KEY` و`OPENAI_MODEL` | مفتاح الخادم ومعرّف نموذج متاح لحسابك يدعم استدعاء الأدوات |
| `GEMINI_API_KEY` و`GEMINI_MODEL` | مفتاح الخادم ومعرّف نموذج مدعوم دون البادئة `models/` |
| `OPENAI_IN` و`OPENAI_OUT` و`GEMINI_IN` و`GEMINI_OUT` | أسعار اختيارية للإدخال والإخراج بالدولار لكل **مليون توكن** |

استبدل معرّفات النماذج التجريبية عند الحاجة. تستخدم الواجهة أسعارًا توضيحية في `app.js` للنموذجين المذكورين، فحدّثها عند تغيّر الأسعار. تقدّر التكلفة المعروضة توليد الإجابة فقط، ولا تشمل كل نفقات التوجيه وإعادة المحاولة والاستدعاءات الأخرى. لا تضع المفاتيح في Git أو كود المتصفح.

**النشر على Cloudflare Workers:** شغّل `python build.py` وانشر ملف `cf.mjs` الناتج بصيغة Module Worker. احفظ المفاتيح ضمن أسرار Worker ومعرّفات النماذج والأسعار ضمن متغيّرات البيئة. أعد البناء بعد تعديل المصدر، واضبط حدود الإنفاق وصلاحيات الوصول قبل مشاركة رابط عام.

**تشغيل اللاب:** افتح [دفتر التمارين](labs/DAWA_SDAIA_LAP3.ipynb) في Colab أو Jupyter باستخدام Python 3.10 أو أحدث وpandas وPydantic 2. شغّل الخلايا بالترتيب. تثبّت الخلية الأولى مكتبة Transformers وتحمّل أداة تقسيم النص إلى توكنات. الأسعار أمثلة تعليمية وليست أسعارًا مباشرة من المزوّدين.

## فريق المشروع

| الاسم | الدور | التواصل |
| --- | --- | --- |
| Anas Almuziel | مطوّر | [لينكدإن](https://www.linkedin.com/in/anas-almuziel-a891733ab/) |

</div>

---

<a id="english"></a>

<div align="center">

# DAWA · دواء

**Check a price, track an order, or find the policy behind an answer.**

العربية & English · OpenAI and Gemini · SDAIA LLM Engineering project

[**Try DAWA ↗**](https://dawa-sdaia.mithaq-app.workers.dev/) · [**Explore the notebook**](labs/DAWA_SDAIA_LAP3.ipynb) · [**العربية ↑**](#arabic)

</div>

## The idea

“How much would two packs cost?” is a question for the inventory. “Can I get a refund?” is a question for the policy handbook.

DAWA gives both questions the same chat interface, but uses different sources to answer them. A language model selects a tool. The app looks up a record or retrieves policy passages, then shows the evidence alongside the reply.

## Live demo

[**Open DAWA ↗**](https://dawa-sdaia.mithaq-app.workers.dev/) and try these prompts with a connected model:

| Ask | What to look for |
| --- | --- |
| How much are two packs of Panadol? | At the default price of SAR 12 per pack, two packs cost SAR 24. |
| Where is my order 1002? | The order record shows a delay. |
| What is the refund deadline? | Open the details and compare the cited policy with the policy browser. |
| Order 1002 is late. Can I request a refund? | Check the order number, complaint type and refund request before confirming. |

**Try changing the data:** Open ☰ → Database, change the Panadol price to SAR 15, then repeat the first question. The total should change to SAR 30 without retraining the model. Edits stay in the current browser tab’s session.

> **Educational demo:** Products, prices, orders and policies are fictional. Confirming a ticket only adds it to a simulated review queue. No pharmacist is contacted and no refund is issued. Do not enter personal or medical information. DAWA is not a source of medical advice.

## What you can do

- **Ask in Arabic or English.** Switch the interface language from the menu. Arabic text is normalized before matching.
- **Look up products and orders.** Check stock, calculate a total or track demo orders 1001–1004.
- **Inspect a policy.** Search the handbook and compare the returned reference with the passage.
- **Review a complaint.** Confirm or cancel a structured ticket. Missing information can trigger a follow-up question.
- **Inspect generation.** Select OpenAI or Gemini and expand response details to see the tool, timing, attempts and token usage when available.

**The journey:** Ask → Choose a tool → Check the evidence → Answer or request review

## Screenshots

<table>
  <tr>
    <td width="50%"><a href="docs/images/home.png"><img src="docs/images/home.png" alt="Arabic DAWA home with a question box and three shortcuts" width="100%" /></a><br /><sub>Start in Arabic with a suggested question.</sub></td>
    <td width="50%"><a href="docs/images/lang.png"><img src="docs/images/lang.png" alt="English DAWA home with the model selector" width="100%" /></a><br /><sub>Switch to English and select a model.</sub></td>
  </tr>
  <tr>
    <td width="50%"><a href="docs/images/policy.png"><img src="docs/images/policy.png" alt="Searchable Arabic policies with reference IDs" width="100%" /></a><br /><sub>Read the source policy and check its reference.</sub></td>
    <td width="50%"><a href="docs/images/db.png"><img src="docs/images/db.png" alt="Editable product prices and stock quantities" width="100%" /></a><br /><sub>Change a price or stock level for this session.</sub></td>
  </tr>
</table>

## Design system

**Midnight, amber and warm white.** A glowing capsule marks the starting screen. Amber highlights the send action, while inventory and policy controls stay in the menu.

![DAWA interface colors](docs/images/dawa-palette.svg)

| Color | Hex | Used for |
| --- | --- | --- |
| Midnight | `#090A10` | Chat background |
| Charcoal | `#14151D` | Dialogs and details |
| Slate | `#171821` | Controls |
| Amber | `#FFBB7C` | Primary actions |
| Warm white | `#FAF7F2` | Text |

**Typography:** Thmanyah when installed locally, otherwise Arial or the system sans-serif. Font binaries are not distributed. The screenshots use Thmanyah.

## Built with

| Layer | Technologies |
| --- | --- |
| Interface | HTML, CSS, JavaScript, RTL and LTR layouts |
| Session data | Browser sessionStorage and fictional seed records |
| API | Node.js locally, Cloudflare Workers for deployment |
| Language models | OpenAI and Gemini, tool calls, JSON Schema and streamed responses |
| Retrieval | Arabic normalization, BM25 keyword ranking and passage references |
| Labs | Python, Jupyter, pandas, Pydantic and Transformers |

## Technical overview

```mermaid
flowchart TD
  Q["User question"] --> R["Scope check and tool routing"]
  R --> D["Inventory or order lookup"]
  R --> P["BM25 policy search"]
  R --> T["Validate complaint fields"]
  D --> A["Answer from retrieved data"]
  P --> A
  T --> C["Ask for confirmation"]
  C -->|Confirmed| H["Session review queue"]
  R -->|Needs review| H
```

The browser runs lookups against the session data. The server holds the provider credentials and validates tool arguments. A reference check can verify that a cited ID was supplied, but cannot prove that every claim is supported. The live app uses keyword retrieval; hybrid ranking is a separate notebook exercise.

| File | Responsibility |
| --- | --- |
| [index.html](index.html) and [theme.css](theme.css) | Chat layout, controls and visual themes |
| [app.js](app.js) and [locale.js](locale.js) | Session records, policy search, language settings and ticket flow |
| [router.js](router.js) | Provider selection, streaming and retry handling |
| [api/chat.js](api/chat.js) | Provider requests, tool definitions, validation and usage reporting |
| [local.cjs](local.cjs) and [build.py](build.py) | Local HTTP server and Cloudflare Worker build |
| [DAWA_SDAIA_LAP3.ipynb](labs/DAWA_SDAIA_LAP3.ipynb) | Token costs, schemas, repair loops, retrieval evaluation and citation checks |

### Checks

From the repository root, with Python 3 and Node.js 24:

```sh
python build.py
node tests/stream.mjs
node tests/schema.mjs
```

The tests use simulated provider responses. They cover streaming, fallback, and valid and invalid routing and ticket outputs. They do not require API keys or verify provider availability.

## Run the project

No frontend build or npm install is required. From the repository root:

```sh
cp .env.example .env
# Fill in the key and model ID for at least one provider.
node --env-file-if-exists=.env local.cjs
```

On Windows, copy `.env.example` to `.env`, fill in the settings and double-click `start.cmd`. Open [localhost](http://127.0.0.1:3000). Without a configured provider you can explore the interface, but ordinary chat requests go to the demo review queue.

| Setting | Value |
| --- | --- |
| `OPENAI_API_KEY`, `OPENAI_MODEL` | Server key and a tool-capable model ID available to your account |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | Server key and a supported model ID without the `models/` prefix |
| `OPENAI_IN`, `OPENAI_OUT`, `GEMINI_IN`, `GEMINI_OUT` | Optional input and output prices in USD per **1,000,000 tokens** |

Replace the example model IDs if necessary. The interface uses sample rates in `app.js` for the two example model IDs; update them if pricing changes. Displayed costs estimate generation only, not the full cost of routing, retries or other calls. Keep keys out of Git and browser code.

**Cloudflare Workers:** Run `python build.py` and deploy the generated `cf.mjs` as a module Worker. Configure keys as Worker secrets and model IDs and rates as environment variables. Rebuild after editing source files. Set spending and access controls before sharing a public endpoint.

**Notebook:** Open the [lab notebook](labs/DAWA_SDAIA_LAP3.ipynb) in Colab or Jupyter with Python 3.10+, pandas and Pydantic 2. Run the cells in order. The first cell installs Transformers and downloads a tokenizer. The sample rates are illustrative, not live provider prices.

## The team

| Name | Role | Connect |
| --- | --- | --- |
| Anas Almuziel | Developer | [LinkedIn](https://www.linkedin.com/in/anas-almuziel-a891733ab/) |

## شكر وتقدير | Acknowledgments

طُوّر هذا المشروع ضمن برنامج هندسة تطبيقات النماذج اللغوية الكبيرة (AE-203) المقدّم من أكاديمية سدايا.

This project was developed as part of the LLM Application Engineering (AE-203) program delivered by SDAIA Academy.

**[أكاديمية سدايا | SDAIA Academy](mailto:Academy@sdaia.gov.sa)**





[العربية ↑](#arabic)
