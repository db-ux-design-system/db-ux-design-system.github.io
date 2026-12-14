# Format and integration
Define local implementation documents, useful navigation, decisions, requirement references, and a shared local finish command.

## Documents beside resources

```text
weapons/
  weapons-documentation.md
  sword.ts
  sword.test.ts
  sword-documentation.md
  bow.ts
  bow-documentation.md
  effects/
    effects-documentation.md
    glow.ts
    glow-documentation.md
```

Example `sword-documentation.md`:

```markdown
# sword
Resolve sword attacks and preserve their damage contract.

- `sword.ts` calculates attack reach and damage. Shared calculation keeps the preview and game state consistent.
- `sword.test.ts` checks reach boundaries and prevents duplicate damage per attack.

## Contracts and decisions

One attack may hit a target at most once. This boundary is covered in [sword.test.ts](sword.test.ts). The historical rationale for the current reach formula is unknown.

## Change implications

- When changing reach, inspect the boundary cases in [sword.test.ts](sword.test.ts) and the preview consuming the calculation.
- When changing the hit event, update the [visual consumers](effects/effects-documentation.md).
```

These are hypothetical examples. Copy claims only when supported in the target project, and link its actual preview consumer. A simple resource can use a short explanation; add no empty sections. Write all documents in English.

Example `weapons-documentation.md`:

```markdown
# weapons
Own the attack logic for equippable weapons.

Tasks:

- Change sword damage → [sword logic and boundary checks](sword-documentation.md).
- Change hit feedback → [visual effects](effects/effects-documentation.md).

<!-- resource-bound:index:start -->
## Navigation

- Group [bow](bow-documentation.md) — Calculate arrow flight and bow hits.
- Group [sword](sword-documentation.md) — Resolve sword attacks and preserve their damage contract.
- Directory [effects/](effects/effects-documentation.md) — Render visual hit feedback.
<!-- resource-bound:index:end -->
```

Markers delimit the generated portion. Keep explanations and useful task routes outside it. Subdirectories also link back to their parent. Selection hints come from line 2 of each target document, with relative Markdown links and formatting removed. Only that short selection hint is repeated; detailed explanations stay at their source.

If `weapons.ts` belongs to the `weapons` directory, its file explanation also belongs in `weapons-documentation.md` outside the generated block. One document serves both roles.

The root document normally follows the checkout directory name. If that index is absent, the checker can use an existing index named after a simple `package.json` name consisting of letters, digits, hyphens, or underscores. This allows a repository or checkout to be renamed without losing its stable root document. Existing directory-named indexes take precedence.

## Local decisions

Keep a small reason in the owning group document. For material findings or consequential choices with genuine alternatives, preserve a scoped local decision record. It can start as exploring, become proposed, and mature into an accepted decision or ADR in the same file. A separate duplicate exploration log is not required. Preserve existing conventions. Without one, `sword.decision-single-hit.md` can sit beside `sword.ts`; it remains in the `sword` group and is described and linked there.

Record only relevant decision context:

- **Status and scope:** exploring, proposed, accepted, superseded, or abandoned for a stated area or experiment. Use existing equivalent statuses if present. A hypothesis or prototype choice is not team agreement.
- **Context:** the actual problem or constraint with evidence.
- **Findings and alternatives:** separate observed evidence, hypotheses, proposed direction, and any actual decision. Preserve meaningful rejected options and supported reasons. Label reconstructed rationale rather than inventing history.
- **Consequences:** the governing contract, accepted downsides, and triggers for reconsideration.
- **Sources:** relevant implementation, existing checks, or decision records.

Do not create a record per group, prompt, or edit, and do not introduce a new central archive. Cross-area consumers link the owning area's record. Current documentation keeps a compact discovery entry with question, status, relevance, and link; the detailed record owns the rationale. Open it for why questions, comparisons, or a changing constraint, rather than loading history during every task.

Parallel explorations may have distinct scoped records and a later synthesis linking them. Do not imply that another agent can see unpushed notes or other branches automatically. Publish or merge only when authorized by the task. This adds no check process or AI review round; preserve material findings during the existing work.

The record owns one plain `Status:` field using `exploring`, `proposed`, `accepted`, `superseded`, or `abandoned`; show the same value as an inline code badge in the local discovery link. Keep it consistent in the same edit. Accepted choices apply within their scope, proposals invite evaluation, and superseded history leads to its successor. Acceptance is not factual verification or requirement fulfillment.

