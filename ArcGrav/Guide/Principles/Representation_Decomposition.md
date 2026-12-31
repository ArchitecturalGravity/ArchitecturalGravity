<a id="ag-representation-decomposition"></a>
# Representation Decomposition

**Representation decomposition** is the ArcGrav convention for expressing distinct requirements individually and placing shared context in the nearest applicable parent.

- **Decomposition** separates requirements, actions, or operands that need individual treatment.
- **Consolidation** states shared context once, where it applies to every child.

**Express what is shared once. Represent what is distinct individually.**

<a id="ag-purpose"></a>
## Purpose

Use the structure of an instruction to show what the agent should do, which elements participate, and how far each requirement applies.

Each example shows one block. Input symbols such as `[Draft]` are declared earlier in the enclosing prompt.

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

**Coordination** lets several elements share a grammatical role. In the spelling example, headings and captions are both targets of the same operation. Write the operation once in the parent and list the targets as peers.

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

**Can one check pass while another fails?** A page can have working links and duplicate headings. Give the checks separate entries.

```text
=> Inspect the page for:
  - Broken links
  - Duplicate headings
```

Both checks share the same action and target. Each child names one defect the agent can identify independently.

---

<a id="ag-recognizing-structure"></a>
## Choosing a Structure

| Authoring decision | ArcGrav convention |
| --- | --- |
| Which context governs the work? | Use a descriptive [section](../Syntax/Sectioning.md#ag-rules) for each responsibility. |
| Which requirements apply independently? | Give each a `-` entry under the shared parent. |
| Which step depends on an earlier result? | Use `1.`, `2.`, and subsequent steps in dependency order. Name the result when a later step needs it. |
| Which criterion wins a conflict? | Start with `P0.` for the strongest criterion. Use `P1.` for the next strongest. |
| Which elements share an action or condition? | Put the action or condition in the parent. Indent its children two spaces. |
| Which actions are separate operations? | Give each `=>` operation its own line and identify its operands. |
| How many items should the agent select? | Put the count in the parent and list the eligible choices beneath it. |

Use one list type for each purpose. Keep `=>` separate from list markers. Align peers and indent each nested level by two spaces.

<a id="ag-dependent-steps"></a>
### Dependent Steps

```text
=> Prepare the attendance list:
  1. Extract participant names AS [Names]
  2. Sort [Names] alphabetically AS [SortedNames]
  3. Return [SortedNames]
```

The parent names the task. The numbers order its steps, and the [aliases](../Syntax/Inline_Aliasing.md) show how the result of one step feeds the next.

---

<a id="ag-shared-qualifier-extraction"></a>
## Shared and Local Scope

Put a requirement in the narrowest parent that governs every intended target. If it applies to only some siblings, give those siblings a parent of their own.

<a id="ag-shared-standard"></a>
### Shared Standard

The draft and baseline share one validation standard. Name it once in the parent.

```text
=> Validate each document against [Schema] ↳
  - [Draft]
  - [Baseline]
```

[Explicit block binding](../Syntax/Block_Binding.md) attaches both documents to the validation operation. `[Schema]` supplies the standard. A revision that uses another schema belongs in a separate block.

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

Use ordinary `:` grouping when ownership is clear. Use ` ↳` when a trailing symbolic reference could appear to own the children.

---

<a id="ag-inline-and-grouped-operands"></a>
## Inline and Grouped Operands

**Identify roles before counting references.** Two document references can name peers, a source and a destination, or a target and a standard.

| Operands | Authoring convention |
| --- | --- |
| One target with a clear relationship to a standard or destination | Name both inline with a word such as `against` or `into`. |
| Two or three symbolic references forming a simple collection | Keep them inline when their roles are clear, or group them for readability. |
| Several targets governed by the same standard or baseline | Name the standard or baseline in the parent and group the targets beneath it. |
| Four or more symbolic references in one collection | Group all members as children. |
| A collection of other distinct values, including a mix of references and literal filenames | Give each member its own child entry. |

The three-reference guideline applies to simple collections. Group even two targets when they share a standard.

<a id="ag-membership-and-direction"></a>
### Membership and Direction

In `=> List [Draft], [Baseline], [Revision]`, all three references have the same role. A comma or `and` can express that membership.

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
## What Belongs Together

**Give an element its own line when the distinction affects what the agent must do.** Keep a value, relationship, or familiar procedure together when it serves one purpose.

| Unit | Example | What the author specifies |
| --- | --- | --- |
| Exact text | `"Portland, Oregon"` | One value, including the comma |
| Interval | `Between 10 and 20 inclusive` | One range with both endpoints included |
| Procedure | `Summarize each chapter` | One summary per chapter. Specify internal steps only if the task requires them. |
| Direction | `Merge [Draft] into [Baseline]` | The source and destination of one operation |
| Standard | `Validate [Draft] against [Schema]` | The document being checked and the standard that governs it |
| Selection | `Select exactly one format` | One choice from the entire set |

Keep conditions, negation, and permissions with the actions they govern. `Do not publish unless validation passes` makes successful validation a prerequisite. `If validation passes, publish` directs publication on success. Choose the wording that expresses the intended authority.

A group also communicates a decision about scope. When scope is uncertain, state the open question explicitly. For example, `Should the link check include archived pages?`

Keep exact identifiers, quoted values, paths, and literal blocks intact. [Declare symbolic references](../Syntax/Symbolic_Referencing.md) before use. Bind each `AS [Alias]` to the expression that produces its value.

---

<a id="ag-arcgrav-applications"></a>
## ArcGrav Applications

<a id="ag-membership-and-sequence"></a>
### Membership Within a Sequence

Group independent checks under the step that performs them.

```text
=> Review the guide:
  1. Inspect each page for:
    - Broken links
    - Duplicate headings
    - Empty sections
  2. Return one report listing every defect by page
```

The three checks belong to step 1 and apply to each page. Step 2 aligns with step 1, so the agent returns one report after inspecting all pages.

<a id="ag-independent-constraints"></a>
### Independent Constraints

When shortening an article, give each independent constraint its own entry.

```text
Constraint:
- Preserve quoted passages
- Retain all citations
- Keep the original heading order
```

All three constraints apply throughout the task. Their order carries no priority.

<a id="ag-conditional-scope"></a>
### Conditional Scope

Place the condition in the parent when it governs every field in a report.

```text
=> If validation fails, report each failure with:
  - Rule identifier
  - Source line
```

The condition governs both fields. For each failure, report the rule identifier together with its source line.

<a id="ag-selection-and-precedence"></a>
### Selection and Precedence

State how many items to choose in the operation. Rank the criteria beneath it.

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

Read each child with its parent. For a collective operation, read the children together. Check the intended behavior with a case where the placement of a qualifier or the choice of list would affect the result.

| Authoring question | Test case | Expected behavior |
| --- | --- | --- |
| Which children inherit the qualifier? | Both a heading and a caption are unchanged | With `Only modified captions` as a child, check the heading alone. With the restriction in the parent, skip both. |
| Which documents share the standard? | The revision uses a different schema | Apply `[Schema]` only to `[Draft]` and `[Baseline]`. |
| How far does a nested qualifier extend? | A rendering function contains redundant logic | Include it in the redundancy check. |
| Which step supplies the result? | Bea precedes Ada in `[Names]` | Return `[SortedNames]` with Ada before Bea. |
| Which pairs participate? | Four documents share the same word count | Compare six distinct pairs for an all-pairs task or three for a baseline task, even though all counts match. |
| How many reports are required? | Two pages contain different defects | Check both pages and return one report with defects grouped by page. |
| Which constraints apply together? | A long quotation contains a citation | Keep the quotation, citation, and heading order intact. Shorten the surrounding prose. |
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

The [Context Operation](../Syntax/Context_Operation.md#ag-rules) and [Grouping](../Syntax/Grouping.md#ag-rules) guides define how actions bind to their children.

**Express what is shared once. Represent what is distinct individually.**
