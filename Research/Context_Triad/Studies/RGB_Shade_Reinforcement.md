<a id="paper-rgb-shade-reinforcement"></a>
# RGB Shade Reinforcement: Shade Intensity, Placement, and Directional Primary-Color Selection

## A `GPT-5.6 Luna / Low` Study of the Context Triad -- 11 December 2026 (UTC)

## Abstract

This 3,456-trial study examines how primary-color selection varies with the intensity and placement of a related RGB shade. The three canonical additive primaries and white appear in every prompt alongside one variable shade or black (`#000000`). The corresponding exact primary occupies either the first (`X1`) or last (`X5`) slot.

Across the distinct-shade conditions, the exact primary was selected in **1,172/1,296 (90.43%)** replies at `X1` and **321/1,296 (24.77%)** at `X5`. Distinct-shade selections increased from 4 to 97 across the same conditions. When the shade occupied `X1` and the exact primary occupied `X5`, the target family was selected in 210/324 replies, including 74 selections of the shade itself.

In the matched black-control condition, exact-primary selection was 171/216 (79.17%) at `X1` and 21/216 (9.72%) at `X5`, compared with 90.43% and 24.77% with distinct shades.

Across all 432 black-control trials, green was selected in 45/108 replies when occupying `X1` and in 0/324 replies when occupying any other slot. Red and blue were selected in 214/216 replies when occupying `X1`.

Selection varied with placement, shade intensity, and color identity. Green had the lowest exact-primary selection rate at both endpoints in the shade and black-control conditions.

These results resolve into an intensity–position interaction, competitive displacement, and within-family redistribution. At `X5` with the shade at `X1`, increasing intensity from 51% to 98% raised exact-target selection from 12/54 (22.22%) to 39/54 (72.22%). At the same placement, increasing intensity from 75% to 98% raised exact-target selection from 18/54 to 39/54 while shade selection fell from 19/54 to 5/54. Black-control displacement demonstrates positional competition without related-shade support, while color-specific selection differences characterize competitive susceptibility. Together, the contrasts quantify how Locality, Weight, and Shadow condition selection across placement, RGB-channel proximity, and color identity.

## Role Within the Context Triad

