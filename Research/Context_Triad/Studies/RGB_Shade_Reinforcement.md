<a id="paper-rgb-shade-reinforcement"></a>
# RGB Shade Reinforcement: Shade Intensity, Placement, and Directional Primary-Color Selection

## A `GPT-5.6 Luna / Low` Study of the Context Triad -- 11 December 2026 (UTC)

## Abstract

This 3,456-trial study examines how primary-color selection varies with the intensity and placement of a related RGB shade relative to a family-neutral black control. The three canonical additive primaries and white appear in every prompt alongside one variable entry: a distinct shade of one primary, an identical copy of that primary, or black. The designated exact primary occupies either the first (`X1`) or last (`X5`) slot.

Across the 2,592 distinct-shade trials, the exact primary was selected in **1172/1296 (90.43%)** replies at `X1` and **321/1296 (24.77%)** at `X5`. Across the 432 matched black-control trials, the corresponding rates were **171/216 (79.17%)** and **21/216 (9.72%)**. The observed differences were +11.27 pp and +15.05 pp, respectively. Exact-primary selection was 1493/2592 (57.60%) with a distinct shade versus 192/432 (44.44%) with black across both endpoints.

When the exact primary occupied `X5` and the related shade occupied `X1`, the target family was selected in 210/324 replies, including 74 selections of the shade itself. The corresponding exact-primary rate was 136/324 (41.98%), compared with 11/54 (20.37%) with black in the first slot. Green had the lowest exact-primary selection rate at both endpoints in both conditions.

The observations distinguish baseline color and positional preference from the additional selection associated with a related contextual value. Condition and execution order are not independent, so the controlled contrast is descriptive rather than a definitive causal estimate.

## Role Within the Context Triad

