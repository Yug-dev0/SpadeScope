# 🛡️ SpadeScope — Health Insurance Policy Intelligence Platform

<p align="center">
  <strong>Evidence-Grounded Policy Intelligence, Deterministic Rule Evaluation & Pre-Admission Claim Rehearsal</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-React%2018%20%7C%20TypeScript%20%7C%20Vite%205-61DAFB?logo=react&logoColor=black" alt="React 18" />
  <img src="https://img.shields.io/badge/Backend-FastAPI%20%7C%20Python%203.11+-009688?logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/Database-MongoDB%20Atlas%20%7C%20GridFS-47A248?logo=mongodb&logoColor=white" alt="MongoDB Atlas" />
  <img src="https://img.shields.io/badge/AI%20Inference-Groq%20Cloud%20(GPT--OSS--120B)-F55036?logo=speedtest&logoColor=white" alt="Groq AI" />
  <img src="https://img.shields.io/badge/Tests-285%20Passed%20(100%25)-brightgreen" alt="Tests" />
  <img src="https://img.shields.io/badge/Engine-Deterministic%20Zero--Trust-blueviolet" alt="Deterministic Engine" />
</p>

<p align="center">
  <img src="docs/screenshots/landing-hero.png" alt="SpadeScope Landing Page & Interactive Policy Desk" width="100%" />
</p>

---

## 📑 Table of Contents

