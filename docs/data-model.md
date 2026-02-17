# Zombie Survival Quiz — Data Model

Single source of truth for questions, answers, and scoring. Use this when adding questions or implementing the quiz logic.

---

## 1. Narrative phases (enum)

| Id | Name | Focus |
|----|------|--------|
| `outbreak` | The Outbreak (0–24h) | Quick Decision Making & Instinct |
| `trek` | The Trek (Week 1) | Task Prioritization & Resource Management |
| `long_haul` | The Long Haul (Month 1+) | Social Dynamics & Ethics |

---

## 2. Personality dimensions and types

Each dimension has a fixed set of types. An answer can add points to one or more types.

**Dimension A — Survival style**
- `hoarder` | `runner` | `bunkerer` | `hider`

**Dimension B — Social**
- `lone_wolf` | `team_player` | `follower` | `back_stabber`

**Dimension C — Role**
- `medic` | `fighter` | `looter` | `strategist`

---

## 3. Hidden stats (Survival Viability)

| Stat | Id | Notes |
|------|-----|--------|
| Morale | `morale` | High-stress/“evil” choices lower it; 0 = give up. |
| Risk Profile | `risk` | Higher = more noise/attention, more combat. |
| Practicality Index | `practicality` | Higher = more realistic choices; drives longevity. |

For prototype, these can be collapsed into a single `survivalScore` if desired; the schema still supports per-stat deltas.

---

## 4. Question schema

One question is an object with:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | Unique key (e.g. `outbreak_01`). |
| `phase` | `"outbreak"` \| `"trek"` \| `"long_haul"` | Yes | Narrative phase. |
| `text` | string | Yes | Question prompt. |
| `options` | array of Option | Yes | List of choices (see below). |
| `fatal` | boolean | No | If true, one of the options can trigger immediate quiz end (Darwin Award). Default `false`. |
| `realityCheck` | boolean | No | If true, used for Dunning–Kruger style scoring. Default `false`. |
| `branch` | string | No | If set, this question is part of an alternate path; it is not in the main phase flow. Value = branch id from config. |
| `textSolo` | string | No | When the player has no group (`hasGroup` false), this prompt is shown instead of `text`. Use for questions that assume a group. |
| `optionsSolo` | array of Option | No | When the player has no group, these options are shown instead of `options`. Omit to keep the same options and only change text via `textSolo`. |

---

## 5. Option (answer) schema

Each option in `question.options`:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | Unique within the question (e.g. `a`, `b`, `c`). |
| `label` | string | Yes | Text shown to the user. |
| `effects` | object | No | Points added to personality types and/or hidden stats. See below. |
| `endsQuiz` | boolean | No | If true, choosing this option ends the quiz (e.g. Darwin Award). Only valid when `question.fatal === true`. |
| `endReason` | string | No | Short reason shown when quiz ends (e.g. “You went to check the noise in the dark basement.”). Used when `endsQuiz === true`. |

| `feedback` | string | No | Subtle flavor text shown after the choice. Does not reveal stats; shown briefly before advancing. |
| `branchId` | string | No | If set, choosing this option starts an alternate path: the engine shows the branch’s questions in order, then rejoins the main story at the next main question. |
| `addToGroup` | boolean | No | If true, choosing this option means the player now has a group (e.g. let someone in, or shared with a stranger). Used for group/solo story variants. |
| `matchingRole` | string | No | A Dimension C type id (e.g. `medic`). If the player’s current leading **role** is this type when they choose the option, they get a small consistency bonus (+1 morale, +1 practicality). Use in role-branch questions to reward in-role choices. |
| `matchingStyle` | string | No | A Dimension A type id (e.g. `runner`). If the player’s current leading **survival style** is this type when they choose the option, they get a small consistency bonus (+1 practicality). Use in style-branch questions to reward in-style choices. |

**Effects object shape**

- **Personality:** keys = type ids from §2, values = number (delta, usually positive).
  - Example: `{ "fighter": 2, "looter": 1 }`
- **Hidden stats:** keys = `morale`, `risk`, `practicality` (or `survivalScore` for simplified prototype), values = number (delta; can be negative).
  - Example: `{ "morale": -1, "risk": 2, "practicality": 1 }`

Example option:

```json
{
  "id": "leave_city",
  "label": "Grab what's in your pantry and leave the city immediately.",
  "effects": {
    "runner": 2,
    "practicality": 1,
    "risk": -1
  }
}
```

---

## 6. Result: survival longevity bands

Map a final score (or Practicality Index) to display text. Prototype can use simple bands; later we can refine.

| Band id | Score range (example) | Display (example) |
|--------|------------------------|-------------------|
| `darwin` | N/A (fatal choice) | “0 days — [endReason]” |
| `short` | 0–25 | “7 Days” / “A few days” |
| `medium` | 26–50 | “Weeks to a few months” |
| `long` | 51–75 | “1–2 Years” |
| `indefinite` | 76–100 | “Indefinite” / “You made it.” |

Exact thresholds are configurable; this defines the concept.

---

## 7. Branches (alternate paths)

Alternate paths are short story branches triggered by a main-question option. When the user chooses an option with `branchId`, the engine shows the branch’s questions in order, then **rejoins** the main story at the next main question (same phase order as if they had not branched).

**Config: `config.branches`**

| Key | Type | Description |
|-----|------|--------------|
| `questionIds` | string[] | Question ids to show in order (must exist in `questions.json`; those questions must have `branch` set to this branch’s id). |
| `rejoin` | `"next"` | After the last branch question, continue at the next main question. (Other rejoin rules can be added later.) |
| `name` | string | Optional. Shown in the UI as the phase/subtitle while in this branch (e.g. “Staying put”, “At the store”). |

**Flow:** Main question → user picks option with `branchId` → main position advances once → branch questions run in order → when branch queue is empty, next question is the current main question (rejoin).

---

## 8. Group vs solo

The player only has a **group** if they chose an option with `addToGroup: true` (e.g. let the neighbor in at outbreak_02, or share rations at long_haul_01). If they refused (barricade, leave quietly, turn stranger away), they stay **solo**. Questions that refer to “your group” should provide `textSolo` and optionally `optionsSolo` so solo players see a consistent story (e.g. “You’ve been moving on instinct” instead of “Your group disagrees”).

---

## 9. Role and style branches

When the player’s leading **role** (Dimension C) or **survival style** (Dimension A) reaches a minimum point threshold at a **checkpoint** question, the engine can inject a short branch of 1–2 questions that test that role or style.

**Config:** `styleBranchCheckpoints`, `styleBranchMinPoints`, `styleBranches` (per Dimension A type: `questionIds`, `name`); `roleBranchCheckpoints`, `roleBranchMinPoints`, `roleBranches` (per Dimension C type: `questionIds`, `name`). Branch questions have `branch: "role_medic"` or `branch: "style_hoarder"` etc. Options in these branches can use `matchingRole` or `matchingStyle` to grant a **consistency bonus** when the choice matches the player’s leading type (+1 morale, +1 practicality for role; +1 practicality for style).

---

## 10. File layout (recommended)

- **`data/questions.json`** — Array of all question objects (main and branch). Main questions have `phase` and no `branch`; branch questions have `branch` and are listed in `config.branches[].questionIds`.
- **`data/config.json`** — Phases, longevity bands, initial stats, **branches** (questionIds, rejoin, name).

This keeps content separate from code and makes it easy to add or edit questions without touching logic.
