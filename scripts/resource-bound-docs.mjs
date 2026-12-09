#!/usr/bin/env node
// Runs the resource-bound documentation checker for the areas that already have
// documentation. A repository-wide run would report every undocumented directory, so the
// areas are listed here; add a new area once it is documented.
//
// The checker treats each area as its own project and reports links into other areas as
// "Link leaves the project". Such links are accepted when they resolve to an existing file
// inside this repository; every other finding fails the run.
//
// Usage: node scripts/resource-bound-docs.mjs <index|check>
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { run } from '../.kiro/skills/resource-bound-documentation/scripts/documentation.mjs';

const areas = [
	'content/templates',
	'content/pages/products-and-services/_templates',
	'template/components/TemplateExample',
];

const repository = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const leaves = /^(.+?): Link leaves the project: (.+)$/;

async function linkInsideRepository(area, error) {
	const match = error.match(leaves);
	if (!match) return false;
	const [, document, href] = match;
	const target = path.resolve(
		area,
		path.dirname(document),
		decodeURIComponent(href.split(/[?#]/)[0]),
	);
	const relative = path.relative(repository, target);
	if (relative.startsWith('..') || path.isAbsolute(relative)) return false;
	try {
		await fs.access(target);
		return true;
	} catch {
		return false;
	}
}

const mode = process.argv[2];
let failed = false;
let documents = 0;
let updated = 0;

for (const relativeArea of areas) {
	const area = path.join(repository, relativeArea);
	const result = await run(mode, area);
	const errors = [];
	for (const error of result.errors) {
		if (!(await linkInsideRepository(area, error))) errors.push(error);
	}
	for (const error of errors) console.error(`${relativeArea}/${error}`);
	if (errors.length) failed = true;
	documents += result.documents;
	updated += result.updated;
}

if (failed) process.exitCode = 1;
else
	console.log(
		`Documentation OK: ${areas.length} areas, ${documents} documents${mode === 'index' ? `, ${updated} navigation sections updated` : ''}.`,
	);