- [1. Visual Showcase](#-1-visual-showcase)
- [2. Executive Overview & The Problem](#-2-executive-overview--the-problem)
- [3. The SpadeScope Zero-Trust Difference](#-3-the-spadescope-zero-trust-difference)
- [4. Workspaces & Core Capabilities](#-4-workspaces--core-capabilities)
- [5. System Architecture & Data Flow](#-5-system-architecture--data-flow)
- [6. Technology Stack](#-6-technology-stack)
- [7. API Endpoints Reference](#-7-api-endpoints-reference)
- [8. Local Setup & Quick Start](#-8-local-setup--quick-start)
- [9. Production Cloud Deployment](#-9-production-cloud-deployment)
- [10. Testing & Quality Verification](#-10-testing--quality-verification)
- [11. Project Directory Layout](#-11-project-directory-layout)
- [12. Legal Disclaimer](#-12-legal-disclaimer)

---

## 📸 1. Visual Showcase

### Command Dashboard & Active Policy Engine
Monitor indexed policies, launch any of the 5 analytical engines, and inspect extracted contractual facts bound to your uploaded schedule.

<p align="center">
  <img src="docs/screenshots/dashboard.png" alt="SpadeScope Command Dashboard" width="100%" />
</p>

---

### Ask My Policy (Grounded Q&A) & Claim Rehearsal Simulator
| Ask My Policy — Verbatim Clause Q&A | Claim Rehearsal — Pre-Admission Stress Test |
| :---: | :---: |
| <img src="docs/screenshots/ask-policy.png" alt="Ask My Policy Workspace" width="100%" /> | <img src="docs/screenshots/claim-rehearsal.png" alt="Claim Rehearsal Simulator" width="100%" /> |
| **Zero-Hallucination Chat**: Intent routing + Unicode NFKC substring verification against policy chunks. | **Financial Exposure Engine**: Estimates out-of-pocket costs from room-rent caps, co-pays, and sub-limits. |

---

### Financial Impact Simulator & Tenant-Isolated Authentication
| Interactive Rupee Impact Calculator | Secure Salted PBKDF2 Authentication |
| :---: | :---: |
| <img src="docs/screenshots/landing-financial.png" alt="Financial Impact Simulator" width="100%" /> | <img src="docs/screenshots/login-page.png" alt="SpadeScope Login Page" width="100%" /> |
| **Live Proportionate Deduction Slider**: Visualizes how a 1% room-rent cap escalates out-of-pocket hospital bills. | **Tenant-Isolated Access**: Salted PBKDF2-SHA256 hashing + JWT sessions backed by MongoDB Atlas or local store. |

---

## 🎯 2. Executive Overview & The Problem

Indian health insurance policies are notoriously dense legal instruments—often **30 to 60 pages** of fine print filled with room-rent proportionate deductions, pre-existing disease (PED) waiting periods, procedural sub-limits, and mandatory co-payments.

### The Real-World Crisis
- **Unexpected Claim Reductions**: Non-medical consumables, unverified room-category upgrades, or premature claims during waiting periods silently cut payouts.
- **Generic LLM Chatbots Fail**: Standard generative models hallucinate coverage approvals, fabricate clauses, or confuse general health advice with active contractual covenants.
- **Financial Shock at Discharge**: Policyholders often discover exclusions only at the hospital billing desk when facing **₹50,000 – ₹2,50,000+** out-of-pocket bills.

**SpadeScope** bridges natural-language policy inquiries and contractual certainty by pairing **Groq Cloud inference (`openai/gpt-oss-120b`)** with a **deterministic Python verification kernel**—guaranteeing that cited clauses exist verbatim in the uploaded PDF.

---

## 🛡️ 3. The SpadeScope Zero-Trust Difference

| Feature | Generic AI Wrapper / Chatbot | 🛡️ SpadeScope Platform |
| :--- | :--- | :--- |
| **Citation Integrity** | Hallucinates quotes or paraphrases clauses | **Verbatim Unicode NFKC substring matching** in Python; rejects ungrounded quotes |
| **Coverage Verdicts** | Confidently guesses "Yes, covered!" | Strict categorical taxonomy (`Covered`, `Excluded`, `Depends`, `Not Stated`) |
| **Waiting Periods & Co-pays** | LLM guesses arithmetic and timeframes | **Headless deterministic rule engine** (zero LLM variance) |
| **Room Rent Penalties** | Ignores proportionate deductions | Automatically computes tariff penalties when room category exceeds policy cap |
| **Intent Handling** | Blurs policy terms with generic advice | **5-Tier Intent Classifier** separating contract questions from general insurance education |
| **Data Privacy** | Unscoped or shared storage | **Owner-scoped MongoDB GridFS** with cascading deletion (plus offline local fallback) |

---

## 🧩 4. Workspaces & Core Capabilities

```text
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              SPADESCOPE WORKSPACE SUITE                                │
├──────────────────────────┬─────────────────────────────┬───────────────────────────────┤
│    💬 Ask My Policy      │     🏥 Claim Rehearsal      │     ⚙️ Scenario Analyzer      │
│  Evidence-grounded Q&A   │  Pre-admission simulations, │  Deterministic PED durations, │
│  with verbatim citations │  deductions & TPA queries   │  injury waivers & co-payments │
├──────────────────────────┼─────────────────────────────┼───────────────────────────────┤
│   ⚖️ Policy Comparison   │     🔍 Policy Explorer      │     📁 Document Library       │
│  Side-by-side dimensions │  Verbatim text viewer and   │  Secure GridFS store with     │
│  & protection gap alerts │  structured candidate facts │  owner-scoped data isolation  │
└──────────────────────────┴─────────────────────────────┴───────────────────────────────┘
```

### 💬 Ask My Policy (Grounded Q&A & Intent Router)
- **5-Way Query Intent Classification**: Distinguishes *Specific Coverage*, *Policy Overview*, *Exclusions Summary*, *Clause Explanations*, and *General Insurance Education*.
- **SpadeScope Verified Badge**: Displayed only when retrieved citations pass Unicode NFKC substring verification against indexed document chunks.
- **Persistent Thread History**: Sidebar dialogue history scoped to the authenticated user and policy.

### 🏥 Claim Rehearsal Simulator
- **Pre-Hospitalization Stress Test**: Estimates total bill vs. insurer liability vs. out-of-pocket exposure prior to cashless pre-authorization.
- **Accounts for Real Tariff Rules**: Models entry-age co-pays, procedural sub-limits (e.g., Cataract caps), and proportionate room-rent deductions.
- **Action Checklists & TPA Scripts**: Generates pre-admission document checklists and targeted contractual questions for hospital TPA desks.

### ⚙️ Deterministic Scenario Analyzer
- **Zero-LLM Rule Engine**: Evaluates 30-day initial waiting periods (with accidental injury waivers), 24-month specific ailment waiting periods, 12–48 month PED waiting periods, and senior citizen co-pay thresholds.

### ⚖️ Cross-Policy Comparison Matrix
- **7-Dimension Side-by-Side Analysis**: Compares Sum Insured, PED Waiting Period, Initial Waiting Period, Specific Disease Waiting Period, Co-payments, Bariatric/Obesity limits, and Modern Treatments with protection gap alerts.

### 🔍 Policy Explorer & 📁 Document Library
- **Page-by-Page Text Viewer**: Inspect extracted PyMuPDF chunks, page coordinates, and candidate policy facts.
- **Drag-and-Drop PDF Ingestion**: Upload policy schedules up to 20 MB with owner-scoped isolation and cascading delete across GridFS, metadata, conversations, and analysis history.

---

## 🏗️ 5. System Architecture & Data Flow

```text
                                  ┌───────────────────────────────┐
                                  │      React 18 + Vite SPA      │
                                  │  Tailwind CSS • GSAP • Lucide │
                                  └───────────────┬───────────────┘
                                                  │ HTTPS / REST (JWT Bearer)
                                                  ▼
                                  ┌───────────────────────────────┐
                                  │      FastAPI REST Gateway     │
                                  │   Pydantic v2 • CORS Guard    │
                                  └───────┬───────────────┬───────┘
                                          │               │
                     ┌────────────────────┘               └────────────────────┐
                     ▼                                                         ▼
       ┌───────────────────────────┐                             ┌───────────────────────────┐
       │   Ingestion & Retrieval   │                             │   Deterministic Engines   │
       │  • PyMuPDF Text Extractor │                             │  • Waiting Period Engine  │
       │  • Unicode NFKC Matcher   │                             │  • Room Rent Calculator   │
       │  • Smart Intent Router    │                             │  • Co-Pay Tariff Engine   │
       │  • Lexical BM25 Ranker    │                             │  • Claim Rehearsal Core   │
       └─────────────┬─────────────┘                             └─────────────┬─────────────┘
                     │ Retrieved Chunks                                        │
                     ▼                                                         │
       ┌───────────────────────────┐                                           │
       │     Groq Cloud LLM        │                                           │
       │   openai/gpt-oss-120b     │                                           │
       │   Structured JSON Schema  │                                           │
       └─────────────┬─────────────┘                                           │
                     │ Draft Response & Citations                              │
                     ▼                                                         │
       ┌───────────────────────────┐                                           │
       │  Python Citation Verifier │                                           │
       │  Verbatim Quote Match?    │                                           │
       │  Chunk & Page Grounded?   │                                           │
       └─────────────┬─────────────┘                                           │
                     │ Verified Payload                                        │
                     └────────────────────┬────────────────────────────────────┘
                                          ▼
                               ┌───────────────────────────┐
                               │    Persistence Layer      │
                               │   MongoDB Atlas / GridFS  │
                               │  • User Profiles (PBKDF2) │
                               │  • GridFS PDF Documents   │
                               │  • Dialogue History Store │
                               │  • Analysis Records       │
                               └───────────────────────────┘
```

---

## 🧰 6. Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, TypeScript, Vite 5, Tailwind CSS, React Router v6, GSAP, Lucide Icons |
| **Backend** | FastAPI, Uvicorn, Pydantic v2, PyMuPDF (`pymupdf < 2.0`), PyJWT |
| **AI & Retrieval** | Groq Cloud SDK (`openai/gpt-oss-120b` + fallback `openai/gpt-oss-20b`), BM25 Lexical Ranker, Unicode NFKC Substring Gate |
| **Database & Storage** | MongoDB Atlas + GridFS (with automatic local fallback via `data/local_users.json` + in-memory cache when `MONGODB_URI` is unset) |

---

## 🔌 7. API Endpoints Reference

| Method | Endpoint | Description | Auth |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/v1/auth/register` | Register new user account (salted PBKDF2) | No |
| `POST` | `/api/v1/auth/login` | Authenticate user & issue JWT Bearer Token | No |
| `GET` | `/api/v1/auth/me` | Retrieve current authenticated user profile | Yes |
| `GET` | `/api/v1/policies` | List all accessible policies for the user | Yes |
| `POST` | `/api/v1/policies/upload` | Upload & index policy PDF | Yes |
| `GET` | `/api/v1/policies/{id}` | Retrieve policy metadata & extracted facts | Yes |
| `DELETE` | `/api/v1/policies/{id}` | Cascading deletion of policy, chunks & history | Yes |
| `POST` | `/api/v1/qa/ask` | Grounded policy Q&A with verbatim citations | Yes |
| `GET` | `/api/v1/qa/conversations` | List past Q&A conversations | Yes |
| `POST` | `/api/v1/scenarios/evaluate` | Deterministic waiting-period & co-pay evaluation | Yes |
| `POST` | `/api/v1/rehearsal/simulate` | Run pre-hospitalization claim rehearsal | Yes |
| `GET` | `/api/v1/rehearsal/history` | Retrieve past claim rehearsal records | Yes |
| `POST` | `/api/v1/comparison/matrix` | Compare two policies across 7 dimensions | Yes |
| `GET` | `/api/v1/dashboard/summary` | Retrieve dashboard portfolio & engine summary | Yes |
| `GET` | `/api/v1/health` | Service, uptime & MongoDB Atlas health check | No |
| `GET` | `/api/v1/health/ready` | Lightweight readiness probe for orchestration | No |

Interactive OpenAPI docs are available at `/docs` when the backend is running.

---

## 🚀 8. Local Setup & Quick Start

### Prerequisites
- **Python**: 3.11+
- **Node.js**: 18.0+ (with `npm`)
- **Groq API Key**: Free key from [console.groq.com](https://console.groq.com)
- **MongoDB Atlas** *(Optional)*: Connection URI (falls back to local storage if omitted)

### Step 1: Clone & Install Backend Dependencies

```bash
git clone https://github.com/Yug-dev0/SpadeScope.git
cd SpadeScope

python3 -m venv .venv
source .venv/bin/activate        # On Windows: .\.venv\Scripts\Activate.ps1
pip install --upgrade pip
pip install -r requirements.txt
```

### Step 2: Configure Environment Variables

Copy `.env.example` to `.env` in the repository root:

```dotenv
# Required for Ask My Policy (Groq AI Q&A)
GROQ_API_KEY=gsk_your_groq_api_key_here
SPADESCOPE_GROQ_MODEL=openai/gpt-oss-120b

# Optional: MongoDB Atlas (leave blank for offline local/in-memory mode)
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority&appName=SpadeScope
MONGODB_DATABASE=spadescope

# Recommended in production
SPADESCOPE_JWT_SECRET=replace_with_a_long_random_secret
```

### Step 3: Install Frontend Dependencies

```bash
npm install --prefix frontend
```

### Step 4: Run the Application

#### Option A: Development Mode (Dual Process)
```bash
# Terminal 1 — FastAPI Backend (http://localhost:8000)
python -m backend.main

# Terminal 2 — React + Vite Frontend (http://localhost:5173)
npm run dev --prefix frontend
```
> *Tip: If port `8000` is occupied on your machine, start the backend with `PORT=8010 python -m backend.main` and the frontend with `VITE_BACKEND_URL=http://127.0.0.1:8010 npm run dev --prefix frontend`.*

#### Option B: Unified Production Server
Build the React app into `frontend/dist/` and serve both API + SPA from FastAPI:
```bash
npm run build --prefix frontend
python -m backend.main
```

---

## ☁️ 9. Production Cloud Deployment

- **Backend (Render / Railway / Docker)**: Uses the included [`Dockerfile`](Dockerfile), sets `GROQ_API_KEY`, `MONGODB_URI`, `SPADESCOPE_JWT_SECRET`, `SPADESCOPE_ALLOWED_ORIGINS`, and uses `/api/v1/health` as the health check endpoint.
- **Frontend (Vercel / Netlify)**: Set root directory to `frontend`, framework preset to `Vite`, and configure `VITE_API_BASE_URL` to your deployed backend URL. SPA routing is configured in [`frontend/vercel.json`](frontend/vercel.json).

---

## 🧪 10. Testing & Quality Verification

SpadeScope includes an offline-evaluable automated backend test suite and TypeScript frontend build verification:

```bash
# Run backend test suite
pytest -q

# Verify frontend TypeScript & production bundle
npm run build --prefix frontend

# Run non-secret environment diagnostics
python scripts/check_env.py
```

Automated CI checks run on every push and pull request via [`.github/workflows/ci.yml`](.github/workflows/ci.yml). See [`CONTRIBUTING.md`](CONTRIBUTING.md) for development guidelines and keyboard shortcuts (`⌘K` to focus Q&A input, `←`/`→` in Policy Explorer Reader, `Esc` to dismiss menus).

**What the suite verifies:**
1. **Evidence Grounding**: Unicode NFKC normalization and verbatim quote boundary enforcement.
2. **Deterministic Rule Engines**: PED tenure conversions, 30-day initial waiting periods, and accidental injury waivers.
3. **Claim Rehearsal Math**: Room-rent proportionate deductions, procedural sub-limits, and out-of-pocket exposure.
4. **Tenant Isolation**: Multi-tenant ownership boundaries across GridFS, policies, conversations, and analyses.
5. **MongoDB Health & Integration**: Credential redaction, index creation, and dual-ID resolution.

---

## 📁 11. Project Directory Layout

```text
SpadeScope/
├── backend/                       # FastAPI Backend Core
│   ├── api/                       # REST routers (auth, policies, qa, scenarios, rehearsal, comparison, dashboard)
│   ├── database/                  # MongoDB Atlas client, GridFS storage, repositories, schema & healthcheck
│   ├── document_processing/       # PyMuPDF text extraction, Unicode NFKC normalizer, chunker
│   ├── domain/                    # Deterministic rule engines, scenario & comparison models
│   ├── llm/                       # Resilient Groq Cloud SDK client & error taxonomy
│   ├── qa/                        # Intent classifier, BM25 retrieval ranker, citation verifier
│   ├── services/                  # Business services (AuthService, PolicyService, ClaimRehearsalService)
│   ├── config.py                  # Environment-backed Settings dataclass
│   └── main.py                    # FastAPI entrypoint, CORS guard & SPA static fallback
├── frontend/                      # React 18 + TypeScript + Vite SPA
│   ├── src/
│   │   ├── components/            # Navbar, Footer, CardTilt, ClauseAuditTicker
│   │   ├── context/               # AuthContext (JWT session state)
│   │   ├── layouts/               # AppLayout & AuthLayout (animated evidence preview)
│   │   ├── lib/                   # Typed API client & TypeScript contracts
│   │   └── pages/                 # Landing, Dashboard, AskPolicy, ClaimRehearsal, Scenarios, Comparison, Explorer, Library
│   └── vite.config.ts             # Vite config & /api reverse proxy
├── docs/
│   └── screenshots/               # Live UI screenshots embedded in README
├── evaluation/                    # Ground-truth benchmarks & gold fact datasets
├── pdfs/                          # Bundled sample Indian health insurance policy schedules
├── scripts/                       # CLI utilities, DB healthcheck, migration & evaluation harnesses
├── tests/                         # Automated test suite (285 passed, 1 skipped)
├── .env.example                   # Environment variable template
├── Dockerfile                     # Multi-stage production container definition
├── package.json                   # Root workspace scripts
├── pytest.ini                     # Pytest configuration
└── requirements.txt               # Pinned Python dependencies
```

---

## ⚠️ 12. Legal Disclaimer

> [!IMPORTANT]
> **SpadeScope is an automated informational intelligence and pre-admission simulation tool** designed to assist policyholders in understanding dense policy wording and contractual provisions. It does **not** constitute legal advice, insurance underwriting, or a formal claim settlement guarantee. All final claim settlements, cashless pre-authorizations, and coverage decisions are governed strictly by the respective insurance company, licensed TPA, active Policy Schedule, and IRDAI regulations.

---

<p align="center">
  Built for Indian policyholders • Engineered for clinical evidence integrity and zero-trust certainty.
</p>
