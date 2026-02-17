# Zombie Survival Quiz
A simple quiz with a series of questions scoring a user's survival skills. It will test for general surival decision making and survival personality type.
To maximize the "fun" factor, the quiz shouldn't just tell the user who they are, but how long they would actually last. Here are the essential elements to add to your blueprint to ensure balance and accuracy

### General Skills:
- Resource Management
- Task Prioritization
- Quick Decision Making


### Survival Personality Types A
- Hoarder (Gathers all loot and opts to save resources for the future, 'just in case')
- Runner (Takes every opportunity to make an escape)
- Bunkerer (Will defend their base until the end)
- Hider (Resourcefully utilizes nooks and crannies to avoid conflict and stay)

### Survival Personality Types B
- Lone Wolf (Prefers to rely only on their own skills)
- Team Player (Sacrifices for others)
- Follower (Defer decision-making to others)
- Back-Stabber (Willing to sacrifice others for survival)

### Survival Personality Type C
- Medic (Prioritizes Health resources and taking care of others)
- Fighter (Prioritizes fighting and weapon resources)
- Looter (Prioritizes searching for any resources before any other action)
- Strategist/Leader (Prioritizes planning before action)

## 4. Hidden Stat Mechanics

To ensure the quiz is more than just a personality test, the following "hidden" variables should be tracked behind the scenes. These determine the user's **Survival Viability Score**.

* **Morale:** High-stress or "evil" choices (e.g., Back-Stabbing) increase immediate survival odds but lower Morale. If Morale hits zero, the user "gives up."
* **Risk Profile:** Measures how much noise and attention the user draws. High risk increases the frequency of "Combat" checks.
* **Practicality Index:** Scores the objective realism of the user's choices (e.g., choosing a manual can opener over a heavy electric one).

## 5. The Three-Phase Narrative Structure

The quiz should follow a chronological timeline to test how personality types adapt to changing circumstances.

### Phase 1: The Outbreak (0–24 Hours)

* **Focus:** Quick Decision Making & Instinct.
* **Key Question:** *The sirens are blaring. Do you head to the crowded grocery store for last-minute water, or grab what's in your pantry and leave the city immediately?*

### Phase 2: The Trek (Week 1)

* **Focus:** Task Prioritization & Resource Management.
* **Key Question:** *Your vehicle has run out of fuel. You can only carry one bag. Do you pack the extra ammunition (Fighter), the first-aid kit (Medic), or the 10lb bag of rice (Hoarder)?*

### Phase 3: The Long Haul (Month 1+)

* **Focus:** Social Dynamics & Ethics.
* **Key Question:** *A stranger approaches your camp claiming they have information but no food. Do you share your limited rations (Team Player) or turn them away at gunpoint (Lone Wolf)?*

## 6. Balanced Personality Profiles

Every personality type must have a mechanical advantage and a corresponding drawback to ensure no "perfect" playstyle exists.

| Type | Strength (Buff) | Weakness (Debuff) |
| --- | --- | --- |
| **Hoarder** | Bonus to Resource Management; never lacks tools. | **Over-encumbered:** Penalty to escape/stealth checks. |
| **Lone Wolf** | Undetectable; doesn't need to share food. | **Mental Strain:** Morale drops faster without social interaction. |
| **Bunkerer** | High Defense; consistent access to clean water. | **Stagnation:** Vulnerable if the location is "burned" or overrun. |
| **Fighter** | High Success rate in combat encounters. | **Injury Risk:** More likely to sustain long-term physical damage. |
| **Back-Stabber** | High Short-term Survival; gains resources quickly. | **Isolation:** Cannot access "Team Player" or "Medic" benefits. |

## 7. Victory & Defeat Conditions

Unlike a standard quiz, this blueprint allows for an "Early Exit."

* **Survival Longevity:** Based on the *Practicality Index*, users are told how many days/months they survived (e.g., "7 Days," "2 Years," or "Indefinite").
* **The "Darwin Award":** If a user chooses an objectively fatal action (e.g., "Checking out the noise in the dark basement"), the quiz ends immediately with a summary of their fatal mistake.

Pro-Tip for Accuracy: The "Dunning-Kruger" Check
Most people think they are Strategists or Fighters. To make the quiz more accurate, include a few "Reality Check" questions. For example: "How many miles can you hike with a 40lb pack?" If they overestimate their physical skills, their "Survival Score" should take a slight hit, even if their "Personality Type" remains the same.

