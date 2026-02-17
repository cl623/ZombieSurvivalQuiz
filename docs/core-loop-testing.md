# Core Loop Testing (MVQ)

Use this checklist to verify the 5–10 question prototype flow.

---

## The Hook

- **Check:** Does the first question immediately categorize the player?
- **Question:** outbreak_01 — "Sirens are blaring. Head to the crowded store or grab from pantry and leave?"
- **Expected:** Choosing "store" pushes Hoarder/Looter and raises risk; choosing "leave" pushes Runner and practicality. One question creates a clear early split.

---

## The Pivot

- **Check:** Does a Phase 1 choice create a consequence in Phase 2?
- **Mechanic:** Stats (morale, risk, practicality) and personality scores accumulate across phases. Phase 2 questions use the same state.
- **Narrative:** trek_02 explicitly references "with only what you could carry when you left" so the Trek feels like a consequence of Outbreak choices. Phase 2 options (investigate / hide / leave) then test how the player responds with limited gear.

---

## The Result

- **Check:** Does the final summary feel "earned" based on choices made?
- **Implementation:** End screen combines Dimension A + B + C into one sentence (e.g. "You are a **Runner** who acts as a **Team Player** and fills the **Medic** role.") and shows Survival: Short / Medium / Long derived from the same stats the player affected with every answer.
- **Test:** Run through once as "store, barricade, canned" → expect Hoarder/Bunkerer lean and different survival band than "leave, leave quietly, flashlight" → Runner/Strategist lean.

---

## MVQ Scope

- **Count:** 9 questions (3 per phase). Within 5–10 range for testing.
- **Phases:** Outbreak → Trek → Long Haul. Each phase has 3 questions.
