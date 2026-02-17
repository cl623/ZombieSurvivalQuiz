# Zombie Survival Quiz — Prototype Scope

Use this doc to lock in decisions for the **Prototype** stage. Update the **Decisions** section as you answer; the rest is proposed scope and out-of-scope for prototype.

---

## 1. Decisions (fill in as you decide)

| # | Question | Your decision |
|---|----------|---------------|
| 1 | **Tech stack** — Prefer a web app (runs in browser), or something else (e.g. CLI, mobile later)? | Run in browser that is mobile friendly |
| 2 | **Framework** — Vanilla HTML/CSS/JS, or a framework (React, Vue, Svelte, etc.)? | |
| 3 | **Question count** — How many questions in the prototype? (Recommendation: 1 per phase = 3 total, to prove the flow.) | 3 per phase |
| 4 | **Scoring depth** — For prototype: track all three hidden stats (Morale, Risk, Practicality), or a single combined “survival score” we can split later? | Single survival score |
| 5 | **Personality output** — Show one type per category (A, B, C) or one “primary” type overall? | One type per category|
| 6 | **Survival longevity** — Prototype: show concrete text (e.g. “7 Days”, “2 Years”) from score bands, or a simple “Short / Medium / Long” for now? | Simple for now and we will improve as we add more questions/stats |
| 7 | **Early exit / Darwin Award** — Include one fatal-choice question that ends the quiz in prototype, or defer to Alpha? | Defer to Alpha |
| 8 | **Reality-check questions** — Include in prototype or defer to Beta? | Defer to Beta |

---

## 2. Proposed prototype scope (IN)

- **Flow:** Start → Phase 1 question(s) → Phase 2 question(s) → Phase 3 question(s) → Results.
- **Results screen:** At least one personality result (per your decision above) + a survival outcome (days/longevity or Short–Medium–Long).
- **Data-driven:** Questions and answer effects defined in data (e.g. JSON), not hardcoded, so we can add/change questions without rewriting logic.
- **Three phases** represented (even if only one question per phase).
- **Scoring:** Either full hidden stats or one combined score; logic is structured so we can add/refine stats in Alpha without redoing the prototype.

---

## 3. Explicitly out of scope for prototype (for Alpha/Beta/Final)

- Full personality balance (buffs/debuffs) — we can show type names and short descriptions only.
- Multiple fatal “Darwin Award” paths (unless you choose to include one for prototype).
- Reality-check / Dunning–Kruger scoring (unless you choose to include).
- Polished UI, accessibility audit, or mobile-specific layout.
- Backend, user accounts, or saving progress.

---

## 4. Success criteria for prototype

- [ ] User can complete the quiz from start to finish.
- [ ] Answers affect at least one personality dimension and one survival metric.
- [ ] Results screen shows personality type(s) and survival outcome.
- [ ] Adding a new question only requires editing data (and optionally one small code hook if we add new question types later).

---

## 5. Default recommendations (if you want to move fast)

- **Tech:** Web app, client-side only. Vanilla HTML/CSS/JS unless you prefer a framework.
- **Questions:** 3 (one per phase), using the examples already in `data/questions.json`.
- **Scoring:** Track all three hidden stats from the start; we can still show a single “survival outcome” derived from them.
- **Personality:** Show one dominant type per dimension (A, B, C).
- **Longevity:** Use the bands in `data/config.json` and show the display text (e.g. “7 Days”, “1–2 Years”).
- **Darwin Award / Reality check:** Defer to Alpha/Beta.

---

## 6. Next step after you decide

Once the table in **§1** is filled (or you’re happy with defaults), we implement: project setup, data model usage, minimal UI, and the 3-phase flow with your chosen question count and scoring depth.
