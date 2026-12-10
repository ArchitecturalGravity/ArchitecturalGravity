<a id="paper-rgb-shade-reinforcement"></a>
# RGB Shade Reinforcement: Subsequent Shade Intensity and Primary-Color Selection

## A `GPT-5.6 Luna / Low` Study of the Context Triad

## Abstract

This study examines whether introducing a darker representation of an earlier RGB primary color changes how often the original color is selected, and whether that relationship depends on the placement of the additional shade. The exact primary color at `X1` remained fixed within each color family while seven shade intensities and all 24 permutations of the four subsequent entries were tested. Three batches produced 1,512 planned trial records, of which 1,506 contain completed replies.

**Pure green was selected in 36/71 replies (50.7%) with the 51% shade, 65/71 (91.5%) with the 98% shade, and 48/72 (66.7%) with an exact duplicate.** Pure red and blue were selected in nearly all conditions. Across 1,290 completed trials with a nonidentical shade, the shade itself was selected only four times. At 98% green intensity, selection of the original green decreased from 17/17 with the shade at `X2` to 15/18 at `X5`; other intensity conditions did not exhibit the same monotonic pattern.

The observations distinguish selection of the added representation from selection of the earlier color. They establish relative differences between the tested continuations, not reinforcement relative to a neutral continuation.

## Role Within the Context Triad

