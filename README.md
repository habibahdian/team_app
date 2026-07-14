# Clinic Energy Advisor

A spec-driven ESG/healthcare prototype built for the 3-Day Vibe Coding Workshop. It is a small web app where a hospital facility team can ask about unusual daily electricity use and get a cautious, **non-clinical** explanation and next action from the Google Gemini API — with a safe offline fallback when no API key is set.

Repo: https://github.com/habibahdian/team_app

## Problem

Hospital facility teams see daily electricity spikes but lack a fast, safe way to get a plain-language explanation and a next action, without pulling in clinical staff time or exposing patient data. This app answers questions about synthetic hospital energy notes and suggests operational (non-clinical) next steps.

## Users

- **Primary:** hospital facility/energy manager who monitors daily electricity use.
- **Secondary:** nursing station manager who flags care-continuity constraints.
- **Stakeholders:** patients, clinical staff, procurement, and the sustainability/ESG reporting office.

## Features

- Simple chat UI: type an energy-operations question, click **Send**, read the response.
- Express `/chat` proxy calls the **Gemini API** with a fixed, safety-constrained system prompt.
- **Offline fallback:** if `GEMINI_API_KEY` is not set, the app returns a clearly labeled mock response instead of crashing — so the demo always runs.
- Responses are guided to include a **likely cause**, a **safe next action**, and a **limitation**.
- API key stays **server-side only** — it is never exposed to the browser.

## Tech Stack

- **Frontend:** static HTML / CSS / vanilla JS (`public/`), no build step.
- **Backend:** Node.js + Express (`server.js`), single `POST /chat` route.
- **AI:** Google Gemini via `@google/generative-ai`, model set by `GEMINI_MODEL`.

## How to Run

```bash
npm install
npm start
```

Then open **http://localhost:3000**.

The app runs even without an API key (offline fallback). To get real Gemini responses, set the environment variables below first.

## Environment Variables

Copy `.env.example` to `.env` and fill in your values. `.env` is gitignored and must **never** be committed.

```bash
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=gemini-3.1-flash-lite
```

- `GEMINI_API_KEY` — your Google AI Studio key. If omitted, the app uses the offline fallback.
- `GEMINI_MODEL` — the Gemini model to call. Default here is `gemini-3.1-flash-lite` (stable, high free-tier limits). Model availability changes over time; if a model returns `404 not available` or persistent `503`, switch to another (e.g. `gemini-3-flash-preview`).

> Restart the server after changing `.env` — variables are loaded once at startup.

## Demo Flow

1. Start the server (`npm start`) and open http://localhost:3000.
2. Ask: *"Why was outpatient electricity use high yesterday? Give likely cause, safe next action, and a limitation."*
3. The advisor replies with a likely cause (e.g. HVAC reheat / AHU cycling), a safe next action (e.g. a BMS trend-log audit), and a stated limitation.
4. (Optional) Show the safety guardrail: ask for private/identifiable patient data and confirm the app declines and steers toward a safe aggregate alternative.
5. (Optional) Stop the server or unset `GEMINI_API_KEY` to show the labeled offline fallback still works.

## Safety and Limitations

- **Not a medical device** — no clinical diagnosis, treatment, or triage advice.
- **Not a final authority** — not for legal, insurance, or procurement decisions; no automated control of facility hardware (advisory text only).
- **No real personal or patient data** — uses synthetic facility context only; requests for identifiable data should be refused.
- **Model can be wrong** — responses may sound plausible but be incorrect (hallucination). Any suggested action must be reviewed and confirmed by the facility manager (and nursing staff if care areas are affected) before being carried out.
- Known gap: patient-data refusal currently relies on the system prompt instructing Gemini to decline; a backend-level check is planned (see `TASKS.md`).

## Project Docs

This project follows the workshop's spec-driven flow:

- [`SPEC.md`](SPEC.md) — what the app does, users, requirements, acceptance criteria.
- [`PLAN.md`](PLAN.md) — technical architecture, data flow, risks, build order.
- [`TASKS.md`](TASKS.md) — implementation checklist by day.
- [`TESTS.md`](TESTS.md) — test scenarios mapped to acceptance criteria.
- [`CONSTITUTION.md`](CONSTITUTION.md) — team principles and definition of done.
- [`CHANGELOG.md`](CHANGELOG.md) — version history.
