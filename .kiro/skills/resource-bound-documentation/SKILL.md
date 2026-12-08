---
name: resource-bound-documentation
description: Create and maintain resource-bound documentation for agents with local task routes, responsibilities, change implications, and supported decisions. Use to introduce group and directory documents, maintain them alongside resource changes, or audit project documentation.
---

# Resource Bound Documentation
Give subsequent agents the context to find a change location, understand dependencies, and preserve governing contracts. Keep implementation documentation beside its resources.

## Core structure

- Write all documentation, indexes, examples, agent instructions, and additions maintained by this skill in English, regardless of conversation language. Preserve necessary technical identifiers and proper names.
- Group files in the same directory by the name before the first dot: `sword.ts` and `sword.test.ts` belong to `sword`.
- Each group has a sibling `<group>-documentation.md`. Name every group file in backticks and briefly explain its concrete role.
- Directories with multiple files have `<directory>-documentation.md`. Use directory documents elsewhere too for continuous navigation. A group matching its directory shares that document.
- Within an `assets` subtree, local directory documentation is enough. Name every direct recipe or asset and explain it in a sentence; do not generate separate groups for individual assets.
- Each document in this system starts with `# name`, followed immediately by a short description on line 2. Use the group or directory name without the documentation suffix.
- Exclude `node_modules`, `out`, `dist`, dotfiles, dot directories, `package.json`, `tsconfig*.json`, and `vite.config.*`. Documents ending in `-documentation.md` do not create recursive resource groups.
- Directory documents explain their own area and link local groups and direct subdirectories. Target summaries become navigation selection hints. Do not create a central implementation library or copy detailed explanations.

Read [references/format.md](references/format.md) when introducing or restructuring the system for examples, local decisions, and command integration.

## Establish scope and existing conventions

Read the applicable project instructions, including shared `AGENTS.md` and any host-native entry such as `CLAUDE.md` or Kiro steering, and find the project root. Preserve established terminology and unrelated rules while writing documentation in English. Inspect conflicting document names before carefully integrating existing content; do not overwrite an unknown purpose.

Follow the project's task-based reading routes. Implementation tasks start at the owning local document; intended behavior comes from relevant requirements. Questions about why follow a local current-decision or active-exploration summary to the relevant record. Do not open all history or every capability's reference for routine work. Stop expanding context when the task and affected contracts are sufficiently understood.

- **Introduce:** inventory relevant resources, create local documents, connect the entry point, and integrate the finish commands.
- **Maintain:** follow relevant directory navigation, inspect changed resources and contracts, then update affected explanations and incoming references.
- **Audit:** inspect the requested scope and report gaps by path. A read-only audit must not run `docs:index`, because it writes navigation.

## Quality for agents

Write concise working knowledge. Avoid end-user tutorials, marketing, repeated file names without explanation, exhaustive function lists, empty standard sections, and timestamps pretending to prove freshness. A simple helper may need one precise sentence; a central resource needs its important change context.

As relevant, local documentation answers:

- **Location and ownership:** what the group owns and what belongs elsewhere. Make the line-2 summary useful for choosing a navigation branch.
- **File roles:** each file's concrete role in the collaboration. Describe a test through its protected contract and an asset through usage and origin.
- **Relationships:** link relevant producers, consumers, shared formats, and useful existing checks. Naming groups do not limit cross-group dependencies.
- **Change implications:** state concrete triggers and consequences, such as updating the parser and validator when a recipe format changes. Link a suitable existing check when available; do not imply a complete impact list without evidence or create test code merely for documentation.
- **Contracts and reasons:** preserve non-obvious invariants, side effects, failure behavior, and supported trade-offs that a single file cannot reliably explain.

Read the resource, relevant callers, tests, and existing decisions before making claims. Link concrete evidence near important statements, preferring stable paths and named symbols over volatile line numbers. Distinguish observed behavior, governing contracts, and historical rationale. Clearly label material uncertainty. Do not invent historical reasons or fill every entry with empty “reason unknown” statements.

Use existing comments and specialist documents as authoritative detail sources. Do not duplicate API references, function signatures, or ordinary changing defaults that an agent can read at the linked source. Never document secret values or personal data samples.

## Local decisions and ADRs

Keep short reasons in group documentation. For material exploration findings or a consequential choice with meaningful alternatives, use a scoped local decision record. It may start as exploring or proposed and mature into an accepted decision or ADR in the same file. Do not duplicate its explanation in a mandatory separate exploration log and ADR. Preserve existing conventions; the reference gives a name that keeps the resource group.

New records belong with their owning implementation or design area. The owning document keeps a compact link with status, relevance, and the current consequence or open question. Record only meaningful findings, alternatives, supported rationale, consequences, and evidence. Distinguish observation, hypothesis, proposal, and scoped acceptance; do not invent human motives or team agreement. Capture material new findings during the existing work, not after every edit. Routine work opens a record only when it asks why, compares directions, or challenges its constraint.

