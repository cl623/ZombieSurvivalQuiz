# Scoring Matrix (The "Engine")

Logic map for how answers affect personality types and hidden stats. Used when authoring questions and when implementing the quiz.

---

## 1. Weighted Scoring

A single answer can change **multiple** data points. Effects are additive.

- **Personality:** Any type id can receive a **delta** (positive or negative).
  - Example: "+2 Hoarder, -1 Runner" — reinforces Hoarder, weakens Runner.
  - Use negative deltas when a choice is the opposite of a type (e.g. choosing to leave quietly reduces Bunkerer).
- **Hidden stats:** `morale`, `risk`, `practicality` (and in Alpha+, any new stats).
  - Example: "+2 Hoarder, -1 Runner, -1 practicality" — the choice is slightly impractical.
  - Practicality often in the range -2 to +2 per option; morale -2 to +2; risk -1 to +2.

**Rules:**

- Personality deltas are integers (typically -2 to +2 per type per option).
- Stat deltas are applied in addition to current values; stats are clamped (e.g. morale and practicality 0–100, risk ≥ 0).
- Combined survival score (prototype) = f(morale, practicality, risk); e.g. `(morale + practicality - risk) / 2` clamped 0–100.

---

## 2. Type Overlap

A user can score equally in two (or more) types within the same dimension.

- **Display rule:** Show the **highest-scoring** type per dimension. If there is a **tie**, show the **first** in the dimension’s list (config order) among those tied.
- **Combined archetype (narrative):** The end screen combines A, B, and C into one sentence (e.g. "You are a **Bunkerer** who acts as a **Team Player** and fills the **Medic** role."). No need to show "Lone Wolf Medic" as a separate hybrid label unless we add that in a later phase; for prototype, one type per dimension is enough, with tie-break as above.

---

## 3. Death Triggers (Instant Fail)

For **Darwin Award**–style early exits (deferred to Alpha per prototype scope, but specified here):

- **Data:** On a question, set `fatal: true`. On the option that ends the quiz, set `endsQuiz: true` and `endReason: "Short explanation of the fatal mistake."`
- **Logic:** When the user selects an option with `endsQuiz: true`, immediately end the quiz and show the results screen with:
  - Survival: "0 days" (or use `darwin` longevity band).
  - End reason displayed (e.g. "You went to check the noise in the dark basement.")
  - Personality types can still be shown from choices so far.
- **Design:** Reserve for objectively fatal choices (e.g. going into the dark basement alone, drinking unboiled water from a puddle). Do not use for "morally bad" choices that are survivable.

---

## 4. Reference: Effect Keys

| Category   | Keys |
|-----------|------|
| Dimension A | `hoarder`, `runner`, `bunkerer`, `hider` |
| Dimension B | `lone_wolf`, `team_player`, `follower`, `back_stabber` |
| Dimension C | `medic`, `fighter`, `looter`, `strategist` |
| Hidden stats | `morale`, `risk`, `practicality` |

All effect values are numbers (deltas). Omitted keys = no change.
