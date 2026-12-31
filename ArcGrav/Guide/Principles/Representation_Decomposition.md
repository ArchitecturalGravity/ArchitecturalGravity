<a id="ag-representation-decomposition"></a>
# Representation Decomposition

**Representation decomposition** makes the parts of a compound instruction explicit. The rewrite must preserve the original meaning and the relationships among those parts.

- **Decomposition** separates operands, requirements, or actions that need individual treatment.
- **Consolidation** places shared wording in the nearest parent that governs exactly those elements.

**Express what is shared once. Represent what is distinct individually.**

This authoring principle combines the *Atomic Ideas* rule in [Listing](../Syntax/Listing.md#ag-rules) with [Grouping](../Syntax/Grouping.md#ag-rules).

---

<a id="ag-purpose"></a>
## Purpose

- Identify distinct requirements within one instruction
- State shared context once at the narrowest applicable scope
- Distinguish independent values, dependent operations, and competing priorities
- Preserve meaning when restructuring an instruction

**One list item can contain several independently verifiable requirements.**

---

<a id="ag-linguistic-basis"></a>
## Linguistic Basis

**Coordination** lets words, phrases, or clauses share a grammatical role. In `Verify structure, coverage, and semantics`, all three criteria share the verb `Verify`.

```text
Scope:
- Supplied pattern catalogue

[VerifyPattern]:
=> Verify:
  - Structure
  - Coverage
  - Semantics

Task:
=> Apply [VerifyPattern] to each pattern
```

Read each child with its parent. For example, `Verify` and `Coverage` reconstruct `Verify coverage`.

**Scope** determines which elements a qualifier governs. In `Check all headings and only the modified links`, `only the modified` applies to links. Moving that phrase to the parent would also restrict the headings.

```text
Scope:
- Supplied guide

[CheckGuide]:
=> Check:
  - All headings
  - Only the modified links

Task:
=> Run [CheckGuide]
```

Both children inherit `Check`. Each keeps its own qualifier.

---

<a id="ag-semantic-atomicity"></a>
## Semantic Atomicity

An element is **semantically atomic** when it expresses one responsibility at the level of detail the task requires. **One operation can govern several separately listed operands.** The parent specifies how they participate.

In the `Task:` excerpts that follow, the enclosing prompt supplies the symbol declarations.

**Comparison**

Two documents form one pair.

```text
Task:
=> Compare [Draft], [Baseline] by word count
```

With more documents, `by word count` leaves the pairing open. If every distinct pair matters, say so in the parent.

```text
Task:
=> Compare every distinct pair of documents by word count:
  - [Draft]
  - [Baseline]
  - [Revision]
  - [Proof]
```

Four documents yield six distinct pairs. For a comparison against one baseline, keep the baseline in the parent.

```text
Task:
=> Compare each document by word count against [Baseline] ↳
  - [Draft]
  - [Revision]
  - [Proof]
```

The same four documents now yield three comparisons, each against `[Baseline]`. Grouping identifies the participants. The parent defines their relationship. If the original instruction leaves the pairing open, preserve that uncertainty.

**Individual inspection**

```text
Task:
=> Inspect individually:
  - [Draft]
  - [Baseline]
```

Placing `individually` in the parent requires a separate inspection of each document.

---

<a id="ag-shared-qualifier-extraction"></a>
## Shared Qualifier Extraction

**Shared qualifier extraction** moves wording common to several elements into their nearest shared parent. An operation, target, modifier, standard, or condition can be shared.

Three documents share one validation standard, `[Schema]`.

**Original representation**

```text
Task:
=> Validate [Draft] against [Schema]
=> Validate [Baseline] against [Schema]
=> Validate [Revision] against [Schema]
```

**Consolidated representation**

```text
Task:
=> Validate against [Schema] ↳
  - [Draft]
  - [Baseline]
  - [Revision]
```

The parent supplies `Validate` and `against [Schema]`. Each child supplies a document. [Explicit block binding](../Syntax/Block_Binding.md) attaches the documents to the whole operation, keeping `[Schema]` in its role as the standard.

**Reconstruction test** — Read each child with its parent. The second child must recover `Validate [Baseline] against [Schema]`. For a collective operation, read the children together and verify their relationship.

<a id="ag-partial-sharing"></a>
### Partial Sharing and Recursive Decomposition

When only some elements share a qualifier, group those elements under their own parent.

**Original representation**

```text
Scope:
- Supplied implementation

Task:
=> Inspect implementation for naming inconsistencies
=> Inspect implementation for redundant logic
=> Inspect implementation for missing validation in request handlers
=> Inspect implementation for missing validation in import routines
```

**Decomposed representation**

```text
Scope:
- Supplied implementation

Task:
=> Inspect implementation for:
  - Naming inconsistencies
  - Redundant logic
  - Missing validation in:
    - Request handlers
    - Import routines
```

The naming and redundancy checks cover the entire implementation. Only the checks for missing validation are limited to request handlers and import routines. Moving those locations to the outer parent would narrow all four checks.

Repeat within each group as needed. Stop when another level adds no useful distinction or obscures a relationship.

---

<a id="ag-inline-and-grouped-operands"></a>
## Inline and Grouped Operands

**Identify roles before counting references.** Up to three symbolic references may stay inline when they form a simple collection and their roles are clear. Group even two targets if a shared qualifier could be misread.

| Operands under one instruction | Representation |
| --- | --- |
| One target with a clear role | May stay inline, including any standard or destination |
| Two or three symbolic references expressing simple membership | May stay inline or be grouped |
| Multiple targets sharing a standard or baseline | Keep the standard or baseline in the parent and group the targets beneath it |
| Four or more symbolic references in one collection | Group all references as children |
| Other collections of distinct members, including mixed sets | Group all members as children |

**Simple membership**

A comma can replace `and` between members of a simple collection. The grouping rules stay the same. Here, all three documents have the same role.

```text
Task:
=> List [Draft], [Baseline], [Revision]
```

**Shared standard**

The draft and baseline share a schema. The revision uses a different one. In `Validate [Draft], [Baseline] individually against [Schema]`, `individually` specifies separate checks but leaves the scope of `against [Schema]` open. Put the shared standard in the parent.

```text
Task:
=> Validate against [Schema] ↳
  - [Draft]
  - [Baseline]
=> Validate [Revision] against [AlternativeSchema]
```

The first operation groups two targets under one standard. In the second, `against` distinguishes the single target from its standard.

**Multiple instructions**

`Read [Source], validate [Records]` contains two operations. Give each operation its own line.

```text
Task:
=> Read [Source]
=> Validate [Records]
```

Operations run in sequence. Each inherits the context established by earlier operations and governs its own children.

**Directional relationships**

Both forms preserve merge direction.

```text
Task:
=> Merge [Draft] into [Baseline]
```

```text
Task:
=> Merge:
  - Source: [Draft]
  - Destination: [Baseline]
```

`into` identifies the destination inline. The grouped form names both roles. A comma alone loses direction.

---

<a id="ag-recognizing-structure"></a>
## Decomposition Mechanisms

Inspect each list item, section value, and operation for distinct requirements. Commas, semicolons, repeated verbs, and conjunctions can reveal them even in a correctly nested list.

| Mechanism | Original expression | Structural representation | Necessary condition |
| --- | --- | --- | --- |
| Individual verification | `Verify structure, coverage, and semantics` | Criteria beneath the shared operation | Each criterion can be verified independently |
| Pairwise comparison | `Compare every distinct pair of documents by word count` | Documents beneath the shared comparison | The parent preserves both the pairing rule and the criterion |
| Independent constraints | `Preserve headings; retain citations` | Unordered list | Both requirements apply throughout the same scope |
| Dependent operations | `Extract names; sort them; return the sorted names` | Ordered list | Each dependent step receives its prerequisite result |
| Conditional grouping | `If validation fails, report the rule and source line` | Grouped context beneath governing condition | The condition governs both fields |
| Selection | `Return exactly one of CSV, JSON, or XML` | Eligible elements beneath selection criteria | The selection count continues to govern the whole set |
| Precedence | `Prefer fewer transfers, then shorter duration` | Priority list | The second criterion breaks a tie on the first |

A semicolon can separate independent constraints or dependent steps. In `Extract names; sort them`, `them` refers to the extracted names. That dependency calls for an ordered list.

---

<a id="ag-decomposition-boundary"></a>
## Semantic Preservation Boundary

**Stop decomposing when another split would change the meaning or leave a required relationship implicit.**

`Summarize each chapter` names a familiar procedure and its unit of work. Specify individual steps only when the task constrains them. Keep `each` to require a separate summary per chapter.

| Information | Preservation requirement |
| --- | --- |
| Shared and local scope | Keep a qualifier in the parent only if it applies to every child |
| Participant roles | Preserve the source, destination, subject, and standard of an operation |
| Quantification | Keep `each`, `all`, `only`, and `exactly one` attached to the sets they govern |
| Logical relationships | Preserve conjunction, alternatives, negation, exceptions, and conditions |
| Modality | Distinguish requirements, recommendations, and permissions |
| Symbolic identity | Declare symbols before use and keep each `AS [Alias]` bound to its intended source |
| Exact representation | Preserve quoted values, identifiers, paths, code fragments, and literal blocks |

`Do not publish unless validation passes` requires successful validation before publication. `If validation passes, publish` requires publication once validation succeeds. Only the second instruction tells the agent to publish on success.

Keep `"Portland, Oregon"` intact as one textual value. Likewise, `between 10 and 20 inclusive` defines one interval.

Preserve ambiguous scope until the governing context resolves it. In `Check titles and captions in archived pages`, `in archived pages` could restrict both targets or just the captions. Grouping both under `Archived pages:` silently chooses the first reading.

---

<a id="ag-arcgrav-applications"></a>
## ArcGrav Applications

The original instructions are excerpts. The complete examples include scope and symbol declarations.

<a id="ag-membership-and-sequence"></a>
### Membership Within a Sequence

**Original instruction**

```text
=> Inspect each page for broken links, duplicate headings, and empty sections; then return one report listing every defect by page
```

**Decomposed representation**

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

The unordered list lets the three checks run in any order. The report must wait until all pages have been inspected.

Only inspection falls within the scope of `each`. Nesting the reporting step there could produce one report per page.

<a id="ag-independent-constraints"></a>
### Independent Constraints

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

All three constraints apply throughout the rewrite.

<a id="ag-conditional-scope"></a>
### Conditional Scope

**Original instruction**

```text
=> Leave the draft unchanged and, if [ValidationResults] contains failures, report the rule identifier and source line for each failure
```

**Decomposed representation**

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

The draft must stay unchanged whether validation passes or fails. `[ValidationResults]` names the outcome without assuming success. The ` ↳` binds both fields to the reporting operation. The list supplies the field names, and `each` keeps every rule identifier paired with its source line.

<a id="ag-selection-and-precedence"></a>
### Selection and Precedence

**Original instruction**

```text
=> Choose one route from [Routes] with the fewest transfers, breaking ties by shortest duration and remaining ties by lowest fare
```

**Decomposed representation**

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

The parent requires one route. Duration breaks ties on transfers. Fare breaks remaining ties. If all three criteria tie, the choice remains open. Adding another criterion would change the requirement.

---

<a id="ag-verifying-representation-decomposition"></a>
## Evaluation and Limitations

Check **structural correctness** and **semantic equivalence** separately. A correctly indented list can still give a qualifier the wrong scope.

Test both forms on identical inputs. Choose cases that would expose a change in meaning.

| Application | Evaluation case | Expected behavior |
| --- | --- | --- |
| Shared qualification | Only the revision uses a different schema | Group the draft and baseline under their shared schema. Validate the revision against its own schema. |
| Partial sharing | Redundant logic occurs outside request handlers and import routines | The redundancy check still covers the entire implementation. |
| Simple membership | Add a fourth document to three listed inline | Three references may stay inline. Group all four. |
| Mixed membership | Replace one of two symbolic targets with a literal filename | Group both targets and preserve the exact filename. |
| Comparison | Compare the same four documents by word count using both pairing rules | Expect six distinct pairs or three comparisons against one baseline. |
| Membership within a sequence | Two pages contain different defects | Apply all three checks to both pages. Return one report listing every defect by page. |
| Independent constraints | A long quotation contains a citation | Shorten the surrounding prose while preserving the passage, citation, and heading order. |
| Conditional scope | Validation succeeds | Leave the draft unchanged. The failure report does not apply. |
| Conditional scope | Two rules fail on different lines | Each rule identifier remains associated with its own source line. |
| Selection and precedence | Two routes tie on transfers but differ in duration | The route with the shorter duration wins even if the other costs less. |

Preserve meaning first. Once the structure is clear, remove redundant wording. Measure any token savings separately. A shorter instruction that loses a required distinction fails the equivalence test.

---

<a id="ag-relationship-to-other-principles"></a>
## Relationship to Other Principles

- **[Lexical Representation](./Lexical_Representation.md)** gives participants precise names and expresses conventional procedures with familiar verbs.
- **[Grammatical Reduction](./Grammatical_Reduction.md)** removes wording when the remaining context preserves its meaning.
- **Representation Decomposition** separates distinct requirements and places shared wording in their nearest common parent.
- **[Multi-File Composition](./Multi_File_Composition.md)** distributes related responsibilities across files through explicit references and imports.

Use [Sectioning](../Syntax/Sectioning.md#ag-rules) for top-level context and [Context Operation](../Syntax/Context_Operation.md#ag-rules) for actions. Give each `=>` operation its own line without a list marker.

[Listing](../Syntax/Listing.md#ag-rules) distinguishes membership, sequence, and precedence. [Grouping](../Syntax/Grouping.md#ag-rules) binds children to their nearest parent. Use [Explicit Block Binding](../Syntax/Block_Binding.md) when ownership would otherwise be unclear.

**Decomposition principle** — Express what is shared once. Represent what is distinct individually. Preserve the relationships that give the original instruction its meaning.
