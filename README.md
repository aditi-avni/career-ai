# Career AI Assistant (Frontend-only)

Career AI Assistant is a **frontend-only** React + Vite web app that helps you navigate your job search with an AI copilot:

- **Resume analyzer** (ATS-style feedback + score)
- **Job description analyzer** (skills, keywords, requirements)
- **Resume ↔ Job matching** (score + explanation)
- **Cover letter generator** (tailored to role)
- **Interview prep** (questions + suggested answers)
- **Salary negotiation tips**
- **Application tracker** (local state only)
- **ScaleDown utility** to compress long job descriptions by ~80% while preserving skills & requirements

All LLM calls are abstracted through a single service file and configured via environment variables.

---

## Tech stack

- **React 18** + **Vite**
- **Tailwind CSS**
- **JavaScript (no TypeScript)**
- **Frontend-only** — you bring your own LLM API key

---

## Getting started

### 1. Install dependencies

From the project root:

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root (alongside `package.json`) using `.env.example` as a template:

```bash
cp .env.example .env
```

Then edit `.env` and set at least (for OpenRouter + Claude via OpenRouter):

```bash
VITE_LLM_API_KEY=or-...your_openrouter_key...
VITE_LLM_API_URL=https://openrouter.ai/api/v1/chat/completions
VITE_LLM_MODEL=anthropic/claude-3.5-sonnet
```

> **Important**: This is a frontend-only prototype, so the API key is exposed to the browser. For real production use you should proxy LLM calls through a backend and keep secrets server-side.

### 3. Run the dev server

```bash
npm run dev
```

Then open the printed URL in your browser (by default `http://localhost:5173`).

---

## Application structure

High-level structure:

- `index.html` — Vite entry HTML.
- `vite.config.js` — Vite + React config.
- `tailwind.config.js`, `postcss.config.js` — Tailwind setup.
- `src/main.jsx` — React root.
- `src/App.jsx` — top-level app; switches between landing page and main assistant workspace.

### Pages

- `src/pages/LandingPage.jsx`
  - Marketing/overview page.
  - Explains capabilities and has a **“Launch assistant”** button.
- `src/pages/CareerAssistantPage.jsx`
  - Main application UI.
  - Contains:
    - Tool selector pills (resume, job, match, cover, interview, salary, ScaleDown).
    - Central **chat workspace**.
    - Right-hand column with **ScaleDown panel** + **Application tracker**.

### Chat workspace

- `src/components/chat/ChatLayout.jsx`
  - Holds:
    - Resume textarea (left).
    - Job description textarea (right).
    - Chat message list.
    - Message input and submit button.
  - Routes each tool to the appropriate LLM prompt builder.
- `src/components/chat/MessageList.jsx`
  - Renders a **chat-style interface**:
    - Right-aligned user bubbles.
    - Left-aligned AI **result cards** for structured responses.
- `src/components/chat/MessageInput.jsx`
  - Textarea + “Ask assistant” button.
  - Context-aware placeholders per tool.
- `src/components/common/ResultCard.jsx`
  - Shared card UI for AI responses.
  - Shows a mock-response badge when the LLM is not configured (no API key).

### Application tracker (local-only)

- `src/components/tracker/ApplicationTracker.jsx`
  - Local state only (no persistence, cleared on refresh).
  - Track:
    - Company
    - Role
    - Status (`Saved`, `Applied`, `Interviewing`, `Offer`, `Rejected`)
    - Job link
    - Notes
  - Simple, scrollable list with editable status dropdowns.

### ScaleDown utility

- `src/components/job/ScaleDownPanel.jsx`
  - Right-side card dedicated to **ScaleDown**.
  - Reuses the shared job description text.
  - Button: **“Run ScaleDown”**.
  - Shows **before/after comparison** in a 2-column layout:
    - Left: original job description.
    - Right: compressed version.
  - Displays the compression ratio (e.g. “Compressed to 19% of original length”).

- `src/utils/scaleDown.js`
  - Implements a **heuristic compression utility**:
    - Targets ≈ **20%** of the original length (≈ 80% reduction).
    - Splits the job description into sentences.
    - Scores sentences using:
      - Presence of requirement-related keywords
      - Tech skill hints (React, JS, AWS, etc.)
      - Bullet-style formatting
      - Acronym/tech stacks
    - Selects the highest-scoring, most informative sentences while preserving order.
  - Returns:
    - `text`: compressed job description.
    - `ratio`: `compressedLength / originalLength` (used in UI).

This means even without an LLM configured, you still get a practical ScaleDown view of long job postings.

---

## LLM integration

All model calls are centralized in a single service file:

- `src/services/llmService.js`
  - Reads:
    - `VITE_LLM_API_KEY`
    - `VITE_LLM_API_URL`
    - `VITE_LLM_MODEL`
  - Exposes:
    - `callLLM({ systemPrompt, userPrompt, temperature?, maxTokens? })`
  - Uses an OpenRouter-compatible Chat Completions–style request body by default (customizable via env).
  - If no API key is configured:
    - Returns a **mock response** with a helpful message.
    - UI badges clearly show that the output is mock.

### Prompt templates

Prompt templates live in:

- `src/prompts/templates.js`

Exports builder functions for each core feature, each returning `{ systemPrompt, userPrompt }`:

- `buildResumeAnalysisPrompt(resumeText)`
  - ATS-style resume review, strengths, gaps, missing keywords, and a **0–100 ATS score**.
- `buildJobAnalysisPrompt(jobText)`
  - Extracts:
    - Role summary
    - Core responsibilities
    - Required / nice-to-have skills
    - Experience expectations
    - ATS keywords
- `buildMatchAnalysisPrompt(resumeText, jobText)`
  - Computes:
    - **Match score** (0–100) with explanation.
    - Strengths vs the role.
    - Gaps vs the role.
    - Concrete suggestions for closing gaps.
- `buildCoverLetterPrompt(resumeText, jobText)`
  - Concise, role-specific cover letter (3–5 paragraphs).
- `buildInterviewPrepPrompt(resumeText, jobText)`
  - Full interview prep kit:
    - Narrative positioning.
    - Themes.
    - Behavioral & technical Q&A.
    - Questions to ask the interviewer.
- `buildSalaryTipsPrompt(jobText)`
  - Salary research and negotiation guidance, with scripts for conversations at different stages.

`ChatLayout` wires these templates to `callLLM`, so each tool automatically uses the correct prompt structure.

---

## UI/UX notes

- **Modern, clean, professional**:
  - Dark theme using Tailwind and a `brand` accent color.
  - Rounded cards, soft borders, subtle shadows.
- **Chat-style assistant interface**:
  - Central chat workspace for all AI interactions.
  - Messages displayed as bubbles and result cards.
- **Cards for results**:
  - Every AI response is wrapped in a reusable `ResultCard` component.
  - Easy to scan, copy, and reuse content.
- **Responsive**:
  - Landing page and main app layout adapt to small screens.
  - On smaller devices, layouts stack vertically; on larger screens, you get a side-by-side experience.

---

## Production considerations

This project is intentionally **frontend-only** for simplicity and ease of experimentation. For production use, you should:

- Move LLM calls to a backend (Node, Python, etc.).
- Keep API keys and secrets server-side.
- Add authentication and per-user persistence (for the application tracker and history).
- Implement rate limiting, logging, and observability for LLM calls.

---

## License

No explicit license is provided. Treat this as a reference implementation or internal prototype unless you add a license suitable for your use case.