When a decision is superseded, link its successor and update current contracts and the local discovery summary. Historical rationale must not be presented as current behavior. A prototype direction is not an accepted product requirement, and another branch is not automatically visible to an agent. This workflow needs no second skill installed.

Use a plain decision `Status:` field with `exploring`, `proposed`, `accepted`, `superseded`, or `abandoned`, and show that same value as an inline code badge in its local summary. Evaluate nonaccepted directions; preserve accepted choices within scope; follow successors for current guidance. `Accepted` proves neither its supporting claims nor requirement fulfillment. Keep ordinary resource documents free of automatic verified or up-to-date stamps.

Label material uncertain claims with `Observation:` for actual scoped findings with sources, `Hypothesis:` for unestablished explanations, and `Unknown:` for missing evidence. Do not label every paragraph or add confidence scores. If a target project already uses equivalent lifecycle terms, map meanings once without silently changing authority. No separate decision skill or status-check process is required.

## Connect central requirements

If the project has central requirements, read relevant ones through local references or the topic index. Link applicable stable IDs outside generated navigation with a short explanation of when they matter. Do not copy requirement definitions into resource documents or maintain an exhaustive file-to-requirement map.

Requirements describe intended behavior; resource documentation explains implementation. Change requirements only for an intentional product change, never to excuse a defect. This introduces no mandatory tests or extra AI round. Both areas share one finish step per prompt. This skill remains usable without a requirements system and does not invent product intent from code.

Requirement statuses describe applicability: `active` is confirmed current intent, `proposed` is unconfirmed, and `retired` is historical. These are not implementation or fulfillment measurements, and an accepted decision does not activate a proposed requirement.

## Maintain during changes

Creation, behavior changes, renames, moves, and deletion must keep affected documentation current in the same task. Remove stale file mentions and update old and new locations plus incoming links. Remove obsolete group documents only after preserving still-relevant knowledge. Keep directory documents that still provide navigation.

Start later tasks at the root document and follow only relevant branches. A few task routes outside generated blocks can point to the next responsible local document. Verify actual resources before changing them. Resolve contradictions using implementation, checks, and governing decisions within the authorized scope, without loading every document.

## Low-overhead finish per prompt

- Read only the task route, affected documentation, and relevant contracts; do not audit the entire project for an ordinary change.
- Maintain factual accuracy during the work already needed. If statements remain true, leave them unchanged. Do not add cosmetic edits, timestamps, review receipts, or ADRs merely to prove maintenance.
- Run the local finish once after a prompt with file changes, not after every edit. Questions without changes need no run.
- The finish scripts make no model calls. Do not add a separate AI review round. Keep success output short and errors specific. Repeat only after further changes or correction.
- Use `npm run --silent docs:finish` to combine indexing and checking. Do not also repeat its individual steps. An unchanged repeated error without a safe fix should be reported as a blocker rather than triggering a loop.

The agent knows whether it changed files. Require no start snapshots, extra Git scans, session markers, or lifecycle hooks merely to detect that. The workflow applies to agents following project instructions; the script cannot independently force invocation.

## Integration and completion

Link root documentation from the existing project entry point. Extend the applicable project instructions with the structure, English-language rule, navigation, quality criteria, and maintenance obligation. Prefer one shared AGENTS.md when introducing a policy, and connect only the host-native entry actually needed to load it. Preserve existing Claude Code instructions and Kiro steering; use a minimal import or reference instead of duplicating the full policy. Do not create every host's configuration or assume that installation alone proves instructions are loaded.

Keep the workflow host-neutral: standard skill name/description metadata, ordinary Markdown links, natural-language requests, and local npm commands. OpenAI display metadata is optional; no core step depends on Codex tools, dollar-prefixed invocation, or host-specific hooks. Codex, Claude Code, and Kiro use the same project artifacts and finish step.

Integrate `docs:index`, `docs:check`, and `docs:finish` using the reference, preserving existing npm scripts. Indexing updates only marked navigation and creates no missing explanations or empty placeholders.

After a prompt with changes, run once:

```sh
npm run --silent docs:finish
```

It runs `docs:index` and then `docs:check`. Existing projects without the wrapper may use the same individual sequence. A change task is complete only when checking succeeds. Resolve missing runtime or commands within the authorized introduction scope; otherwise report the concrete blocker.

Also verify usability during the work: follow a relevant task route to the resource, its important consumers, and a suitable existing check if available. Verify key statements against the actual project. During introduction, choose representative tasks; during maintenance, use the actual change. Distinguish structural checks from factual verification and disclose remaining gaps.
