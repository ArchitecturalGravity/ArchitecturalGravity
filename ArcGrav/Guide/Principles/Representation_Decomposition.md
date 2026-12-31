<a id="ag-representation-decomposition"></a>
# Representation Decomposition

**Representation decomposition** is the convention for expressing distinct requirements individually and placing shared context in the nearest applicable parent.

- **Decomposition** separates requirements, actions, or operands that need individual treatment.
- **Consolidation** states shared context once, where it applies to every child.

**Express what is shared once. Represent what is distinct individually.**

<a id="ag-purpose"></a>
## Purpose

Use the structure of an instruction to show which requirements apply to which targets. Each example shows one block and assumes the surrounding prompt declares any symbols it uses.

Consider the instruction “Check spelling in all headings and only modified captions.”

```text
=> Check spelling in:
  - All headings
  - Only modified captions
```

Both children inherit `Check spelling in`. An unchanged heading still receives a spelling check. An unchanged caption falls outside the task.

This convention combines the *Atomic Ideas* rule in [Listing](../Syntax/Listing.md#ag-rules) with the parent-child relationships defined by [Grouping](../Syntax/Grouping.md#ag-rules).

---

<a id="ag-linguistic-basis"></a>
## Linguistic Basis

**Coordination** lets several elements share a grammatical role. Headings and captions are both targets, so they share the operation in the parent.

**Scope** determines which elements a qualifier governs. Place `only modified` on the caption line when it applies to captions alone. If both targets must be restricted to modified content, place that restriction in the parent.

```text
=> Check spelling in modified elements only:
  - Headings
  - Captions
```

Here, the restriction applies to both children. An unchanged heading falls outside the task too.

<a id="ag-semantic-atomicity"></a>
## Semantic Atomicity

An element is **semantically atomic** when it expresses one responsibility at the level of detail the task requires.

**Can one check pass while another fails?** A page can have working links and duplicate headings. Give the checks separate entries under the [same inspection step](#ag-membership-and-sequence).

---

<a id="ag-shared-qualifier-extraction"></a>
## Shared and Local Scope

If a requirement applies to only some siblings, group those siblings under their own parent. This keeps the requirement at the [narrowest valid scope](./README.md#ag-place-information-at-the-narrowest-valid-scope).

<a id="ag-shared-standard"></a>
### Shared Standard

```text
=> Validate each document against [Schema] ↳
  - [Draft]
  - [Baseline]
```

The draft and baseline share `[Schema]` as their validation standard. A revision that uses a different schema belongs in a separate block. See [Explicit Block Binding](../Syntax/Block_Binding.md#ag-rules) for `↳`.

<a id="ag-partial-sharing"></a>
### Nested Scope

```text
=> Inspect the implementation for:
  - Naming inconsistencies
  - Redundant logic
  - Missing validation in:
    - Request handlers
    - Import routines
```

The naming and redundancy checks cover the entire implementation. Only the missing validation check is limited to request handlers and import routines. A redundant calculation in a rendering function is in scope.

---

<a id="ag-inline-and-grouped-operands"></a>
## Inline and Grouped Operands

**Identify roles before counting references.** The size guidelines below apply only to simple collections whose members have the same role and need no individual qualification.

| Operands | Authoring convention |
| --- | --- |
| One target and a standard or destination | Use `against` or `into` to express the relationship inline when the roles are clear. |
| Two or more targets with a shared standard or baseline | Name the standard or baseline in the parent and group the targets beneath it. |
| Two or three symbolic references in a simple collection | Keep them inline or group them for readability. |
| Four or more symbolic references in a collection | Group all members as children. |
| A collection that includes literal filenames or other non-symbolic values | Give each member its own entry, including any symbolic references. |

<a id="ag-membership-and-direction"></a>
### Membership and Direction

In `=> List [Draft], [Baseline], [Revision]`, all three references play the same role. Commas or `and` can express membership.

In `=> Merge [Draft] into [Baseline]`, `into` identifies the destination. When the participants need their own lines, label their roles explicitly.

```text
=> Merge:
  - Source: [Draft]
  - Destination: [Baseline]
```

<a id="ag-pairwise-comparison"></a>
### Pairwise Comparison

Put the pairing rule and the criterion in the parent. List all four documents as peers.

```text
=> Compare every distinct pair by word count:
  - [Draft]
  - [Baseline]
  - [Revision]
  - [Proof]
```

Four documents yield six distinct pairs. Each document participates in three comparisons.

<a id="ag-comparison-against-a-baseline"></a>
### Comparison Against a Baseline

Name the baseline in the parent. List only the documents to compare against it.

```text
=> Compare each document by word count against [Baseline] ↳
  - [Draft]
  - [Revision]
  - [Proof]
```

The same four documents yield three comparisons. Every pair includes `[Baseline]`.

---

<a id="ag-decomposition-boundary"></a>
## Decomposition Boundaries

**Give an element its own line when the distinction affects what the agent must do.** Keep a value, relationship, or familiar procedure together when it serves one purpose.

| Unit | Example | What the author specifies |
| --- | --- | --- |
| Exact text | `"Portland, Oregon"` | One value, including the comma |
| Interval | `Between 10 and 20 inclusive` | One range with both endpoints included |
| Procedure | `Summarize each chapter` | One summary per chapter. Specify internal steps only if the task requires them. |

Keep conditions, negation, and permissions with the actions they govern. `Do not publish unless validation passes` makes successful validation a prerequisite. Passing the check alone creates no obligation to publish. `If validation passes, publish` directs publication on success.

If scope is unclear, [state the open question](../Patterns/resolution.md#ag-ambiguity-preservation-preserve-material-ambiguity) before grouping targets. For example, `Should the link check include archived pages?`

---

<a id="ag-arcgrav-applications"></a>
## ArcGrav Applications

<a id="ag-membership-and-sequence"></a>
### Membership Within a Sequence

```text
=> Review the guide:
  1. Inspect each page for:
    - Broken links
    - Duplicate headings
    - Empty sections
  2. Return one report listing every defect by page
```

Each page receives all three checks. Keeping the report outside the per-page inspection produces one report for the whole guide.

<a id="ag-conditional-scope"></a>
### Conditional Scope

```text
=> If validation fails, report each failure with:
  - Rule identifier
  - Source line
```

The condition in the parent governs both fields. Each failure produces one entry. Successful validation requires no failure report.

<a id="ag-selection-and-precedence"></a>
### Selection and Precedence

A selection count applies to the whole set. Put it in the parent and list the eligible choices beneath it.

```text
=> Select exactly one output format:
  - CSV
  - JSON
```

When a reference supplies the choices, the children can instead describe how to rank them. The count still belongs in the parent.

```text
=> Select one route from [Routes] by priority:
  P0. Fewest transfers
  P1. Shortest duration
  P2. Lowest fare
```

Duration breaks ties on transfers. Fare breaks remaining ties. If all three criteria tie, the choice among the tied routes remains open. Specify another criterion when the task requires a unique winner.

---

<a id="ag-verifying-representation-decomposition"></a>
## Checking Scope and Relationships

Read each child with its parent. For a collective operation, read the children together. Compare the original and decomposed instructions on a case where a change in grouping would affect the result.

| Authoring question | Test case | Expected behavior |
| --- | --- | --- |
| Which children inherit the qualifier? | Both a heading and a caption are unchanged | With `Only modified captions` as a child, check the heading alone. With the restriction in the parent, skip both. |
| Which documents share the standard? | The revision uses a different schema | Apply `[Schema]` only to `[Draft]` and `[Baseline]`. |
| How far does a nested qualifier extend? | A rendering function contains redundant logic | Include it in the redundancy check. |
| Which roles must survive a split? | A merge uses separate lines for its operands | Keep `[Draft]` as the source and `[Baseline]` as the destination. |
| Which pairs participate? | Four documents share the same word count | Compare six distinct pairs for an all-pairs task or three for a baseline task, even though all counts match. |
| How many reports are required? | Two pages contain different defects | Check both pages and return one report with defects grouped by page. |
| What does the count govern? | Both CSV and JSON are available | Select exactly one format across the two choices. |
| What applies when the condition is false? | Validation succeeds | No failure report is due. |
| Which fields belong together? | Two rules fail on different lines | Pair each rule identifier with its own source line. |
| Which criterion takes precedence? | Two routes tie on transfers and the faster route costs more | Choose the faster route. |

---

<a id="ag-relationship-to-other-principles"></a>
## Relationship to Other Principles

- **Representation Decomposition** determines which elements belong together and which need separate entries.
- **[Lexical Representation](./Lexical_Representation.md)** gives participants precise names and uses familiar verbs for conventional procedures.
- **[Grammatical Reduction](./Grammatical_Reduction.md)** omits wording when the remaining context supplies its meaning.
- **[Multi-File Composition](./Multi_File_Composition.md)** distributes responsibilities across files through explicit references and imports.
