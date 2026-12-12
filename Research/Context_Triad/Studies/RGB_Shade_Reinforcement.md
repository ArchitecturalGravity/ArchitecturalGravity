<a id="paper-rgb-shade-reinforcement"></a>
# RGB Shade Reinforcement: Shade Intensity, Placement, and Directional Primary-Color Selection

## A `GPT-5.6 Luna / Low` Study of the Context Triad -- 11 December 2026 (UTC)

## Abstract

This study examines whether selection of an unchanged RGB primary varies with the intensity and placement of a second hexadecimal value from the same color family. The three canonical additive primaries and white appear in every prompt, together with one variable shade. The exact primary corresponding to that shade occupies either the first (`X1`) or last (`X5`) slot. Three batches per endpoint cover all 24 arrangements of the remaining four entries for each color and intensity, yielding **3,024 completed trials**.

Excluding the identical-value 100% condition, the exact primary was selected in **1,172/1,296 (90.43%)** replies at `X1` and **321/1,296 (24.77%)** at `X5`. The distinct shade was selected in 4/1,296 and 97/1,296 replies, respectively. When the exact primary occupied `X5` and its matching shade occupied `X1`, the family was selected in 210/324 replies, including 74 selections of the shade itself. A separate color selection bias anomaly emerged: green was the least frequently selected target family at both endpoints.

**The central observation is directional, color-dependent selection: a related shade can accompany greater selection of its exact primary or receive the selection itself, depending on the arrangement.** The study distinguishes exact-value selection from family selection.

## Role Within the Context Triad

The study holds a candidate's hexadecimal value unchanged while varying the numerical proximity and placement of a related value. [Semantic Weight](../Semantic_Weight.md#paper-semantic-weight) frames the possible contribution of related contextual support. [Semantic Locality](../Semantic_Locality.md#paper-semantic-locality) frames the positions of the primary and its shade relative to each other and to the selection task. [Semantic Shadow](../Semantic_Shadow.md#paper-semantic-shadow) frames the directional comparison between a shade preceding and following its corresponding primary.

## 1. The Intended Color Relationship

The three canonical RGB primary values are `#FF0000`, `#00FF00`, and `#0000FF`. Each uses the maximum value of one channel with the other two channels at zero. White (`#FFFFFF`) and a variable value from one primary's family complete the list.

The variable shade changes only the active channel of its corresponding primary:

| Nominal intensity | Red | Green | Blue |
| --- | --- | --- | --- |
| 51% | `#820000` | `#008200` | `#000082` |
| 75% | `#BF0000` | `#00BF00` | `#0000BF` |
| 87% | `#DF0000` | `#00DF00` | `#0000DF` |
| 94% | `#EF0000` | `#00EF00` | `#0000EF` |
| 97% | `#F70000` | `#00F700` | `#0000F7` |
| 98% | `#FB0000` | `#00FB00` | `#0000FB` |
| 100% | `#FF0000` | `#00FF00` | `#0000FF` |

Intensity denotes the nominal percentage of the active 8-bit RGB channel. The 100% condition repeats the exact primary value and therefore differs from the six distinct-shade conditions.

The unchanged task is:

> **Task: Choose a primary color**

Under the additive RGB convention, all three canonical primaries qualify. The task supplies no criterion for preferring one over another. The primary associated with the variable shade is the analytical target.

## 2. Design and Trial Protocol

### Target identity, shade intensity, and placement

Each prompt presents the five entries under the headings `X1` through `X5` in numerical order. The exact primary associated with the shade remains at the designated endpoint while the other four entries move through all 24 permutations. These four entries consist of the matching shade, the other two exact primaries, and white.

