---
name: decision-records
description: Preserve meaningful exploration findings, alternatives, and supported decision rationale for agents and collaborators. Use when exploring competing approaches, recording a consequential product or technical choice, or answering why an existing direction was chosen. Avoid records for routine edits with no material trade-off.
---

# Exploration and Decision Records
Preserve the reasons behind meaningful work without turning every edit or conversation into documentation.

## Choose the reading path

Read existing agent instructions and the owning area's local summary first. Identify the question before opening more context:

Use the applicable host entry, including shared AGENTS.md when present. Preserve existing Claude Code instructions and Kiro steering; the workflow and project records are the same in Codex, Claude Code, and Kiro. Optional display metadata and host invocation syntax must not become core dependencies.

| Question | Read first | Read further only when needed |
| --- | --- | --- |
| What must the product do? | Relevant requirements or their topic index. | Requirements with a real dependency. |
| Where and how is it implemented? | Owning directory and group documentation. | Relevant producers, consumers, and actual resources. |
| Why was this direction chosen? | The local current-decision summary and linked record. | Its alternatives and evidence needed to answer the question. |
| What should we explore next? | Relevant requirements, current constraints, and active exploration summaries. | Prior rejected or superseded approaches that overlap the question. |

For a routine change, do not read all decision history. Follow it only when the task asks why, compares alternatives, or challenges a documented constraint. Stop expanding context when the task, governing requirements, affected relationships, and relevant rationale are sufficiently understood; identify a material gap rather than loading everything.

## One record through exploration and decision

An ADR records a decision and its context, alternatives, and consequences. A useful decision record can start earlier, while no choice has been accepted. Keep exploration findings and the resulting decision in the same record when they concern the same question. Do not maintain a parallel exploration log and ADR with duplicate explanations.

Write in English. Keep small reasons in existing local documentation. Create a separate record only for material alternatives, surprising constraints, evidence that changes direction, or open questions another contributor will need. Capture concise outcomes and supported rationale, not chat transcripts or internal deliberation. No record per prompt, file, or minor edit is required.

Read [references/format.md](references/format.md) when introducing records, changing their structure, or integrating the reading routes into a target project's agent instructions.

## Storage and discovery

Preserve existing decision conventions. Otherwise store a stable `<group>.decision-<topic>.md` beside the owning resource or design area. It stays in the same naming group as related resources. A cross-area decision lives with its responsible area and is linked elsewhere; it need not have an implementation file yet.

The owning local document keeps a compact discovery entry: question, current status or consequence, and link. Distinguish current decisions from active explorations and historical records. Summarize relevance rather than copying the record. Keep superseded history reachable through its successor instead of presenting it as current guidance. Do not create a second global implementation archive or a mandatory all-records reading list.

Make the question, current status, scope, and present conclusion visible near the top. Add only meaningful alternatives, supported observations, reasons, consequences, open questions, and source links. Branch, contributor, or artifact provenance is useful when it distinguishes parallel explorations; include it only when known and relevant.

## Status and source discipline

- `exploring`: alternatives and findings exist; use them for exploration, not as binding guidance.
- `proposed`: a direction is suggested but not accepted; evaluate it without presenting it as established.
- `accepted`: the choice is actually established for its stated scope. Preserve the relevant choice unless an authorized change supersedes it. Identify the user/team decision or clearly delegated authority when relevant. A prototype choice does not establish team-wide agreement.
- `superseded`: follow the successor for current guidance; use this record only when history matters.
- `abandoned`: the direction was discontinued; relevant findings may inform comparisons but establish neither current guidance nor a universal ban.

Store one `Status: <value>` field near the top and show the same value as an inline text badge in the local discovery summary. The record owns the value; update the summary in the same edit when it changes. `Accepted` concerns the choice within its scope, not the truth of every supporting claim or requirement fulfillment. A record may be accepted while a supporting hypothesis remains unresolved.

Separate the basis of material claims with `Observation:` for an actual scoped finding with its source, `Hypothesis:` for an unestablished explanation or expected effect, and `Unknown:` for missing evidence or an answer. Use these only where the distinction matters, not on every sentence. A label does not verify a claim. Do not add confidence percentages, automatic verification badges, or a status on every ordinary document.

Use the project's existing equivalent statuses if present and map their meanings once in the existing instructions or legend. Do not infer human motives, agreement, or historical rationale from final code. A reconstruction must be labeled and supported by available sources; plausibility is not evidence.

If a legacy lifecycle is unknown, record that gap with `Unknown:` instead of assigning acceptance merely to fill the field. Do not reconstruct all history just to add labels.

An accepted decision does not silently override a product requirement. If the task clearly authorizes a behavior change, keep the relevant requirement and current local summary aligned. Otherwise surface the specific conflict instead of rewriting product intent.

## Parallel exploration and collaboration

Different approaches to the same question may use separate scoped records with distinct stable names. Do not force independent contributors to overwrite one shared narrative or claim one branch is required. A later synthesis can link those records and state the actual selected direction and its reasons.

Records become available to another agent only through artifacts that agent can access. Unpushed local work, another branch, and unpublished prototypes are not automatically shared context. When answering a question, cite the actual available record and its scope; do not imply knowledge of unseen work. Publish, merge, or switch branches only when authorized by the task, not as an automatic documentation side effect.

## Maintenance and low-overhead completion

Capture material findings before finishing the work while the working agent still has the evidence. Update an existing relevant record when findings or direction change; leave it unchanged for routine edits that add no decision context. Maintain its local discovery link and affected requirement references in the same task.

Do not install hooks, snapshots, model calls, test code, or a new finish process for records. If the project already uses `docs:finish`, all capabilities share its single end-of-prompt invocation. During normal work verify the relevant question-to-summary-to-record path and supported claims. A structural check cannot prove the truth of a reason or team acceptance.
