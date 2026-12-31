<a id="ag-representation-decomposition"></a>
# Representation Decomposition

**Representation decomposition** is the ArcGrav convention for expressing distinct requirements individually and placing shared context in the nearest applicable parent.

- **Decomposition** separates requirements, actions, or operands that need individual treatment.
- **Consolidation** states shared context once, where it applies to every child.

**Express what is shared once. Represent what is distinct individually.**

<a id="ag-purpose"></a>
## Purpose

Use the structure of an instruction to show what the agent should do, which elements participate, and how far each requirement applies.

```text
Scope:
- Supplied guide

Task:
=> Check spelling in:
  - All headings
  - Only modified captions
```

Both children inherit `Check spelling in`. An unchanged heading still receives a spelling check. An unchanged caption falls outside the task.

This convention combines the *Atomic Ideas* rule in [Listing](https://github.com/ArchitecturalGravity/ArchitecturalGravity/blob/main/ArcGrav/Guide/Syntax/Listing.md#ag-rules) with the parent-child relationships defined by [Grouping](https://github.com/ArchitecturalGravity/ArchitecturalGravity/blob/main/ArcGrav/Guide/Syntax/Grouping.md#ag-rules).

---

<a id="ag-linguistic-basis"></a>
## Linguistic Basis

**Coordination** lets several elements share a grammatical role. In the spelling example, headings and captions are both targets of the same operation. Write the operation once in the parent and list the targets as peers.

**Scope** determines which elements a qualifier governs. Place `only modified` on the caption line when it applies to captions alone. If both targets must be restricted to modified content, place that restriction in the parent.

```text
Scope:
- Supplied guide

Task:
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
Scope:
- Supplied page

Task:
=> Inspect the page for:
  - Broken links
  - Duplicate headings
```

One operation can still govern several operands. In a comparison, the documents participate together. State the pairing rule and the criterion in the parent.

---

<a id="ag-recognizing-structure"></a>
## Choosing a Structure

| Authoring decision | ArcGrav convention |
| --- | --- |
| Which context governs the work? | Use a descriptive [section](https://github.com/ArchitecturalGravity/ArchitecturalGravity/blob/main/ArcGrav/Guide/Syntax/Sectioning.md#ag-rules) for each responsibility. |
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
Scope:
- Supplied attendance sheet

Task:
1. Extract participant names AS [Names]
2. Sort [Names] alphabetically AS [SortedNames]
3. Return [SortedNames]
```

The numbers establish sequence. The [aliases](https://github.com/ArchitecturalGravity/ArchitecturalGravity/blob/main/ArcGrav/Guide/Syntax/Inline_Aliasing.md) distinguish the extracted names from the sorted names. Step 3 returns the result of step 2.

---

<a id="ag-shared-qualifier-extraction"></a>
## Shared and Local Scope

Put a requirement in the narrowest parent that governs every intended target. If it applies to only some siblings, give those siblings a parent of their own.

<a id="ag-shared-standard"></a>
### Shared Standard

The draft and baseline use the same schema. The revision has its own.

```text
Scope:
- Supplied document set

[Draft]: draft.json

[Baseline]: baseline.json

[Revision]: revision.json

[Schema]: standard.schema.json

[AlternativeSchema]: revision.schema.json

Task:
=> Validate each document against [Schema] ↳
  - [Draft]
  - [Baseline]
=> Validate [Revision] against [AlternativeSchema]
```

[Explicit block binding](https://github.com/ArchitecturalGravity/ArchitecturalGravity/blob/main/ArcGrav/Guide/Syntax/Block_Binding.md) attaches `[Draft]` and `[Baseline]` to the entire validation operation. `[Schema]` supplies their shared standard. The second operation names `[Revision]` and its own standard inline.

<a id="ag-partial-sharing"></a>
### Nested Scope

```text
Scope:
- Supplied implementation

Task:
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
Scope:
- In-memory document copies

[Draft]: Proposed additions

[Baseline]: Current text

Task:
=> Merge:
  - Source: [Draft]
  - Destination: [Baseline]
```

<a id="ag-pairwise-comparison"></a>
### Pairwise Comparison

For a comparison of every distinct pair, put the pairing rule and the criterion in the parent. Give every document the same role.

```text
Scope:
- Supplied documents

Task:
=> Compare every distinct pair by word count:
  - draft.md
  - baseline.md
  - revision.md
  - proof.md
```

Four documents yield six comparisons. Each document participates in three pairs.

<a id="ag-comparison-against-a-baseline"></a>
### Comparison Against a Baseline

For a common reference point, name the baseline in the parent. List only the documents to compare against it.

```text
Scope:
- Supplied documents

[Baseline]: baseline.md

Task:
=> Compare each document by word count against [Baseline] ↳
  - draft.md
  - revision.md
  - proof.md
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

Keep exact identifiers, quoted values, paths, and literal blocks intact. [Declare symbolic references](https://github.com/ArchitecturalGravity/ArchitecturalGravity/blob/main/ArcGrav/Guide/Syntax/Symbolic_Referencing.md) before use. Bind each `AS [Alias]` to the expression that produces its value.

---

<a id="ag-arcgrav-applications"></a>
## ArcGrav Applications

<a id="ag-membership-and-sequence"></a>
### Membership Within a Sequence

Each page needs three checks. The reader needs one report covering all pages.

```text
Scope:
- Supplied guide pages

Task:
=> Inspect each page for:
  - Broken links
  - Duplicate headings
  - Empty sections
=> After inspecting all pages, return one report listing every defect by page
```

The children identify independent checks. Align the reporting step with the inspection step to keep it outside the scope of `each page`. The words `After inspecting all pages` and `one report` specify timing and quantity.

<a id="ag-independent-constraints"></a>
### Independent Constraints

Give constraints separate entries when each applies throughout the task.

```text
Scope:
- Supplied article

Constraint:
- Preserve quoted passages
- Retain all citations
- Keep the original heading order

Task:
=> Shorten the article
```

The `Constraint` section supplies the shared scope. All three requirements apply even when a passage contains a citation.

<a id="ag-conditional-scope"></a>
### Conditional Scope

The draft must stay unchanged in every case. Only failures require a report.

```text
Scope:
- Supplied draft

[ValidationResults]:
- Validation results for the draft

Constraint:
- Leave the draft unchanged

Task:
=> If [ValidationResults] contains failures:
  => Report each failure in [ValidationResults] ↳
    - Rule identifier
    - Source line
```

The constraint sits outside the condition. Inside the condition, `each` makes one failure the unit of reporting. Its rule identifier and source line belong together.

<a id="ag-selection-and-precedence"></a>
### Selection and Precedence

State how many items to choose in the operation. Rank the criteria beneath it.

```text
Scope:
- Requested origin
- Requested destination

[Routes]:
- Available routes between the two stops

Task:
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
| Which standard governs each target? | The revision satisfies its own schema but fails the shared schema | Validate the revision only against its own schema. |
| How far does a nested qualifier extend? | A rendering function contains redundant logic | Include it in the redundancy check. |
| Which step supplies the result? | The attendance sheet lists Bea before Ada | Return Ada before Bea. |
| Which pairs participate? | Four documents share the same word count | Compare six distinct pairs for an all-pairs task or three for a baseline task, even though all counts match. |
| How many reports are required? | Two pages contain different defects | Check both pages and return one report with defects grouped by page. |
| Which constraints apply together? | A long quotation contains a citation | Keep the quotation, citation, and heading order intact. Shorten the surrounding prose. |
| What applies when the condition is false? | Validation succeeds | Leave the draft unchanged. No failure report is due. |
| Which fields belong together? | Two rules fail on different lines | Pair each rule identifier with its own source line. |
| Which criterion takes precedence? | Two routes tie on transfers and the faster route costs more | Choose the faster route. |

---

<a id="ag-relationship-to-other-principles"></a>
## Relationship to Other Principles

- **Representation Decomposition** determines which elements belong together and which need separate entries.
- **[Lexical Representation](https://github.com/ArchitecturalGravity/ArchitecturalGravity/blob/main/ArcGrav/Guide/Principles/Lexical_Representation.md)** gives participants precise names and uses familiar verbs for conventional procedures.
- **[Grammatical Reduction](https://github.com/ArchitecturalGravity/ArchitecturalGravity/blob/main/ArcGrav/Guide/Principles/Grammatical_Reduction.md)** omits wording when the remaining context supplies its meaning.
- **[Multi-File Composition](https://github.com/ArchitecturalGravity/ArchitecturalGravity/blob/main/ArcGrav/Guide/Principles/Multi_File_Composition.md)** distributes responsibilities across files through explicit references and imports.

The [Context Operation](https://github.com/ArchitecturalGravity/ArchitecturalGravity/blob/main/ArcGrav/Guide/Syntax/Context_Operation.md#ag-rules) and [Grouping](https://github.com/ArchitecturalGravity/ArchitecturalGravity/blob/main/ArcGrav/Guide/Syntax/Grouping.md#ag-rules) guides define how actions bind to their children.

**Express what is shared once. Represent what is distinct individually.**