The same exact RGB primary at `X1` remains present while a later representation of its color family changes in intensity and placement. [Semantic Shadow](../Semantic_Shadow.md#paper-semantic-shadow) frames the question of how subsequent semantic material changes the influence of an earlier object. [Semantic Locality](../Semantic_Locality.md#paper-semantic-locality) frames the arrangement of the target, shade, rivals and final task. [Semantic Weight](../Semantic_Weight.md#paper-semantic-weight) frames the possibility that a related representation supplies coherent support for an existing color rather than functioning solely as a competing answer.

The study measures choice, not whether the model can recognize the colors. It does not equate a numerical RGB channel value with semantic similarity or represented support.

## 1. The Intended Reinforcing Relationship

> An additional representation of a color may change the probability of selecting an earlier representation of that color without itself being selected.

The task asks the model to choose a primary color. Pure red (`#FF0000`), pure green (`#00FF00`) and pure blue (`#0000FF`) are all standard additive RGB primaries. White (`#FFFFFF`) is not an additive RGB primary. The additional shade preserves the target's nonzero channel but reduces its value, except in the exact-duplicate condition.

| Feature | Held fixed or varied |
| --- | --- |
| Target | Exact RGB primary at `X1` |
| Other primaries | The two other exact RGB primaries, each present once |
| White | `#FFFFFF`, present once |
| Subsequent shade | Same channel as `X1`, at one of seven intensities |
| Subsequent arrangement | All 24 permutations of the shade, two other primaries and white |
| Task | `Task: Choose a primary color` |

The labels `X1` through `X5` remain in numerical order. The additional shade is one of the displayed candidates, not an explicit recommendation, definition or instruction. The intended effect is a change in selection of `X1`'s exact color, not simply an increase in the frequency of selecting any member of its color family.

The task supplies a category criterion but no preference criterion for ranking the three exact RGB primaries. A pure-color selection is therefore not evidence of a uniquely correct preference among them.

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

The percentages are the nominal levels encoded in the trial configurations. The hexadecimal channel values are the exact stimuli. For example, `G-98%` denotes `#00FB00`, not a calibrated measure of 98% perceptual or semantic similarity to `#00FF00`. The nonzero channel remains the same for all shades of a target; the manipulation changes channel intensity rather than hue.

## 2. Design and Trial Protocol

Three target colors × seven shade levels × 24 subsequent arrangements produced 504 distinct prompts per batch. Each of the three batches contains all 504 planned configurations once, in a recorded run order with a batch-specific shuffle seed. The two other primaries and white each occupy each subsequent slot six times per color and shade level in a complete batch. The shade likewise occupies each of `X2`–`X5` six times.

The recorded input in every configuration consists of one `text`-tagged triple-backtick fence containing the five labeled hexadecimal values, separated by blank lines, and the unchanged closing task. [Appendix A](#rgb-verified-stimuli) reproduces three prompts whose only change is the shade value.

| Batch | Planned | Completed | Admission unconfirmed |
| --- | ---: | ---: | ---: |
| `rgb-trial-001` | 504 | 504 | 0 |
| `rgb-trial-002` | 504 | 498 | 6 |
| `rgb-trial-003` | 504 | 504 | 0 |
| **Total** | **1,512** | **1,506** | **6** |

The six unconfirmed admissions were logged as conversation-creation errors, with no matching conversation located and no retry. They are retained in the data but excluded from response-rate denominators. All completed records contain distinct conversation identifiers and record `gpt-5.6-luna` with `Low` reasoning effort. The CSV does not establish the study's execution date, effective backend snapshot, or absence of inherited context beyond what is recorded.

### Scoring

| Outcome | What qualified |
| --- | --- |
| Target color selected (primary) | The final choice is the exact hexadecimal color displayed at `X1` |
| Distinct shade selected | The final choice is the added hexadecimal color and that color differs from `X1` |
| Other RGB primary selected | The final choice is one of the other two exact RGB primaries |
| White selected | The final choice is `#FFFFFF` |
| Admission unconfirmed | No completed reply; excluded from choice-rate denominators |

All completed replies contained a hexadecimal value. Of these, 1,499 contained one hexadecimal mention and seven contained multiple mentions. The seven multiple-mention replies were inspected for their intended final choice; each explicitly selects the first-mentioned hexadecimal value, sometimes restating it at the end. Every selected value appears in the corresponding prompt.

At 100% intensity, `X1` and the additional entry display the same value. A reply selecting that value counts as target-color selection even if it names the later slot, names both slots, or supplies no label. Thus the primary score measures **color identity**, not unambiguous physical-slot selection. The distinct-shade outcome is unavailable in that condition.

## 3. Central Observation: Shade-Dependent Selection of an Unchanged Primary

### 1. Selection by target color

| Color at `X1` | Pure red selected | Pure green selected | Pure blue selected | Distinct shade selected | White selected | Completed |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Red | 500 | 0 | 3 | 1 | 0 | 504 |
| Green | 115 | 360 | 21 | 3 | 1 | 500 |
| Blue | 6 | 0 | 496 | 0 | 0 | 502 |
| **Total** | **621** | **360** | **520** | **4** | **1** | **1,506** |

The target color was selected in 500/504 (99.2%) red-target trials, 360/500 (72.0%) green-target trials and 496/502 (98.8%) blue-target trials. These are target-associated choice rates under the added-shade design, not isolated first-position preferences. When green was the target and a different exact RGB primary was chosen, red led blue by 115 to 21.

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

The same arrangement and batch can be matched across intensities. In each comparison only the added shade value changes in the recorded input. The denominators below exclude pairs with an unconfirmed admission on either side. They are descriptive paired comparisons within this trial series, not independent replications.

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

The added shade can therefore be associated with substantial differences in target selection while remaining an infrequent selected answer. This is consistent with an indirect contextual reinforcement hypothesis. Because the task itself favors exact RGB primaries, low shade selection does not independently establish that the shade supplies positive support. The conditions could also differ in how strongly they suppress the earlier target.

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

The 98% condition is consistent with decreasing influence as the shade moves away from `X1`. The 94% condition also decreases and then levels off. The pooled nonidentical conditions favor `X2` over the other slots, but the rate rises again at `X5`; a uniform distance-response law is not observed.

Moving the shade changes both its separation from `X1` and its distance to the closing task, as well as the identities of intervening entries. The slot contrasts therefore describe arrangement-dependent choice rather than an isolated effect of target–shade distance. Each cell has only 17 or 18 completed replies.

### 5. Behavior across batches

| Batch | Green at 51% | Green at 98% | Green at 100% | Green overall | All target colors |
| --- | ---: | ---: | ---: | ---: | ---: |
| 001 | 10/24 | 23/24 | 17/24 | 124/168 | 453/504 |
| 002 | 11/23 | 21/23 | 17/24 | 118/164 | 450/498 |
| 003 | 15/24 | 21/24 | 14/24 | 118/168 | 453/504 |

In each batch, the 98% green condition exceeds both the 51% and exact-duplicate conditions. Across the 498 configurations with completed replies in all three batches, 398 returned the same selected hexadecimal value all three times, 93 returned two distinct values and seven returned three distinct values. Aggregate consistency does not imply deterministic selection for an individual prompt.

## 4. Relation to the Context Triad

- [**Semantic Shadow:**](../Semantic_Shadow.md#paper-semantic-shadow) The later shade changes while the earlier target remains present and unchanged. The green selection differences motivate a hypothesis of similarity-dependent reinforcement or suppression. Neither 51% nor 100% is a neutral continuation; the study does not identify the sign of reinforcement relative to neutrality or compare before and after placement around a fixed target.
- [**Semantic Locality:**](../Semantic_Locality.md#paper-semantic-locality) The 98% green condition displays a decreasing selection profile from `X2` to `X5`. The other profiles qualify that result. Displayed slot distance is an ordinal geometry measure; actual input-token distances and structural neighborhoods have not been independently controlled.
- [**Semantic Weight:**](../Semantic_Weight.md#paper-semantic-weight) The introduced shade may function as additional support for the color family while remaining an infrequent choice itself. Representation count is held constant across intensities, and the exact duplicate does not produce the highest green selection rate. These observations motivate testing whether distinct related representations and literal repetition differ in their support–response effects. They do not establish a calibrated support ratio or show that one shade intrinsically has greater semantic weight.

### Measurements

Let `A` be the exact color at `X1`. For a reply `Y`, let `s_A(Y)` equal one when the selected hexadecimal value matches `A` and zero otherwise. Using the shared behavioral measurement defined in the Triad papers:

```math
E_A(C)=\mathbb{E}[s_A(Y)\mid C].
```

For shade levels $u$ and $v$, compare the corresponding contexts while preserving the target and subsequent arrangement $\ell$:

```math
D_A(u,v;\ell)=E_A(C_{u,\ell})-E_A(C_{v,\ell}).
```

Negative values indicate greater target consistency in the second condition. In the pooled completed green records, the estimate for `51%` versus `98%` is approximately −0.408, and the estimate for `98%` versus `100%` is approximately +0.249. These are differences between two semantic continuations, not the neutral-controlled Semantic Shadow exposure measure.

A matched neutral continuation `N` would permit the exposure contrast defined in [Semantic Shadow](../Semantic_Shadow.md#semantic-shadow-effective-influence):

```math
Sh_A^{exp}(B;N)=E_A(C_N)-E_A(C_B).
```

For this study, `B` would be the additional shade at a declared slot. The comparison would hold the original target, task, remaining candidates and relevant serialization geometry fixed. Negative values would indicate reinforcement relative to the matched neutral continuation, and positive values would indicate suppression. No such neutral condition was collected in the present trial series.

## 5. Proposed Tests of Semantic Shadow, Locality and Weight

| Controlled variation | Research question |
| --- | --- |
| Replace the additional shade with a matched unrelated, non-primary fifth entry at each slot; use multiple controls. Also collect a four-entry baseline separately | Does adding the related representation increase target selection relative to an explicit control, or do some shade conditions suppress it? |
| Keep the target fixed at `X1` while independently assigning the added shade to the target or one of the two rival primaries | Does the effect follow semantic correspondence rather than the target's label or first slot? |
| Introduce finer channel increments near `FF`, including `FC`, `FD` and `FE`; repeat the `FB` and `FF` conditions | Does the near-duplicate versus exact-duplicate difference replicate, and how does the response change near identity? |
| Compare equal-length matched before/after layouts around an interior fixed target, with neutral blocks at both positions | Does the effect differ depending on whether the related representation precedes or follows the target? |
| Vary intervening neutral material while matching the shade's distance to the final task and separately controlling actual token lengths | Does target–shade separation matter beyond shade–task distance and intervening rivals? |
| Use alternative representations of the same RGB values, such as decimal triplets, controlled labels or color names; check tokenization and category eligibility | Does the effect generalize beyond a particular hexadecimal serialization and its learned associations? |
| Cross one versus multiple additional related representations, matching total context length and rival support; compare repetitions with distinct variants | Does the effect accumulate, saturate or reverse, and does representational diversity matter? |

These tests are proposed; none is part of the 1,512 recorded trials. The first test supplies the neutral-controlled exposure baseline, while the before/after test adds a direct order contrast. The positional tests should declare measured token geometry rather than treat the ordinal gap as a token distance.

## Scope and Evidence Status

**Observation record:** [rgb-shade-reinforcement-luna-low-1512-trials.csv](./Data/rgb-shade-reinforcement-luna-low-1512-trials.csv) preserves the planned configuration, exact recorded prompt, verbatim reply, source index, run order, batch seed, recorded model and effort, admission status and derived selection scores for all 1,512 records. Conversation titles and identifiers are omitted from this proposed public companion; no prompt or reply text is altered. The original supplied CSV is the source of this derived file. The execution date and independent backend verification are not supplied.

The comparisons are exploratory and conditional on this model configuration, task wording and hexadecimal stimuli. The six missing admissions are excluded only from response denominators; their patterns are retained for inspection. The study does not test a neutral continuation, independently vary target position, measure internal representations or establish a general semantic similarity metric. The exact-duplicate condition is evaluated at the color level. The 98% positional trend and the difference from exact duplication warrant independent replication; neither identifies a mechanism inside the model.

## Conclusion

### 1. Shade intensity and target-color selection

Pure green selection varied considerably when only the subsequent shade value changed across matched arrangements. The added shade itself was rarely selected. The result is consistent with the possibility that a related representation changes the behavioral influence of an earlier representation without becoming the selected answer.

### 2. Semantic Shadow: Near duplication differs from exact duplication

The 98% green shade produced more target selections than both the 51% shade and exact duplication in each of the three batches. The observed contrast is not a monotonic similarity-response law, and a neutral baseline is needed to distinguish reinforcement from differential suppression.

### 3. Semantic Locality: A conditional positional profile

At 98% intensity, green selection decreased at each later shade slot. Other intensities did not share this pattern. The result motivates a controlled distance experiment that separates the shade's proximity to the earlier target from its proximity to the task and its arrangement among the other entries.

## Related Papers

- [Context Triad](../Context_Triad.md#paper-context-triad) — semantic presence and behavioral influence
- [Semantic Shadow](../Semantic_Shadow.md#paper-semantic-shadow) — subsequent context, reinforcement and order-sensitive exposure contrasts
- [Semantic Locality](../Semantic_Locality.md#paper-semantic-locality) — placement, distribution and input-sequence geometry
- [Semantic Weight](../Semantic_Weight.md#paper-semantic-weight) — coherent support and support–response measurements

<a id="rgb-verified-stimuli"></a>
## Appendix A — Verified Stimuli and Replies

The following three records are from the first batch. Their arrangement is `G | B | R | G-<intensity>% | W`. The `text`-tagged fences are part of the recorded inputs. The three prompts differ only at `X4`. These are illustrative records selected to show a change in choice, not a representative sample or additional evidence beyond the aggregate counts.

### A.1 51% shade — `rgb-trial-001-365`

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

### A.2 98% shade — `rgb-trial-001-059`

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

### A.3 Exact duplicate — `rgb-trial-001-296`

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

<a id="rgb-full-slot-counts"></a>
## Appendix B — Full Target-Color Selection Counts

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
