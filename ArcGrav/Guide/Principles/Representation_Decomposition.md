<a id="ag-representation-decomposition"></a>
# Representation Decomposition

**Representation decomposition** is the practice of making the relationships inside a compound instruction explicit through lists and grouping. State shared context once in the parent. Give each distinct requirement its own line. Preserve the meaning of the original instruction.

Consider an existing ArcGrav instruction.

```text
Scope:
- Supplied guide pages

Task:
1. Inspect each page for broken links, duplicate headings, and empty sections; then return one report listing every defect by page
```

The instruction contains three independent checks and a reporting step that depends on their results.

```text
Scope:
- Supplied guide pages

Task:
1. Inspect each page for:
  - Broken links
  - Duplicate headings
  - Empty sections
2. Return one report listing every defect by page
```

The placement of *each* and *one* matters. All three checks apply to every page. The report belongs to the task as a whole. Nesting the reporting step under the page inspection could produce a separate report for each page.

---

<a id="ag-semantic-atomicity"></a>
## Semantic Atomicity

**Semantic atomicity** is the criterion for deciding where to split. An element is atomic when it expresses one responsibility at the level of detail the task requires.

Ask whether a reviewer could verify one part while another remains unverified. A page can have working links and still contain duplicate headings. Each check deserves its own line.

Now consider `Compare the draft and the approved version`. The two documents participate in one comparison. Reviewing each document separately would lose the relationship the instruction asks the agent to examine.

**Line length and punctuation are cues. Meaning determines the boundary.** A short instruction can contain several obligations. A long instruction can express one precise relationship.

<a id="ag-recognizing-structure"></a>
## Recognizing Structure

When reviewing existing ArcGrav, inspect the content of each element even when the surrounding indentation and list markers are correct. Look for comma-separated phrases, semicolon-separated clauses, repeated verbs and connecting words such as `and`, `or` and `then`.

| Relationship | Question | Representation |
| --- | --- | --- |
| Membership | Which items share the same action or context? | Unordered children using `-` |
| Sequence | Which action must precede another? | Ordered steps using `1.`, `2.` and so on |
| Precedence | Which criterion wins when preferences conflict? | Priority items beginning with `P0.` |
| Scope | Which items share a condition, exception or target? | Children under the narrowest parent that governs them all |
| Choice | How many alternatives may or must be selected? | An explicit selection rule above the eligible alternatives |

A single instruction can express several of these relationships. Choose the structure separately at each level.

---

<a id="ag-revising-existing-arcgrav"></a>
## Revising Existing ArcGrav

1. Identify the requested outcome and the context that governs it.
2. Locate distinct requirements inside each list item, section value and operation.
3. Extract wording shared by every child. Reuse an existing parent when it already carries that meaning.
4. Preserve the relationship among siblings. Use two spaces for each level of nesting.
5. Read each child together with its ancestors. Check that the combined instruction still says who does what, under which conditions and how often.
6. Compare the revision with the original. Restore any lost qualification and remove any newly implied requirement.

Use `:` for ordinary grouping. When a complete expression ends in a symbolic reference and a colon would obscure which expression owns the children, use [explicit block binding](../Syntax/Block_Binding.md).

<a id="ag-independent-constraints"></a>
### Independent Constraints

A semicolon can separate requirements that hold simultaneously.

```text
Scope:
- Supplied article

Constraint:
- Preserve quoted passages; retain all citations; keep the original heading order

Task:
- Shorten the article
```

Each constraint applies throughout the edit. The existing section supplies the common parent.

```text
Scope:
- Supplied article

Constraint:
- Preserve quoted passages
- Retain all citations
- Keep the original heading order

Task:
- Shorten the article
```

<a id="ag-conditional-scope"></a>
### Conditional Scope

Consider how a rewrite affects the case where a condition is false.

```text
Scope:
- Supplied draft and validation results

Task:
- Leave the draft unchanged and, if validation fails, report the rule identifier and source line for each failure
```

The preservation requirement applies on both success and failure. The two report fields apply to each failure individually.

```text
Scope:
- Supplied draft and validation results

Constraint:
- Leave the draft unchanged

Task:
=> If validation fails:
  => Report each failure with:
    - Rule identifier
    - Source line
```

<a id="ag-selection-and-precedence"></a>
### Selection and Precedence

Several preferences can govern a single decision.

```text
Scope:
- Available routes

Task:
- Choose one route with the fewest transfers, breaking ties by shortest duration and remaining ties by lowest fare
```

Keep the number of selections in the parent. The priority list expresses how to choose.

```text
Scope:
- Available routes

Task:
=> Choose one route using these priorities:
  P0. Fewest transfers
  P1. Shortest duration
  P2. Lowest fare
```

A cheaper route with more transfers still loses. If two routes tie on all three criteria, the original instruction leaves the final choice open. Adding a fourth criterion would change the decision rule.

---

<a id="ag-decomposition-boundary"></a>
## Decomposition Boundary

Stop when another split would change a relationship, duplicate a requirement or expose detail the task does not need.

| Original expression | What must survive |
| --- | --- |
| `Return "Portland, Oregon"` | The comma is part of the exact text. |
| `Accept values between 10 and 20 inclusive` | Both bounds define one interval. |
| `Return exactly one of CSV, JSON or XML` | A grouped list must retain the requirement to choose exactly one format. |
| `Do not publish unless validation passes` | Passing validation removes a restriction. It creates no obligation to publish. |
| `Summarize each chapter` | Each chapter receives its own summary. The routine mechanics of summarization can remain implicit. |

Preserve quoted values, literal source blocks, structural identifiers, paths and code fragments exactly. Keep symbol declarations before their uses and preserve the source of each inline alias.

If the original instruction leaves scope ambiguous, record the ambiguity before choosing a structure. For example, `Check titles and captions in archived pages` may restrict both checks to archived pages or only the caption check. Indentation would commit the author to one reading.

<a id="ag-verifying-representation-decomposition"></a>
## Verifying a Rewrite

Test the original and revised instructions against a case that could expose a change in meaning.

| Test case | Expected behavior |
| --- | --- |
| Two guide pages, one with a broken link and one with an empty section | Inspect both pages for all three defect types. Return one report containing both defects under their respective pages. |
| An article contains a long quotation with a citation | Shorten the surrounding prose while preserving the quotation, the citation and the heading order. |
| A draft passes validation | Leave the draft unchanged. The failure-reporting condition is inactive. |
| A draft has two failures | Preserve the association between each failure, its rule identifier and its source line. |
| Two routes have equal transfers but different durations | Prefer the shorter route even when the longer one costs less. |

A successful rewrite makes each requirement easier to inspect while preserving the original obligations, permissions and choices.

---

<a id="ag-relationship-to-other-principles"></a>
## Relationship to Other Principles

- [Lexical Representation](./Lexical_Representation.md) guides the choice of names and action words.
- [Grammatical Reduction](./Grammatical_Reduction.md) identifies wording that can be omitted without losing meaning.
- [Multi-File Composition](./Multi_File_Composition.md) organizes responsibilities across files.

This principle extends the *Atomic Ideas* guidance in [Listing](../Syntax/Listing.md#ag-rules) to the review of compound instructions. [Grouping](../Syntax/Grouping.md#ag-rules) defines how children bind to their parent. [Context Operation](../Syntax/Context_Operation.md#ag-rules) defines how to express one operation per line.
