# Format and integration
Define one central source for product behavior and targeted local references without a test obligation.

## Storage in a target project

```text
requirements/
  README.md
  inventory.md
  saving.md
src/
  inventory/
    inventory-documentation.md
    stack.ts
```

This is an example, not a mandatory file list. Preserve existing central storage and IDs. Otherwise, `requirements/README.md` contains topic links and short selection hints, without copying the requirements. A small collection may use one topic file. Do not create empty topics in advance. Write all generated and maintained documents in English.

The entry point may state a few supported rules that apply to every change. Other rules remain in their topic. When resource-bound documentation is used, requirement files are resources too: local group and directory documents explain their roles and link the central definitions rather than maintaining a second requirements list.

## Minimal requirement

In `requirements/inventory.md`:

```markdown
# Inventory
Define intended behavior when picking up and stacking items.

<a id="req-inventory-003"></a>
## REQ-INVENTORY-003 — Stack limit
Status: active
Picking up an item must not exceed any stack's defined capacity. Excess items remain at the pickup location.

Basis: an explicit product decision about full stacks.
```

This states observable behavior and its important boundary without requiring test code or a fixed metadata schema. Include the basis only when supported; link an actual specification or issue when available. Do not copy the fictional decision into a real project's binding requirements.

The optional status line makes applicability explicit. Use `active` for confirmed applicable intent, `proposed` for unconfirmed intent, and `retired` for a rule that no longer applies. A file containing confirmed requirements can instead declare `Default requirement status: active` once and explicitly mark exceptions. Keep unconfirmed proposals visibly separate. Do not add repeated fields merely to decorate existing clearly binding entries. Active is not an implementation or fulfillment status, and an accepted decision does not activate a proposal.

`REQ-INVENTORY-003` is the stable ID; `req-inventory-003` is its explicit anchor. Keep the anchor through title changes. Follow existing ID conventions. Without one, use `REQ-<TOPIC>-<NUMBER>`, check for collisions, and allocate numbers within the topic prefix. Use uppercase IDs and lowercase anchors. File names and line numbers do not identify a requirement.

Give independent product rules independent IDs. Edge cases of one rule can stay in its short entry. Link other requirements only when the dependency matters for changes.

## Unconfirmed and retired rules

Code-derived behavior without supported product intent belongs among clearly labeled proposals or open questions, outside the binding requirements. Such a proposal is not authoritative. Do not change the implementation merely because a proposal was recorded.

For an actually replaced rule, keep a short notice at the old anchor:

```markdown
<a id="req-inventory-003"></a>
## REQ-INVENTORY-003 — Stack limit
Status: retired
Replaced by [REQ-INVENTORY-008](#req-inventory-008). The new product decision changes how excess items are handled.
```

Only use this when the successor exists and the change is intentional. Clarifying the same rule need not allocate a new ID. For withdrawal without replacement, preserve a short explicit notice. Do not introduce daily status upkeep or infer an automatic “fulfilled” status from code.

## Local resource documentation

In `src/inventory/inventory-documentation.md`, outside generated navigation:

```markdown
## Relevant product requirements

- [REQ-INVENTORY-003](../../requirements/inventory.md#req-inventory-003): consider when changing item pickup or stack handling, including callers in other areas.
```

Explain when the link matters, without copying the requirement text. Multiple local documents may link the same ID. The requirement needs no complete list of implementing files. Useful existing evidence may be linked but need not be created.

## Route questions without mixing sources

Start behavior questions from affected requirements. Implementation questions follow local directory/group navigation. Why questions follow the owning document's current-decision or active-exploration summary to its record. Read historical alternatives only when they affect the question or a changing constraint; do not make all decision history part of routine requirement maintenance.

An exploration direction is not an accepted requirement. A scoped implementation decision may provide rationale but does not automatically establish product intent. Keep detailed alternatives in the record and intended behavior in the requirement. Add no duplicate narrative or validation process.

For material evidence distinctions, an `Observation:` needs an actual source and scope, a `Hypothesis:` remains unestablished, and `Unknown:` records a gap. These prefixes label the basis of a claim, not approval of a requirement. Avoid numerical confidence and automatic verified or fulfilled badges.

## Agent instructions

Extend the applicable project instructions using the actual entry path. The following shared AGENTS.md block can be loaded by native discovery or a minimal host-specific import/reference. Preserve existing Claude Code instructions and Kiro steering; do not maintain three copies of the requirements policy:

```markdown
## Product requirements

The authoritative source starts at [requirements/README.md](requirements/README.md).
Read relevant requirements through local documentation links or the topic index before changing behavior.
Maintain requirements and affected local references in the same task when product behavior intentionally changes.
Do not adapt requirements silently to implementation defects or unsupported assumptions.
Write requirements and documentation in English.
No test obligation or extra AI review round arises merely from having requirements.
Leave requirements unchanged when their statements remain correct.
For why questions, follow local decision summaries to relevant records rather than reading all history.
An exploration proposal or prototype choice is not automatically a binding requirement.
Requirement statuses are active, proposed, and retired. A confirmed collection may declare an active default once; explicit exceptions override it. Active does not mean implemented, and accepted decision status does not activate a proposal.
```

Confirm during setup that the host loads the shared entry; a file's presence alone does not establish that. These instructions persist without the skill being loaded, but cannot independently enforce compliance. All hosts use the same Markdown artifacts. Do not add tools, npm packages, hooks, or automated tests just to maintain this collection.
