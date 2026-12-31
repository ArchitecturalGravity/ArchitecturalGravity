<a id="ag-representation-decomposition"></a>
# Representation Decomposition

**Representation decomposition** separates the distinct elements of a compound instruction and consolidates their shared context in the nearest applicable parent. The resulting structure must preserve the meaning of the original instruction.

Two complementary decisions govern the rewrite.

- **Decomposition** identifies which operands, requirements, or actions need individual representation.
- **Consolidation** identifies the wording that applies identically to those elements and can be expressed once.

**Express what is shared once. Represent what is distinct individually.**

This principle applies the *Atomic Ideas* rule in [Listing](../Syntax/Listing.md#ag-rules) in conjunction with [Grouping](../Syntax/Grouping.md#ag-rules).

---

<a id="ag-purpose"></a>
## Purpose

- Identify distinct requirements embedded within a single context element
- Express shared context once at its narrowest applicable scope
- Distinguish independent values from dependent operations and competing priorities
- Preserve the interpretation of an existing instruction when changing its structure

**An element can be syntactically singular and semantically compound.** A single list prefix identifies the start of one item even when the item contains several independently verifiable requirements.

---

<a id="ag-linguistic-basis"></a>
## Linguistic Basis

**Coordination** allows words, phrases, or clauses to share a grammatical role. In `Verify structure, coverage, and semantics`, the verb `Verify` applies to each of the three criteria. Grouping the criteria beneath a common parent preserves that relationship.

```text
Scope:
- Supplied pattern catalogue

[ValidatePatterns]:
=> Verify:
  - Structure
  - Coverage
  - Semantics

Task:
=> Apply [ValidatePatterns] to each pattern
```

Reading `Coverage` with its parent recovers `Verify coverage`. The other two children can be interpreted in the same way.

**Scope** determines how much of the expression a qualification governs. In `Check all headings and only the modified links`, the qualification `only the modified` applies to the links. Moving it to a parent shared by both elements would also restrict the headings.

```text
Scope:
- Supplied guide

[Review]:
=> Check:
  - All headings
  - Only the modified links

Task:
=> Run [Review]
```

Both children inherit `Check`. Each retains its own qualification.

---

<a id="ag-semantic-atomicity"></a>
## Semantic Atomicity

An element is **semantically atomic** when it expresses one responsibility at the level of detail required by the task. **An operation can remain atomic while its operands are represented separately.** The parent instruction governs how those operands participate in the operation.

In the `Task:` excerpts below, all symbolic references are assumed to have been declared in the enclosing prompt.

**Comparison**

With two documents, there is only one pair to compare.

```text
Task:
=> Compare [Draft], [Baseline] by word count
```

With more documents, `by word count` identifies the criterion but leaves the choice of pairs open. When the task requires every distinct pair, state that relationship in the parent.

```text
Task:
=> Compare every distinct pair of documents by word count:
  - [Draft]
  - [Baseline]
  - [Revision]
  - [Proof]
```

The four documents yield six distinct pairs. If the task instead calls for comparison against a common baseline, keep that reference in the parent.

```text
Task:
=> Compare each document by word count against [Baseline] ↳
  - [Draft]
  - [Revision]
  - [Proof]
```

The same four documents now yield three comparisons, each involving `[Baseline]`. Grouping identifies the participants. The parent specifies how they relate. If the original instruction leaves the relationship open, preserve that uncertainty during decomposition.

**Individual inspection**

```text
Task:
=> Inspect individually:
  - [Draft]
  - [Baseline]
```

Both children inherit `Inspect individually`. Keeping `individually` in the parent makes its scope explicit.

---

<a id="ag-shared-qualifier-extraction"></a>
## Shared Qualifier Extraction

**Shared qualifier extraction** identifies wording that applies identically to multiple elements and promotes it to their common parent. The shared expression can include the operation, its target, a modifier, a governing standard, or a condition.

Consider three documents subject to the same validation requirement. The documents and `[Schema]` are already declared.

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

The shared wording occurs on both sides of each target. The parent retains `Validate` and `against [Schema]`. Each child supplies one document to validate against that standard. [Explicit block binding](../Syntax/Block_Binding.md) attaches the targets to the complete operation and keeps `[Schema]` in its role as the standard.

**Reconstruction test** — Read each child with its parent. The second child must recover `Validate [Baseline] against [Schema]`. For a collective operation, read the children together and confirm that they still participate in the same relationship.

<a id="ag-partial-sharing"></a>
### Partial Sharing and Recursive Decomposition

A qualification shared by only some elements belongs to the nearest parent containing just those elements.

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

All four checks share `Inspect implementation for`. Only the last two share `Missing validation in`. Moving the two locations to the outer parent would restrict the naming and redundancy checks as well.

Apply decomposition and consolidation recursively at the agent’s discretion. Stop when another level would add no useful distinction or would make the original relationships harder to recover.

---

<a id="ag-inline-and-grouped-operands"></a>
## Inline and Grouped Operands

**Identify participant roles before counting references.** Up to three symbolic references may appear inline when they form a simple collection and their relationship is clear. Group even a short collection when inline wording obscures which elements a qualification governs.

| Operands under one instruction | Representation |
| --- | --- |
| One target with a clear role | May remain inline, including its relationship to a standard or destination |
| Two or three symbolic references expressing simple membership | May remain inline or be grouped |
| Multiple targets governed by a shared standard or baseline | Retain the standard or baseline in the parent and group the targets as children |
| Four or more symbolic references in one collection | Group the references as children |
| Multiple distinct members of any other kind, including mixed sets | Group the members as children |

**Simple membership**

When `and` expresses simple membership between atomic elements or symbolic references, a comma can carry that meaning. The same grouping rules apply with either separator. All three documents below have the same role.

```text
Task:
=> List [Draft], [Baseline], [Revision]
```

**Shared standard**

Suppose the draft and baseline use the same schema and the revision uses a different one. Avoid `Validate [Draft], [Baseline] individually against [Schema]`. The modifier `individually` describes how to validate the documents but leaves the scope of `against [Schema]` to inference. Put the shared standard in the parent so both targets inherit it.

```text
Task:
=> Validate against [Schema] ↳
  - [Draft]
  - [Baseline]
=> Validate [Revision] against [AlternativeSchema]
```

The first operation groups two targets even though the instruction contains only three references. The second operation has one target and one standard. The word `against` makes both roles clear inline.

**Multiple instructions**

The expression `Read [Source], validate [Records]` contains two operations. Each reference belongs to a different operation, so the inline allowance does not apply.

```text
Task:
=> Read [Source]
=> Validate [Records]
```

Context operations run in sequence. Each operation receives the context established by preceding operations and governs its own children.

**Directional relationships**

Both of the following representations preserve the direction of a merge.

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

The inline form expresses direction with `into`. The grouped form names each role explicitly. A comma alone would lose the source and destination distinction.

---

<a id="ag-recognizing-structure"></a>
## Decomposition Mechanisms

Inspect the contents of each list item, section value, and operation when revising existing ArcGrav. Look for comma-separated values, semicolon-separated clauses, repeated verbs, and conjunctions. An instruction can contain several distinct elements even when its surrounding hierarchy is correct.

| Mechanism | Original expression | Structural representation | Necessary condition |
| --- | --- | --- | --- |
| Individual verification | `Verify structure, coverage, and semantics` | Criteria beneath the shared operation | Each criterion can be verified independently |
| Pairwise comparison | `Compare every distinct pair of documents by word count` | Documents beneath the shared comparison | The parent preserves both the pairing rule and the criterion |
| Independent constraints | `Preserve headings; retain citations` | Unordered list | Both requirements apply throughout the same scope |
| Dependent operations | `Extract names; sort them; return the sorted names` | Ordered list | Each dependent step receives its prerequisite result |
| Conditional grouping | `If validation fails, report the rule and source line` | Grouped context beneath governing condition | The condition governs both fields |
| Selection | `Return exactly one of CSV, JSON, or XML` | Eligible elements beneath selection criteria | The selection count continues to govern the whole set |
| Precedence | `Prefer fewer transfers, then shorter duration` | Priority list | The second criterion breaks a tie on the first |

A semicolon can separate either independent constraints or dependent operations. In `Extract names; sort them`, the pronoun `them` identifies the output of the first operation as the input to the second. Punctuation alone cannot determine the list type.

---

<a id="ag-decomposition-boundary"></a>
## Semantic Preservation Boundary

**The decomposition boundary is reached when separating an expression further changes its interpretation or leaves a required relationship implicit.**

An atomic operation may itself involve a conventional procedure. `Summarize each chapter` specifies the unit of work and the requested transformation. Express the internal steps only when the task places requirements on them.

| Information | Preservation requirement |
| --- | --- |
| Shared and local scope | Retain a qualification on the parent only when it applies to every child |
| Participant roles | Preserve the source, destination, subject, and standard of an operation |
| Quantification | Keep `each`, `all`, `only`, and `exactly one` attached to the sets they govern |
| Logical relationships | Preserve conjunction, alternatives, negation, exceptions, and conditions |
| Modality | Retain the distinction between a requirement, a recommendation, and a permission |
| Symbolic identity | Declare symbols before use and keep each `AS [Alias]` bound to its intended source |
| Exact representation | Preserve quoted values, identifiers, paths, code fragments, and literal blocks |

For example, `Do not publish unless validation passes` establishes a restriction. Rewriting it as `If validation passes, publish` introduces an instruction to publish. The two expressions behave differently on successful validation.

Similarly, the comma in `"Portland, Oregon"` belongs to a single textual value. The two bounds in `between 10 and 20 inclusive` define one interval. Preserve each expression as a unit.

When the original scope is ambiguous, preserve the uncertainty until the governing context resolves it. In `Check titles and captions in archived pages`, the final phrase could qualify both targets or only the captions. Indenting both beneath `Archived pages:` selects one interpretation.

---

<a id="ag-arcgrav-applications"></a>
## ArcGrav Applications

Each original instruction is an excerpt under review. Use the complete examples for authoring. They include the scope and any symbolic declarations.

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

The three defect types form an unordered list because their relative order has no effect on coverage. The second operation explicitly depends on completion of all inspections.

The scope of `each` ends with the first step. Moving the second step inside that scope could produce one report per page.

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

The existing `Constraint:` section supplies the common context. All three requirements apply throughout the same operation.

<a id="ag-conditional-scope"></a>
### Conditional Scope

**Original instruction**

```text
=> Leave the draft unchanged and, if [Results] contains failures, report the rule identifier and source line for each failure
```

**Decomposed representation**

```text
Scope:
- Supplied draft

[Results]:
- Validation results for the draft

Constraint:
- Leave the draft unchanged

Task:
=> If [Results] contains failures:
  => Report the following for each failure in [Results] ↳
    - Rule identifier
    - Source line
```

The constraint applies regardless of the validation outcome. The two fields belong to the same failure. The ` ↳` binds the two fields to the complete reporting operation and preserves `[Results]` as an invoked reference.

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
=> Choose one route from [Routes] using these priorities:
  P0. Fewest transfers
  P1. Shortest duration
  P2. Lowest fare
```

The parent establishes the selection count. The priority list ranks the criteria used to make that selection. If two routes tie on all three criteria, the original instruction leaves the choice between them open. An additional tie-breaking rule would change the contract.

---

<a id="ag-revising-existing-arcgrav"></a>
## Decomposition Guidance

1. **Identify the existing contract.** Establish the operation, participants, governing conditions, and required output
2. **Locate distinct elements.** Examine the content within each line for independent requirements, dependent actions, and alternatives
3. **Extract shared qualifiers.** Place common wording in the narrowest parent that governs all affected children. Keep local qualifications with the children they govern
4. **Select the representation.** Group targets that share a standard or baseline. Apply the inline allowance only to simple collections of up to three symbolic references. Use membership, sequence, or precedence according to the relationship at each level
5. **Preserve binding.** Indent children by two spaces per level. Use `:` for ordinary grouping and ` ↳` when a trailing reference makes ownership ambiguous
6. **Reconstruct the instruction.** Read each element with its governing context and verify that the original relationships remain recoverable

Use [Sectioning](../Syntax/Sectioning.md#ag-rules) for top-level context and [Context Operation](../Syntax/Context_Operation.md#ag-rules) for actions. Under `Task:`, place each `=>` operation on its own line. Keep list markers and operation prefixes on separate lines.

---

<a id="ag-verifying-representation-decomposition"></a>
## Evaluation and Limitations

Evaluate **structural correctness** and **semantic equivalence** independently. A correctly indented list can still assign an instruction to the wrong scope.

Compare the original and decomposed forms on the same inputs. Choose cases where a change in structure would affect the result.

| Application | Evaluation case | Expected behavior |
| --- | --- | --- |
| Shared qualification | Only the revision uses a different schema | Group the draft and baseline under the common schema. Keep the revision under its own schema. |
| Partial sharing | Redundant logic occurs outside the request handlers and import routines | The redundancy check still covers the entire implementation. |
| Simple membership | Add a fourth reference to a list of three documents | Three references may remain inline. With four, group the entire list. |
| Mixed membership | Replace one of two symbolic targets with a literal filename | Group both targets and preserve the exact filename. |
| Comparison | Use the same four documents for pairwise and baseline comparisons by word count | Comparing every distinct pair yields six pairs. Comparing each of the other documents with one designated baseline yields three. |
| Membership within a sequence | Two pages contain different defects | All three checks apply to both pages. One report identifies the defects by page. |
| Independent constraints | A long quotation contains a citation | Shorten the surrounding prose while preserving the passage, citation, and heading order. |
| Conditional scope | Validation succeeds | The draft remains unchanged and the failure report is inapplicable. |
| Conditional scope | Two rules fail on different lines | Each rule identifier remains associated with its own source line. |
| Selection and precedence | Two routes have equal transfers and different durations | The route with the shorter duration takes precedence even if the longer route costs less. |

Preserve meaning and operational relationships first. Make the structure explicit, then remove redundant wording. Treat token efficiency as a consequence of applying those principles. A shorter expression that loses a required distinction fails the equivalence test.

---

<a id="ag-relationship-to-other-principles"></a>
## Relationship to Other Principles

- **[Lexical Representation](./Lexical_Representation.md)** supplies names and familiar operations that can express a responsibility concisely.
- **[Grammatical Reduction](./Grammatical_Reduction.md)** removes wording whose contribution is recoverable from the remaining context.
- **Representation Decomposition** separates distinct requirements and consolidates shared operations and qualifications in their common parent.
- **[Multi-File Composition](./Multi_File_Composition.md)** distributes related responsibilities across files through explicit references and imports.

[Listing](../Syntax/Listing.md#ag-rules) establishes the meaning of the list markers. [Grouping](../Syntax/Grouping.md#ag-rules) establishes parent-child scope. [Context Operation](../Syntax/Context_Operation.md#ag-rules) and [Explicit Block Binding](../Syntax/Block_Binding.md) preserve the ownership of operational context.

**Decomposition principle** — Express what is shared once. Represent what is distinct individually. Preserve the relationships that give the original instruction its meaning.
