# Record format and integration
Keep current conclusions discoverable while preserving exploration evidence and decision context beside the owning work.

## Example record

This fictional record might live beside a comparison prototype as `comparison.decision-pinned-reference.md`:

```markdown
# comparison
Explore how people compare several visual variants.

Status: exploring
Scope: comparison prototype, pinned-reference direction
Question: How can users compare variants when more than three are available?
Current conclusion: Try a sequential preview with one pinned reference. This is not an accepted product decision.

## Alternatives and findings

Observation: The four-variant side-by-side prototype required horizontal scrolling. This concerns that prototype, not every possible grid design.
Hypothesis: Sequential preview with a pinned reference could reduce comparison effort.

## Open question

Unknown: Can people reliably compare small visual differences with this interaction?
```

In a real record, link the actual prototype or evidence supporting an observation. Do not manufacture evidence, measurements, or accepted decisions to complete a template. Include a relevant requirement link if one exists. Omit empty sections. Most small records need only a few sentences.

When a decision is established, retain the file and question. Change the status and current conclusion, state the supported reason, meaningful rejected alternatives, consequences, and unresolved limitations. Acceptance does not turn a hypothesis into an observation; keep unresolved claims labeled. Do not require a separate ADR that copies the same content. Architectural choices may use the project's ADR terminology; this format also covers consequential design and product interaction choices.

If different contributors explored separate approaches, keep distinct records such as `comparison.decision-grid.md` and `comparison.decision-pinned-reference.md`. A synthesis may link them and record the selected direction. Preserve source distinctions and do not claim a shared conclusion that was never reached.

## Local discovery

In the owning `comparison-documentation.md`, describe each actual group file and add a compact entry outside generated navigation:

```markdown
## Active exploration

- [Comparing variants](comparison.decision-pinned-reference.md) — `exploring`; consult when changing comparison layout or asking why the pinned-reference direction is being tried.
```

After acceptance, move that entry to a current-decisions section and summarize the consequence. Link history through the applicable record instead of putting every old branch on the routine reading path. For a minor reason that needs no record, one sentence in the local document is sufficient.

The inline code label is the badge; it displays the record's `Status:` value rather than a second independent field. Keep both consistent when the lifecycle changes. Use `exploring` and `proposed` as nonbinding context, `accepted` within its actual scope, `superseded` through its successor, and `abandoned` as historical findings. Do not label every local document or paragraph. No external badge images or verification process is needed.

Records are project resources. If resource-bound documentation is in use, the record above belongs to group `comparison`; the owning group document names the actual file and describes its role. The record's first line and immediate summary also follow the English document convention.

## Questions, sources, and conflicts

A useful answer says what the available record establishes, points to it, and identifies missing evidence. Distinguish a recorded observation from a hypothesis and an accepted choice from a suggested prototype direction. Never reconstruct a contributor's motives solely from implementation.

Requirements remain the source of intended behavior. Code is evidence of current implementation. A decision record explains a scoped choice and its rationale. If they disagree, identify whether this is an intentional change, a defect, a stale document, or an unresolved question. Do not declare one document type universally authoritative for all questions.

Branch and contributor details help distinguish parallel work when they are actually known. Separate branches are compatible with shared knowledge, but the other agent must have access to the relevant files or linked artifacts. Do not automatically publish or merge anything merely to distribute notes.

## Route agents in the target project

Extend the applicable project instructions rather than adding a second instruction hierarchy. A shared AGENTS.md can hold the policy, with a minimal host-native import or reference when required. Preserve existing Claude Code instructions and Kiro steering; verify actual loading during setup and do not copy all rules into three host-specific versions. Use actual project paths and retain unrelated rules. A small route table is enough:

```markdown
## Choose context by question

Start with the task and the local project entry point. Do not load all requirements, documents, or decision history.

| Need | Start with | Expand when |
| --- | --- | --- |
| Intended behavior | Relevant local requirement links or the central requirements topic index. | A requirement has a real dependency. |
| Implementation or change location | Owning directory and group documentation. | A producer, consumer, or contract is affected. |
| Reason or alternative | The owning document's current-decision or active-exploration summary. | The linked record and its evidence are needed to answer why. |
| A new exploration | Relevant requirements, current constraints, and overlapping exploration summaries. | Prior alternatives affect the question being explored. |

Routine work need not read historical decisions unless it changes a relevant constraint. Stop expanding context when the task can be performed or answered with supported claims; report a material gap instead of reading everything.
Keep records in English. Capture material findings and supported decision summaries during normal work. Prototypes and hypotheses are not team acceptance.
Use one decision Status field: exploring, proposed, accepted, superseded, or abandoned. Display its value in the local summary. Acceptance is scoped and does not prove supporting claims or requirement fulfillment.
Use Observation, Hypothesis, and Unknown prefixes only for material evidence distinctions. Proposed or retired requirements do not become active merely because a decision is accepted.
Use the existing shared finish once after file changes; add no extra AI round, test obligation, hook, or snapshot process.
```

The entries route by task; links in the local project documents identify concrete targets. Existing skills can follow these Markdown paths without this skill being installed. No independent enforcement or automatic cross-branch knowledge is implied.
