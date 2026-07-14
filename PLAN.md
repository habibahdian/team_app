# PLAN

## Architecture

- Frontend: static HTML/CSS/vanilla JS (`public/index.html`, `styles.css`, `app.js`) served by Express as static files. One textarea, one Send button, one `<pre>` output area. No framework, no build step.
- Backend/proxy: Express server (`server.js`) exposes a single `POST /chat` route. It is the only place that reads `process.env.GEMINI_API_KEY`, so the key never reaches the browser.
- Runtime LLM API: Google Gemini (`@google/generative-ai`), model name from `process.env.GEMINI_MODEL` (default in `.env.example`). If no key is set, the route returns a labeled offline-fallback string instead of calling Gemini.
- Optional MediaPipe/rPPG module: none for this iteration (matches SPEC "Optional Interaction Feature: none planned").

## Data Flow

1. User input: user types a question in the textarea and clicks Send.
2. Frontend validation: `app.js` sends the raw textarea value as JSON; no client-side validation of content (kept minimal for the skeleton).
3. Backend/API call: `server.js` trims/caps the message (1200 chars), checks for `GEMINI_API_KEY`. If present, calls Gemini with a fixed system instruction plus the user prompt. If absent, returns the offline fallback. Malformed/empty message returns HTTP 400.
4. Response rendering: `app.js` writes `data.text` (or `data.error`, or a network-error message) into the `<pre id="output">` element.
5. Logging/testing: server logs a startup line only; per-request logging and the scenario tests from `TESTS.md` are Day 2/3 work, not part of this skeleton.

## Files

- `public/index.html`
- `public/styles.css`
- `public/app.js`
- `server.js`
- `.env.example` (documents `GEMINI_API_KEY`, `GEMINI_MODEL`; real `.env` is gitignored)
- `SPEC.md`
- `TESTS.md`

## Risks

- API key leakage: mitigated by keeping all `process.env` access inside `server.js`; frontend never sees the key. Real `.env` stays gitignored — never commit it.
- Hallucination: the fixed system instruction restricts the model to synthetic facility context and forbids medical/legal/procurement claims; SPEC AC2 still requires human review of any suggested action.
- Privacy: no real patient data is accepted as input by design (SPEC FR4/AC3); the skeleton does not yet pattern-match and block such requests beyond what the system instruction asks the model to refuse.
- Scope creep: skeleton intentionally stops at the Day 1 build order below; Gemini structured-response formatting (cause/action/limitation) and explicit refusal logic are Day 2 tasks.
- Demo instability: offline fallback (AC1) means the demo never hard-fails even without network/API access.

## Build Order

1. Static UI. — done (copied skeleton: hero + chat form)
2. Mock response. — done (offline fallback in `server.js` when no API key)
3. Real API call through proxy. — done (Gemini call wired in `server.js`; needs a real `GEMINI_API_KEY` in `.env` to exercise)
4. Scenario tests. — not yet; see `TESTS.md` (Day 2/3)
5. Polish and final demo. — not yet (Day 3)

## Build Order

1. Static UI.
2. Mock response.
3. Real API call through proxy.
4. Scenario tests.
5. Polish and final demo.
