# TASKS

## Day 1

- [x] Create constitution.
- [x] Draft need statement.
- [x] Write first SPEC.
- [x] Create PLAN.
- [x] Create TASKS.
- [x] Generate static web skeleton (index.html + styles.css + app.js served by Express).
- [x] Wire `/chat` proxy route with offline fallback when `GEMINI_API_KEY` is unset.
- [x] Run `npm install` and confirm the skeleton starts and serves the page at `http://localhost:3000`.
- [ ] Commit to Git.

## Day 2

- [x] Add LLM API acceptance criteria (AC1-AC3 in SPEC.md).
- [x] Implement backend proxy (Gemini call in `server.js`).
- [x] Implement chat UI (textarea + Send button + output pane).
- [ ] Extend system prompt so responses follow FR3's required structure (likely cause / safe next action / limitation).
- [ ] Add explicit handling for real-patient-data requests (FR4/AC3): detect and refuse before calling Gemini, not only via system-prompt instruction.
- [ ] Add 3 scenario tests to TESTS.md (no-key fallback, synthetic-spike question, patient-data refusal).
- [ ] Add MediaPipe/rPPG or alternative interaction (optional — SPEC marks this as none planned; skip unless scope changes).

## Day 3

- [ ] Verify each acceptance criterion.
- [ ] Generate tests from SPEC.
- [ ] Update README.
- [ ] Write CHANGELOG.
- [ ] Tag demo version.
- [ ] Rehearse final pitch.