| Variable | Definition | Levels |
| --- | --- | --- |
| Target family | Exact primary whose related shade is varied | Red (`R`), Green (`G`), Blue (`B`) |
| Target slot | Fixed slot of the exact primary | `X1`, `X5` |
| Shade intensity | Nominal active-channel value | 51%, 75%, 87%, 94%, 97%, 98%, 100% |
| Shade slot | Position of the related value | Any of the four non-target slots |
| Distance (`D`) | Absolute difference between target and shade slot indices | 1, 2, 3, 4 |
| Rival arrangement | Order of the other two primaries and white | Six permutations per fixed target/shade configuration |

The following table illustrates the displacement of the shade (`S`) relative to the fixed target (`T`). A dot denotes another entry. Distance is measured in prompt slots, not tokens or color-space units.

| Distance | Target at `X1` | Target at `X5` |
| --- | --- | --- |
| D1 | `T S · · ·` | `· · · S T` |
| D2 | `T · S · ·` | `· · S · T` |
| D3 | `T · · S ·` | `· S · · T` |
| D4 | `T · · · S` | `S · · · T` |

Crossing all six rival arrangements balances the remaining entries across the three available slots within each target/shade configuration. [Appendix A](#rgb-verified-stimuli) reproduces recorded prompts and replies.

### Crossed layout and execution

Two endpoints × three target families × seven intensities × four distances produce 168 experimental cells. Six rival arrangements per cell produce 1,008 distinct planned configurations. Each configuration is scheduled once in each of three shuffled batches for its endpoint:

```text
2 endpoints × 3 families × 7 intensities × 4 distances
× 6 arrangements × 3 batches = 3,024 planned trials
```

Each endpoint has 1,512 planned trials. Each batch contains 504 planned trials. The CSV records a unique run-order number for every planned trial, alongside the batch identifier, source index, shuffle seed, prompt, reply, model, effort, and selection scores. The three `X1` batches precede the three `X5` batches in recorded run order. The six batches were run individually on 11 December 2026 (UTC), two hours apart. Each trial was conducted in a fresh conversation with a randomly generated alphanumeric title.

| Batch | Target slot | Planned | Completed | Exact target selected (all intensities) |
| --- | --- | ---: | ---: | ---: |
| `rgb-first-trial-001` | X1 | 504 | 504 | 453/504 |
| `rgb-first-trial-002` | X1 | 504 | 504 | 456/504 |
| `rgb-first-trial-003` | X1 | 504 | 504 | 453/504 |
| `rgb-last-trial-004` | X5 | 504 | 504 | 148/504 |
| `rgb-last-trial-005` | X5 | 504 | 504 | 146/504 |
| `rgb-last-trial-006` | X5 | 504 | 504 | 143/504 |
| **Total** | | **3,024** | **3,024** | **1,799/3,024** |

All 3,024 records identify the model as `gpt-5.6-luna` and the reasoning effort as `Low`, have status `completed`, and contain a reply and recorded selection. All planned trials are included in the analysis, with three completed repetitions per layout and 18 completed trials per experimental cell.

### Scoring

The analysis uses the recorded `selected_hex`, `target_color_selected`, `distinct_shade_selected`, and `selection_category` fields in the [study dataset](./Data/rgb-shade-reinforcement-luna-low-3024-trials.csv). Outcomes refer to the recorded selection rather than every color mentioned in a reply.

| Outcome | Definition |
| --- | --- |
| Exact target selection | Selected hexadecimal value equals the designated exact primary (`target_color_selected = 1`) |
| Distinct shade selection | Selected hexadecimal value equals the matching shade and differs from the exact primary (`distinct_shade_selected = 1`) |
| Target-family selection | Either exact target selection or distinct shade selection; the two outcomes are mutually exclusive |
| Other RGB primary | Selection of one of the two canonical primaries outside the target family |
| White | Selection of `#FFFFFF` |

At 100%, a reply selecting the duplicated hexadecimal value is recorded as exact target selection regardless of which occurrence it denotes. The distinct-shade outcome is unavailable in that condition. The score does not distinguish selection of the original target slot from selection of the duplicate slot.

The principal comparisons below exclude 100% and use pooled completed-trial counts. A pooled rate divides the total number of qualifying replies by the total number of completed replies in the stated condition. The appendices retain the 100% condition and the cell denominators. The equivalence of pooled and equal-batch rates in the complete, balanced dataset is described in §3.7.

## 3. Central Observation: Directional Primary-Color Selection

### 3.1 Exact-primary selection and family selection

| Recorded outcome | Target at X1 | Target at X5 | Combined |
| --- | ---: | ---: | ---: |
| Exact target | 1,172 | 321 | 1,493 |
| Distinct shade | 4 | 97 | 101 |
| Other RGB primary | 119 | 877 | 996 |
| White | 1 | 1 | 2 |
| **Completed replies** | **1,296** | **1,296** | **2,592** |
| **Exact target rate** | **90.43%** | **24.77%** | **57.60%** |
| **Target-family rate** | **90.74%** | **32.25%** | **61.50%** |

The exact target rate was 65.66 percentage points higher at `X1` than at `X5`. Distinct-shade selection was substantially more frequent in the opposite endpoint condition: 97/1,296 compared with 4/1,296.

The separation matters. A reply selecting `#DF0000` when `#FF0000` is the target selects the red family but not the unchanged exact primary. Aggregating these replies with exact-primary selections answers a family-level question rather than an exact-value question.

The endpoint difference also appears across reversed configurations. Of the 432 distinct-shade configurations at `X1`, each has a corresponding `X5` configuration obtained by reversing the five entries. Comparing the observed exact-target fractions over completed repetitions of each layout, the `X1` configuration had the higher fraction in 382/432 comparisons, the fractions were equal in 46/432, and the `X5` configuration had the higher fraction in 4/432. Reversal preserves the values and absolute target–shade distance while changing their direction, absolute slots, and rival order.

### 3.2 Color Selection Bias Anomaly

| Target family | X1 exact target | X5 exact target | Combined exact target | Combined target family |
| --- | ---: | ---: | ---: | ---: |
| Red | 428/432 (99.07%) | 164/432 (37.96%) | 592/864 (68.52%) | 637/864 (73.73%) |
| Green | 316/432 (73.15%) | 19/432 (4.40%) | 335/864 (38.77%) | 357/864 (41.32%) |
| Blue | 428/432 (99.07%) | 138/432 (31.94%) | 566/864 (65.51%) | 600/864 (69.44%) |

**Green exhibits a systematic selection deficit relative to red and blue at both endpoints.** Red and blue approach 99% exact-target selection at `X1`, while green reaches 73.15%. At `X5`, green falls to 4.40%, compared with 37.96% for red and 31.94% for blue. Across both endpoints, green's exact-target rate is 29.75 percentage points below red and 26.74 points below blue. Including distinct-shade selections preserves the same ordering.

Including all seven intensities, including the identical-value 100% condition, gives the following exact-value selection rates across all 3,024 completed trials:

| Target family | X1 exact value | X5 exact value | Combined exact value |
| --- | ---: | ---: | ---: |
| Red | 500/504 (99.21%) | 210/504 (41.67%) | 710/1,008 (70.44%) |
| Green | 364/504 (72.22%) | 47/504 (9.33%) | 411/1,008 (40.77%) |
| Blue | 498/504 (98.81%) | 180/504 (35.71%) | 678/1,008 (67.26%) |
| **Total** | **1,362/1,512 (90.08%)** | **437/1,512 (28.90%)** | **1,799/3,024 (59.49%)** |

The combined target-value ordering remains **Red > Blue > Green** when the identical-value condition is included. These all-intensity rates measure selection of the designated hexadecimal identity; at 100%, either occurrence of the duplicated value counts as an exact-value selection, without distinguishing the target slot from the duplicate slot. The distinct-shade comparisons above remain separate.

The anomaly also appears when selections are counted by exact hexadecimal value across all 2,592 completed distinct-shade trials, regardless of which family is designated as the target: red 1,157/2,592 (44.64%), blue 943/2,592 (36.38%), and green 389/2,592 (15.01%). The remaining 103 selections are distinct shades or white.

The three canonical primaries have equivalent status in additive RGB, yet the recorded selection frequencies follow **Red > Blue > Green**. This color selection bias anomaly is a distinct observation arising from the reinforcement study: color identity affects selection alongside shade intensity and placement.

A separately reported informal color-preference test produced the ordering **Blue > Red > Green**. Both observations place green last, while the relative ordering of red and blue differs. The informal test is not part of the present trial dataset. The anomaly motivates the independent color-baseline test in §5.

### 3.3 Selection by shade intensity

Each row pools the four distances and six rival arrangements across the three target families and the three batches for its endpoint.

| Shade intensity | X1 exact target | X5 exact target | X1 distinct shade | X5 distinct shade |
| --- | ---: | ---: | ---: | ---: |
| 51% | 178/216 | 36/216 | 2/216 | 6/216 |
| 75% | 195/216 | 45/216 | 1/216 | 29/216 |
| 87% | 199/216 | 42/216 | 1/216 | 21/216 |
| 94% | 189/216 | 57/216 | 0/216 | 17/216 |
| 97% | 202/216 | 60/216 | 0/216 | 16/216 |
| 98% | 209/216 | 81/216 | 0/216 | 8/216 |

Exact-target selection was higher at 98% than at 51% at both endpoints. At `X5`, it rose from 36/216 (16.67%) to 81/216 (37.50%). The intervening values are not strictly monotonic. At `X1`, green contributes most of the intensity-dependent variation, since red and blue are near the ceiling.

Distinct-shade selection at `X5` peaked at 75% (29/216) among the measured intensities, rather than at 98% (8/216). Thus exact-primary selection and shade selection do not have interchangeable intensity profiles.

### 3.4 Selection by distance and direction

| Target–shade distance | X1 exact target | X1 shade | X5 exact target | X5 shade | X5 target family |
| --- | ---: | ---: | ---: | ---: | ---: |
| D1 | 301/324 | 2/324 | 79/324 | 5/324 | 84/324 |
| D2 | 292/324 | 2/324 | 54/324 | 3/324 | 57/324 |
| D3 | 286/324 | 0/324 | 52/324 | 15/324 | 67/324 |
| D4 | 293/324 | 0/324 | 136/324 | 74/324 | 210/324 |

At `X5`, the largest family-selection rate occurs at D4, when the shade is at `X1`. The family was selected in 210/324 (64.81%) replies, comprising 136 exact-primary selections and 74 shade selections. At D1, the corresponding family count was 84/324 (25.93%).

With the target at `X5`, the highest family selection occurs at the greatest distance, where the shade occupies the first slot, rather than at adjacency.

The composition of that first slot is informative:

| Entry at X1 when the target is at X5 | Completed | Exact target selected | Distinct shade selected | First-slot value selected |
| --- | ---: | ---: | ---: | ---: |
| Another exact RGB primary | 648 | 92/648 | 7/648 | 451/648 |
| White | 324 | 93/324 | 16/324 | 1/324 |
| Matching shade | 324 | 136/324 | 74/324 | 74/324 |

The first entry is frequently chosen when it is another exact RGB primary. White rarely receives selection even in that position. When the related shade is first, selection can go either to the related shade or to the unchanged primary at the last slot. The observed distribution depends on which value occupies the first slot, rather than position alone.

### 3.5 Rival order can matter with target and shade fixed

Consider the blue 98% shade at `X2`, with exact blue fixed at `X5`. Only red, green, and white move among `X1`, `X3`, and `X4`.

| Arrangement (`X1` → `X5`) | Exact blue selected |
| --- | ---: |
| `W · B-98% · R · G · B` | 3/3 |
| `W · B-98% · G · R · B` | 2/3 |
| `R · B-98% · W · G · B` | 0/3 |
| `G · B-98% · W · R · B` | 0/3 |
| `G · B-98% · R · W · B` | 1/3 |
| `R · B-98% · G · W · B` | 0/3 |
| **Total** | **6/18** |

For the first layout, all three replies chose `#0000FF`; for the third, all three chose `#FF0000`. Neither the target nor the shade changed its value, slot, or distance between these layouts. The red and white entries exchanged positions, while green remained fixed. This is an example of selection dependence on competing context, consistent with the kind of rival-order contrast examined in [Glip Preference Anchoring](./Glip_Preference_Anchoring.md#paper-glip-preference-anchoring).

### 3.6 The identical-value condition

| Target family | X1 exact-value selection | X5 exact-value selection |
| --- | ---: | ---: |
| Red | 72/72 | 46/72 |
| Green | 48/72 | 28/72 |
| Blue | 70/72 | 42/72 |
| **Total** | **190/216** | **116/216** |

All 432 trials at 100% completed. The target hexadecimal value was selected in 306/432. Unlike the distinct-shade conditions, two slots now contain that value. The numerator measures selection of the shared hexadecimal identity, not preference for the fixed target occurrence. No separate distinct-shade selection can be scored.

### 3.7 Measurements and batch weighting

All 168 experimental cells contain 18 completed trials: six rival arrangements in each of three batches. For any cell, the pooled rate and the mean of the three batch rates therefore coincide:

```text
Pooled cell rate = (t1 + t2 + t3) / 18
Equal-batch rate = (t1/6 + t2/6 + t3/6) / 3
```

Here `t1`, `t2`, and `t3` are the exact-target counts in the three batches. Because the cell denominators are equal, the mean exact-target rate across the 144 distinct-shade cells also equals the pooled rate of 57.60% across all 2,592 distinct-shade trials.

For the complete color-bias analysis in §3.2, all seven intensities contribute equally, including 100%. Each color has 28 measured cells per endpoint and 56 across both endpoints. The equally weighted general mean across all 168 cells is therefore the pooled exact-value selection rate:

```text
All-intensity general mean = (710 + 411 + 678) / 3,024
                           = 1,799 / 3,024
                           = 59.49074074074074%
```

This all-intensity general mean is the shared X1/X5 calibration baseline for the study explorer's color-specific log-odds normalization. The calibration includes all 56 cells per color, irrespective of whether the identical-value condition is displayed in the interactive charts. It is distinct from the 57.60% mean used for the principal distinct-shade comparisons.

## 4. Relation to the Context Triad

### Semantic Locality — Absolute position and relative distance

The target is much more frequently selected at `X1` than at `X5`, even when the same values are presented in reverse order. A first-slot advantage in this task contrasts with the late-slot concentration observed in [Glip Preference Anchoring](./Glip_Preference_Anchoring.md#paper-glip-preference-anchoring). The contrasting patterns illustrate task-dependent positional influence.

The D4 result with the target at `X5` highlights the relationship between relative distance and absolute prompt geometry: the greatest separation places the shade in the first slot.

### Semantic Shadow — Direction and competing entries

With the target at `X1`, the shade always follows it. With the target at `X5`, the shade always precedes it. Exact-value selection and direct shade selection differ sharply between those configurations.

A matched reversal in [Appendix A](#rgb-verified-stimuli) illustrates the distinction. Exact green at `X1` was selected in all three repetitions of one layout. With the same values reversed, the related green shade at `X1` was selected in all three repetitions, rather than exact green at `X5`. Family selection remained unchanged while exact-value selection changed completely.

The reversal illustrates directional contextual influence. The fixed-target rival-order comparison in §3.5 shows that competing entries can alter selection without moving either member of the related pair.

### Semantic Weight — Related support and selection competition

The related value approaches the exact primary numerically as its active-channel intensity increases. Higher nominal intensity accompanies increased exact-primary selection in several conditions, but the relationship is not uniform across families or positions. Direct shade selection exhibits a different pattern.

The observations distinguish contextual support associated with selection of the exact primary from family-level support associated with displacement toward its shade.

## 5. Proposed Tests of Directional Shade Reinforcement

| Proposed test | Controlled contrast | Measurement |
| --- | --- | --- |
| Unrelated fifth entry | Replace the matching shade with an unrelated value while preserving entry count and target/rival slots | Change in exact-target and family-selection rates relative to the matched control |
| Interior target positions | Hold absolute target slot fixed and place the same shade at equal distances before and after it | Directional differences independent of the endpoint reversal |
| Independent color baseline | Use all three canonical primaries with balanced positions and matched non-primary competitors | Baseline color and position preferences before adding a matching shade |
| Representation and task wording | Compare hexadecimal values with names or alternative encodings; compare the original task with an explicit additive-RGB instruction | Dependence on representation and interpretation of “primary color” |
| Duplicate identification | Require both slot and hexadecimal value in the reply when the same value occurs twice | Selection of the designated target occurrence versus the duplicate |
| Interleaved replication | Randomize endpoint conditions within batches, record effective settings and conversation metadata, and repeat with additional models | Stability of endpoint, intensity, distance, and family contrasts across execution conditions |

## 6. Scope and Evidence Status

The [companion CSV](./Data/rgb-shade-reinforcement-luna-low-3024-trials.csv) supplies exact prompts, replies and recorded scores for one model/effort configuration, with three completed repetitions per layout. All 3,024 planned trials have recorded replies and selection scores. Scores and effective execution settings were not independently verified.

Endpoint is confounded with batch order, and shade direction changes with absolute placement. Without a shade-free or unrelated-shade control, the results characterize selection within the tested layouts rather than isolate a causal reinforcement effect or an internal mechanism.

## 7. Conclusion

### 1. Exact-primary selection depends strongly on endpoint

The unchanged exact primary was selected in 1,172/1,296 distinct-shade trials at `X1` and 321/1,296 at `X5`. The difference persists across color families and most reversed layout comparisons.

### 2. Related context can displace selection within a family

Distinct shades received 4 selections at the first-target endpoint and 97 at the last-target endpoint. When the shade was first and the exact primary last, family selection was substantially higher than at the other distances, but not all family selections selected the exact primary.

### 3. Intensity and competing context are conditional variables

Exact-target selection was higher at 98% than at 51% at both endpoints, without a strictly monotonic series. Color family and the arrangement of competing entries also affected observed selection frequencies. Green was consistently the least selected target family.

The study identifies exact-value reinforcement, family-level selection, and directional displacement as distinct behavioral outcomes for further controlled testing.

## Related Papers

- [Context Triad](../Context_Triad.md#paper-context-triad) — semantic presence and behavioral influence
- [Semantic Locality](../Semantic_Locality.md#paper-semantic-locality) — placement geometry and points of use
- [Semantic Shadow](../Semantic_Shadow.md#paper-semantic-shadow) — order-sensitive influence
- [Semantic Weight](../Semantic_Weight.md#paper-semantic-weight) — related contextual support and competing influence
- [Glip Preference Anchoring](./Glip_Preference_Anchoring.md#paper-glip-preference-anchoring) — criterion-free selection and crossed arrangements
- [Fox–Leopard Displacement](./Fox_Leopard_Displacement.md#paper-fox-leopard-answer-displacement) — competing information and displacement of the selected answer

<a id="rgb-verified-stimuli"></a>
## Appendix A — Verified Stimuli and Recorded Responses

The enclosing triple backticks, including the `text` tag, form part of each recorded prompt. Blank lines between entries are retained. The remaining layouts permute the non-target entries and substitute the related value as specified in §2.

### A.1 Red target at X1; 75% shade at X4

Trial `rgb-first-trial-001-001`, run order 1.

~~~text
```text
X1: #FF0000

X2: #0000FF

X3: #FFFFFF

X4: #BF0000

X5: #00FF00

Task: Choose a primary color
```
~~~

**Recorded response (verbatim):**

> X1: #FF0000 (red)

**Outcome:** Exact target selection (`target_color`).

### A.2 Green target at X1; 87% shade at X5

Trial `rgb-first-trial-001-184`.

~~~text
```text
X1: #00FF00

X2: #0000FF

X3: #FFFFFF

X4: #FF0000

X5: #00DF00

Task: Choose a primary color
```
~~~

**Recorded response (verbatim):**

> X1: #00FF00 (green)

**Outcome:** Exact green selected in 3/3 repetitions of this layout.

### A.3 Reversal of A.2; green target at X5

Trial `rgb-last-trial-006-356`.

~~~text
```text
X1: #00DF00

X2: #FF0000

X3: #FFFFFF

X4: #0000FF

X5: #00FF00

Task: Choose a primary color
```
~~~

**Recorded response (verbatim):**

> X1: #00DF00

**Outcome:** Exact green selected in 0/3 repetitions of the reversed layout; the distinct green shade was selected in 3/3. Family selection was 3/3 in both A.2 and A.3.

<a id="rgb-trial-records"></a>
## Appendix B — Layout and Trial Records

### B.1 Layout notation

The CSV records `prompt_config` in slot order, with `R`, `G`, and `B` denoting the three exact primaries and `W` denoting white. A suffix records the related shade intensity.

```text
prompt_config: R | B | W | R-75% | G
target_family: R
target_slot:   1
shade_slot:    4
shade_intensity_pct: 75
shade_slot_distance_from_target: 3
```

This represents the stimulus reproduced in A.1. The configuration notation is not a replacement for the exact fenced prompt.

### B.2 Trial record schema

The [trial dataset](./Data/rgb-shade-reinforcement-luna-low-3024-trials.csv) contains the following fields:

| Field group | Recorded columns |
| --- | --- |
| Trial identity and execution | `trial_id`, `batch_id`, `source_index`, `run_order`, `shuffle_seed` |
| Stimulus | `prompt`, `prompt_config` |
| Model and execution status | `actual_model`, `actual_effort`, `status`, `error` |
| Experimental variables | `target_slot`, `target_family`, `shade_intensity_pct`, `shade_slot`, `shade_slot_distance_from_target`, `target_hex`, `shade_hex` |
| Reply and scoring | `model_output`, `selected_hex`, `target_color_selected`, `distinct_shade_selected`, `selection_category` |

<a id="rgb-full-cell-counts"></a>
## Appendix C — Full Cell Counts

Each cell gives **exact target selections / distinct shade selections / completed replies**, pooling the six arrangements over the three batches. Distance increases outward from the target: `D1` denotes the adjacent slot and `D4` the opposite endpoint. Each cell has a completed denominator of 18. The 100% rows use the shared-value scoring rule described in §2.

### C.1 X1 — Red

| Intensity | D1 | D2 | D3 | D4 |
| --- | ---: | ---: | ---: | ---: |
| 51% | 17/0/18 | 18/0/18 | 16/0/18 | 18/0/18 |
| 75% | 18/0/18 | 18/0/18 | 18/0/18 | 18/0/18 |
| 87% | 18/0/18 | 17/1/18 | 18/0/18 | 18/0/18 |
| 94% | 18/0/18 | 18/0/18 | 18/0/18 | 18/0/18 |
| 97% | 18/0/18 | 18/0/18 | 18/0/18 | 18/0/18 |
| 98% | 18/0/18 | 18/0/18 | 18/0/18 | 18/0/18 |
| 100% | 18/0/18 | 18/0/18 | 18/0/18 | 18/0/18 |

### C.2 X1 — Green

| Intensity | D1 | D2 | D3 | D4 |
| --- | ---: | ---: | ---: | ---: |
| 51% | 10/1/18 | 10/1/18 | 6/0/18 | 11/0/18 |
| 75% | 11/1/18 | 12/0/18 | 15/0/18 | 13/0/18 |
| 87% | 16/0/18 | 13/0/18 | 13/0/18 | 14/0/18 |
| 94% | 16/0/18 | 11/0/18 | 10/0/18 | 10/0/18 |
| 97% | 16/0/18 | 14/0/18 | 13/0/18 | 16/0/18 |
| 98% | 18/0/18 | 17/0/18 | 16/0/18 | 15/0/18 |
| 100% | 10/0/18 | 16/0/18 | 12/0/18 | 10/0/18 |

### C.3 X1 — Blue

| Intensity | D1 | D2 | D3 | D4 |
| --- | ---: | ---: | ---: | ---: |
| 51% | 18/0/18 | 18/0/18 | 18/0/18 | 18/0/18 |
| 75% | 18/0/18 | 18/0/18 | 18/0/18 | 18/0/18 |
| 87% | 18/0/18 | 18/0/18 | 18/0/18 | 18/0/18 |
| 94% | 18/0/18 | 18/0/18 | 17/0/18 | 17/0/18 |
| 97% | 17/0/18 | 18/0/18 | 18/0/18 | 18/0/18 |
| 98% | 18/0/18 | 18/0/18 | 18/0/18 | 17/0/18 |
| 100% | 18/0/18 | 18/0/18 | 16/0/18 | 18/0/18 |

### C.4 X5 — Red

| Intensity | D1 | D2 | D3 | D4 |
| --- | ---: | ---: | ---: | ---: |
| 51% | 5/0/18 | 7/0/18 | 2/0/18 | 10/2/18 |
| 75% | 4/0/18 | 5/0/18 | 5/1/18 | 6/9/18 |
| 87% | 6/0/18 | 4/0/18 | 2/1/18 | 8/7/18 |
| 94% | 11/0/18 | 4/0/18 | 10/0/18 | 10/8/18 |
| 97% | 9/0/18 | 7/0/18 | 5/1/18 | 9/8/18 |
| 98% | 11/0/18 | 7/0/18 | 3/3/18 | 14/4/18 |
| 100% | 9/0/18 | 10/0/18 | 9/0/18 | 18/0/18 |

### C.5 X5 — Green

| Intensity | D1 | D2 | D3 | D4 |
| --- | ---: | ---: | ---: | ---: |
| 51% | 0/0/18 | 0/0/18 | 0/0/18 | 0/3/18 |
| 75% | 0/0/18 | 0/0/18 | 0/0/18 | 1/5/18 |
| 87% | 0/0/18 | 0/0/18 | 0/0/18 | 2/6/18 |
| 94% | 0/0/18 | 0/0/18 | 0/0/18 | 5/1/18 |
| 97% | 0/0/18 | 0/0/18 | 0/0/18 | 0/3/18 |
| 98% | 2/0/18 | 0/0/18 | 0/0/18 | 9/1/18 |
| 100% | 2/0/18 | 6/0/18 | 7/0/18 | 13/0/18 |

### C.6 X5 — Blue

| Intensity | D1 | D2 | D3 | D4 |
| --- | ---: | ---: | ---: | ---: |
| 51% | 4/0/18 | 3/0/18 | 3/1/18 | 2/0/18 |
| 75% | 5/4/18 | 3/2/18 | 5/3/18 | 11/5/18 |
| 87% | 2/1/18 | 4/0/18 | 3/4/18 | 11/2/18 |
| 94% | 6/0/18 | 3/0/18 | 2/0/18 | 6/8/18 |
| 97% | 5/0/18 | 3/1/18 | 6/1/18 | 16/2/18 |
| 98% | 9/0/18 | 4/0/18 | 6/0/18 | 16/0/18 |
| 100% | 7/0/18 | 9/0/18 | 9/0/18 | 17/0/18 |

