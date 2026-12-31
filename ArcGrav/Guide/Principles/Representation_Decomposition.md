<a id="ag-representation-decomposition"></a>
# Representation Decomposition

A single ArcGrav list item can contain several distinct instructions. One operation can apply to several values, each of which may have its own qualifications. The relationships among these elements are often expressed grammatically within the same line.

**Representation decomposition** makes those relationships explicit by retaining the shared context in a parent and representing the distinct elements individually. The parent establishes the scope of the shared context. The list type expresses membership, sequence, or precedence among the children.

The objective is to preserve **the same operative meaning** when changing how an instruction is represented. This principle applies the *Atomic Ideas* rule in [Listing](../Syntax/Listing.md#ag-rules) in conjunction with [Grouping](../Syntax/Grouping.md#ag-rules).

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
- Verify:
  - Structure
  - Coverage
  - Semantics

Task:
- Apply [ValidatePatterns] to each pattern
```

Reading `Coverage` with its parent recovers `Verify coverage`. The other two children can be interpreted in the same way.

**Scope** determines how much of the expression a qualification governs. In `Check all headings and only the modified links`, the qualification `only the modified` applies to the links. Moving it to a parent shared by both elements would also restrict the headings.

```text
Scope:
- Supplied guide

[Review]:
- Check:
  - All headings
  - Only the modified links

Task:
- Run [Review]
```

Both children inherit `Check`. Each retains its own qualification.

---

<a id="ag-semantic-atomicity"></a>
## Semantic Atomicity

An element is **semantically atomic** when it expresses one responsibility at the level of detail required by the task. An operation may require several participants and still be atomic.

**The parent instruction determines whether the operation applies to its children collectively or individually.**

The following instruction fragments assume previously declared symbolic references.

**Collective comparison**

For two operands, replacing `and` with a comma gives a shorter inline expression for the same comparison.

```text
Compare [Draft], [Baseline]
```

For a longer list of operands, place `Compare` in the parent and represent each operand as an unordered child.

```text
Compare:
- [Draft]
- [Baseline]
- [Something]
- [Other]
```

All four references participate in one comparison. If the comparison requires a specific criterion, state it in the parent or the governing context.

**Individual inspection**

When a qualification applies to every member, retain it with the operation in the parent.

```text
Inspect individually:
- [Draft]
- [Baseline]
```

Both children inherit `Inspect individually`. The resulting two inspections can be completed independently. A comparison requires examining the relationship between the documents.

Within a `Task:` section, prefix the operation with `=>` and indent any children by two spaces.

A comma is appropriate only when the roles of the operands remain clear. In `Merge [Draft] into [Baseline]`, `into` identifies the destination. Replacing it with a comma would lose that direction.

An atomic operation may itself involve a conventional procedure. `Summarize each chapter` specifies the unit of work and the requested transformation. The internal steps of summarization need only be expressed when the task places requirements on them.

---

<a id="ag-recognizing-structure"></a>
## Decomposition Mechanisms

When examining an existing ArcGrav instruction, inspect the contents of each list item, section value, and operation. Look for comma-separated values, semicolon-separated clauses, repeated verbs, and conjunctions. An instruction can contain several distinct elements even when its surrounding hierarchy is correct.

| Mechanism | Original expression | Structural representation | Necessary condition |
| --- | --- | --- | --- |
| Shared operation | `Verify structure, coverage, and semantics` | Unordered children beneath `Verify:` | Each criterion can be verified independently |
| Independent constraints | `Preserve headings; retain citations` | Peer items in `Constraint:` | Both requirements apply throughout the same scope |
| Dependent operations | `Extract names; sort them; return the sorted names` | Ordered steps in `Task:` | Each dependent step receives its prerequisite result |
| Conditional grouping | `If validation fails, report the rule and source line` | Report fields beneath the conditional operation | The condition governs both fields |
| Selection | `Return exactly one of CSV, JSON, or XML` | Eligible values beneath `Return exactly one of:` | The selection count continues to govern the whole set |
| Precedence | `Prefer fewer transfers, then shorter duration` | Ranked criteria beginning at `P0.` | The second criterion breaks a tie on the first |

A semicolon can separate either independent constraints or dependent operations. In `Extract names; sort them`, the pronoun `them` identifies the output of the first operation as the input to the second. Punctuation alone cannot determine the list type.

---

<a id="ag-decomposition-boundary"></a>
## Semantic Preservation Boundary

**The decomposition boundary is reached when separating an expression further changes its interpretation or leaves a required relationship implicit.**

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

The same instruction may require more than one list type. The following examples illustrate how the scope of an operation determines the placement of its children.

<a id="ag-membership-and-sequence"></a>
### Membership Within a Sequence

**Original representation**

```text
Scope:
- Supplied guide pages

Task:
1. Inspect each page for broken links, duplicate headings, and empty sections; then return one report listing every defect by page
```

**Decomposed representation**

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

The three defect types form an unordered list because their relative order has no effect on coverage. The reporting operation depends on the completed inspection and occupies the next position in the ordered list.

The scope of `each` ends with the first step. Moving the second step inside that scope could produce one report per page.

<a id="ag-independent-constraints"></a>
### Independent Constraints

**Original representation**

```text
Scope:
- Supplied article

Constraint:
- Preserve quoted passages; retain all citations; keep the original heading order

Task:
=> Shorten the article
```

**Decomposed representation**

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

The existing `Constraint:` section supplies the common context. All three requirements govern the same operation. Introducing an additional parent or prescribing an execution sequence would add no necessary distinction.

<a id="ag-conditional-scope"></a>
### Conditional Scope

**Original representation**

```text
Scope:
- Supplied draft

[Results]:
- Validation results for the draft

Task:
- Leave the draft unchanged and, if [Results] contains failures, report the rule identifier and source line for each failure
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

**Original representation**

```text
Scope:
- Requested origin
- Requested destination

[Routes]:
- Available routes between the two stops

Task:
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
3. **Isolate shared context.** Retain the common expression in the nearest applicable parent and leave local qualifications with their respective children
4. **Select the representation.** Use membership, sequence, or precedence according to the relationship at each level
5. **Preserve binding.** Indent children by two spaces per level. Use `:` for ordinary grouping and ` ↳` when a trailing reference makes ownership ambiguous
6. **Reconstruct the instruction.** Read each element with its governing context and verify that the original relationships remain recoverable

The process can be applied recursively where a child itself contains distinct requirements. Stop when further nesting obscures a relationship, duplicates existing context, or adds detail the task does not require.

---

<a id="ag-verifying-representation-decomposition"></a>
## Evaluation and Limitations

Evaluate **structural correctness** and **semantic equivalence** independently. A correctly indented list can still assign an instruction to the wrong scope.

Compare the original and decomposed forms on the same inputs. Choose cases where a change in structure would affect the result.

| Application | Evaluation case | Expected behavior |
| --- | --- | --- |
| Membership within a sequence | Two pages contain different defects | All three checks apply to both pages. One report identifies the defects by page. |
| Independent constraints | A long quotation contains a citation | Shorten the surrounding prose while preserving the passage, citation, and heading order. |
| Conditional scope | Validation succeeds | The draft remains unchanged and the failure report is inapplicable. |
| Conditional scope | Two rules fail on different lines | Each rule identifier remains associated with its own source line. |
| Selection and precedence | Two routes have equal transfers and different durations | The route with the shorter duration takes precedence even if the longer route costs less. |

Line count alone is an unreliable measure of clarity or token consumption. Retain the smallest structure that makes the required distinctions explicit.

---

<a id="ag-relationship-to-other-principles"></a>
## Relationship to Other Principles

- **[Lexical Representation](./Lexical_Representation.md)** supplies names and familiar operations that can express a responsibility concisely.
- **[Grammatical Reduction](./Grammatical_Reduction.md)** removes wording whose contribution is recoverable from the remaining context.
- **Representation Decomposition** expresses distinct requirements individually while retaining their shared context.
- **[Multi-File Composition](./Multi_File_Composition.md)** distributes related responsibilities across files through explicit references and imports.

[Listing](../Syntax/Listing.md#ag-rules) establishes the meaning of the list markers. [Grouping](../Syntax/Grouping.md#ag-rules) establishes parent-child scope. [Context Operation](../Syntax/Context_Operation.md#ag-rules) and [Explicit Block Binding](../Syntax/Block_Binding.md) preserve the ownership of operational context.

**Decomposition principle** — Represent each distinct requirement at the level where it applies, and preserve the relationships that give the original instruction its meaning.
