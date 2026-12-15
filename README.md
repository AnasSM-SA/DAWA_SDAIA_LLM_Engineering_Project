<div align="center">

<img src="docs/images/dawa-banner.svg" alt="DAWA — A bilingual pharmacy assistant" width="100%" />

# دواء · DAWA

**Check a price, track an order, or find the policy behind an answer.**

العربية & English · OpenAI and Gemini · SDAIA LLM Engineering project

[**Try DAWA ↗**](https://dawa-sdaia.mithaq-app.workers.dev/) · [**Explore the notebook**](labs/DAWA_SDAIA_LAP3.ipynb) · [**بالعربية**](#بالعربية)

![JavaScript](https://img.shields.io/badge/JavaScript-171821?style=flat-square&logo=javascript&logoColor=FFBB7C)
![Node.js](https://img.shields.io/badge/Node.js-171821?style=flat-square&logo=nodedotjs&logoColor=FFBB7C)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-171821?style=flat-square&logo=cloudflareworkers&logoColor=FFBB7C)
![Jupyter](https://img.shields.io/badge/Jupyter-171821?style=flat-square&logo=jupyter&logoColor=FFBB7C)

</div>

## The idea

“How much would two packs cost?” is a question for the inventory. “Can I get a refund?” is a question for the policy handbook.

DAWA gives both questions the same chat interface, but uses different sources to answer them. A language model selects a tool. The app looks up a record or retrieves policy passages, then shows the evidence alongside the reply.

## Live demo

[**Open DAWA ↗**](https://dawa-sdaia.mithaq-app.workers.dev/) and try these prompts with a connected model:

| Ask | What to look for |
| --- | --- |
| كم سعر علبتين بنادول؟ | At the default price of SAR 12 per pack, two packs cost SAR 24. |
| وين طلبي 1002؟ | The order record shows a delay. |
| What is the refund deadline? | Open the details and compare the cited policy with the policy browser. |
| طلبي 1002 تأخر وأبي أسترجع المبلغ | Check the order number, complaint type and refund request before confirming. |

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
| Anas Almuziel | Developer · مطوّر | [LinkedIn](https://www.linkedin.com/in/anas-almuziel-a891733ab/) |

## بالعربية

**دواء** مساعد محادثة لصيدلية افتراضية، طُوّر ضمن مشروع هندسة تطبيقات النماذج اللغوية الكبيرة في أكاديمية سدايا. تقدر تسأل عن سعر منتج أو حالة طلب، وتراجع نص السياسة اللي استند عليها الرد.

جرّب تسأل: **«كم سعر علبتين بنادول؟»** ثم غيّر سعر العلبة من قائمة البيانات وأعد السؤال. بتلاحظ أن الإجمالي يتغيّر حسب بيانات جلستك، بدون ما يتغيّر النموذج.

البيانات والسياسات تجريبية. قائمة المراجعة محاكاة داخل الجلسة، ولا تُرسل الشكاوى إلى موظف حقيقي. المشروع لا يقدّم استشارات طبية.
