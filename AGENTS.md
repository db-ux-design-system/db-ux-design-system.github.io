# Instructions for AI Code Reviews

## Visual Regression Snapshots (Playwright)

Screenshots (Playwright snapshots under `tests/*-snapshots/`) are **automatically managed by the CI pipeline** – PR authors do not need to update them manually.

### How it works

1. The pipeline runs `pnpm run test` (Playwright) against the built site.
2. If snapshots are outdated, the pipeline regenerates them with `pnpm run test:regenerate`.
3. Updated snapshots are auto-committed to the PR branch.
4. If the regenerated snapshots still fail, the pipeline reports the failure.

### Consequence for reviews

- Do **not** flag missing or outdated snapshot files in a PR as a problem – the pipeline handles this.
- If snapshots are not up to date, the pipeline will fail, making the issue visible without manual intervention.

### Local workflow (optional, for documentation only)

Contributors _can_ update snapshots locally if they want fast feedback before pushing:

```sh
pnpm run test:regenerate
```

This is not required – the pipeline covers it.

## Product requirements and decisions

Skills: `product-requirements` and `decision-records` in `.kiro/skills/` (copied from [product-assistant](https://github.com/Tobias-Oberpaul/product-assistant) at `0cee17a`), `resource-bound-documentation` (copied at `8a4cf9a`). No automatic updates.

| Need                       | Start here                                                                |
| -------------------------- | ------------------------------------------------------------------------- |
| Intended platform behavior | [requirements/README.md](requirements/README.md), then the affected topic |
| Why a direction was chosen | The decision summary linked from the topic, e.g. `docs/*.decision-*.md`   |
| Where and how it is built  | The local `<name>-documentation.md` of the area, see below                |

- Write requirements and decision records in English
- Update affected requirements in the same task when behavior changes on purpose. Never adapt them to a defect
- Requirement statuses: `active`, `proposed`, `retired`. Decision statuses: `exploring`, `proposed`, `accepted`, `superseded`, `abandoned`. A proposal is not binding
- Do not read the whole decision history for routine edits

## Resource-bound documentation

Implementation documentation sits beside the resources, following the `resource-bound-documentation` skill: one `<group>-documentation.md` per file group (files sharing the name before the first dot) and one `<directory>-documentation.md` per directory, in English. Line 1 is `# name`, line 2 a short summary used as navigation hint. The block between `resource-bound:index` markers is generated.

Introduced so far only for the Templates areas:

- `content/templates/` (root: [templates-documentation.md](content/templates/templates-documentation.md))
- `template/components/TemplateExample/`
- `content/pages/products-and-services/_templates/`

Directories under `content/pages` that are routed (e.g. `documentation/templates/`, `template-preview/`) cannot hold Markdown documentation, because every Markdown file there becomes a page or navigation entry. They are described in the documentation of the owning area instead (see "Areas outside this folder" in `templates-documentation.md`).

When changing files in these areas, update the affected documents in the same task, then run once per area:

```sh
node .kiro/skills/resource-bound-documentation/scripts/documentation.mjs index <area>
node .kiro/skills/resource-bound-documentation/scripts/documentation.mjs check <area>
```

Until the system covers the whole repository, `check` reports links to other areas as "Link leaves the project"; only these findings are expected. There is no `docs:finish` script yet, because a repository-wide check would fail for all undocumented areas.