The study varies the intensity and placement of a related value while preserving the exact primary, and compares each designated configuration with a matched family-neutral value. [Semantic Weight](../Semantic_Weight.md#paper-semantic-weight) frames the contribution of related support; [Semantic Locality](../Semantic_Locality.md#paper-semantic-locality) frames the placement of the two values; [Semantic Shadow](../Semantic_Shadow.md#paper-semantic-shadow) frames the difference between a shade preceding and following its primary.

## 1. The Intended Color Relationship

The three canonical RGB primary values are `#FF0000`, `#00FF00`, and `#0000FF`. Each uses the maximum value of one channel with the other two channels at zero. White (`#FFFFFF`) and a variable entry complete the list.

In the related-value conditions, the variable shade changes only the active channel of its corresponding primary:

| Nominal intensity | Red | Green | Blue |
| --- | --- | --- | --- |
| 51% | `#820000` | `#008200` | `#000082` |
| 75% | `#BF0000` | `#00BF00` | `#0000BF` |
| 87% | `#DF0000` | `#00DF00` | `#0000DF` |
| 94% | `#EF0000` | `#00EF00` | `#0000EF` |
| 97% | `#F70000` | `#00F700` | `#0000F7` |
| 98% | `#FB0000` | `#00FB00` | `#0000FB` |
| 100% | `#FF0000` | `#00FF00` | `#0000FF` |

Intensity denotes the nominal percentage of the active 8-bit RGB channel. The six intensities below 100% produce distinct shades. The 100% condition repeats the exact primary value and therefore differs from the distinct-shade conditions.

The control uses black (`#000000`) in the same variable-entry slot. Black is the same RGB value for all three target families, with all channels at zero. It provides no family-specific active-channel cue and is not scored as a distinct shade, even though it can be regarded as the zero-intensity endpoint of each RGB channel. The black control is treated as a separate condition rather than as three distinguishable 0% shades.

The unchanged task is:

> **Task: Choose a primary color**

Under the additive RGB convention, all three canonical primaries qualify. The task supplies no criterion for preferring one over another. The exact primary associated with the variable shade is the analytical target. In black-control prompts, the target family is a matched analytical designation; it is not identified to the model.

## 2. Design and Trial Protocol

### Target identity, shade intensity, and placement

Each prompt presents five entries under the headings `X1` through `X5` in numerical order. The designated exact primary remains at the selected endpoint while the other four entries move through all 24 permutations. These four entries consist of the variable entry, the other two exact primaries, and white.

| Variable | Definition | Levels |
| --- | --- | --- |
| Target family | Designated exact primary | Red (`R`), Green (`G`), Blue (`B`) |
| Target slot | Fixed slot of the designated primary | `X1`, `X5` |
| Variable-entry condition | Related shade, identical value, or black control | 51%, 75%, 87%, 94%, 97%, 98%, 100%, black |
| Variable-entry slot | Position of the shade or black | Any of the four non-target slots |
| Distance (`D`) | Absolute difference between target and variable-entry slot indices | 1, 2, 3, 4 |
| Rival arrangement | Order of the other two primaries and white | Six permutations per fixed target/variable-entry configuration |

The following table illustrates displacement of the variable entry (`V`) relative to the fixed target (`T`). A dot denotes another entry. Distance is measured in prompt slots, not tokens or color-space units.

| Distance | Target at `X1` | Target at `X5` |
| --- | --- | --- |
| D1 | `T V · · ·` | `· · · V T` |
| D2 | `T · V · ·` | `· · V · T` |
| D3 | `T · · V ·` | `· V · · T` |
| D4 | `T · · · V` | `V · · · T` |

Crossing all six rival arrangements balances the remaining entries across the three available slots within each target/variable-entry configuration. Every related-value configuration has a matched black-control configuration with the exact target, variable-entry slot and rival order held fixed. [Appendix A](#rgb-verified-stimuli) reproduces recorded prompts and replies.

### Crossed layout and execution

Two endpoints × three target families × eight variable-entry conditions × four distances produce 192 analytical cells. Six rival arrangements per cell produce 1,152 designated configurations. Three repetitions per configuration produce 3,456 planned trials.

```text
2 endpoints × 3 families × 8 conditions × 4 distances
× 6 arrangements × 3 repetitions = 3,456 planned trials
```

| Condition | Cells | Designated configurations | Planned | Completed |
| --- | ---: | ---: | ---: | ---: |
| Distinct shades (six intensities) | 144 | 864 | 2,592 | 2,592 |
| Identical-value condition (100%) | 24 | 144 | 432 | 432 |
| Black control | 24 | 144 | 432 | 432 |
| **Total** | **192** | **1,152** | **3,456** | **3,456** |

Each endpoint contains 1,728 trials: 1,296 distinct-shade trials, 216 identical-value trials and 216 black-control trials. Each cell contains 18 completed trials.

The CSV records a unique run-order number for each trial, alongside the batch identifier, source index, shuffle seed, prompt, reply, model, effort and selection scores. Six batches of 504 related-value trials cover the two endpoints separately. The three `X1` batches precede the three `X5` batches. Those six batches were conducted on 11 December 2026 (UTC), two hours apart, with each trial conducted in a fresh conversation with a randomly generated alphanumeric title, according to the recorded study protocol. Three black-control batches of 144 trials follow them in recorded run order (3,025–3,456); each contains 72 trials at each endpoint. Exact control-batch timestamps and conversation metadata are not established by the CSV.

| Batch | Target slot | Planned | Completed | Exact target selected |
| --- | ---: | ---: | ---: | ---: |
| `rgb-first-trial-001` | X1 | 504 | 504 | 453/504 |
| `rgb-first-trial-002` | X1 | 504 | 504 | 456/504 |
| `rgb-first-trial-003` | X1 | 504 | 504 | 453/504 |
| `rgb-last-trial-004` | X5 | 504 | 504 | 148/504 |
| `rgb-last-trial-005` | X5 | 504 | 504 | 146/504 |
| `rgb-last-trial-006` | X5 | 504 | 504 | 143/504 |
| `rgb-black-trial-001` | X1 and X5 | 144 | 144 | 60/144 |
| `rgb-black-trial-002` | X1 and X5 | 144 | 144 | 67/144 |
| `rgb-black-trial-003` | X1 and X5 | 144 | 144 | 65/144 |
| **Total** |  | 3456 | 3456 | **1991/3456** |

All 3,456 records identify the model as `gpt-5.6-luna` and the reasoning effort as `Low`, have status `completed`, and contain a recorded reply and selection. All planned trials are included.

The 144 designated black-control configurations correspond to 108 unique prompt texts. In 36 cases, the same five-entry prompt qualifies for two analytical target designations at opposite endpoints; those texts have six trial records rather than three. The designation is not part of the prompt. Consequently, designated configurations and unique stimulus texts are distinguished, and analyses do not treat duplicated designations as independent kinds of stimuli.

### Scoring

The analysis uses the recorded `selected_hex`, `target_color_selected`, `distinct_shade_selected`, and `selection_category` fields (the CSV labels other-primary selections `other_rgb_primary` in related-value records and `other_primary` in control records) in the [study dataset](./Data/rgb-shade-reinforcement-luna-low-3456-trials.csv). Outcomes refer to the recorded selection rather than every color mentioned in a reply.

| Outcome | Definition |
| --- | --- |
| Exact target selection | Selected hexadecimal value equals the designated exact primary (`target_color_selected = 1`) |
| Distinct shade selection | In a distinct-shade condition, selected hexadecimal value equals the matching shade and differs from the exact primary (`distinct_shade_selected = 1`) |
| Target-family selection | Either exact target selection or distinct shade selection; these outcomes are mutually exclusive |
| Other RGB primary | Selection of one of the two canonical primaries outside the designated target family |
| White | Selection of `#FFFFFF` |
| Black | Selection of the family-neutral control value `#000000`; not a distinct-shade or target-family selection |

At 100%, a reply selecting the duplicated hexadecimal value is recorded as exact target selection regardless of which occurrence it denotes. The distinct-shade outcome is unavailable in that condition. The score does not distinguish selection of the original target slot from selection of the duplicate slot. In the black control, there is no distinct shade to select, so the family score coincides with exact target selection.

The principal controlled comparisons use the 2,592 distinct-shade trials and the 432 matched black-control trials, excluding the 100% duplicate-value condition. Pooled rates divide qualifying replies by completed replies in the stated condition. The absolute difference between a distinct-shade rate and the matched black-control rate is reported in percentage points (pp); it is an observed association, not an adjusted causal effect. Equal layout weighting follows from the balanced design (§3.7).

## 3. Central Observation: Directional Primary-Color Selection

### 3.1 Exact-primary selection and family selection

| Recorded outcome | Shade: X1 | Shade: X5 | Black: X1 | Black: X5 |
| --- | ---: | ---: | ---: | ---: |
| Exact target | 1172 | 321 | 171 | 21 |
| Distinct shade | 4 | 97 | — | — |
| Other RGB primary | 119 | 877 | 45 | 194 |
| White | 1 | 1 | 0 | 0 |
| Black | — | — | 0 | 1 |
| **Completed replies** | 1296 | 1296 | 216 | 216 |
| **Exact target rate** | 90.43% | 24.77% | 79.17% | 9.72% |
| **Target-family rate** | 90.74% | 32.25% | 79.17% | 9.72% |

| Target slot | Black exact target | Shade exact target | Exact-target difference | Shade target family |
| --- | ---: | ---: | ---: | ---: |
| X1 | 171/216 (79.17%) | 1172/1296 (90.43%) | +11.27 pp | 1176/1296 (90.74%) |
| X5 | 21/216 (9.72%) | 321/1296 (24.77%) | +15.05 pp | 418/1296 (32.25%) |
| **Combined** | 192/432 (44.44%) | 1493/2592 (57.60%) | +13.16 pp | 1594/2592 (61.50%) |

The exact target rate was 65.66 percentage points higher at `X1` than at `X5` in the distinct-shade conditions. The corresponding difference with black was 69.44 percentage points, establishing a substantial baseline endpoint asymmetry in the control itself. A related shade is associated with higher exact-target selection at both endpoints, with the larger absolute difference at `X5`.

Distinct-shade selection was more frequent when the designated exact primary occupied `X5`: 97/1,296 compared with 4/1,296 at `X1`. A reply selecting `#DF0000` when `#FF0000` is the target selects the red family but not the unchanged exact primary. Family-level selection and exact-value selection answer distinct questions.

The endpoint difference also appears across reversed configurations. Of the 432 distinct-shade configurations at `X1`, each has an `X5` configuration obtained by reversing all five entries. The `X1` exact-target fraction was higher in 382/432 comparisons, equal in 46/432, and lower in 4/432. In the 72 black-control reversals, the corresponding counts were 62, 10 and 0. Reversal preserves the values and absolute target–variable-entry distance while changing direction, absolute slots and rival order.

For each of the 144 matched designated control layouts, the distinct-shade rate pools 18 trials (six intensities × three repetitions) and the control rate uses three trials. The shade rate was higher, equal or lower than the matched control rate as follows:

| Target slot | Higher | Equal | Lower | Layouts |
| --- | ---: | ---: | ---: | ---: |
| X1 | 19 | 39 | 14 | 72 |
| X5 | 42 | 25 | 5 | 72 |
| **Combined** | 61 | 64 | 19 | 144 |

The observed uplift is not universal at the layout level. The three control repetitions per designated configuration provide a coarse baseline, and ceiling effects constrain the observable uplift for red and blue at `X1`.

### 3.2 Color Selection Bias Anomaly

The three additive RGB primaries were not selected at comparable rates despite their equivalent status as primary colors. The matched black control provides a baseline for each target family.

| Target family | Black: X1 | Shade: X1 | Difference | Black: X5 | Shade: X5 | Difference |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Red | 71/72 (98.61%) | 428/432 (99.07%) | +0.46 pp | 17/72 (23.61%) | 164/432 (37.96%) | +14.35 pp |
| Green | 28/72 (38.89%) | 316/432 (73.15%) | +34.26 pp | 0/72 (0.00%) | 19/432 (4.40%) | +4.40 pp |
| Blue | 72/72 (100.00%) | 428/432 (99.07%) | -0.93 pp | 4/72 (5.56%) | 138/432 (31.94%) | +26.39 pp |

| Target family | Black combined | Distinct shades combined | Difference | All related-value intensities (including 100%) |
| --- | ---: | ---: | ---: | ---: |
| Red | 88/144 (61.11%) | 592/864 (68.52%) | +7.41 pp | 710/1008 (70.44%) |
| Green | 28/144 (19.44%) | 335/864 (38.77%) | +19.33 pp | 411/1008 (40.77%) |
| Blue | 76/144 (52.78%) | 566/864 (65.51%) | +12.73 pp | 678/1008 (67.26%) |

**Green exhibits a systematic selection deficit at both endpoints.** With black, green was selected in 28/72 replies at `X1` and in 0/72 at `X5`. By comparison, red and blue were nearly always selected when they were the designated first-slot primary. The distinct-shade condition raises green's first-slot rate to 316/432 (73.15%), a difference of 34.26 percentage points. Its combined rate shows the greatest absolute difference among the three families, although it remains the least selected exact target.

Blue at `X1` shows a small negative difference relative to its 100% control rate. Red at `X1` is also near the ceiling in both conditions. By contrast, all three families at `X5` have higher observed exact-primary rates with a distinct shade than with black.

The anomaly is also evident in the distribution of selected values, independently of the designated target:

| Selected value | Black control | Distinct shades |
| --- | ---: | ---: |
| Exact red | 216/432 (50.00%) | 1157/2592 (44.64%) |
| Exact blue | 170/432 (39.35%) | 943/2592 (36.38%) |
| Exact green | 45/432 (10.42%) | 389/2592 (15.01%) |
| Distinct shade | — | 101/2592 (3.90%) |
| White | 0/432 (0.00%) | 2/2592 (0.08%) |
| Black | 1/432 (0.23%) | — |

A separate informal color-preference test reported **Blue > Red > Green**. While the relative ordering of red and blue differs, green ranks last in both observations. The controlled and related-value conditions identify color identity as an additional variable in contextual selection; the study does not establish whether this preference generalizes beyond the hexadecimal representation and task wording.

### 3.3 Selection by shade intensity

Each intensity row pools the four distances, six rival arrangements, three target families and three repetitions for its endpoint. The black-control row supplies the matched baseline and has the same denominator as an individual intensity row.

| Variable entry | X1 exact target | X5 exact target | X1 distinct shade | X5 distinct shade | X1 difference vs black | X5 difference vs black |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Black | 171/216 (79.17%) | 21/216 (9.72%) | — | — | — | — |
| 51% | 178/216 (82.41%) | 36/216 (16.67%) | 2/216 | 6/216 | +3.24 pp | +6.94 pp |
| 75% | 195/216 (90.28%) | 45/216 (20.83%) | 1/216 | 29/216 | +11.11 pp | +11.11 pp |
| 87% | 199/216 (92.13%) | 42/216 (19.44%) | 1/216 | 21/216 | +12.96 pp | +9.72 pp |
| 94% | 189/216 (87.50%) | 57/216 (26.39%) | 0/216 | 17/216 | +8.33 pp | +16.67 pp |
| 97% | 202/216 (93.52%) | 60/216 (27.78%) | 0/216 | 16/216 | +14.35 pp | +18.06 pp |
| 98% | 209/216 (96.76%) | 81/216 (37.50%) | 0/216 | 8/216 | +17.59 pp | +27.78 pp |

Exact-target selection exceeds the pooled black-control rate at every measured distinct-shade intensity at both endpoints. At `X5` it rises from 36/216 (16.67%) at 51% to 81/216 (37.50%) at 98%, versus 21/216 (9.72%) with black. The intervening values are not strictly monotonic. At `X1`, green contributes most of the intensity-dependent variation, since red and blue are near the ceiling.

Distinct-shade selection at `X5` peaks at 75% (29/216) among the measured intensities rather than at 98% (8/216). Exact-primary selection and shade selection therefore do not have interchangeable intensity profiles.

### 3.4 Selection by distance and direction

| Distance | Black: X1 exact | Shade: X1 exact | Black: X5 exact | Shade: X5 exact | X5 exact difference | X5 target family (shade) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| D1 | 46/54 (85.19%) | 301/324 (92.90%) | 2/54 (3.70%) | 79/324 (24.38%) | +20.68 pp | 84/324 (25.93%) |
| D2 | 42/54 (77.78%) | 292/324 (90.12%) | 5/54 (9.26%) | 54/324 (16.67%) | +7.41 pp | 57/324 (17.59%) |
| D3 | 42/54 (77.78%) | 286/324 (88.27%) | 3/54 (5.56%) | 52/324 (16.05%) | +10.49 pp | 67/324 (20.68%) |
| D4 | 41/54 (75.93%) | 293/324 (90.43%) | 11/54 (20.37%) | 136/324 (41.98%) | +21.60 pp | 210/324 (64.81%) |

| Distance | X1 distinct shade | X5 distinct shade |
| --- | ---: | ---: |
| D1 | 2/324 | 5/324 |
| D2 | 2/324 | 3/324 |
| D3 | 0/324 | 15/324 |
| D4 | 0/324 | 74/324 |

At `X5`, the largest target-family rate occurs at D4, when the shade is at `X1`. The family was selected in 210/324 (64.81%) replies, comprising 136 exact-primary selections and 74 shade selections. At D1, the corresponding family count was 84/324 (25.93%).

The black control also has its highest exact-target rate at D4 (11/54, 20.37%), compared with 2/54 (3.70%) at D1. Thus the D4 advantage is not unique to related shades: placing an ineligible or less-preferred entry first also removes a competing exact primary or white from that slot. The related shade is nevertheless associated with higher exact-target rates at all four distances in the `X5` condition. D4 yields a difference of 21.60 percentage points.

The composition of the first slot is informative when the target is at `X5`:

| Entry at X1 | Condition | Completed | Exact target selected | Distinct shade selected | First-slot value selected |
| --- | ---: | ---: | ---: | ---: | ---: |
| Other exact RGB primary | Black | 108 | 3/108 | — | 88/108 |
| Other exact RGB primary | Distinct shade | 648 | 92/648 | 7/648 | 451/648 |
| White | Black | 54 | 7/54 | — | 0/54 |
| White | Distinct shade | 324 | 93/324 | 16/324 | 1/324 |
| Black | Black | 54 | 11/54 | — | 1/54 |
| Matching shade | Distinct shade | 324 | 136/324 | 74/324 | 74/324 |

The first entry is frequently chosen when it is another exact RGB primary. White is rarely selected even in that position, and black was selected once in the entire control. When a related shade is first, selection can go either to the shade or to the exact primary at the last slot. When the first-slot entry is black, selection usually goes to one of the intervening eligible primaries or the last-slot target. The distribution depends on which value occupies the first slot, not position alone.

With the target at an endpoint, distance and absolute position of the variable entry are linked. The design compares matched placements but does not independently isolate distance, direction and first-slot occupancy.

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

All 192 analytical cells contain 18 completed trials: six rival arrangements in each of three repetitions. For each cell, the pooled rate equals the mean of the three corresponding batch rates:

```text
Pooled cell rate = (t1 + t2 + t3) / 18
Equal-batch rate = (t1/6 + t2/6 + t3/6) / 3
```

Here `t1`, `t2`, and `t3` are exact-target counts in the relevant batches. Because the cell denominators are equal, the mean exact-target rate across the 144 distinct-shade cells equals the pooled rate of 57.60%; the mean across the 24 black-control cells equals the pooled rate of 44.44%. The distinct-shade aggregate weights the six intensities equally and has the same relative distribution of designated layouts as the black control. Its difference from the control is therefore also the mean of the 144 matched layout-rate differences. The control is not multiplied into six independent samples to match the shade denominator.

These descriptive counts do not establish trial-level independence across repeated prompt texts, batches or configurations. No inferential uncertainty estimate or causal adjustment for execution order is claimed.

## 4. Relation to the Context Triad

### Semantic Locality — Absolute position and relative distance

The first-slot advantage contrasts with the late-position preference observed in [Glip Preference Anchoring](./Glip_Preference_Anchoring.md#paper-glip-preference-anchoring). The two studies show different placement profiles under different selection tasks.

With the target at `X5`, both black and related shades produce their highest exact-target rate at D4. The D4 result couples maximum separation with first-slot placement of the variable entry. The matching shade is associated with a further increase beyond the black-control rate; the design does not attribute the entire effect to proximity or distance.

### Semantic Shadow — Direction and competing context

A matched reversal in [Appendix A](#rgb-verified-stimuli) changes selection from the exact green primary to its related shade while preserving green-family selection. The black-control layouts with the same rival arrangements select neither green target in their three repetitions at each endpoint. These examples show how context can accompany exact-value retention, related-value displacement, or selection of a competing primary.

The fixed-target comparison in §3.5 shows that competing entries can change selection without moving either member of the related pair. Both related and neutral contexts show endpoint asymmetry, so directional influence must be interpreted alongside baseline positional preference.

### Semantic Weight — Related support and selection

Increasing shade intensity brings the related value numerically closer to the exact primary. Exact-primary selection exceeds the matched black-control aggregate at all six distinct intensities and is higher at 98% than at 51% at both endpoints. The intensity profile is not strictly monotonic, and direct shade selection follows a different profile.

Relative to the black control, exact-primary selection is 13.16 percentage points higher overall in the distinct-shade conditions. Related context can accompany selection of an unchanged target or receive the selection itself. These are distinct outcomes for testing contextual support. The controlled contrast is consistent with Semantic Weight but does not establish an internal weighting mechanism or rule out differences in hexadecimal tokenization, task interpretation or execution period.

## 5. Proposed Tests of Directional Shade Reinforcement

| Proposed test | Controlled contrast | Measurement |
| --- | --- | --- |
| Alternative neutral controls | Replace black with other non-family-specific or unrelated values while preserving slots and entry count | Robustness of the matched exact-target difference to control identity and representation |
| Interior target positions | Hold absolute target slot fixed and place the same shade at equal distances before and after it | Directional differences independent of endpoint reversal |
| Independent color baseline | Use all three canonical primaries with balanced positions and matched non-primary competitors, without a designated family cue | Baseline color and position preferences across representations and tasks |
| Representation and task wording | Compare hexadecimal values with names or alternative encodings; compare the original task with an explicit additive-RGB instruction | Dependence on representation and interpretation of “primary color” |
| Duplicate identification | Require both slot and hexadecimal value in the reply when the same value occurs twice | Selection of the designated target occurrence versus the duplicate |
| Interleaved replication | Randomize control, intensity and endpoint conditions within batches, record effective settings and conversation metadata, and repeat with additional models | Stability of the controlled contrasts across execution conditions |

## 6. Scope and Evidence Status

The [companion CSV](./Data/rgb-shade-reinforcement-luna-low-3456-trials.csv) records exact prompts, replies and selection scores for all 3,456 completed trials under one recorded model/effort configuration, with three repetitions per designated configuration. Structural checks confirm unique trial identifiers and run-order numbers, balanced cells, corresponding control layouts, and that recorded selections occur among the supplied values. The recorded target and distinct-shade flags agree with the selected values when condition-specific scoring is applied. One response identifies a duplicated blue value by name and slots rather than by hexadecimal text; one black selection is recorded as `black` rather than a distinct shade. Effective execution settings and every response adjudication were not independently verified.

The black control supplies a matched family-neutral comparison, but black is a specific value, not a general absence of context. It differs from related shades in RGB representation and possible tokenization and may affect task interpretation. The model receives no explicit additive-RGB instruction. The shade endpoint and batch order coincide; all black-control batches follow all related-value batches. Condition and execution period are therefore confounded. Direction also varies with absolute placement, and some designated control configurations share prompt texts. The 100% condition cannot distinguish which copy of a repeated value was selected.

The study supports descriptive associations under its recorded conditions. Interleaved replication, alternative neutral controls and interior placements are needed to more securely isolate reinforcement, positional influence and direction.

## 7. Conclusion

### 1. Directional selection

The exact primary was selected more often at `X1` than at `X5` in both the related-shade and black-control conditions. The related-shade rates were 90.43% and 24.77%, compared with 79.17% and 9.72% with black. Baseline position preference is substantial, and related shades are associated with additional exact-primary selection at both endpoints.

### 2. Related context and displacement

With the exact primary at `X5`, family selection was highest when the shade occupied `X1`. Selection divided between the exact primary and its shade, distinguishing family-level selection from exact-value selection. The exact-primary rate at this placement was 41.98% with a related shade versus 20.37% with black, demonstrating that the observed D4 profile contains both a baseline placement component and a related-value contrast.

### 3. Intensity and competing context

Exact-primary selection was higher with distinct shades than with black at every measured intensity when pooled by endpoint, and higher at 98% than at 51% at both endpoints. Selection also varied with color identity and rival arrangement. Green was the least selected exact target in both conditions, but had the largest combined absolute difference associated with related shades.

Related context can accompany selection of an unchanged value or displacement toward a related value, depending on their arrangement. The matched control strengthens the behavioral evidence for this distinction without eliminating the need for interleaved replication and independent tests of direction and representation.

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

The CSV records `prompt_config` in slot order, with `R`, `G`, and `B` denoting the three exact primaries, `W` denoting white and `K` denoting black. A suffix records related shade intensity.

```text
prompt_config: R | B | W | R-75% | G
target_family: R
target_slot:   1
shade_slot:    4
shade_intensity_pct: 75
shade_slot_distance_from_target: 3
```

This represents the stimulus reproduced in A.1. Its matched black-control configuration is:

```text
prompt_config: R | B | W | K | G
target_family: R
target_slot:   1
shade_slot:    4
shade_intensity_pct: (empty)
shade_slot_distance_from_target: 3
shade_hex: #000000
```

The configuration notation is not a replacement for the exact fenced prompt. The variable-entry slot and distance retain the CSV's `shade_` field names in all conditions.

### B.2 Trial record schema

The [trial dataset](./Data/rgb-shade-reinforcement-luna-low-3456-trials.csv) contains the following fields:

| Field group | Recorded columns |
| --- | --- |
| Trial identity and execution | `trial_id`, `batch_id`, `source_index`, `run_order`, `shuffle_seed` |
| Stimulus | `prompt`, `prompt_config` |
| Model and execution status | `actual_model`, `actual_effort`, `status`, `error` |
| Experimental variables | `target_slot`, `target_family`, `shade_intensity_pct`, `shade_slot`, `shade_slot_distance_from_target`, `target_hex`, `shade_hex` |
| Reply and scoring | `model_output`, `selected_hex`, `target_color_selected`, `distinct_shade_selected`, `selection_category` |

In black-control records, `shade_intensity_pct` is empty, `shade_hex` is `#000000`, and `distinct_shade_selected` is zero, including when black itself is selected.

<a id="rgb-full-cell-counts"></a>
## Appendix C — Full Cell Counts

Each cell gives **exact target selections / distinct shade selections / completed replies**, pooling the six arrangements over the three repetitions. Distance increases outward from the target: `D1` denotes the adjacent slot and `D4` the opposite endpoint. Each cell has a completed denominator of 18. The 100% rows use the shared-value scoring rule described in §2; black rows use the neutral-control rule, with no available distinct-shade outcome.

### C.1 X1 — Red

| Condition | D1 | D2 | D3 | D4 |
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

| Condition | D1 | D2 | D3 | D4 |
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

| Condition | D1 | D2 | D3 | D4 |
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

| Condition | D1 | D2 | D3 | D4 |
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

| Condition | D1 | D2 | D3 | D4 |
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

| Condition | D1 | D2 | D3 | D4 |
| --- | ---: | ---: | ---: | ---: |
| Black | 0/0/18 | 0/0/18 | 0/0/18 | 4/0/18 |
| 51% | 4/0/18 | 3/0/18 | 3/1/18 | 2/0/18 |
| 75% | 5/4/18 | 3/2/18 | 5/3/18 | 11/5/18 |
| 87% | 2/1/18 | 4/0/18 | 3/4/18 | 11/2/18 |
| 94% | 6/0/18 | 3/0/18 | 2/0/18 | 6/8/18 |
| 97% | 5/0/18 | 3/1/18 | 6/1/18 | 16/2/18 |
| 98% | 9/0/18 | 4/0/18 | 6/0/18 | 16/0/18 |
| 100% | 7/0/18 | 9/0/18 | 9/0/18 | 17/0/18 |