Use `Observation:`, `Hypothesis:`, and `Unknown:` only where a material claim's basis needs clarification. An observation needs actual evidence and scope; a hypothesis remains unestablished. Do not generate external badge images, confidence scores, or verified/up-to-date stamps for ordinary resource documents.

## Factual verification

Follow a concrete task from the root to its resource. Check that the change location, important consumers, and a useful existing check are discoverable without reading everything. Verify significant claims at their sources. Use representative tasks during introduction and the actual change during maintenance. Structural checking cannot replace this.

## Assets and exclusions

Inside an `assets` subtree, local directory documents are sufficient. Each lists direct recipes or assets in backticks and explains them in a sentence. Subdirectories keep their own documents and links.

Apply the skill's exclusions at each level. Tests and lockfiles remain ordinary resources. Even an empty included directory keeps a navigation document. Treat symlinks as local resources and do not traverse their targets.

The `-documentation.md` suffix is reserved for these documents and creates no new groups. Orphaned group documents are reported. Start each document with the exact group or directory title on line 1 and a short description on line 2.

## Integrate project commands

The bundled `scripts/documentation.mjs` and `scripts/finish.mjs` require Node.js 18 or later and no external packages. Copy them, for example, to `scripts/resource-bound-docs.mjs` and `scripts/resource-bound-finish.mjs`, then document these resources locally. The installed skill is not required for later project checks.

Extend existing `package.json` without replacing unrelated metadata or scripts:

```json
{
  "scripts": {
    "docs:index": "node scripts/resource-bound-docs.mjs index",
    "docs:check": "node scripts/resource-bound-docs.mjs check",
    "docs:finish": "node scripts/resource-bound-finish.mjs"
  }
}
```

Without `package.json`, create a minimal private file for these requested commands; install no dependencies. Inspect existing commands before integrating them. Do not make `docs:finish` call itself. The project root defaults to the working directory; the checker also accepts an explicit path:

```sh
node /path/to/documentation.mjs check /path/to/project
```

`index` validates expected documents and markers before writing. It creates no missing explanations and updates only local directory navigation. `check` is read-only and reports missing or orphaned documents, incorrect titles, missing summaries or file explanations, outdated navigation, and invalid local inline file links. Canonical file entries starting a paragraph or list item are also checked for deleted resources. Anchors, external URLs, reference-style links, and factual truth are not automatically verified. Fenced examples are ignored. Encode spaces and parentheses in relative link targets.

## Connect product requirements

If central requirements exist, link relevant IDs outside generated navigation. For a document in `src/inventory/`:

```markdown
## Relevant product requirements

- [REQ-INVENTORY-003](../../requirements/inventory.md#req-inventory-003): consider when changing item pickup or stack handling.
```

The central definition owns intended behavior; local documentation owns implementation context. Do not duplicate the requirement or require a new automated test for its ID. Without established requirements, invent neither links nor product rules from code.

## Low-overhead finish

Once at the end of a prompt with file changes:

```sh
npm run --silent docs:finish
```

This runs indexing followed by checking; do not repeat the individual commands. Successful subprocess output is replaced with one short success line. Failure stops the sequence with exit code 1 and a diagnostic limited to twelve lines and 2,000 characters. Each subprocess has a 30-second limit. Run the failing individual command if full diagnostics are needed.

The agent already knows what it changed. No start hook, Git scan, snapshot, or session state is needed. Questions without changes skip the command. No extra AI review runs on success and there is no automatic correction loop. After further changes or correction, check again. Report a repeated unchanged blocker without a safe fix.

Maintain factual accuracy during normal work by reading affected documents and relevant contracts only. Do not rewrite still-correct statements. The scripts call no model; visible agent invocations and outputs may still consume context tokens. Checking still scans the included tree, so runtime depends on project size. Promise no universal cost or time saving.

Project instructions trigger this workflow; no independent lifecycle hook enforces invocation.

## Agent instructions

Extend the applicable project instructions with the skill's structure, English-language rule, shared `docs:finish` step, and question-based routes. Shared AGENTS.md can hold one policy; preserve existing host-native instructions and add only a necessary import or reference so the actual host loads it. Do not copy the full policy into separate Codex, Claude Code, and Kiro variants or create all host configuration files by default.

Intended behavior leads to relevant requirements; implementation leads to local directory/group documents; rationale leads from a local current-decision or exploration summary to its record. Expand only when needed. Use actual project paths and confirm the entry is loaded during setup; installation alone is not evidence. The same local scripts work independently of the host, with no host-specific hooks or model calls. A distribution-repository link does not replace target-project documentation.
