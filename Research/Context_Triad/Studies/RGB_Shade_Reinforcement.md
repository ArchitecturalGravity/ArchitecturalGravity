<a id="paper-rgb-shade-reinforcement"></a>
# RGB Shade Reinforcement: Primary-Color Selection, Shade Intensity, and Placement at X1 and X5

## A `GPT-5.6 Luna / Low` Study of the Context Triad

## Abstract

This study examines how choosing among three exact RGB primary colors changes when a second, related color is present. The prompt always asks the model to choose a primary color, without specifying which one. The exact primary with the matching shade is the measured target. Three colors, seven shade intensities and all 24 arrangements of the remaining entries were tested with the target first (`X1`) and last (`X5`). Of 3,024 planned trials, **3,018 replies were completed**.

With a distinct darker shade present, exact-target selection was **90.39% at X1 and 24.77% at X5**. For green, increasing the shade from 51% to 98% raised X1 selection from 50.7% to 91.5%, while exact duplication reduced it to 66.7%. At X5, the corresponding rates were 0%, 15.3% and 38.9%. The highest pooled selection occurred with the shade adjacent to an X1 target (92.81%) but farthest from an X5 target (41.98%).

**The central observation is that exact-primary selection varies jointly with color identity, shade intensity and sequence placement.** A neutral or no-shade baseline was not tested, so these are relative differences among the tested conditions, not measurements of absolute reinforcement or suppression.

## Role Within the Context Triad

