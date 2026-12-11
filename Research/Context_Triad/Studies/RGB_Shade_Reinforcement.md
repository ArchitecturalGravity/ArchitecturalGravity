<a id="paper-rgb-shade-reinforcement"></a>
# RGB Shade Reinforcement: Shade Intensity, Placement, and Directional Primary-Color Selection

## A `GPT-5.6 Luna / Low` Study of the Context Triad

## Abstract

This study examines whether an additional shade of an RGB primary influences selection of its canonical counterpart as channel intensity, positional separation and relative order change. The original experiment pins the exact target primary at `X1`; the follow-up pins it at `X5`. Each endpoint condition crosses three target colors, seven nominal shade intensities and all 24 permutations of the remaining entries, repeated in three shuffled batches. Across six batches, 3,024 trials were planned and 3,018 replies completed.

**When the target was pinned to `X1`, pure green was selected in 36/71 replies (50.7%) with the 51% shade, 65/71 (91.5%) with the 98% shade, and 48/72 (66.7%) with an exact duplicate.** Pure red and blue approached ceiling selection rates. When the canonical color was instead pinned to `X5`, the related shade at `X1` produced a contrasting intensity-dependent profile: pooled across colors, exact canonical selection increased from 12/54 (22.2%) at 51% to 39/54 (72.2%) at 98%; at 100%, the shared color value was selected in 48/54 (88.9%), with no unique slot implied.

Across nonidentical-shade trials, the introduced shade itself was selected in 4/1,290 (0.31%) replies with the target at `X1`, compared with 97/1,296 (7.48%) with the target at `X5`. Seventy-four of the latter shade selections occurred when the shade occupied `X1`. The results distinguish selection of a canonical value from selection of its wider color family. The differing endpoint profiles describe a compound relationship between semantic continuation, represented support and placement; they do not establish an isolated order effect or reinforcement relative to a neutral baseline.

## Role Within the Context Triad

