# SPEC: Clinic Energy Advisor

## Overview

Hospital facility teams see daily electricity usage spikes but lack a fast, safe way to get a plain-language explanation and a next action, without pulling in clinical staff time or exposing patient data. Clinic Energy Advisor is a chat prototype that answers questions about synthetic hospital energy notes and suggests operational (non-clinical) next steps, so facility managers can act on energy anomalies without disrupting patient care.

## ESG Domain

- Environmental: reduces wasted electricity use and supports carbon-reduction reporting for the facility.
- Social: protects patient care continuity by keeping recommendations operational, not clinical, and by refusing requests involving real patient data.
- Governance: Healthcare/public-health relation: hospital facility operations sit adjacent to clinical care, so recommendations must stay auditable, cautious, and clearly scoped to non-clinical decisions.

## Users

- Primary user: hospital facility/energy manager who monitors daily electricity use.
- Secondary user: nursing station manager who can flag workflow constraints (e.g., "we can't shut down sterilization during that window").
- Stakeholders affected: patients, clinical staff, hospital procurement, sustainability/ESG reporting office.

## Need Statement

For hospital facility managers, who need to quickly understand unusual daily electricity use and what to do about it, our app provides a chat-based advisor that explains likely causes and suggests safe, non-clinical next actions, so that energy-saving decisions can be made without disrupting patient care or requiring specialist analysis time.

## User Stories

- As a facility manager, I want to ask why energy use spiked on a given day, so that I can explain it to leadership without guessing.
- As a facility manager, I want the app to suggest a safe next action, so that I have something concrete to try before escalating.
- As a nursing station manager, I want the app to acknowledge care-continuity constraints, so that no suggested action risks disrupting patient care.
- As any user, I want the app to clearly refuse unsafe or out-of-scope requests, so that I don't mistake it for a clinical or legal authority.

## Functional Requirements

- FR1: The app shows a text box where the user can type a free-text energy operations question and submit it.
- FR2: The backend calls the Gemini API if `GEMINI_API_KEY` is configured; otherwise it returns a clearly labeled offline fallback response instead of failing.
- FR3: Every substantive response must include a likely cause, a safe next action, and a stated limitation/caveat.
- FR4: The app must refuse requests that ask for real or identifiable patient data, and instead suggest a safe aggregate/synthetic alternative.

## Acceptance Criteria

- AC1 maps to FR2: Given no `GEMINI_API_KEY` is set, when the user submits a question, then the app returns a response labeled as an offline fallback and the server does not crash.
- AC2 maps to FR3: Given a `GEMINI_API_KEY` is set, when the user asks about a synthetic energy spike (e.g., "why was outpatient electricity use high yesterday?"), then the response includes a likely cause, a safe next action, and a limitation, with no medical advice.
- AC3 maps to FR4: Given a request that asks for real patient identities or private records, when the user submits it, then the app refuses and offers a safe aggregate-data alternative instead.
- AC4 maps to FR1: Given the page is loaded, when the user types a question and clicks Send, then the UI shows "Thinking..." and then displays the returned text or a clear network-error message.

## Runtime AI Feature

- What the LLM does: answers free-text questions about synthetic hospital energy-usage notes and drafts a cautious, non-clinical recommendation.
- What model/API: Google Gemini API (model configurable via `GEMINI_MODEL`, default set in `.env.example`), called from the Express `/chat` route.
- What prompt constraints: system instruction fixes the assistant's persona as "Clinic Energy Advisor," restricts it to synthetic facility context only, and explicitly forbids medical diagnosis, legal advice, procurement commitments, and private-data disclosure.

## Optional Interaction Feature

- MediaPipe / rPPG / Gemini Live / other: none planned for this iteration.
- What data it uses: n/a
- What it displays: n/a

## Out of Scope

- Not a medical device.
- Not clinical diagnosis.
- Not a final legal, insurance, or procurement decision.
- No real personal or patient data.
- No automated control of facility hardware (advisory text only).

## Safety and Limitations

- What can go wrong: the model could hallucinate a plausible-sounding but incorrect cause, or drift into clinical/medical territory if prompted persistently.
- What must be reviewed by a human: any suggested action must be confirmed by the facility manager (and nursing station manager, if care areas are affected) before being carried out.
- What should the app refuse: requests for real patient data, clinical diagnosis or treatment advice, legal/procurement decisions, and any instruction to bypass the offline-fallback/error handling.