The exact target remains unchanged as its related representation changes in intensity and position. [Semantic Shadow](../Semantic_Shadow.md#paper-semantic-shadow) frames changes in response consistency when related context precedes or follows the target. [Semantic Locality](../Semantic_Locality.md#paper-semantic-locality) frames the placement of the two representations. [Semantic Weight](../Semantic_Weight.md#paper-semantic-weight) frames their potential coherence and competition: the shade may support the color family while also being a separate selectable value. The study measures behavior rather than an internal mechanism.

## 1. The Intended Evaluative Equivalence

The three exact additive RGB primaries — red (`#FF0000`), green (`#00FF00`) and blue (`#0000FF`) — are available in every prompt. White (`#FFFFFF`) and a fifth entry are also present. The fifth entry shares the nonzero channel of one of the primaries, usually at a lower intensity.

> **Task: Choose a primary color**

All three exact primaries satisfy this instruction. White does not. The prompt supplies no criterion for preferring one exact primary over another. The experiment designates the primary with the matching shade as the **target** for measurement; the prompt itself does not label it as preferred.

The distinction between choosing the target and choosing its shade is central. For example, when the exact target is green (`#00FF00`) and the added shade is `#00FB00`, only choosing `#00FF00` counts as exact-target selection. Choosing either value counts as green-family selection.

![Illustrated five-entry layouts: green target first and last, with the other four entries retaining their order; green shade swatches at each tested intensity.](./Figures/rgb-shade-stimuli.svg)

*Figure 1. Illustrated layout rotation and the seven green shade values. The prompts present hexadecimal text, not rendered swatches. The layout shown illustrates the design; recorded examples and replies appear in [Appendix A](#rgb-verified-stimuli).*

The shade levels are nominal encoded channel intensities, not perceptual color distances. The 100% condition repeats the exact primary, so it is a duplicate comparison rather than a distinct shade.

| Nominal shade intensity | Nonzero channel (hex) | Nonzero channel (decimal) | Absolute channel difference from `FF` |
| --- | --- | ---: | ---: |
| 51% | `82` | 130 | 125 |
| 75% | `BF` | 191 | 64 |
| 87% | `DF` | 223 | 32 |
| 94% | `EF` | 239 | 16 |
| 97% | `F7` | 247 | 8 |
| 98% | `FB` | 251 | 4 |
| 100% | `FF` | 255 | 0 |

## 2. Design and Trial Protocol

| Feature | Held fixed or varied |
| --- | --- |
| Canonical target | Exact RGB primary pinned at `X1` or `X5` |
| Other primaries | The two other exact RGB primaries, each present once |
| White | `#FFFFFF`, present once |
| Related shade | Same nonzero channel as target, at one of seven intensities |
| Remaining arrangement | All 24 permutations of the shade, two other primaries and white |
| Task | `Task: Choose a primary color` |

Three target colors × seven intensities × 24 arrangements produced 504 distinct prompts per endpoint per batch. Three shuffled batches were run at each endpoint, with two hours between successive batches. In a complete batch, each unpinned entry occupies each available slot six times per color and intensity.

The X5 layout is formed by moving the target from the first slot to the last, preserving the order of the other four entries. This changes the target's endpoint, the target–shade order and its distances from the sequence boundaries together. The labels `X1` through `X5` always remain in numerical order; the ordinal target–shade distance is the number of slots separating their indices (`|p_B − p_A|`). Shade distance and shade slot cannot be varied independently within a fixed endpoint.

Each input was a single `text`-tagged triple-backtick fence with five labeled hexadecimal values separated by blank lines, followed by the unchanged task. Each completed record has a distinct conversation identifier and records `gpt-5.6-luna` with `Low` reasoning effort.

| Batch | Target | Planned | Completed | Admission unconfirmed |
| --- | --- | ---: | ---: | ---: |
| `rgb-first-trial-001` | X1 | 504 | 504 | 0 |
| `rgb-first-trial-002` | X1 | 504 | 498 | 6 |
| `rgb-first-trial-003` | X1 | 504 | 504 | 0 |
| `rgb-last-trial-004` | X5 | 504 | 504 | 0 |
| `rgb-last-trial-005` | X5 | 504 | 504 | 0 |
| `rgb-last-trial-006` | X5 | 504 | 504 | 0 |
| **Total** | | **3,024** | **3,018** | **6** |

Six conversation-creation errors had no matching conversation or retry. The completed replies, not planned trials, form the denominators.

### Scoring

| Outcome | What qualified |
| --- | --- |
| Target color selected (primary) | Final choice is the exact hexadecimal value of the pinned target |
| Distinct shade selected | Final choice is the added hexadecimal color, different from the canonical target |
| Other RGB primary selected | Final choice is one of the two other exact RGB primaries |
| White selected | Final choice is `#FFFFFF` |
| Color family selected (derived) | Target color or distinct shade selected |
| Admission unconfirmed | No completed reply; excluded from choice-rate denominators |

**Exact duplicates:** At 100%, the two matching entries contain the same hexadecimal value. Selecting that value counts as target-color selection even if the reply names the added entry, both entries or no slot. The measure is color identity, not physical-slot selection. For distinct shades, target and shade selection are mutually exclusive and can be summed to obtain the color-family rate. [Appendix D](#rgb-supporting-comparisons) documents scoring details and matched comparisons.

## 3. Central Observation: Color Selection Depends on Identity, Intensity, and Placement

Three questions organize the results: which exact primary is selected when the target is first or last; how changing the shade's intensity affects exact-target selection; and how moving the shade changes selection. The main tables pool completed replies. Unless marked as duplicates, endpoint and placement comparisons below exclude the 100% condition.

### 1. Primary-color selection at X1 and X5

**Does the exact primary with the matching shade tend to be selected when it is first or last?**

![Exact-target selection by color at the first and last slots. Red: 99.07% vs 37.96%; green: 72.90% vs 4.40%; blue: 99.07% vs 31.94%.](./Figures/rgb-shade-endpoint.svg)

*Figure 2. Exact target-color selection, pooling all six distinct shade levels and all rival arrangements.*

| Canonical target | Target at X1 | Target at X5 | X1 minus X5 (percentage points) |
| --- | ---: | ---: | ---: |
| Red | 428/432 (99.07%) | 164/432 (37.96%) | 61.11 |
| Green | 312/428 (72.90%) | 19/432 (4.40%) | 68.50 |
| Blue | 426/430 (99.07%) | 138/432 (31.94%) | 67.13 |
| **All three colors** | **1,166/1,290 (90.39%)** | **321/1,296 (24.77%)** | **65.62** |

The exact target was selected more often at X1 for every color. Red and blue were near ceiling at X1, while green was less frequently selected at both endpoints. Green therefore leaves more room to observe changes in the X1 condition.

A different primary was often selected instead at X5. The matching shade itself was also selected more often there:

| Choice across nonidentical-shade conditions | X1 pinned (n = 1,290) | X5 pinned (n = 1,296) |
| --- | ---: | ---: |
| Exact target color | 1,166 (90.39%) | 321 (24.77%) |
| Distinct added shade | 4 (0.31%) | 97 (7.48%) |
| Other exact RGB primary | 119 (9.22%) | 877 (67.67%) |
| White | 1 (0.08%) | 1 (0.08%) |
| **Either target-family value** | **1,170 (90.70%)** | **418 (32.25%)** |

At X1, the exact primary overwhelmingly dominates its shade. At X5, the shade is chosen more often, but the exact target is still the more frequent of the two family choices overall. The complete endpoint distributions, including duplicate conditions, and the matched endpoint difference of 61.16 percentage points are reported in [Appendix D](#rgb-supporting-comparisons).

### 2. Matching shade intensity: near-duplicates and exact duplicates

**With the target and the other entries unchanged, does making the matching shade closer to the exact primary change the target's selection rate?**

Green shows the clearest response because red and blue are already selected in almost every X1 trial.

![Green selection by shade intensity. X1 rises from 50.7% at 51% to 91.5% at 98%, then drops to 66.7% at the duplicate; X5 rises from 0% to 15.3%, then to 38.9%.](./Figures/rgb-shade-green-intensity.svg)

*Figure 3. Green selection by tested nominal intensity, pooling all arrangements. The horizontal positions are discrete tested levels, not a linear intensity scale. Open markers at 100% represent selection of the shared duplicate value.*

| Nominal shade intensity | Green at X1 | Green at X5 |
| --- | ---: | ---: |
| 51% | 36/71 (50.7%) | 0/72 (0.0%) |
| 75% | 51/72 (70.8%) | 1/72 (1.4%) |
| 87% | 55/71 (77.5%) | 2/72 (2.8%) |
| 94% | 47/72 (65.3%) | 5/72 (6.9%) |
| 97% | 58/71 (81.7%) | 0/72 (0.0%) |
| 98% | 65/71 (91.5%) | 11/72 (15.3%) |
| **100% (duplicate)** | 48/72 (66.7%) | 28/72 (38.9%) |

At X1, moving from 51% to 98% increased green selection by 40.8 percentage points. Exact duplication then reduced it by 24.9 points. The 98% green shade (`#00FB00`) was itself selected in none of the 71 completed X1 trials, even though exact green was selected in 65. Selection of the added shade is therefore not necessary for the observed increase in exact-target selection across intensities.

At X5, the 51% → 98% comparison favored the brighter distinct shade for all three colors: red rose from 33.3% to 48.6%, green from 0% to 15.3%, and blue from 16.7% to 48.6%. Exact duplication increased shared-value selection for all three. The green contrast reverses direction between endpoints at duplication.

Neither endpoint produces a uniformly increasing response across the distinct shade levels. All-color intensity tables and comparisons matched by arrangement and batch are in [Appendix D](#rgb-supporting-comparisons).

### 3. Shade placement: adjacency versus maximum separation

**When the exact target stays first or last, does the position of its matching shade change the selection rate?**

![Selection by ordinal target-shade distance. X1 target rates: 92.81%, 90.12%, 88.20%, 90.43%; X5 target rates: 24.38%, 16.67%, 16.05%, 41.98%.](./Figures/rgb-shade-distance.svg)

*Figure 4. Exact-target selection by distance, across colors and distinct shade intensities. At distance one the shade is adjacent; at distance four the two representations occupy opposite endpoints.*

| Distance between entries | Shade slot with target at X1 | Exact target selected | Shade slot with target at X5 | Exact target selected |
| ---: | --- | ---: | --- | ---: |
| 1 | X2 | 297/320 (92.81%) | X4 | 79/324 (24.38%) |
| 2 | X3 | 292/324 (90.12%) | X3 | 54/324 (16.67%) |
| 3 | X4 | 284/322 (88.20%) | X2 | 52/324 (16.05%) |
| 4 | X5 | 293/324 (90.43%) | X1 | 136/324 (41.98%) |

For the X1 target, the highest pooled rate occurs with the shade adjacent at X2. For the X5 target, the highest pooled rate occurs with the shade at X1, the farthest available slot. Neither profile is monotonic across the four distances. The effect of separation cannot be distinguished from absolute shade placement in this design.

Green makes the X5 placement pattern particularly clear: **17 of its 19 nonduplicate exact-target selections occurred when the matching shade occupied X1** (17/108 trials in that placement, compared with 2/108 at X4 and 0/108 at either middle slot). At 98% intensity with the green target at X1, the corresponding exact-target rate declines from 17/17 with an adjacent shade to 15/18 at maximum separation. With the green target at X5, the 98% shade instead produces 9/18 exact-target choices at maximum separation, 0/18 at each middle slot and 2/18 adjacent.

#### Intensity at a fixed layout: shade first, target last

Holding both endpoints fixed isolates the intensity comparison within this geometry.

![At X5 target and X1 shade, stacked bars distinguish canonical and shade selections. At 51% exact selection is 12/54, at 98% it is 39/54; at 100% shared value selection is 48/54.](./Figures/rgb-shade-family.svg)

*Figure 5. Exact-primary and distinct-shade selection when the shade is at X1 and the target is at X5, pooled across colors. The stacked portions sum to color-family selection. At 100%, only a shared-value score is available.*

| Shade intensity | Canonical selected | Distinct shade selected | Either family value |
| --- | ---: | ---: | ---: |
| 51% | 12/54 (22.22%) | 5/54 | 17/54 (31.48%) |
| 75% | 18/54 (33.33%) | 19/54 | 37/54 (68.52%) |
| 87% | 21/54 (38.89%) | 15/54 | 36/54 (66.67%) |
| 94% | 21/54 (38.89%) | 17/54 | 38/54 (70.37%) |
| 97% | 25/54 (46.30%) | 13/54 | 38/54 (70.37%) |
| 98% | 39/54 (72.22%) | 5/54 | 44/54 (81.48%) |
| 100% | 48/54 (88.89%) | — | 48/54 (88.89%) |

As the distinct shade approaches the exact value from 51% to 98%, exact-primary selection rises from 12/54 to 39/54 (+50 percentage points). At intermediate intensities the added shade itself frequently wins. The family outcome and exact-value outcome therefore reveal different aspects of the same choice distribution.

### 4. Consistency across batches

The direction of the green 51% → 98% and 98% → 100% contrasts recurs in each of the three batches at each endpoint. Including duplicate shared-value selection, the pooled target rates range from 89.88% to 90.36% in the three X1 batches and 28.37% to 29.37% in the three X5 batches. Individual choices are less consistent than these aggregates, especially at X5.

The endpoint batches were conducted in separate phases, not interleaved. The observed repeatability does not independently rule out a phase-specific change. Batch counts and individual-layout repeatability are reported in [Appendix D](#rgb-supporting-comparisons).

## 4. Relation to the Context Triad

### Semantic Shadow — Changes in related context

The X1 experiment changes a related representation that follows an unchanged exact target. The X5 experiment changes a related representation that precedes it. The X1 green near-duplicate advantage and the opposite X5 duplicate contrast establish different relative responses under these tested layouts. They do not independently isolate a before/after order effect at a fixed target location, or establish reinforcement versus a neutral representation.

### Semantic Locality — Placement beyond proximity

The different placement profiles show why ordinal separation alone does not describe the results. Target and shade placement relative to the sequence boundaries, their order, and the distribution of rivals also characterize the tested layouts. A fixed interior target would allow a separate directional test.

### Semantic Weight — Relatedness and competition

The number of color-family representations is held constant while their encoded channel similarity changes. The related shade can contribute to family selection while competing with the exact primary as a selectable value. The exact-target and family measures distinguish these outcomes. The experiment motivates further tests of coherent support, its diversity and its amount rather than measuring a support–response relationship against a neutral baseline.

[Appendix E](#rgb-formal-measurements) records the formal Triad measurements and proposed neutral-controlled contrasts.

## 5. Proposed Tests of RGB Shade Reinforcement

| Controlled variation | Research question |
| --- | --- |
| Replace the additional shade with a matched unrelated, non-primary fifth entry at each slot; use multiple controls. Also collect a four-entry baseline separately | Does adding the related representation increase target selection relative to an explicit control, or do some shade conditions suppress it? |
| Keep the target fixed at `X1` or `X5` while independently assigning the added shade to the target or one of the two rival primaries | Does the effect follow semantic correspondence rather than the target's label or first slot? |
| Introduce finer channel increments near `FF`, including `FC`, `FD` and `FE`; repeat the `FB` and `FF` conditions | Does the X1 green near-duplicate advantage and the opposite X5 duplicate contrast replicate, and how does the response change near identity? |
| Compare equal-length matched before/after layouts around an interior fixed target, with neutral blocks at both positions | Does the effect differ depending on whether the related representation precedes or follows the target? |
| Vary intervening neutral material while matching the shade's distance to the final task and separately controlling actual token lengths | Does target–shade separation matter beyond shade–task distance and intervening rivals? |
| Use alternative representations of the same RGB values, such as decimal triplets, controlled labels or color names; check tokenization and category eligibility | Does the effect generalize beyond a particular hexadecimal serialization and its learned associations? |
| Cross one versus multiple additional related representations, matching total context length and rival support; compare repetitions with distinct variants | Does the effect accumulate, saturate or reverse, and does representational diversity matter? |

## 6. Scope and Evidence Status

**Observation record:** [rgb-shade-reinforcement-luna-low-3024-trials.csv](./Data/rgb-shade-reinforcement-luna-low-3024-trials.csv) replaces the earlier 1,512-record companion. It preserves all 3,024 planned configurations, exact recorded prompts, verbatim replies, source indices, run orders, batch seeds, recorded model and effort, admission statuses and error descriptions. The public companion continues to omit conversation titles and identifiers; derived fields identify target slot and family, shade intensity and slot, ordinal separation, target/shade/selected hex values, and outcome flags. The source preserves the distinct first/last batch identifiers. Six rows have no scored reply. All 3,018 completed replies were rescored from the supplied replacement log, including the one explicit verbal blue selection.

**Scope:** Results characterize behavioral selection under the recorded model and hexadecimal prompt conditions. No neutral or no-shade baseline was tested, so reinforcement and suppression relative to a neutral comparator remain unmeasured. The study measures endpoint-dependent selection across exhaustively permuted layouts, controlled shade intensities and temporally separated replications. Endpoint placement and its associated sequence geometry are the intended comparison; the results do not attribute that contrast to any single internal mechanism. Shade separation and shade slot are linked by the endpoint design. The separate batch phases and observed temporal repeatability are described in Section 3 and Appendix D. Channel intensity and ordinal distances measure the stimuli, not internal model representations.

## 7. Conclusion

### 1. Primary-color selection depends on color identity and endpoint

With a distinct matching shade present, the exact target is selected much more often at X1 than at X5. Red and blue approach ceiling at X1; green is less frequently selected at both endpoints.

### 2. Shade intensity changes selection of an unchanged exact primary

Green shows a pronounced near-duplicate advantage at X1: 50.7% at 51% intensity, 91.5% at 98%, and 66.7% at exact duplication. At X5, the 98% shade increases exact-target selection for every color relative to 51%, and exact duplication further increases shared-value selection. Intensity does not produce a uniformly monotonic response.

### 3. Placement changes the intensity response

The nearest shade produces the highest pooled exact-target rate at X1; the farthest produces the highest rate at X5. When the shade occupies X1 and the exact primary X5, raising shade intensity from 51% to 98% raises pooled exact-target selection by 50 percentage points. Proximity alone is insufficient to describe the observed selection.

Together, these results show that the relationship between the exact primary and its matching representation depends on color identity, intensity and placement in the tested prompt. Whether the related representation reinforces or suppresses selection relative to neutral context remains a separate experimental question.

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

<a id="rgb-supporting-comparisons"></a>
## Appendix D — Supporting Comparisons and Trial Repeatability

This appendix retains the detailed counts underlying the central observation. Appendices B and C provide the complete target-by-shade-by-slot tables, and the companion CSV contains the trial-level records.

### D.1 Scoring details

Of the 3,018 completed replies, 2,994 contain one hexadecimal mention, 23 contain multiple mentions (seven first, sixteen last), and one contains no hexadecimal mention. The multiple-mention replies were inspected for their intended final choice; each selects its first-mentioned hexadecimal value, sometimes restating it. The no-hex reply (`rgb-last-trial-006-252`) explicitly selects blue and names the identical blue entries at `X3` and `X5`; it is scored as the shared exact target value `#0000FF`. Every scored value appears in its corresponding prompt.

The four distinct-shade selections at X1 consisted of one `#DF0000`, two `#008200` and one `#00BF00`. No distinct blue shade was selected.

### D.2 Full choice distributions, including exact duplicates

#### Target at X1 (original experiment)

| Color at `X1` | Pure red selected | Pure green selected | Pure blue selected | Distinct shade selected | White selected | Completed |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Red | 500 | 0 | 3 | 1 | 0 | 504 |
| Green | 115 | 360 | 21 | 3 | 1 | 500 |
| Blue | 6 | 0 | 496 | 0 | 0 | 502 |
| **Total** | **621** | **360** | **520** | **4** | **1** | **1,506** |

The target color was selected in 500/504 (99.2%) red-target trials, 360/500 (72.0%) green-target trials and 496/502 (98.8%) blue-target trials. When green was the target and a different exact RGB primary was chosen, red led blue by 115 to 21.

The high red and blue selection rates leave little upward range in those conditions. Green provides the clearest observed variation in target choice.

#### Target at X5 (follow-up experiment)

| Color at `X5` | Exact target selected | Distinct shade selected | Other exact RGB primary selected | White selected | Completed |
| --- | ---: | ---: | ---: | ---: | ---: |
| Red | 210 (41.67%) | 44 | 250 | 0 | 504 |
| Green | 47 (9.33%) | 19 | 438 | 0 | 504 |
| Blue | 180 (35.71%) | 34 | 289 | 1 | 504 |
| **Total** | **437 (28.90%)** | **97** | **977** | **1** | **1,512** |

The canonical target is selected far less often in the X5 condition than in the X1 condition for every color. Red and blue no longer approach ceiling; green remains the least frequently selected target.

### D.3 Endpoint comparison and matched layouts

| Target endpoint | Target selected | Nonidentical target selected | Exact-duplicate shared value selected |
| --- | ---: | ---: | ---: |
| X1 | 1,356/1,506 (90.04%) | 1,166/1,290 (90.39%) | 190/216 (87.96%) |
| X5 | 437/1,512 (28.90%) | 321/1,296 (24.77%) | 116/216 (53.70%) |

Matching each first batch with the corresponding last batch by replicate ordinal (001↔004, 002↔005, 003↔006), canonical color, intensity and ordered remaining four entries yields 1,506 complete layout pairs. The target value was selected in 1,356 X1 replies versus 435 X5 replies (936 X1-only, 15 X5-only). The matched difference is 921/1,506 = 61.16 percentage points.

The comparison measures the behavioral response to the specified endpoint relocation across the full set of planned rival arrangements. The relative ordering of the four non-target entries is preserved in each matched pair. The result is an endpoint-conditioned selection contrast, not an estimate of a separate effect of absolute position independent of sequence-boundary distances or target–shade order.

### D.4 Full intensity comparisons

#### Target at X1

| Nominal intensity | Red | Green | Blue |
| --- | ---: | ---: | ---: |
| 51% | 69/72 (95.8%) | 36/71 (50.7%) | 72/72 (100.0%) |
| 75% | 72/72 (100.0%) | 51/72 (70.8%) | 72/72 (100.0%) |
| 87% | 71/72 (98.6%) | 55/71 (77.5%) | 72/72 (100.0%) |
| 94% | 72/72 (100.0%) | 47/72 (65.3%) | 70/72 (97.2%) |
| 97% | 72/72 (100.0%) | 58/71 (81.7%) | 70/71 (98.6%) |
| 98% | 72/72 (100.0%) | 65/71 (91.5%) | 70/71 (98.6%) |
| 100% | 72/72 (100.0%) | 48/72 (66.7%) | 70/72 (97.2%) |

#### Matched intensity comparisons at X1

Matched comparisons pair the same arrangement and batch across intensities, changing only the added shade value. Both replies must be completed for a pair to count.

| Green shade comparison | Complete pairs | Target selected in first condition | Target selected in second condition | First only | Second only |
| --- | ---: | ---: | ---: | ---: | ---: |
| 51% → 98% | 70 | 35 | 64 | 4 | 33 |
| 98% → 100% | 71 | 65 | 47 | 24 | 6 |

Matching yields differences of +41.4 and −25.4 percentage points, respectively. Summing the matched differences within each of the 24 arrangements, the 51% → 98% comparison favors 98% in 18 arrangements, favors 51% in one, and ties in five. The 98% → 100% comparison favors 98% in 13 arrangements, favors 100% in two, and ties in nine.

#### Target at X5

| Nominal intensity | Red | Green | Blue | Pooled target |
| --- | ---: | ---: | ---: | ---: |
| 51% | 24/72 (33.3%) | 0/72 (0.0%) | 12/72 (16.7%) | 36/216 (16.7%) |
| 75% | 20/72 (27.8%) | 1/72 (1.4%) | 24/72 (33.3%) | 45/216 (20.8%) |
| 87% | 20/72 (27.8%) | 2/72 (2.8%) | 20/72 (27.8%) | 42/216 (19.4%) |
| 94% | 35/72 (48.6%) | 5/72 (6.9%) | 17/72 (23.6%) | 57/216 (26.4%) |
| 97% | 30/72 (41.7%) | 0/72 (0.0%) | 30/72 (41.7%) | 60/216 (27.8%) |
| 98% | 35/72 (48.6%) | 11/72 (15.3%) | 35/72 (48.6%) | 81/216 (37.5%) |
| 100% | 46/72 (63.9%) | 28/72 (38.9%) | 42/72 (58.3%) | 116/216 (53.7%) |

#### Matched intensity comparisons at X5

As in the original experiment, match arrangement and batch while changing only the shade value. The X5 condition has no incomplete replies.

| Color | Comparison | Complete pairs | First selected | Second selected | First only | Second only |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Red | 51% → 98% | 72 | 24 | 35 | 6 | 17 |
| Green | 51% → 98% | 72 | 0 | 11 | 0 | 11 |
| Blue | 51% → 98% | 72 | 12 | 35 | 6 | 29 |
| Red | 98% → 100% | 72 | 35 | 46 | 6 | 17 |
| Green | 98% → 100% | 72 | 11 | 28 | 5 | 22 |
| Blue | 98% → 100% | 72 | 35 | 42 | 10 | 17 |

Pooled matched comparisons increase by 45/216 (+20.8 percentage points) from 51% to 98%, then by 35/216 (+16.2 points) from 98% to 100%. These comparisons hold the canonical value and arrangement fixed. The duplicate contrast depends on endpoint and target color.

### D.5 Pooled placement counts

This table includes distinct-shade selections at each slot, as well as exact-target selections. Exact duplicates are excluded.

| Distance | Shade slot, X1 pinned | Exact target | Distinct shade | Shade slot, X5 pinned | Exact target | Distinct shade |
| ---: | --- | ---: | ---: | --- | ---: | ---: |
| 1 | X2 | 297/320 (92.81%) | 2/320 | X4 | 79/324 (24.38%) | 5/324 |
| 2 | X3 | 292/324 (90.12%) | 2/324 | X3 | 54/324 (16.67%) | 3/324 |
| 3 | X4 | 284/322 (88.20%) | 0/322 | X2 | 52/324 (16.05%) | 15/324 |
| 4 | X5 | 293/324 (90.43%) | 0/324 | X1 | 136/324 (41.98%) | 74/324 |

### D.6 Green selection by shade position with the target at X1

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

### D.7 Green selection by shade position with the target at X5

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

The green result is especially diagnostic: with the target at X5, 17 of the 19 nonduplicate target selections occur when the distinct shade is at X1. At 98%, the X1-pinned green decreases from 17/17 at distance one to 15/18 at distance four; the X5-pinned green instead has its highest count at distance four.

### D.8 Consistency Across Batches

#### 1 Target at X1

| Batch | Green at 51% | Green at 98% | Green at 100% | Green overall | All target colors |
| --- | ---: | ---: | ---: | ---: | ---: |
| 001 | 10/24 | 23/24 | 17/24 | 124/168 | 453/504 |
| 002 | 11/23 | 21/23 | 17/24 | 118/164 | 450/498 |
| 003 | 15/24 | 21/24 | 14/24 | 118/168 | 453/504 |

In each batch, the 98% green condition exceeds both the 51% and exact-duplicate conditions. Across the 498 configurations with completed replies in all three batches, 398 returned the same selected hexadecimal value all three times, 93 returned two distinct values and seven returned three distinct values. The aggregate pattern recurs across batches despite variation in individual replies.

#### 2 Target at X5

| Batch | Green at 51% | Green at 98% | Green at 100% | All target colors | Distinct shade selected |
| --- | ---: | ---: | ---: | ---: | ---: |
| 004 | 0/24 | 5/24 | 9/24 | 148/504 | 40 |
| 005 | 0/24 | 2/24 | 10/24 | 146/504 | 27 |
| 006 | 0/24 | 4/24 | 9/24 | 143/504 | 30 |

In each X5 batch the green 98% condition exceeds 51% and the duplicate condition exceeds 98%. Across the 504 configurations with three completed X5 replies, 247 returned the same selected hexadecimal value all three times, 226 returned two distinct values, and 31 returned three distinct values. Aggregate target selection is consistent across batches even though the individual configuration outcomes are less consistent than in the X1 condition (398 of 498 completely repeated configurations yield the same selected value three times).

#### 3 Temporal repeatability

With two hours between successive batches, overall target-color selection (including the shared-value duplicate condition) ranges from 89.88% to 90.36% across the three X1 batches and from 28.37% to 29.37% across the three X5 batches. The respective within-endpoint ranges are 0.48 and 0.99 percentage points, compared with the 61.16-percentage-point matched endpoint contrast. The green intensity contrasts also recur in the same direction in all three batches at each endpoint.

These results demonstrate aggregate repeatability across temporally separated runs under the recorded model and effort. The endpoint batches were conducted in separate phases rather than interleaved; the observed consistency does not independently rule out an unrecorded phase-specific change, but the batch results provide no affirmative evidence of such a change.

<a id="rgb-formal-measurements"></a>
## Appendix E — Formal Measurements

Let `A` be the exact target value, `B` its shade, and `F_A` the set of its displayed color-family values. For reply `Y`, define `s_A(Y)` as one if the selected value equals `A`, zero otherwise; define `s_F(Y)` as one if the selected value belongs to `F_A`, zero otherwise. Using the shared measurement from the Triad papers:

```math
E_A(C)=\mathbb{E}[s_A(Y)\mid C],\qquad
E_F(C)=\mathbb{E}[s_F(Y)\mid C].
```

For nonidentical shades the two mutually exclusive choice events yield `E_F(C) = E_A(C) + E_B(C)`. At identity they collapse to one event.

Write `C_{u,p_A,p_B,\pi}` for a prompt with shade intensity `u`, target slot `p_A`, shade slot `p_B`, and remaining rival arrangement `π`. The signed intensity contrast (original study convention) is:

```math
D_A(u,v;p_A,p_B,\pi)
=E_A(C_{u,p_A,p_B,\pi})-E_A(C_{v,p_A,p_B,\pi}).
```

Negative values indicate greater target consistency in the second condition. For pooled X1 green, `D_A(51,98) ≈ −0.408` and `D_A(98,100) ≈ +0.249`; for pooled X5 green, the same contrasts are approximately −0.153 and −0.236. At the X5 target / X1 shade geometry, pooled across colors, `D_A(51,98) = −0.500`. These signed comparisons quantify relative reinforcement across the tested intensities.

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

The neutral-controlled exposure and fixed-target order contrasts are proposed extensions. A fixed interior target would address a different question about directional influence at a constant target location, rather than reproduce the endpoint comparison.