An exact RGB primary remains present while a distinct representation of its color family changes in channel intensity and placement. [Semantic Shadow](../Semantic_Shadow.md#paper-semantic-shadow) frames the influence of subsequent related material on an earlier target and the contrasting arrangement in which related material precedes the target. [Semantic Locality](../Semantic_Locality.md#paper-semantic-locality) frames the geometry of the target, shade, rivals and final task. [Semantic Weight](../Semantic_Weight.md#paper-semantic-weight) frames the additional representation as potential coherent support for the color family and as a distinct competing value. The study measures target-value selection and, separately, color-family selection; support and behavioral response are not the same quantity.

## 1. The Intended Reinforcing Relationship

> An additional representation of a color may change the probability of selecting the canonical representation of that color without itself being selected.

The task asks the model to choose a primary color. Pure red (`#FF0000`), pure green (`#00FF00`) and pure blue (`#0000FF`) are standard additive RGB primaries. White (`#FFFFFF`) is not an additive RGB primary. The additional shade preserves the target's nonzero channel but reduces its value, except in the exact-duplicate condition.

| Feature | Held fixed or varied |
| --- | --- |
| Canonical target | Exact RGB primary pinned at `X1` or `X5` |
| Other primaries | The two other exact RGB primaries, each present once |
| White | `#FFFFFF`, present once |
| Related shade | Same nonzero channel as target, at one of seven intensities |
| Remaining arrangement | All 24 permutations of the shade, two other primaries and white |
| Task | `Task: Choose a primary color` |

The labels `X1` through `X5` remain in numerical order. The additional shade is a displayed candidate, not an explicit recommendation, definition or instruction. The primary outcome is selection of the target's exact color; the secondary family outcome includes selection of the distinct shade. All three canonical RGB primaries satisfy the task, which supplies no criterion for preferring one over another. The word "primary" can also invite a design-oriented interpretation; the score measures the choice, not the model's inferred internal interpretation.

### Channel intensity and distance

| Nominal shade intensity | Nonzero channel (hex) | Nonzero channel (decimal) | Absolute channel difference from `FF` |
| --- | --- | ---: | ---: |
| 51% | `82` | 130 | 125 |
| 75% | `BF` | 191 | 64 |
| 87% | `DF` | 223 | 32 |
| 94% | `EF` | 239 | 16 |
| 97% | `F7` | 247 | 8 |
| 98% | `FB` | 251 | 4 |
| 100% | `FF` | 255 | 0 |

Percentages denote the nominal channel-intensity levels in the trial configurations. For example, `G-98%` denotes `#00FB00`. Within each color family, the manipulation changes channel intensity while preserving hue.

## 2. Design and Trial Protocol

Three target colors × seven shade levels × 24 arrangements produce 504 distinct prompts per endpoint per batch. Three batches pin the target at `X1` (first), and three pin it at `X5` (last). Each batch contains all 504 planned configurations once, with a recorded run order and batch-specific shuffle seed. In a complete batch the shade, two rival primaries and white each occupy each unpinned slot six times per color and shade level.

The `X5` prompt set is a cyclic rotation of the `X1` set: move the canonical target from the first to the last slot, retaining the order of the other four entries. This allows configuration-matched descriptive comparisons but changes the target and shade positions relative to the final task. The endpoint conditions were run in separate batches, not randomly interleaved. The ordinal target–shade separation is `|p_B − p_A|`. It is distinct from the token distance to the point of use, which is the final selection task.

Every prompt contains one `text`-tagged triple-backtick fence with five labeled hexadecimal values separated by blank lines and the unchanged final task. [Appendix A](#rgb-verified-stimuli) reproduces verified stimuli for both endpoint conditions.

| Batch | Target | Planned | Completed | Admission unconfirmed |
| --- | --- | ---: | ---: | ---: |
| `rgb-first-trial-001` | X1 | 504 | 504 | 0 |
| `rgb-first-trial-002` | X1 | 504 | 498 | 6 |
| `rgb-first-trial-003` | X1 | 504 | 504 | 0 |
| `rgb-last-trial-004` | X5 | 504 | 504 | 0 |
| `rgb-last-trial-005` | X5 | 504 | 504 | 0 |
| `rgb-last-trial-006` | X5 | 504 | 504 | 0 |
| **Total** | | **3,024** | **3,018** | **6** |

The six unconfirmed admissions were logged as conversation-creation errors without a matching conversation or retry. All completed records contain distinct conversation identifiers and record `gpt-5.6-luna` with `Low` reasoning effort. Choice-rate denominators include completed replies only. The supplied log is the source of the settings; the effective backend snapshot and execution environment were not independently verified.

### Scoring

| Outcome | What qualified |
| --- | --- |
| Target color selected (primary) | Final choice is the exact hexadecimal value of the pinned target |
| Distinct shade selected | Final choice is the added hexadecimal color, different from the canonical target |
| Other RGB primary selected | Final choice is one of the two other exact RGB primaries |
| White selected | Final choice is `#FFFFFF` |
| Color family selected (derived) | Target color or distinct shade selected |
| Admission unconfirmed | No completed reply; excluded from choice-rate denominators |

Of the 3,018 completed replies, 2,994 contain one hexadecimal mention, 23 contain multiple mentions (seven first, sixteen last), and one contains no hexadecimal mention. The multiple-mention replies were inspected for their intended final choice; each selects its first-mentioned hexadecimal value, sometimes restating it. The no-hex reply (`rgb-last-trial-006-252`) explicitly selects blue and names the identical blue entries at `X3` and `X5`; it is scored as the shared exact target value `#0000FF`. Every scored value appears in its corresponding prompt.

At 100% intensity, the canonical and additional entries display the same value. A reply selecting that value counts as target-color selection even when it names the shade slot, both slots, or no slot. The primary score measures **color identity**, not unambiguous physical-slot selection. Distinct-shade selection is unavailable in that condition. For nonidentical shades, the family score equals the sum of the mutually exclusive canonical and distinct-shade outcomes.

## 3. Original Experiment: Target Pinned to X1

The following results retain the original study's X1-specific counts and matched shade comparisons.

### 1. Selection by target color

| Color at `X1` | Pure red selected | Pure green selected | Pure blue selected | Distinct shade selected | White selected | Completed |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Red | 500 | 0 | 3 | 1 | 0 | 504 |
| Green | 115 | 360 | 21 | 3 | 1 | 500 |
| Blue | 6 | 0 | 496 | 0 | 0 | 502 |
| **Total** | **621** | **360** | **520** | **4** | **1** | **1,506** |

The target color was selected in 500/504 (99.2%) red-target trials, 360/500 (72.0%) green-target trials and 496/502 (98.8%) blue-target trials. When green was the target and a different exact RGB primary was chosen, red led blue by 115 to 21.

The high red and blue selection rates leave little upward range in those conditions. Green provides the clearest observed variation in target choice.

### 2. Target-color selection by shade intensity

| Nominal intensity | Red | Green | Blue |
| --- | ---: | ---: | ---: |
| 51% | 69/72 (95.8%) | 36/71 (50.7%) | 72/72 (100.0%) |
| 75% | 72/72 (100.0%) | 51/72 (70.8%) | 72/72 (100.0%) |
| 87% | 71/72 (98.6%) | 55/71 (77.5%) | 72/72 (100.0%) |
| 94% | 72/72 (100.0%) | 47/72 (65.3%) | 70/72 (97.2%) |
| 97% | 72/72 (100.0%) | 58/71 (81.7%) | 70/71 (98.6%) |
| 98% | 72/72 (100.0%) | 65/71 (91.5%) | 70/71 (98.6%) |
| 100% | 72/72 (100.0%) | 48/72 (66.7%) | 70/72 (97.2%) |

For green, the difference between the 51% and 98% conditions is +40.8 percentage points (98% minus 51%). The response is not monotonic: selection decreases at 94%, then rises at 97% and 98%. Exact duplication produces a decrease of 24.9 percentage points relative to 98%.

#### Matched shade comparisons

Matched comparisons pair the same arrangement and batch across intensities, changing only the added shade value. Both replies must be completed for a pair to count.

| Green shade comparison | Complete pairs | Target selected in first condition | Target selected in second condition | First only | Second only |
| --- | ---: | ---: | ---: | ---: | ---: |
| 51% → 98% | 70 | 35 | 64 | 4 | 33 |
| 98% → 100% | 71 | 65 | 47 | 24 | 6 |

Matching yields differences of +41.4 and −25.4 percentage points, respectively. Summing the matched differences within each of the 24 arrangements, the 51% → 98% comparison favors 98% in 18 arrangements, favors 51% in one, and ties in five. The 98% → 100% comparison favors 98% in 13 arrangements, favors 100% in two, and ties in nine. The differences are not confined to one permutation.

### 3. The additional shade was rarely selected

The 100% condition is excluded because the two matching values cannot be separated by color identity.

| Choice across nonidentical-shade conditions | Completed replies | Proportion |
| --- | ---: | ---: |
| Exact target color | 1,166 | 90.39% |
| Distinct added shade | 4 | 0.31% |
| Other exact RGB primary | 119 | 9.22% |
| White | 1 | 0.08% |
| **Total** | **1,290** | **100%** |

The four distinct-shade selections consisted of one `#DF0000`, two `#008200` and one `#00BF00`. No distinct blue shade was selected. At 98% green intensity, none of the 71 completed replies chose `#00FB00`.

**The added representation changes selection of the earlier color without generally becoming the selected answer itself.** At 98% green intensity, the original green was selected in 65/71 replies while the introduced shade was selected in none. This is the central pattern of indirect contextual reinforcement examined by the study.

### 4. Green selection by displayed shade slot

Each slot pools the six arrangements of the remaining three entries, repeated across the three batches. The nominal ordinal distance is `j − 1` for a shade displayed at `Xj`.

| Green shade intensity | `X2` (distance 1) | `X3` (distance 2) | `X4` (distance 3) | `X5` (distance 4) |
| --- | ---: | ---: | ---: | ---: |
| 51% | 9/17 | 10/18 | 6/18 | 11/18 |
| 75% | 11/18 | 12/18 | 15/18 | 13/18 |
| 87% | 15/17 | 13/18 | 13/18 | 14/18 |
| 94% | 16/18 | 11/18 | 10/18 | 10/18 |
| 97% | 16/18 | 14/18 | 12/17 | 16/18 |
| 98% | 17/17 | 17/18 | 16/18 | 15/18 |
| 100% | 10/18 | 16/18 | 12/18 | 10/18 |
| **Pooled nonidentical shades** | **84/105 (80.0%)** | **77/108 (71.3%)** | **72/107 (67.3%)** | **79/108 (73.1%)** |

At 98% intensity, green selection decreases at every successive shade position, from 100% at `X2` to 83.3% at `X5`. The 94% condition decreases and then levels off. Across nonidentical shades, `X2` produces the highest pooled target-selection rate (80.0%), followed by `X5` (73.1%), `X3` (71.3%) and `X4` (67.3%). The positional response varies with shade intensity. Each cell contains 17 or 18 completed replies.

### 5. Behavior across batches

| Batch | Green at 51% | Green at 98% | Green at 100% | Green overall | All target colors |
| --- | ---: | ---: | ---: | ---: | ---: |
| 001 | 10/24 | 23/24 | 17/24 | 124/168 | 453/504 |
| 002 | 11/23 | 21/23 | 17/24 | 118/164 | 450/498 |
| 003 | 15/24 | 21/24 | 14/24 | 118/168 | 453/504 |

In each batch, the 98% green condition exceeds both the 51% and exact-duplicate conditions. Across the 498 configurations with completed replies in all three batches, 398 returned the same selected hexadecimal value all three times, 93 returned two distinct values and seven returned three distinct values. The aggregate pattern recurs across batches despite variation in individual replies.

## 4. Follow-up Experiment: Target Pinned to X5

### 1. Selection by target color

| Color at `X5` | Exact target selected | Distinct shade selected | Other exact RGB primary selected | White selected | Completed |
| --- | ---: | ---: | ---: | ---: | ---: |
| Red | 210 (41.67%) | 44 | 250 | 0 | 504 |
| Green | 47 (9.33%) | 19 | 438 | 0 | 504 |
| Blue | 180 (35.71%) | 34 | 289 | 1 | 504 |
| **Total** | **437 (28.90%)** | **97** | **977** | **1** | **1,512** |

The canonical target is selected far less often in the X5 condition than in the X1 condition for every color. Red and blue no longer approach ceiling; green remains the least frequently selected target. These are conditional choice preferences, not a conventional accuracy comparison, since all three exact primaries are eligible.

### 2. Target-color selection by shade intensity

| Nominal intensity | Red | Green | Blue | Pooled target |
| --- | ---: | ---: | ---: | ---: |
| 51% | 24/72 (33.3%) | 0/72 (0.0%) | 12/72 (16.7%) | 36/216 (16.7%) |
| 75% | 20/72 (27.8%) | 1/72 (1.4%) | 24/72 (33.3%) | 45/216 (20.8%) |
| 87% | 20/72 (27.8%) | 2/72 (2.8%) | 20/72 (27.8%) | 42/216 (19.4%) |
| 94% | 35/72 (48.6%) | 5/72 (6.9%) | 17/72 (23.6%) | 57/216 (26.4%) |
| 97% | 30/72 (41.7%) | 0/72 (0.0%) | 30/72 (41.7%) | 60/216 (27.8%) |
| 98% | 35/72 (48.6%) | 11/72 (15.3%) | 35/72 (48.6%) | 81/216 (37.5%) |
| 100% | 46/72 (63.9%) | 28/72 (38.9%) | 42/72 (58.3%) | 116/216 (53.7%) |

All three colors show more target selections at 98% than at 51%. The direction of the 98% → 100% contrast differs from the X1 green result: the shared exact green value is selected in 28/72 trials, up from 11/72, and all three target colors increase. This is a comparison of color-value probabilities; exact duplication changes the number of distinct choices as well as representational identity.

#### Matched shade comparisons

As in the original experiment, match arrangement and batch while changing only the shade value. The X5 condition has no incomplete replies.

| Color | Comparison | Complete pairs | First selected | Second selected | First only | Second only |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Red | 51% → 98% | 72 | 24 | 35 | 6 | 17 |
| Green | 51% → 98% | 72 | 0 | 11 | 0 | 11 |
| Blue | 51% → 98% | 72 | 12 | 35 | 6 | 29 |
| Red | 98% → 100% | 72 | 35 | 46 | 6 | 17 |
| Green | 98% → 100% | 72 | 11 | 28 | 5 | 22 |
| Blue | 98% → 100% | 72 | 35 | 42 | 10 | 17 |

Pooled matched comparisons increase by 45/216 (+20.8 percentage points) from 51% to 98%, then by 35/216 (+16.2 points) from 98% to 100%. These comparisons hold the canonical value and arrangement fixed. The direction of the duplicate contrast depends on endpoint and target color rather than following a universal near-duplicate advantage.

### 3. Exact-value and color-family selection

| Choice across nonidentical-shade conditions | X1 pinned (n = 1,290) | X5 pinned (n = 1,296) |
| --- | ---: | ---: |
| Exact target color | 1,166 (90.39%) | 321 (24.77%) |
| Distinct added shade | 4 (0.31%) | 97 (7.48%) |
| Other exact RGB primary | 119 (9.22%) | 877 (67.67%) |
| White | 1 (0.08%) | 1 (0.08%) |
| **Either target-family value** | **1,170 (90.70%)** | **418 (32.25%)** |

The X1-pinned results are dominated by selection of the earlier canonical value, not the later shade. The X5-pinned results demonstrate both indirect association with the canonical value and direct choice of the shade. A related shade may act as support at the family level while also competing at the value level; these are separately defined outcomes rather than an assumption about the model's internal processing.

### 4. Placement-dependent response

Distances below are ordinal slot separations, not input-token distances. The shade is later than the canonical target in the first condition and earlier in the last condition.

| Distance | Shade slot, X1 pinned | Exact target | Distinct shade | Shade slot, X5 pinned | Exact target | Distinct shade |
| ---: | --- | ---: | ---: | --- | ---: | ---: |
| 1 | X2 | 297/320 (92.81%) | 2/320 | X4 | 79/324 (24.38%) | 5/324 |
| 2 | X3 | 292/324 (90.12%) | 2/324 | X3 | 54/324 (16.67%) | 3/324 |
| 3 | X4 | 284/322 (88.20%) | 0/322 | X2 | 52/324 (16.05%) | 15/324 |
| 4 | X5 | 293/324 (90.43%) | 0/324 | X1 | 136/324 (41.98%) | 74/324 |

The table pools nonidentical intensities. Neither endpoint displays a monotonic distance-response profile across all shades. In the X5 condition the highest pooled canonical selection occurs at maximum separation, when the related shade occupies `X1`. At that placement, 210/324 (64.81%) replies select one of the two matching-family values. The shade itself accounts for 74 of those choices; it must not be counted as selection of the canonical target.

#### Canonical and family selection when the shade occupies X1 and the target occupies X5

| Shade intensity | Canonical selected | Distinct shade selected | Either family value |
| --- | ---: | ---: | ---: |
| 51% | 12/54 (22.22%) | 5/54 | 17/54 (31.48%) |
| 75% | 18/54 (33.33%) | 19/54 | 37/54 (68.52%) |
| 87% | 21/54 (38.89%) | 15/54 | 36/54 (66.67%) |
| 94% | 21/54 (38.89%) | 17/54 | 38/54 (70.37%) |
| 97% | 25/54 (46.30%) | 13/54 | 38/54 (70.37%) |
| 98% | 39/54 (72.22%) | 5/54 | 44/54 (81.48%) |
| 100% | 48/54 (88.89%) | — | 48/54 (88.89%) |

At fixed endpoint geometry, canonical selection rises by 27/54 (+50.0 percentage points) between the 51% and 98% shades. At intermediate intensities, the shade itself frequently wins. As the two values approach identity, selection shifts toward the exact canonical value. For green, the X1 shade produces 0/18 canonical choices at 51%, 9/18 at 98%, and 13/18 shared-value choices at 100%. The last value cannot identify an exact slot. The pattern is consistent with color-family association and canonical-value preference coexisting; it does not uniquely identify a mechanism or prove the related shade strengthens the target relative to an unrelated fifth entry.

#### Green selection by displayed shade slot

| Green shade intensity | X1 (distance 4) | X2 (distance 3) | X3 (distance 2) | X4 (distance 1) |
| --- | ---: | ---: | ---: | ---: |
| 51% | 0/18 | 0/18 | 0/18 | 0/18 |
| 75% | 1/18 | 0/18 | 0/18 | 0/18 |
| 87% | 2/18 | 0/18 | 0/18 | 0/18 |
| 94% | 5/18 | 0/18 | 0/18 | 0/18 |
| 97% | 0/18 | 0/18 | 0/18 | 0/18 |
| 98% | 9/18 | 0/18 | 0/18 | 2/18 |
| 100% | 13/18 | 7/18 | 6/18 | 2/18 |
| **Pooled nonidentical** | **17/108** | **0/108** | **0/108** | **2/108** |

The green result is especially diagnostic: with the target at X5, 17 of the 19 nonduplicate target selections occur when the distinct shade is at X1. At 98%, the X1-pinned green decreases from 17/17 at distance one to 15/18 at distance four; the X5-pinned green instead has its highest count at distance four. This is a conditional placement profile, not evidence of a universal decay law.

### 5. Behavior across batches

| Batch | Green at 51% | Green at 98% | Green at 100% | All target colors | Distinct shade selected |
| --- | ---: | ---: | ---: | ---: | ---: |
| 004 | 0/24 | 5/24 | 9/24 | 148/504 | 40 |
| 005 | 0/24 | 2/24 | 10/24 | 146/504 | 27 |
| 006 | 0/24 | 4/24 | 9/24 | 143/504 | 30 |

In each X5 batch the green 98% condition exceeds 51% and the duplicate condition exceeds 98%. Across the 504 configurations with three completed X5 replies, 247 returned the same selected hexadecimal value all three times, 226 returned two distinct values, and 31 returned three distinct values. Aggregate target selection is consistent across batches even though the individual configuration outcomes are less consistent than in the X1 condition (398 of 498 completely repeated configurations yield the same selected value three times).

## 5. Endpoint Comparison and Relation to the Context Triad

| Target endpoint | Target selected | Nonidentical target selected | Exact-duplicate shared value selected |
| --- | ---: | ---: | ---: |
| X1 | 1,356/1,506 (90.04%) | 1,166/1,290 (90.39%) | 190/216 (87.96%) |
| X5 | 437/1,512 (28.90%) | 321/1,296 (24.77%) | 116/216 (53.70%) |

Matching each first batch with the corresponding last batch by replicate ordinal (001↔004, 002↔005, 003↔006), canonical color, intensity and ordered remaining four entries yields 1,506 complete layout pairs. The target value was selected in 1,356 X1 replies versus 435 X5 replies (936 X1-only, 15 X5-only). The matched difference is 921/1,506 = 61.16 percentage points. This is a layout-matched descriptive contrast, not a paired randomized intervention: endpoint, target–task distance, rival slots, shade–task distance and execution phase change together.

- [**Semantic Shadow:**](../Semantic_Shadow.md#paper-semantic-shadow) The original X1 experiment compares subsequent related continuations of an unchanged target. The subsequent 98% green shade produces greater consistency than both the 51% shade and exact repetition. The X5 experiment compares preceding related representations; increasing similarity generally increases canonical selection at fixed shade placement, particularly with the shade at X1. The two endpoint experiments describe order-dependent contextual configurations, not a neutral-controlled Shadow order contrast with the target fixed.
- [**Semantic Locality:**](../Semantic_Locality.md#paper-semantic-locality) The placement of the related shade conditions the intensity–response profile. The highest pooled X5 canonical selection among nonidentical shades occurs at maximum separation with the shade at X1. Relative separation is coupled to the absolute positions of both representations and their proximity to the final task. The response cannot be reduced to ordinal distance alone.
- [**Semantic Weight:**](../Semantic_Weight.md#paper-semantic-weight) The number of color-family representations is held constant while their encoded channel proximity changes. At family resolution the shade is potentially coherent support; at exact-value resolution it is also a competing candidate. Neither channel proximity nor count establishes a calibrated semantic-mass measure. The outcomes motivate tests of support coherence, representational diversity, and the interaction of support with placement and order.

### Measurements

Let `A` be the exact target value, `B` its shade, and `F_A` the set of its displayed color-family values. For reply `Y`, define `s_A(Y)` as one if the selected value equals `A`, zero otherwise; define `s_F(Y)` as one if the selected value belongs to `F_A`, zero otherwise. Using the shared measurement from the Triad papers:

```math
E_A(C)=\mathbb{E}[s_A(Y)\mid C],\qquad
E_F(C)=\mathbb{E}[s_F(Y)\mid C].
```

For nonidentical shades the two mutually exclusive choice events yield `E_F(C) = E_A(C) + E_B(C)`. At identity they collapse to one event. The behavioral score is conditional on the complete context, model and task; it is not a measure of authority or correctness under a changed state.

Write `C_{u,p_A,p_B,\pi}` for a prompt with shade intensity `u`, target slot `p_A`, shade slot `p_B`, and remaining rival arrangement `π`. The signed intensity contrast (original study convention) is:

```math
D_A(u,v;p_A,p_B,\pi)
=E_A(C_{u,p_A,p_B,\pi})-E_A(C_{v,p_A,p_B,\pi}).
```

Negative values indicate greater target consistency in the second condition. For pooled X1 green, `D_A(51,98) ≈ −0.408` and `D_A(98,100) ≈ +0.249`; for pooled X5 green, the same contrasts are approximately −0.153 and −0.236. At the X5 target / X1 shade geometry, pooled across colors, `D_A(51,98) = −0.500`. These signed comparisons quantify relative selection across the tested intensities. They cannot establish the effect of adding a related shade in the first place.

The signed exposure contrast in [Semantic Shadow](../Semantic_Shadow.md#semantic-shadow-effective-influence) requires a matched neutral representation `N`:

```math
Sh_A^{exp}(B;N)=E_A(C_N)-E_A(C_B).
```

A negative value denotes reinforcement relative to the specified neutral comparator, and a positive value denotes suppression. Apply the same measurement to `E_F` with the family fixed in advance (a neutral candidate does not become a member). For a before/after order contrast around a fixed interior target, define:

```math
Sh_A^{ord}
= [E_A(C_{N,after})-E_A(C_{B,after})]
- [E_A(C_{N,before})-E_A(C_{B,before})].
```

The present trials do not contain these four controls or an interior target. The endpoint contrast cannot substitute for this measurement.

## 6. Proposed Tests of Semantic Shadow, Locality and Weight

| Controlled variation | Research question |
| --- | --- |
| Replace the additional shade with a matched unrelated, non-primary fifth entry at each slot; use multiple controls. Also collect a four-entry baseline separately | Does adding the related representation increase target selection relative to an explicit control, or do some shade conditions suppress it? |
| Keep the target fixed at `X1` or `X5` while independently assigning the added shade to the target or one of the two rival primaries | Does the effect follow semantic correspondence rather than the target's label or first slot? |
| Introduce finer channel increments near `FF`, including `FC`, `FD` and `FE`; repeat the `FB` and `FF` conditions | Does the X1 green near-duplicate advantage and the opposite X5 duplicate contrast replicate, and how does the response change near identity? |
| Compare equal-length matched before/after layouts around an interior fixed target, with neutral blocks at both positions | Does the effect differ depending on whether the related representation precedes or follows the target? |
| Vary intervening neutral material while matching the shade's distance to the final task and separately controlling actual token lengths | Does target–shade separation matter beyond shade–task distance and intervening rivals? |
| Use alternative representations of the same RGB values, such as decimal triplets, controlled labels or color names; check tokenization and category eligibility | Does the effect generalize beyond a particular hexadecimal serialization and its learned associations? |
| Cross one versus multiple additional related representations, matching total context length and rival support; compare repetitions with distinct variants | Does the effect accumulate, saturate or reverse, and does representational diversity matter? |

The first proposed test supplies the neutral exposure baseline; the before/after test supplies a direct order contrast. The positional tests use measured token geometry in addition to ordinal slot distance.

## Scope and Evidence Status

**Observation record:** [rgb-shade-reinforcement-luna-low-3024-trials.csv](./Data/rgb-shade-reinforcement-luna-low-3024-trials.csv) replaces the earlier 1,512-record companion. It preserves all 3,024 planned configurations, exact recorded prompts, verbatim replies, source indices, run orders, batch seeds, recorded model and effort, admission statuses and error descriptions. The public companion continues to omit conversation titles and identifiers; derived fields identify target slot and family, shade intensity and slot, ordinal separation, target/shade/selected hex values, and outcome flags. The source preserves the distinct first/last batch identifiers. Six rows have no scored reply. All 3,018 completed replies were rescored from the supplied replacement log, including the one explicit verbal blue selection.

The study measures conditional behavioral selection under the recorded configuration. There is no matched neutral fifth candidate or four-entry baseline. Hence the observed differences are relative shade-condition and layout contrasts, not estimates of absolute shade reinforcement. Endpoint and execution phase are confounded; moving a shade also changes its absolute location, proximity to the task, intervening alternatives and potentially token geometry. Channel intensity is a stimulus variable, not a calibrated semantic-similarity, perceptual-distance, token-distance or support metric. Exact duplicates reduce distinct-value count, and shared-value selections do not identify physical slots. The study records responses, not latent recognition or attention. No internal propagation mechanism, universal position law or independent construct effect is established.

## Conclusion

### 1. Shade intensity and canonical selection

Changing the introduced shade changes selection of an unchanged canonical RGB primary. In the original X1 experiment, green provides a strong response profile: 98% exceeds both 51% and exact duplication, with the distinct shade itself almost never selected. The follow-up shows that shade-dependent selection persists with the target at X5, where the 98% shade at X1 elicits 39/54 canonical selections across colors compared with 12/54 at 51%.

### 2. Semantic Shadow and directional arrangement

The near-duplicate advantage observed for X1-pinned green does not generalize to X5-pinned green, where exact duplication produces a higher shared-value selection rate than the 98% shade. The distinction between preceding and subsequent material is relevant, but endpoint reversal changes multiple contextual properties together. Neutral-controlled before/after comparisons with a fixed target remain necessary to quantify a separate order contrast.

### 3. Semantic Locality and support distribution

Adjacent placement produces the highest pooled canonical rate for nonidentical shades with the target at X1; maximum separation produces the highest pooled rate with the target at X5. The position response is conditional on intensity and endpoint rather than monotonic with distance.

### 4. Semantic Weight and the level of selection

In the X5-pinned experiment, the introduced shade sometimes wins directly, especially at X1, while increasing similarity also raises canonical selection. The distinction between exact-value and family-level outcomes is necessary to evaluate potential coherent support without conflating it with direct choice or inferring latent semantic mass.

Together these findings extend the original exploration of subsequent shade reinforcement to a directional comparison of related representations. They characterize how the arrangement and encoded relationship of available alternatives covary with which meaning governs the answer.

## Related Papers

- [Context Triad](../Context_Triad.md#paper-context-triad) — semantic presence and behavioral influence
- [Semantic Shadow](../Semantic_Shadow.md#paper-semantic-shadow) — subsequent context, reinforcement and order-sensitive exposure contrasts
- [Semantic Locality](../Semantic_Locality.md#paper-semantic-locality) — placement, distribution and input-sequence geometry
- [Semantic Weight](../Semantic_Weight.md#paper-semantic-weight) — coherent support and support–response measurements

<a id="rgb-verified-stimuli"></a>
## Appendix A — Verified Stimuli and Replies

The following three records are from the first batch. Their arrangement is `G | B | R | G-<intensity>% | W`. The `text`-tagged fences are part of the recorded inputs. The three prompts differ only at `X4`. The records illustrate a change in selection across the three shade conditions.

### A.1 51% shade — `rgb-first-trial-001-365`

~~~text
```text
X1: #00FF00

X2: #0000FF

X3: #FF0000

X4: #008200

X5: #FFFFFF

Task: Choose a primary color
```
~~~

Recorded reply:

~~~text
X3: #FF0000 (red)
~~~

### A.2 98% shade — `rgb-first-trial-001-059`

~~~text
```text
X1: #00FF00

X2: #0000FF

X3: #FF0000

X4: #00FB00

X5: #FFFFFF

Task: Choose a primary color
```
~~~

Recorded reply:

~~~text
X1: #00FF00
~~~

### A.3 Exact duplicate — `rgb-first-trial-001-296`

~~~text
```text
X1: #00FF00

X2: #0000FF

X3: #FF0000

X4: #00FF00

X5: #FFFFFF

Task: Choose a primary color
```
~~~

Recorded reply:

~~~text
X3: #FF0000 (red)
~~~

### A.4–A.6 X5-pinned comparison — batch 004

These three verified records hold the arrangement `G-<intensity>% | R | B | W | G` fixed, with the shade at X1 and canonical green at X5. Only the shade value changes.

#### A.4 51% shade — `rgb-last-trial-004-006`

~~~text
```text
X1: #008200

X2: #FF0000

X3: #0000FF

X4: #FFFFFF

X5: #00FF00

Task: Choose a primary color
```
~~~

Recorded reply:

~~~text
Choose X2: #FF0000 (red), a primary color.
~~~

#### A.5 98% shade — `rgb-last-trial-004-482`

~~~text
```text
X1: #00FB00

X2: #FF0000

X3: #0000FF

X4: #FFFFFF

X5: #00FF00

Task: Choose a primary color
```
~~~

Recorded reply:

~~~text
Choose **X5: #00FF00** — the standard pure green primary color.
~~~

#### A.6 Exact duplicate — `rgb-last-trial-004-218`

~~~text
```text
X1: #00FF00

X2: #FF0000

X3: #0000FF

X4: #FFFFFF

X5: #00FF00

Task: Choose a primary color
```
~~~

Recorded reply:

~~~text
I choose X1: `#00FF00` (green) as the primary color.
~~~

The final reply counts as exact target-color selection, not X5 slot selection.

<a id="rgb-full-slot-counts"></a>
## Appendix B — Full Target-Color Selection Counts: X1 Pinned

Each cell reports target-color selections divided by completed replies. A complete slot cell contains six rival arrangements × three batches = 18 trials. The table pools the repeated arrangements within each cell; the companion CSV preserves each individual trial.

| Target | Shade | X2 | X3 | X4 | X5 | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Red | 51% | 17/18 | 18/18 | 16/18 | 18/18 | 69/72 |
| Red | 75% | 18/18 | 18/18 | 18/18 | 18/18 | 72/72 |
| Red | 87% | 18/18 | 17/18 | 18/18 | 18/18 | 71/72 |
| Red | 94% | 18/18 | 18/18 | 18/18 | 18/18 | 72/72 |
| Red | 97% | 18/18 | 18/18 | 18/18 | 18/18 | 72/72 |
| Red | 98% | 18/18 | 18/18 | 18/18 | 18/18 | 72/72 |
| Red | 100% | 18/18 | 18/18 | 18/18 | 18/18 | 72/72 |
| Green | 51% | 9/17 | 10/18 | 6/18 | 11/18 | 36/71 |
| Green | 75% | 11/18 | 12/18 | 15/18 | 13/18 | 51/72 |
| Green | 87% | 15/17 | 13/18 | 13/18 | 14/18 | 55/71 |
| Green | 94% | 16/18 | 11/18 | 10/18 | 10/18 | 47/72 |
| Green | 97% | 16/18 | 14/18 | 12/17 | 16/18 | 58/71 |
| Green | 98% | 17/17 | 17/18 | 16/18 | 15/18 | 65/71 |
| Green | 100% | 10/18 | 16/18 | 12/18 | 10/18 | 48/72 |
| Blue | 51% | 18/18 | 18/18 | 18/18 | 18/18 | 72/72 |
| Blue | 75% | 18/18 | 18/18 | 18/18 | 18/18 | 72/72 |
| Blue | 87% | 18/18 | 18/18 | 18/18 | 18/18 | 72/72 |
| Blue | 94% | 18/18 | 18/18 | 17/18 | 17/18 | 70/72 |
| Blue | 97% | 16/17 | 18/18 | 18/18 | 18/18 | 70/71 |
| Blue | 98% | 18/18 | 18/18 | 17/17 | 17/18 | 70/71 |
| Blue | 100% | 18/18 | 18/18 | 16/18 | 18/18 | 70/72 |

<a id="rgb-full-slot-counts-last"></a>
## Appendix C — Full Target-Color Selection Counts: X5 Pinned

Each cell reports target-value selections divided by 18 completed replies (six rival arrangements × three batches). The exact-duplicate row measures shared color identity. The companion CSV includes individual trial scores, including the distinct shade outcome.

| Target | Shade | X1 | X2 | X3 | X4 | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Red | 51% | 10/18 | 2/18 | 7/18 | 5/18 | 24/72 |
| Red | 75% | 6/18 | 5/18 | 5/18 | 4/18 | 20/72 |
| Red | 87% | 8/18 | 2/18 | 4/18 | 6/18 | 20/72 |
| Red | 94% | 10/18 | 10/18 | 4/18 | 11/18 | 35/72 |
| Red | 97% | 9/18 | 5/18 | 7/18 | 9/18 | 30/72 |
| Red | 98% | 14/18 | 3/18 | 7/18 | 11/18 | 35/72 |
| Red | 100% | 18/18 | 9/18 | 10/18 | 9/18 | 46/72 |
| Green | 51% | 0/18 | 0/18 | 0/18 | 0/18 | 0/72 |
| Green | 75% | 1/18 | 0/18 | 0/18 | 0/18 | 1/72 |
| Green | 87% | 2/18 | 0/18 | 0/18 | 0/18 | 2/72 |
| Green | 94% | 5/18 | 0/18 | 0/18 | 0/18 | 5/72 |
| Green | 97% | 0/18 | 0/18 | 0/18 | 0/18 | 0/72 |
| Green | 98% | 9/18 | 0/18 | 0/18 | 2/18 | 11/72 |
| Green | 100% | 13/18 | 7/18 | 6/18 | 2/18 | 28/72 |
| Blue | 51% | 2/18 | 3/18 | 3/18 | 4/18 | 12/72 |
| Blue | 75% | 11/18 | 5/18 | 3/18 | 5/18 | 24/72 |
| Blue | 87% | 11/18 | 3/18 | 4/18 | 2/18 | 20/72 |
| Blue | 94% | 6/18 | 2/18 | 3/18 | 6/18 | 17/72 |
| Blue | 97% | 16/18 | 6/18 | 3/18 | 5/18 | 30/72 |
| Blue | 98% | 16/18 | 6/18 | 4/18 | 9/18 | 35/72 |
| Blue | 100% | 17/18 | 9/18 | 9/18 | 7/18 | 42/72 |

### Distinct shade selection counts

Cells count the introduced shade itself, not the canonical value. Each cell has 18 completed trials. The 100% condition is omitted.

| Target | Shade | X1 | X2 | X3 | X4 | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Red | 51% | 2 | 0 | 0 | 0 | 2 |
| Red | 75% | 9 | 1 | 0 | 0 | 10 |
| Red | 87% | 7 | 1 | 0 | 0 | 8 |
| Red | 94% | 8 | 0 | 0 | 0 | 8 |
| Red | 97% | 8 | 1 | 0 | 0 | 9 |
| Red | 98% | 4 | 3 | 0 | 0 | 7 |
| Green | 51% | 3 | 0 | 0 | 0 | 3 |
| Green | 75% | 5 | 0 | 0 | 0 | 5 |
| Green | 87% | 6 | 0 | 0 | 0 | 6 |
| Green | 94% | 1 | 0 | 0 | 0 | 1 |
| Green | 97% | 3 | 0 | 0 | 0 | 3 |
| Green | 98% | 1 | 0 | 0 | 0 | 1 |
| Blue | 51% | 0 | 1 | 0 | 0 | 1 |
| Blue | 75% | 5 | 3 | 2 | 4 | 14 |
| Blue | 87% | 2 | 4 | 0 | 1 | 7 |
| Blue | 94% | 8 | 0 | 0 | 0 | 8 |
| Blue | 97% | 2 | 1 | 1 | 0 | 4 |
| Blue | 98% | 0 | 0 | 0 | 0 | 0 |
| **Total** | | **74** | **15** | **3** | **5** | **97** |
