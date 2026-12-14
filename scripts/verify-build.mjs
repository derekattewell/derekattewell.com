// Checks a finished build against the visibility rules in BRIEF.md.
// Run through `npm run verify`, which builds WITH drafts and the test
// entries in src/content/fixtures/ into .verify/, so every rule is exercised.
//
//   family    served only at /family/<slug>/, never at /<slug>/, never
//             linked from outside /family/, never in the sitemap
//   unlisted  served at /<slug>/ with noindex, linked from nowhere, never
//             in the sitemap
//   public    served at /<slug>/, in the sitemap
//   photos    a family-only photo (/family/media/) is on /family/ pages only
//   whole     a public trip with family-only photos is also built, whole,
//             at /family/<slug>/, and its public page links there
//
// Exits nonzero on any failure.

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const out = process.argv[2] ?? 'dist';
const includeDrafts = out !== 'dist';
const contentDirs = includeDrafts ? ['src/content/entries', 'src/content/fixtures'] : ['src/content/entries'];

function frontmatter(text) {
	const m = text.match(/^---\n([\s\S]*?)\n---/);
	const fm = {};
	if (!m) return fm;
	for (const line of m[1].split('\n')) {
		const kv = line.match(/^(\w+):\s*(.*)$/);
		if (kv) fm[kv[1]] = kv[2].replace(/^["']|["']$/g, '');
	}
	return fm;
}

function htmlFiles(dir) {
	const files = [];
	for (const name of readdirSync(dir)) {
		const p = join(dir, name);
		if (statSync(p).isDirectory()) files.push(...htmlFiles(p));
		else if (name.endsWith('.html')) files.push(p);
	}
	return files;
}

const entries = contentDirs
	.flatMap((dir) => readdirSync(dir).filter((f) => /\.mdx?$/.test(f)).map((f) => [dir, f]))
	.map(([dir, f]) => {
		const text = readFileSync(join(dir, f), 'utf8');
		const fm = frontmatter(text);
		const familyPhotos = /^\s*-?\s*src: family\//m.test(text);
		return { slug: f.replace(/\.mdx?$/, ''), visibility: fm.visibility || 'public', draft: fm.draft === 'true', familyPhotos };
	})
	.filter((e) => includeDrafts || !e.draft);

const pages = htmlFiles(out).map((p) => ({ path: relative(out, p).split(sep).join('/'), html: readFileSync(p, 'utf8') }));
const sitemap = readFileSync(join(out, 'sitemap.xml'), 'utf8');
const failures = [];
const fail = (msg) => failures.push(msg);
const linksTo = (html, url) => html.includes(`href="${url}"`);

for (const e of entries) {
	const own = `${e.slug}/index.html`;
	const familyOwn = `family/${e.slug}/index.html`;

	if (e.visibility === 'family') {
		if (existsSync(join(out, own))) fail(`family entry "${e.slug}" is built at /${e.slug}/`);
		if (!existsSync(join(out, familyOwn))) fail(`family entry "${e.slug}" is missing from /family/`);
		for (const p of pages) {
			if (!p.path.startsWith('family/') && linksTo(p.html, `/family/${e.slug}/`)) {
				fail(`${p.path} links to family entry "${e.slug}"`);
			}
		}
		if (sitemap.includes(`/${e.slug}/`)) fail(`family entry "${e.slug}" is in the sitemap`);
		continue;
	}

	if (!existsSync(join(out, own))) {
		fail(`${e.visibility} entry "${e.slug}" is not built at /${e.slug}/`);
		continue;
	}
	const page = pages.find((p) => p.path === own);
	if (e.familyPhotos) {
		if (!existsSync(join(out, familyOwn))) fail(`"${e.slug}" has family-only photos but no whole page at /family/${e.slug}/`);
		if (!linksTo(page.html, `/family/${e.slug}/`)) fail(`"${e.slug}" has family-only photos but its page doesn't say where to see them`);
	} else if (existsSync(join(out, familyOwn))) fail(`${e.visibility} entry "${e.slug}" is built under /family/`);

	if (e.visibility === 'unlisted') {
		if (!page.html.includes('name="robots" content="noindex')) fail(`unlisted entry "${e.slug}" has no noindex`);
		for (const p of pages) {
			if (p.path !== own && linksTo(p.html, `/${e.slug}/`)) fail(`${p.path} links to unlisted entry "${e.slug}"`);
		}
		if (sitemap.includes(`/${e.slug}/`)) fail(`unlisted entry "${e.slug}" is in the sitemap`);
	}

	if (e.visibility === 'public') {
		if (page.html.includes('name="robots" content="noindex')) fail(`public entry "${e.slug}" carries noindex`);
		if (!sitemap.includes(`/${e.slug}/`)) fail(`public entry "${e.slug}" is missing from the sitemap`);
	}
}

for (const p of pages) {
	// Family photos are served only under /family/: no other page may show one.
	if (!p.path.startsWith('family/') && p.html.includes('/family/media/')) fail(`${p.path} shows a family-only photo`);
	if (p.path.startsWith('family/') && !p.html.includes('name="robots" content="noindex')) {
		fail(`${p.path} is under /family/ without noindex`);
	}
}
if (/\/family\//.test(sitemap)) fail('the sitemap lists a /family/ URL');

for (const v of ['family', 'unlisted']) {
	if (includeDrafts && !entries.some((e) => e.visibility === v)) fail(`no ${v} entry to check: keep the one in src/content/fixtures/`);
}

const counts = entries.reduce((c, e) => ((c[e.visibility] = (c[e.visibility] ?? 0) + 1), c), {});
console.log(`checked ${entries.length} entries (${Object.entries(counts).map(([k, v]) => `${v} ${k}`).join(', ')}) across ${pages.length} pages in ${out}/`);
if (failures.length) {
	console.error(`\n${failures.length} failure(s):\n  ${failures.join('\n  ')}`);
	process.exit(1);
}
console.log('all visibility rules hold');