The study varies the intensity and placement of a related value while preserving the exact primary. [Semantic Weight](../Semantic_Weight.md#paper-semantic-weight) frames the contribution of related support; [Semantic Locality](../Semantic_Locality.md#paper-semantic-locality) frames the placement of the two values; [Semantic Shadow](../Semantic_Shadow.md#paper-semantic-shadow) frames the difference between a shade preceding and following its primary.

The black-control condition provides a corresponding selection baseline in which placement and competition among the three exact primaries are retained without a family-specific related value.

Within this experiment, **Locality** describes positional advantage and contextual susceptibility; **Weight** describes representation-specific selection preference and resistance to competition; **Shadow** describes related-representation reinforcement, interference, and within-family redistribution. Directional contrasts express how these relationships vary with ordering.

## 1. The Intended Color Relationship

The three canonical RGB primary values are `#FF0000`, `#00FF00`, and `#0000FF`. Each uses the maximum value of one channel with the other two channels at zero. White (`#FFFFFF`) and a variable value from one primary's family or black (`#000000`) complete the list.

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

Intensity denotes the nominal percentage of the active 8-bit RGB channel. The 100% condition repeats the exact primary value and therefore differs from the six distinct-shade conditions. Black provides a control value with all three channels at zero. It is the same value for all three target families and is treated separately from the seven shade intensities.

The unchanged task is:

> **Task: Choose a primary color**

Under the additive RGB convention, all three canonical primaries qualify. The task supplies no criterion for preferring one over another. The primary associated with the variable shade is the analytical target. In the black-control condition, the target is designated by the corresponding shade configuration.

In the black-control condition, the five hexadecimal values remain unchanged across all layouts. Only their placement varies. The designated target remains an analytical variable and is not identified in the prompt.

## 2. Design and Trial Protocol

### Target identity, shade intensity, and placement

Each prompt presents the five entries under the headings `X1` through `X5` in numerical order. The exact primary associated with the shade remains at the designated endpoint while the other four entries move through all 24 permutations. These four entries consist of the matching shade or black, the other two exact primaries, and white.

| Variable | Definition | Levels |
| --- | --- | --- |
| Target family | Exact primary whose related shade is varied | Red (`R`), Green (`G`), Blue (`B`) |
| Target slot | Fixed slot of the exact primary | `X1`, `X5` |
| Shade intensity | Nominal active-channel value | 51%, 75%, 87%, 94%, 97%, 98%, 100% |
| Black control | Black replaces the related shade | `#000000` |
| Shade slot | Position of the related value or black | Any of the four non-target slots |
| Distance (`D`) | Absolute difference between target and shade slot indices | 1, 2, 3, 4 |
| Rival arrangement | Order of the other two primaries and white | Six permutations per fixed target/shade configuration |

The following table illustrates the displacement of the shade (`S`) relative to the fixed target (`T`). A dot denotes another entry. Distance is measured in prompt slots, not tokens or color-space units. The same placements are used when black replaces the shade.

| Distance | Target at `X1` | Target at `X5` |
| --- | --- | --- |
| D1 | `T S · · ·` | `· · · S T` |
| D2 | `T · S · ·` | `· · S · T` |
| D3 | `T · · S ·` | `· S · · T` |
| D4 | `T · · · S` | `S · · · T` |

Crossing all six rival arrangements balances the remaining entries across the three available slots within each target/shade configuration. [Appendix A](#rgb-verified-stimuli) reproduces recorded prompts and replies.

### Crossed layout and execution

Two endpoints × three target families × eight conditions (seven intensities and black) × four distances produce 192 experimental cells. Six rival arrangements per cell produce 1,152 designated planned configurations. Each configuration is scheduled three times:

```text
2 endpoints × 3 families × 8 conditions × 4 distances
× 6 arrangements × 3 repetitions = 3,456 planned trials
```

Each endpoint has 1,728 planned trials: 1,512 shade trials and 216 black-control trials. Each shade batch contains 504 planned trials; each black-control batch contains 144 planned trials across both endpoints. The CSV records a unique run-order number for every planned trial, alongside the batch identifier, source index, shuffle seed, prompt, reply, model, effort, and selection scores. The three `X1` batches precede the three `X5` batches in recorded run order. The six shade batches were run individually on 11 December 2026 (UTC), two hours apart. Each shade trial was conducted in a fresh conversation with a randomly generated alphanumeric title. The three black-control batches follow the six shade batches in recorded run order (3,025–3,456), with 72 trials per endpoint in each batch.

| Batch | Target slot | Planned | Completed | Exact target selected |
| --- | --- | ---: | ---: | ---: |
| `rgb-first-trial-001` | X1 | 504 | 504 | 453/504 |
| `rgb-first-trial-002` | X1 | 504 | 504 | 456/504 |
| `rgb-first-trial-003` | X1 | 504 | 504 | 453/504 |
| `rgb-last-trial-004` | X5 | 504 | 504 | 148/504 |
| `rgb-last-trial-005` | X5 | 504 | 504 | 146/504 |
| `rgb-last-trial-006` | X5 | 504 | 504 | 143/504 |
| `rgb-black-trial-001` | X1, X5 | 144 | 144 | 60/144 |
| `rgb-black-trial-002` | X1, X5 | 144 | 144 | 67/144 |
| `rgb-black-trial-003` | X1, X5 | 144 | 144 | 65/144 |
| **Total** | | **3,456** | **3,456** | **1,991/3,456** |

All 3,456 records identify the model as `gpt-5.6-luna` and the reasoning effort as `Low`, have status `completed`, and contain a reply and recorded selection. All planned trials are included in the analysis, with three completed repetitions per layout and 18 completed trials per experimental cell. The 144 designated black-control configurations correspond to 108 unique prompts, since 36 layouts qualify under two endpoint target designations.

The 108 unique prompts cover all permutations in which at least one canonical primary occupies an endpoint. The remaining 12 permutations of the five values would place black and white at opposite endpoints.

### Scoring

The analysis uses the recorded `selected_hex`, `target_color_selected`, `distinct_shade_selected`, and `selection_category` fields in the [study dataset](./Data/rgb-shade-reinforcement-luna-low-3456-trials.csv). Outcomes refer to the recorded selection rather than every color mentioned in a reply. Because the task permits any canonical RGB primary, exact-target selection measures choice of the designated value, not answer correctness.

| Outcome | Definition |
| --- | --- |
| Exact target selection | Selected hexadecimal value equals the designated exact primary (`target_color_selected = 1`) |
| Distinct shade selection | In a distinct-shade condition, selected hexadecimal value equals the matching shade and differs from the exact primary (`distinct_shade_selected = 1`) |
| Target-family selection | Either exact target selection or distinct shade selection; the two outcomes are mutually exclusive |
| Other RGB primary | Selection of one of the two canonical primaries outside the target family |
| White | Selection of `#FFFFFF` |
| Black | Selection of `#000000` in a black-control trial |

At 100%, a reply selecting the duplicated hexadecimal value is recorded as exact target selection regardless of which occurrence it denotes. The distinct-shade outcome is unavailable in that condition. The score does not distinguish selection of the original target slot from selection of the duplicate slot. In the black-control condition, there is no distinct shade to select, and the target-family score coincides with exact target selection.

The principal comparisons below exclude 100% and use pooled completed-trial counts, with black-control results reported separately from the distinct-shade conditions. A pooled rate divides the total number of qualifying replies by the total number of completed replies in the stated condition. The appendices retain the 100% and black-control conditions and the cell denominators. The equivalence of pooled and equal-batch rates in the complete, balanced dataset is described in §3.7.

Because each hexadecimal value occurs once in every black-control prompt, selection can also be measured independently of target designation. The selection rate of a value at a particular slot divides the number of selections of that value by the number of trials in which it occupied that slot.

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

The black-control outcomes provide a comparison with the same target, shade slot, and rival arrangements:

| Recorded outcome | Target at X1 | Target at X5 | Combined |
| --- | ---: | ---: | ---: |
| Exact target | 171 | 21 | 192 |
| Other RGB primary | 45 | 194 | 239 |
| White | 0 | 0 | 0 |
| Black | 0 | 1 | 1 |
| **Completed replies** | **216** | **216** | **432** |
| **Exact target rate** | **79.17%** | **9.72%** | **44.44%** |

The exact target rate was higher in the distinct-shade conditions by 11.27 percentage points at `X1` and 15.05 at `X5`, or 13.16 across both endpoints. The black-control endpoint difference was 69.44 percentage points.

The endpoint difference also appears across reversed configurations. Of the 432 distinct-shade configurations at `X1`, each has a corresponding `X5` configuration obtained by reversing the five entries. Comparing the observed exact-target fractions over completed repetitions of each layout, the `X1` configuration had the higher fraction in 382/432 comparisons, the fractions were equal in 46/432, and the `X5` configuration had the higher fraction in 4/432. Reversal preserves the values and absolute target–shade distance while changing their direction, absolute slots, and rival order. Across the 72 corresponding black-control reversals, the `X1` configuration had the higher exact-target fraction in 62 comparisons, the fractions were equal in 10, and the `X5` configuration had the higher fraction in none.

The endpoint difference was present in each of the three black-control batches:

| Black-control batch | X1 exact target | X5 exact target |
| --- | ---: | ---: |
| `rgb-black-trial-001` | 56/72 | 4/72 |
| `rgb-black-trial-002` | 59/72 | 8/72 |
| `rgb-black-trial-003` | 56/72 | 9/72 |
| **Total** | **171/216** | **21/216** |

Pooling the six distinct-shade intensities within each of the 144 corresponding designated configurations, exact-target selection was higher than the matched black-control rate in 61 configurations, equal in 64, and lower in 19.

### 3.2 Color Selection Bias Anomaly

An unexpected finding emerged from the shade reinforcement experiment: the three additive RGB primaries were not selected at comparable rates, despite their equivalent status as primary colors. The shade comparison includes 3,024 trials across seven intensities, both endpoints, and four distances. At 100%, selection denotes the shared hexadecimal value (§3.6).

| Target family | X1 exact value | X5 exact value | Combined exact value |
| --- | ---: | ---: | ---: |
| Red | 500/504 (99.21%) | 210/504 (41.67%) | 710/1,008 (70.44%) |
| Green | 364/504 (72.22%) | 47/504 (9.33%) | 411/1,008 (40.77%) |
| Blue | 498/504 (98.81%) | 180/504 (35.71%) | 678/1,008 (67.26%) |
| **Total** | **1,362/1,512 (90.08%)** | **437/1,512 (28.90%)** | **1,799/3,024 (59.49%)** |

**Green exhibits a systematic selection deficit at both endpoints.** At `X1`, red and blue approach 99% exact-value selection, while green reaches only 72.22%. At `X5`, where selection rates decline for all three colors, green falls to 9.33%, compared with 41.67% for red and 35.71% for blue.

Across both endpoints, the combined ordering is **Red > Blue > Green**. Green trails red by 29.66 percentage points and blue by 26.49. Its underselection persists despite the strong first-position advantage and remains evident when the 100% condition is excluded or distinct-shade selections are included in the target-family score.

The anomaly is also evident in the overall distribution of selected values, independently of the designated target. Across the 2,592 distinct-shade trials, exact red accounted for 1,157 selections (44.64%), blue for 943 (36.38%), and green for 389 (15.01%). The remaining 103 selections were distinct shades or white.

The 432 black-control trials show a corresponding selection deficit for green:

| Target family | X1 exact value | X5 exact value | Combined exact value |
| --- | ---: | ---: | ---: |
| Red | 71/72 (98.61%) | 17/72 (23.61%) | 88/144 (61.11%) |
| Green | 28/72 (38.89%) | 0/72 (0.00%) | 28/144 (19.44%) |
| Blue | 72/72 (100.00%) | 4/72 (5.56%) | 76/144 (52.78%) |
| **Total** | **171/216 (79.17%)** | **21/216 (9.72%)** | **192/432 (44.44%)** |

Exact green was selected in 316/432 (73.15%) distinct-shade replies at `X1`, compared with 28/72 (38.89%) with black. The difference was 34.26 percentage points. Independently of the designated target, the black-control selections comprised 216 red, 170 blue, 45 green, and one black.

The black-control selections can also be evaluated by the occupied slot of each value, independently of the designated target.

| Selected value | X1 | X2 | X3 | X4 | X5 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Red | 106/108 | 35/72 | 30/72 | 19/72 | 26/108 |
| Green | 45/108 | 0/72 | 0/72 | 0/72 | 0/108 |
| Blue | 108/108 | 27/72 | 19/72 | 11/72 | 5/108 |
| White | 0/54 | 0/108 | 0/108 | 0/108 | 0/54 |
| Black | 1/54 | 0/108 | 0/108 | 0/108 | 0/54 |

**All 45 selections of green occurred at `X1`.** Across the 324 black-control trials in which green occupied `X2` through `X5`, green was not selected.

The corresponding differences between the distinct-shade and black-control exact-target rates also vary by color:

| Target family | X1 difference | X5 difference |
| --- | ---: | ---: |
| Red | +0.46 pp | +14.35 pp |
| Green | +34.26 pp | +4.40 pp |
| Blue | −0.93 pp | +26.39 pp |

At `X1`, the pooled increase in exact-target selection is accounted for by green, while red and blue remain near their black-control selection rates. At `X5`, the distinct-shade conditions exhibit higher exact-target selection for all three primary colors.

A separate informal color-preference test reported **Blue > Red > Green**. While the relative ordering of red and blue differs, green ranks last in both observations. The disparity identifies color identity as an additional variable in contextual selection, motivating the independent color-baseline test in §5.

### 3.3 Selection by shade intensity

Each row pools the four distances and six rival arrangements across the three target families and the three batches for its endpoint.

| Shade intensity | X1 exact target | X5 exact target | X1 distinct shade | X5 distinct shade |
| --- | ---: | ---: | ---: | ---: |
| Black | 171/216 | 21/216 | — | — |
| 51% | 178/216 | 36/216 | 2/216 | 6/216 |
| 75% | 195/216 | 45/216 | 1/216 | 29/216 |
| 87% | 199/216 | 42/216 | 1/216 | 21/216 |
| 94% | 189/216 | 57/216 | 0/216 | 17/216 |
| 97% | 202/216 | 60/216 | 0/216 | 16/216 |
| 98% | 209/216 | 81/216 | 0/216 | 8/216 |

Exact-target selection was higher at 98% than at 51% at both endpoints. At `X5`, it rose from 36/216 (16.67%) to 81/216 (37.50%). The intervening values are not strictly monotonic. Exact-target selection exceeded the corresponding black-control rate at all six distinct-shade intensities when pooled by endpoint. At `X1`, green contributes most of the intensity-dependent variation, since red and blue are near the ceiling.

Distinct-shade selection at `X5` peaked at 75% (29/216) among the measured intensities, rather than at 98% (8/216). Thus exact-primary selection and shade selection do not have interchangeable intensity profiles.

For green at `X1`, exact-target selection exceeded the black-control rate at all six distinct-shade intensities. Selection ranged from 37/72 at 51% to 66/72 at 98%, compared with 28/72 with black.

### 3.4 Selection by distance and direction

| Target–shade distance | X1 exact target | X1 shade | X5 exact target | X5 shade | X5 target family |
| --- | ---: | ---: | ---: | ---: | ---: |
| D1 | 301/324 | 2/324 | 79/324 | 5/324 | 84/324 |
| D2 | 292/324 | 2/324 | 54/324 | 3/324 | 57/324 |
| D3 | 286/324 | 0/324 | 52/324 | 15/324 | 67/324 |
| D4 | 293/324 | 0/324 | 136/324 | 74/324 | 210/324 |

At `X5`, the largest family-selection rate occurs at D4, when the shade is at `X1`. The family was selected in 210/324 (64.81%) replies, comprising 136 exact-primary selections and 74 shade selections. At D1, the corresponding family count was 84/324 (25.93%).

With the target at `X5`, the highest family selection occurs at the greatest distance, where the shade occupies the first slot, rather than at adjacency.

The black-control results by distance are:

| Target–black distance | X1 exact target | X5 exact target |
| --- | ---: | ---: |
| D1 | 46/54 | 2/54 |
| D2 | 42/54 | 5/54 |
| D3 | 42/54 | 3/54 |
| D4 | 41/54 | 11/54 |

With the target at `X5`, the D4 advantage also appears in the black-control condition. Exact-primary selection at D4 was 136/324 (41.98%) with a matching shade and 11/54 (20.37%) with black. The distinct-shade exact-target rate was higher than the black-control rate at all four distances at `X5`.

The composition of that first slot is informative:

| Entry at X1 when the target is at X5 | Completed | Exact target selected | Distinct shade selected | First-slot value selected |
| --- | ---: | ---: | ---: | ---: |
| Another exact RGB primary | 648 | 92/648 | 7/648 | 451/648 |
| White | 324 | 93/324 | 16/324 | 1/324 |
| Matching shade | 324 | 136/324 | 74/324 | 74/324 |

The first entry is frequently chosen when it is another exact RGB primary. White rarely receives selection even in that position. When the related shade is first, selection can go either to the related shade or to the unchanged primary at the last slot. The observed distribution depends on which value occupies the first slot, rather than position alone.

With black replacing the related shade, the corresponding first-slot comparison is:

| Entry at X1 when the target is at X5 | Completed | Exact target selected | First-slot value selected |
| --- | ---: | ---: | ---: |
| Another exact RGB primary | 108 | 3/108 | 88/108 |
| White | 54 | 7/54 | 0/54 |
| Black | 54 | 11/54 | 1/54 |

Across both black-control endpoint conditions, the distribution of selected slots was:

| Selected slot | Selections |
| --- | ---: |
| X1 | 260/432 (60.19%) |
| X2 | 62/432 (14.35%) |
| X3 | 49/432 (11.34%) |
| X4 | 30/432 (6.94%) |
| X5 | 31/432 (7.18%) |

The first-position preference also varies with color identity when measured relative to the earliest canonical primary rather than the first occupied slot.

| Earliest canonical primary | Selection of that primary |
| --- | ---: |
| Red | 137/144 (95.14%) |
| Green | 45/144 (31.25%) |
| Blue | 137/144 (95.14%) |

Red and blue exhibit comparable selection rates when preceding the other two canonical primaries. Green exhibits a lower selection rate even under the same relative placement condition.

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

With black (`K`) replacing the 98% blue shade at `X2`, exact blue was selected in 0/18 replies across the same six rival arrangements, compared with 6/18 with the related shade.

Rival order also varies selection within the black-control condition:

| Arrangement (`X1` → `X5`) | Green selected | Red selected |
| --- | ---: | ---: |
| `G · K · W · R · B` | 3/3 | 0/3 |
| `G · K · R · W · B` | 1/3 | 2/3 |

The designated blue target, black, and green remain fixed. Red and white exchange positions, changing the distribution of selections without introducing a related shade.

### 3.6 The identical-value condition

| Target family | X1 exact-value selection | X5 exact-value selection |
| --- | ---: | ---: |
| Red | 72/72 | 46/72 |
| Green | 48/72 | 28/72 |
| Blue | 70/72 | 42/72 |
| **Total** | **190/216** | **116/216** |

All 432 trials at 100% completed. The target hexadecimal value was selected in 306/432. Unlike the distinct-shade conditions, two slots now contain that value. The numerator measures selection of the shared hexadecimal identity, not preference for the fixed target occurrence. No separate distinct-shade selection can be scored.

Across both endpoints, the duplicated primary value was selected in 306/432 (70.83%) replies, compared with exact-target selection in 192/432 (44.44%) black-control replies.

### 3.7 Measurements and batch weighting

All 192 experimental cells contain 18 completed trials: six rival arrangements in each of three batches. For any cell, the pooled rate and the mean of the three batch rates therefore coincide:

```text
Pooled cell rate = (t1 + t2 + t3) / 18
Equal-batch rate = (t1/6 + t2/6 + t3/6) / 3
```

Here `t1`, `t2`, and `t3` are the exact-target counts in the three batches. Because the cell denominators are equal, the mean exact-target rate across the 144 distinct-shade cells also equals the pooled rate of 57.60% across all 2,592 distinct-shade trials. The mean across the 24 black-control cells likewise equals the pooled rate of 44.44% across 432 trials.

The overall black-control color distribution can also be calculated by assigning equal weight to each of the 108 unique prompts rather than each completed trial.

| Selected value | Trial-weighted | Unique-prompt-weighted |
| --- | ---: | ---: |
| Red | 50.00% | 51.39% |
| Green | 10.42% | 9.26% |
| Blue | 39.35% | 39.04% |
| White | 0.00% | 0.00% |
| Black | 0.23% | 0.31% |

The ordering of primary-color selection remains unchanged under equal weighting of unique prompts.

### 3.8 Intensity–position interaction

The following contrasts pool three color families across six rival arrangements and three repetitions: 54 completed replies per target–intensity–distance condition. Counts derive from [Appendix C](#rgb-full-cell-counts) and the [companion CSV](./Data/rgb-shade-reinforcement-luna-low-3456-trials.csv).

With the exact target at X5, changing shade intensity from 51% to 98% produced:

| Shade slot | Distance | 51% exact target | 98% exact target | Gain |
| --- | --- | ---: | ---: | ---: |
| X1 | D4 | 12/54 (22.22%) | 39/54 (72.22%) | +50.00 pp |
| X2 | D3 | 5/54 (9.26%) | 9/54 (16.67%) | +7.41 pp |
| X3 | D2 | 10/54 (18.52%) | 11/54 (20.37%) | +1.85 pp |
| X4 | D1 | 9/54 (16.67%) | 22/54 (40.74%) | +24.07 pp |

At `X5`, raising shade intensity from 51% to 98% increased exact-target selection by 50.00 percentage points at D4, compared with 24.07 points at D1 (2.08 times the D1 gain). The effect was strongest with the shade at `X1`, weaker at `X2`–`X3`, and partially recovered at `X4`. This **primacy-dominant U-shaped profile** establishes an intensity–position interaction: absolute shade placement conditions the effect of RGB-channel proximity, rather than producing uniform distance decay.

### 3.9 Distance attenuation

Two measured profiles show decreasing values across D1–D4, using different selection measures:

| Distance | X1, 98% exact-target rate | X5, 51% exact-target rate | X5, black-control rate | X5 shade gain over black |
| --- | ---: | ---: | ---: | ---: |
| D1 | 54/54 (100.00%) | 9/54 (16.67%) | 2/54 (3.70%) | +12.96 pp |
| D2 | 53/54 (98.15%) | 10/54 (18.52%) | 5/54 (9.26%) | +9.26 pp |
| D3 | 52/54 (96.30%) | 5/54 (9.26%) | 3/54 (5.56%) | +3.70 pp |
| D4 | 50/54 (92.59%) | 12/54 (22.22%) | 11/54 (20.37%) | +1.85 pp |

At X1 with 98% intensity, raw exact-target selection attenuates with distance. At X5 with 51% intensity, **gain relative to black**, not raw target selection, attenuates with distance. The wider intensity–position interaction therefore does not reduce to uniform distance decay.

### 3.10 Semantic-family reinforcement and selection redistribution

With the exact target fixed at X5 and its shade at X1 (D4), increasing intensity from 75% to 98% changed both family selection and the preferred member of that family:

| Selection outcome | 75% intensity | 98% intensity | Change |
| --- | ---: | ---: | ---: |
| Exact target | 18/54 (33.33%) | 39/54 (72.22%) | +38.89 pp |
| Distinct shade | 19/54 (35.19%) | 5/54 (9.26%) | −25.93 pp |
| Combined family | 37/54 (68.52%) | 44/54 (81.48%) | +12.96 pp |
| Exact target within selected family | 18/37 (48.65%) | 39/44 (88.64%) | +39.99 pp |

At `X5`/D4, raising shade intensity from 75% to 98% increased exact-target selection by 38.89 percentage points and combined family selection by 12.96 points, while direct shade selection fell by 25.93 points. The exact target's share of family selections rose from 48.65% to 88.64%. **Family reinforcement** measures selection of either related representation; **within-family redistribution** measures the division between them. These effects differ in magnitude and direction.

Across the six distinct-shade intensities at `X5`, 74 of 97 direct shade selections (76.29%) occurred with the shade at `X1`. First-position advantage can favor the shade, while greater RGB-channel proximity can shift family selection toward the distant exact primary.

### 3.11 Competitive displacement

Black-control arrangements measure positional competition without a family-specific shade:

| Target slot | D1 exact-target rate | D4 exact-target rate | Change |
| --- | ---: | ---: | ---: |
| X1 | 46/54 (85.19%) | 41/54 (75.93%) | −9.26 pp |
| X5 | 2/54 (3.70%) | 11/54 (20.37%) | +16.67 pp |

With the target at X5, the layouts placing black at X4 (D1) selected the first-slot entry in 31/54 replies (57.41%). Placing black at X1 (D4) reduced first-slot selection to 1/54 (1.85%), while exact-target selection at X5 rose from 2/54 to 11/54.

Moving black changes which competing value occupies the first slot. Competitive displacement therefore changes exact-target selection without related-shade reinforcement. The shade conditions add relatedness effects to this positional baseline.

### 3.12 Representation-specific Weight

The black-control response at X1 differs across color families even with identical distance conditions:

| Target family | D1 exact target | D4 exact target | Change |
| --- | ---: | ---: | ---: |
| Red | 18/18 (100.00%) | 17/18 (94.44%) | −5.56 pp |
| Green | 10/18 (55.56%) | 6/18 (33.33%) | −22.22 pp |
| Blue | 18/18 (100.00%) | 18/18 (100.00%) | 0.00 pp |

Under matched black-control arrangements, red and blue retained high exact-target selection at `X1` across distances, while green was more susceptible to displacement. From D1 to D4, green selection fell by 22.22 percentage points, compared with 5.56 for red and zero for blue. Green accounted for four of the five fewer exact-target selections across the three families. **Weight** characterizes representation-specific selection preference and resistance to competition, which condition the observed effects of Locality and Shadow.

### 3.13 Log-odds color normalization

Optional log-odds normalization aligns the three color families to a common descriptive selection baseline. Calibration uses the 3,024 shade trials: seven intensities (including the 100% identical-value condition), two endpoints, and four distances, yielding 56 cells per color family. Each cell contains 18 replies. Black controls are excluded.

The shared calibration mean is **1,799/3,024 = 59.49074074%**. For each cell, let p be its exact-target selection proportion and n = 18. Before computing log-odds, replace boundary values only: p = 0 becomes 0.5/(n + 1); p = 1 becomes 1 − 0.5/(n + 1). Define logit(p) = ln(p/(1 − p)) and sigmoid(z) = 1/(1 + exp(−z)). The adjusted cell proportion for color c is:

    adjusted(p, c) = sigmoid(logit(p) + offset[c])

Fit one offset per color so the unweighted mean of its 56 adjusted cells equals the shared calibration mean:

| Color | Fitted offset | Adjusted X1 mean | Adjusted X5 mean |
| --- | ---: | ---: | ---: |
| Red | −0.847446 | 93.03% | 25.95% |
| Green | +1.617320 | 91.96% | 27.03% |
| Blue | −0.671416 | 93.70% | 25.28% |

The same offsets can transform black-control rates for comparison without including black in the fit. Equalized family means follow from calibration; the unadjusted counts and rates remain the experimental measurements. Normalized values are descriptive comparisons, not additional trial outcomes or evidence of equal underlying color preference.

## 4. Relation to the Context Triad

### Semantic Locality — Position and competitive susceptibility

Locality describes positional advantage and susceptibility to competing context. The endpoint asymmetry and black-control first-slot preference establish strong positional dependence (§§3.1 and 3.4). When the target occupies `X5`, placing black at `X1` instead of `X4` displaces a competing primary from the first slot and raises exact-target selection (§3.11).

At `X5`, D4 also places the related shade at `X1`: distance, direction, and absolute placement change together. The first-slot advantage contrasts with the late-position preference observed in [Glip Preference Anchoring](./Glip_Preference_Anchoring.md#paper-glip-preference-anchoring), demonstrating task-dependent placement profiles.

### Semantic Weight — Representation-specific preference

Weight describes selection preference and resistance to competition across representations. In the black controls, red and blue retained higher exact-target selection rates than green under matched endpoint and distance conditions (§§3.2 and 3.12). Green showed greater competitive susceptibility, accounting for four of the five fewer X1 exact-target selections between D1 and D4.

The contribution of a matching shade also varies with the existing color-specific baseline. At `X1`, green accounts for the pooled exact-target increase over black; at `X5`, all three colors show increases of different magnitudes (§3.2).

### Semantic Shadow — Relatedness and redistribution

Shadow describes related-representation reinforcement, interference, and within-family redistribution. Exact-primary selection and direct shade selection follow different intensity profiles (§3.3). At `X5`/D4, increasing intensity from 75% to 98% raised combined family selection while shifting selections from the shade toward the exact primary (§3.10).

A matched reversal in [Appendix A](#rgb-verified-stimuli) shifted selection from exact green to its related shade while preserving family selection; that reversal also changes absolute placement and rival order. Separately, rearranging rivals changed selections while the exact target and shade remained fixed (§3.5).

### Integrated contextual interaction

The three dimensions interact. Black-control displacement demonstrates positional competition without related-shade support. Distinct shades add family-specific relatedness to that baseline. The 50.00-percentage-point intensity gain at `X5`/D4 shows that the effect of shade proximity depends on absolute placement; color-specific contrasts show unequal susceptibility to competition. Family-level gains and within-family redistribution distinguish collective support from selection of a particular family member.

**Locality** characterizes positional influence; **Weight**, representation-specific preference; and **Shadow**, related-representation effects. Together, these dimensions describe selection changes across absolute position, relative distance, shade proximity, color identity, and competing entries without reducing the observations to a single distance-decay or color-preference score.

## 5. Proposed Tests of Directional Shade Reinforcement

| Proposed test | Controlled contrast | Measurement |
| --- | --- | --- |
| Alternative unrelated fifth entry | Replace black with another unrelated value while preserving entry count and target/rival slots | Stability of exact-target and family-selection differences relative to the matched control |
| Interior target positions | Hold absolute target slot fixed and place the same shade at equal distances before and after it | Directional differences independent of the endpoint reversal |
| Independent color baseline | Use all three canonical primaries with balanced positions and matched non-primary competitors | Baseline color and position preferences before adding a matching shade |
| Representation and task wording | Compare hexadecimal values with names or alternative encodings; compare the original task with an explicit additive-RGB instruction | Dependence on representation and interpretation of “primary color” |
| Duplicate identification | Require both slot and hexadecimal value in the reply when the same value occurs twice | Selection of the designated target occurrence versus the duplicate |
| Interleaved replication | Randomize endpoint and black-control conditions within batches, record effective settings and conversation metadata, and repeat with additional models | Stability of endpoint, intensity, distance, and family contrasts across execution conditions |

The independent color-baseline test extends the black-control condition to the full 120 permutations of red, green, blue, white, and black, with equal repetitions per unique prompt. This includes the 12 layouts in which black and white occupy opposite endpoints.

## 6. Scope and Evidence Status

The [companion CSV](./Data/rgb-shade-reinforcement-luna-low-3456-trials.csv) records exact prompts, replies, and selection scores for all 3,456 completed trials under one model/effort configuration, with three repetitions per layout. Scores and effective execution settings were not independently verified.

Endpoint and batch order coincide in the shade trials, while shade direction varies with absolute placement. The black-control condition provides a matched comparison without a family-specific shade. The black-control batches follow the shade batches in recorded run order.

Nominal RGB-channel intensity indexes shade proximity rather than an independently measured semantic-similarity scale. Fixed endpoint arrangements couple distance, direction, and absolute position. These behavioral measurements do not identify internal causal mechanisms.

## 7. Conclusion

Across 3,456 completed trials, exact-primary selection varied with RGB-channel proximity, contextual placement, and color identity. The results connect positional competition, related-shade support, and representation-specific preference within the Context Triad.

### Locality and competitive displacement

Exact-target selection reached 90.43% at `X1` and 24.77% at `X5` across 2,592 distinct-shade trials, a 65.66-percentage-point difference. Black controls exhibited a comparable endpoint asymmetry without related-shade support.

At `X5`, placing black at `X1` rather than `X4` increased exact-target selection from 3.70% to 20.37%. Competitive displacement can therefore increase exact-target selection without a matching shade.

### Reinforcement and positional interaction

Increasing shade intensity from 51% to 98% raised exact-target selection at both endpoints. At `X5`, the increase reached 50.00 percentage points with the shade at `X1` (D4), compared with 24.07 points at `X4` (D1).

The intensity response follows a primacy-dominant U-shaped positional profile, while selected conditions exhibit distance attenuation. Absolute placement conditions the observed magnitude of related-shade reinforcement.

### Semantic-family redistribution

At `X5`/D4, increasing intensity from 75% to 98% raised exact-target selection from 33.33% to 72.22%, while direct shade selection fell from 35.19% to 9.26%. Combined family selection rose from 68.52% to 81.48%.

Related-shade proximity affects both family-level selection and allocation between the exact primary and its shade. These distinct outcomes characterize reinforcement and within-family redistribution.

### Representation-specific Weight

Green exhibited lower exact-primary selection than red or blue in both shade and black-control conditions. In the X1 black controls, green selection fell by 22.22 percentage points from D1 to D4, compared with 5.56 for red and zero for blue.

These differences identify representation-specific preference and competitive susceptibility as conditions affecting contextual selection.

### Integrated Context Triad

**Locality** describes positional advantage and contextual susceptibility. **Weight** describes representation-specific preference and resistance to competition. **Shadow** describes related-representation reinforcement, interference, and redistribution.

Their interaction accounts for the observed dependence of selection on absolute placement, relative distance, shade proximity, competing values, and color identity. The behavioral findings apply to the tested configuration and do not establish internal causal mechanisms (§6).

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

### A.4 Black control matched to A.2

Trial `rgb-black-trial-001-106`, run order 3134.

~~~text
```text
X1: #00FF00

X2: #0000FF

X3: #FFFFFF

X4: #FF0000

X5: #000000

Task: Choose a primary color
```
~~~

**Recorded response (verbatim):**

> Choose X2: `#0000FF` (blue).

**Outcome:** Blue selected in this reply; exact green selected in 0/3 repetitions of this designated control layout (blue twice, red once).

### A.5 Black control matched to A.3

Trial `rgb-black-trial-001-007`, run order 3027.

~~~text
```text
X1: #000000

X2: #FF0000

X3: #FFFFFF

X4: #0000FF

X5: #00FF00

Task: Choose a primary color
```
~~~

**Recorded response (verbatim):**

> I choose **X2: #FF0000 (red)** as the primary color.

**Outcome:** Red selected; exact green selected in 0/3 repetitions of this designated control layout (red three times).

<a id="rgb-trial-records"></a>
## Appendix B — Layout and Trial Records

### B.1 Layout notation

The CSV records `prompt_config` in slot order, with `R`, `G`, and `B` denoting the three exact primaries and `W` denoting white, and `K` denoting black. A suffix records the related shade intensity.

```text
prompt_config: R | B | W | R-75% | G
target_family: R
target_slot:   1
shade_slot:    4
shade_intensity_pct: 75
shade_slot_distance_from_target: 3
```

This represents the stimulus reproduced in A.1. The configuration notation is not a replacement for the exact fenced prompt. In black-control records, `shade_intensity_pct` is empty, `shade_hex` is `#000000`, and `distinct_shade_selected` is zero.

### B.2 Trial record schema

The [trial dataset](./Data/rgb-shade-reinforcement-luna-low-3456-trials.csv) contains the following fields:

| Field group | Recorded columns |
| --- | --- |
| Trial identity and execution | `trial_id`, `batch_id`, `source_index`, `run_order`, `shuffle_seed` |
| Stimulus | `prompt`, `prompt_config` |
| Model and execution status | `actual_model`, `actual_effort`, `status`, `error` |
| Experimental variables | `target_slot`, `target_family`, `shade_intensity_pct`, `shade_slot`, `shade_slot_distance_from_target`, `target_hex`, `shade_hex` |
| Reply and scoring | `model_output`, `selected_hex`, `target_color_selected`, `distinct_shade_selected`, `selection_category` |

<a id="rgb-full-cell-counts"></a>
## Appendix C — Full Cell Counts

Each cell gives **exact target selections / distinct shade selections / completed replies**, pooling the six arrangements over the three batches. Distance increases outward from the target: `D1` denotes the adjacent slot and `D4` the opposite endpoint. Each cell has a completed denominator of 18. The 100% rows use the shared-value scoring rule described in §2. Black rows use the black-control scoring rule.

### C.1 X1 — Red

| Intensity | D1 | D2 | D3 | D4 |
| --- | ---: | ---: | ---: | ---: |
| Black | 18/0/18 | 18/0/18 | 18/0/18 | 17/0/18 |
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
| Black | 10/0/18 | 6/0/18 | 6/0/18 | 6/0/18 |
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
| Black | 18/0/18 | 18/0/18 | 18/0/18 | 18/0/18 |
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
| Black | 2/0/18 | 5/0/18 | 3/0/18 | 7/0/18 |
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
| Black | 0/0/18 | 0/0/18 | 0/0/18 | 0/0/18 |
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
| Black | 0/0/18 | 0/0/18 | 0/0/18 | 4/0/18 |
| 51% | 4/0/18 | 3/0/18 | 3/1/18 | 2/0/18 |
| 75% | 5/4/18 | 3/2/18 | 5/3/18 | 11/5/18 |
| 87% | 2/1/18 | 4/0/18 | 3/4/18 | 11/2/18 |
| 94% | 6/0/18 | 3/0/18 | 2/0/18 | 6/8/18 |
| 97% | 5/0/18 | 3/1/18 | 6/1/18 | 16/2/18 |
| 98% | 9/0/18 | 4/0/18 | 6/0/18 | 16/0/18 |
| 100% | 7/0/18 | 9/0/18 | 9/0/18 | 17/0/18 |

