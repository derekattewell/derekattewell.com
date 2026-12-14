import { type CollectionEntry, getCollection } from 'astro:content';

export type Entry = CollectionEntry<'entries'>;
export type Kind = Entry['data']['kind'];
export type JournalEntry = Entry & { data: Extract<Entry['data'], { kind: 'journal' }> };

// Words the site uses for each kind. Placeholders until the design settles
// the names.
export const KIND_LABEL: Record<Kind, string> = {
	project: 'Project',
	series: 'Photography',
	film: 'Film',
	writing: 'Writing',
	journal: 'Journal',
	link: 'Elsewhere',
};

// Top-level paths the site owns. An entry slug may not take one, because
// public entries live at /<slug>/.
const RESERVED = new Set([
	'work', 'journal', 'about', 'family', 'elsewhere', 'contact',
	'photography', 'illustration', 'video', 'projects',
	'404', 'sitemap.xml', 'robots.txt', 'rss.xml', 'media', 'api',
]);

// A branch preview built by Cloudflare (any branch but main). Previews are
// served on a workers.dev address that the /family/ sign-in does not cover,
// so they show drafts but never family entries. `npm run verify` sets
// SHOW_DRAFTS and is exempt, so it still checks the family routes.
const branch = process.env.WORKERS_CI_BRANCH;
export const isPreview = !!branch && branch !== 'main' && process.env.SHOW_DRAFTS !== '1';

const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1' || isPreview;

let cache: Entry[] | undefined;

/** Every entry this build may use, newest first. */
export async function allEntries(): Promise<Entry[]> {
	if (cache) return cache;
	const entries = await getCollection('entries', (e) => showDrafts || !e.data.draft);
	for (const e of entries) {
		if (RESERVED.has(e.id)) {
			throw new Error(`Entry slug "${e.id}" is a reserved path. Rename the file.`);
		}
	}
	cache = entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
	return cache;
}

/** Public entries: the only ones any index, feed or sitemap may list. */
export async function listedEntries(): Promise<Entry[]> {
	return (await allEntries()).filter((e) => e.data.visibility === 'public');
}

/** Public journal entries, newest first: the journal index and the sidebar. */
export async function journalEntries(): Promise<JournalEntry[]> {
	return (await listedEntries()).filter((e): e is JournalEntry => e.data.kind === 'journal');
}

/** Featured public entries: the portfolio. */
export async function featuredEntries(): Promise<Entry[]> {
	return (await listedEntries()).filter((e) => e.data.featured);
}

/** Entries served at /<slug>/: public and unlisted. */
export async function pageEntries(): Promise<Entry[]> {
	return (await allEntries()).filter((e) => e.data.visibility !== 'family');
}

/** Public and unlisted trips with family-only photos (src family/...): their
 *  whole page is also served at /family/<slug>/, behind sign-in. */
export async function familyEditions(): Promise<Entry[]> {
	if (isPreview) return [];
	return (await pageEntries()).filter((e) => e.data.kind === 'journal' && e.data.photos.some((p) => p.src.startsWith('family/')));
}

/** Entries served at /family/<slug>/, behind sign-in. */
export async function familyEntries(): Promise<Entry[]> {
	if (isPreview) return [];
	return (await allEntries()).filter((e) => e.data.visibility === 'family');
}

export function entryUrl(e: Entry): string {
	return e.data.visibility === 'family' ? `/family/${e.id}/` : `/${e.id}/`;
}

export function formatDate(d: Date): string {
	return d.toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
