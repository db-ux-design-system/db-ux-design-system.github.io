---
name: product-requirements
description: Create and maintain central product requirements for agents with stable IDs and references from local resource documentation. Use when recording intended product behavior, handling an intentional behavior change, or checking a change against existing requirements.
---

# Central Requirements Documentation
Keep intended product behavior in one authoritative place so agents can align changes without reading the entire requirements collection.

## Core contract

- Write all requirements, indexes, examples, local documentation additions, and agent instructions in English, regardless of the conversation or existing documentation language. Preserve necessary technical identifiers and domain names.
- Requirements describe what the product should do. Local resource documentation explains the implementation. Existing code alone does not establish a product requirement.
- Give each requirement a stable, project-wide unique ID, a short title, and a clear behavioral statement. Organize topics by product capability, independently of implementation files and directories.
- Keep each requirement's definition in exactly one authoritative place. Local documentation links relevant IDs with a short explanation of when they matter; do not duplicate the requirement text. Many areas may implement the same requirement.
- Change requirements only for intentional product behavior changes. Never silently redefine them to match a defect, incidental implementation, or unsupported assumption.
- Do not require automated acceptance tests, test code, status matrices, or exhaustive file mappings. Link useful existing evidence only when it helps the task.

Read [references/format.md](references/format.md) when introducing or restructuring the system for storage, IDs, sources, examples, and links.

## Requirement status and evidence

Use `active` for confirmed applicable product behavior, `proposed` for unconfirmed intent, and `retired` for a rule that no longer applies. Active means binding intent, not implemented or fulfilled. Keep proposals separate and preserve retired IDs with their notices and replacements. Decision status `accepted` does not activate a proposed requirement.

When a distinction is needed, use a plain `Status: <value>` field in the entry. A confirmed collection can declare `Default requirement status: active` once; explicit exceptions override it and unconfirmed proposals stay visibly separate. Existing clearly binding entries need no repeated field. Do not infer status from arbitrary unlabeled content. Preserve existing equivalent terminology and map meanings once rather than changing approval through a cosmetic rename.

For a material explanatory claim, `Observation:` means an actual scoped finding with a source, `Hypothesis:` an unestablished explanation or expected effect, and `Unknown:` missing evidence. These labels do not establish product intent or factual proof. Use them only when uncertainty matters, without confidence percentages, automatic fulfillment badges, or a new review process.

## Introduce or inspect the system

Read existing agent instructions and find established requirements, product decisions, and explicit user requests. Preserve an existing authoritative requirements location and ID convention; do not create a competing system. Without one, use `requirements/README.md` as a small topic index with requirements in topic files beneath it. A small project may start with a single requirements file.

Record only supported intended behavior. An explicit user request or an accepted product specification may authorize a requirement. Code, observations, and tests can help explain behavior but do not by themselves prove product intent. Mark unsupported deductions as proposals or open questions outside the binding requirements. Do not replace a confirmed contract with a conjecture.

An exploration direction or accepted implementation choice is not automatically a binding product requirement. Use a decision record as evidence of product intent only when its authority and scope support that interpretation. Detailed alternatives and historical reasons stay in their record; the requirement keeps the intended behavior.

Link the central entry point from the applicable project instructions. If using shared AGENTS.md, ensure the actual host loads it through native discovery or a minimal host-entry reference. Preserve existing CLAUDE.md and Kiro steering rather than replacing them or duplicating the full policy. Ordinary Markdown paths and IDs work without another installed skill. Preserve local resource documentation.

Codex, Claude Code, and Kiro use the same requirements and workflow. Keep invocation examples in ordinary language and host-specific display metadata optional. Do not require Codex tools or introduce a host-specific update or review process.

## Before and during a change

1. Read the relevant local documentation and its requirement references. If references are missing, search the topic index or terms specific to the task. A missing link does not prove that no requirement exists. Observe any small set of explicitly project-wide rules in the entry point.
2. Read affected requirements and their relevant dependencies only. Align the change during normal development; do not start an extra AI review round.
3. For a bug fix or refactor, preserve requirements that remain correct. For an intentional behavior change authorized by the request, update the affected requirement and local references in the same task.
4. A clear new user request may supersede an older requirement; record the intended new state. If it is unclear whether a conflict is intentional, ask about that specific conflict and continue only with independent work. Do not invent a priority decision.

Follow the project's reading routes. Questions about implementation start with local resource documents; questions about why start with their current-decision summaries and relevant linked records. Routine requirement maintenance need not load the complete history or every capability's reference. Read prior alternatives only when they affect the current question or a constraint being changed.

## Write and maintain requirements

Describe observable behavior and meaningful boundaries precisely. One sentence can be sufficient. Add an edge case or source only when it prevents a real misunderstanding. Avoid vague adjectives, generated lists of code functions, and technical prescriptions without a product reason.

Keep IDs stable through clarification, rewording, and relocation; never reuse an ID for a different meaning. An evolution of the same product rule can retain its ID. If a distinct requirement is replaced or withdrawn, retain a short notice at its old anchor and link its successor when applicable. Old links must not silently acquire a different meaning. Use version history rather than a separate running change log.

Maintain references in affected local documentation. Link requirements that actually matter, rather than adding the full ID list to every directory. Explain the change context, such as item pickup or stack handling. Use the actual target path and stable anchor; the reference shows an example.

## Low-overhead finish

During the same work, check whether the change respects relevant requirements or implements an explicitly requested new state. Leave still-correct statements unchanged and add no review receipts. Report meaningful conflicts or gaps without a mandatory compliance table.

When requirement files change, check affected anchors and references. Before allocating a new ID, search the central collection for collisions. This local check needs no new AI call. Pure questions and unchanged requirements do not need an additional validation loop.

If the project already uses `docs:finish`, all capabilities share that single finish step after a prompt with changes. It checks documentation structure, not requirement fulfillment or the truth of decision rationale. Without an existing finish command, this skill alone installs no npm scripts, hooks, or snapshots. It requires neither a full semantic audit nor a requirement test suite or new automated tests.
