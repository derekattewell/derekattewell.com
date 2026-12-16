import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One collection for everything published: see BRIEF.md section 5.
// The file name is the slug, and the slug is the URL. Never rename a
// published file.

const visibility = z.enum(['public', 'unlisted', 'family']);

// A media key names a file in R2 (for example "2026-12-japan/0142.jpg").
// The page turns it into a URL through src/lib/media.ts.
// `scripts/photos.mjs` writes these fields from the file itself; `alt` is
// written by hand when Lightroom has none.
const photo = z.object({
	src: z.string(),
	alt: z.string(),
	width: z.number().int().positive().optional(),
	height: z.number().int().positive().optional(),
	title: z.string().optional(),
	caption: z.string().optional(),
	taken: z.coerce.date().optional(),
	camera: z.string().optional(),
	lens: z.string().optional(),
	settings: z.string().optional(),
	keywords: z.array(z.string()).optional(),
});

const common = {
	title: z.string(),
	summary: z.string(),
	// When the work was made or the event happened, not when it was posted.
	date: z.coerce.date(),
	visibility: visibility.default('public'),
	featured: z.boolean().default(false),
	tags: z.array(z.string()).default([]),
	cover: photo.optional(),
	// Drafts are built in development and by `npm run verify`, never in a
	// production build.
	draft: z.boolean().default(false),
};

// A trip told stop by stop (journal entries; see src/components/TripPage.astro).
// A row lays photos side by side at one height, by file name ("IMG_7209.jpg").
const row = z.union([
	z.string(),
	z.array(z.string()).min(1),
	z.object({ photos: z.array(z.string()).min(1), caption: z.string().optional() }),
	// A line of text between photos.
	z.object({ text: z.string() }),
	// Derek's own words between photos, beside his sketch. Only what he wrote
	// or told us, never written for him.
	z.object({ voice: z.string() }),
	// A short silent clip that plays on a loop, full width, like a photo that
	// moves. `video` and `poster` are file names in R2 under the entry's slug,
	// made with scripts/clip.swift (see CLAUDE.md, Video).
	z.object({
		video: z.string(),
		poster: z.string().optional(),
		alt: z.string(),
		caption: z.string().optional(),
		width: z.number().int().positive().default(1920),
		height: z.number().int().positive().default(1080),
	}),
]);
// A close-in map of shaded relief, lakes and trails (scripts/hike.py): its
// box, [west, south, east, north], and the names on it. A name is one
// OpenStreetMap has in the box, or one placed by hand: a town, or where we
// stayed (`home`, on a family page only).
const closeMap = {
	box: z.tuple([z.number(), z.number(), z.number(), z.number()]),
	labels: z
		.array(
			z.union([
				z.string(),
				z.object({
					name: z.string(),
					kind: z.enum(['lake', 'falls', 'glacier', 'area', 'peak', 'pass', 'view', 'camp', 'town', 'home']),
					at: z.tuple([z.number(), z.number()]),
				}),
			]),
		)
		.default([]),
};

// Coordinates on a public map are town-level, written by hand. Never photo GPS.
const stop = z.object({
	place: z.string(),
	lat: z.number().min(-90).max(90),
	lon: z.number().min(-180).max(180),
	// How the trip reached this stop from the one before.
	by: z.enum(['road', 'ferry', 'rail', 'air', 'foot']).default('road'),
	// Points the way passed on the way here, [lat, lon]: a town on the road
	// or a pass on the trail, a station on the line. scripts/route.py routes
	// road, rail and foot legs through them along real roads, railways and
	// trails (src/data/routes/); without
	// that file the map bends a smooth line through them.
	via: z.array(z.tuple([z.number(), z.number()])).default([]),
	// Passed through: on the map, but no number and no chapter.
	passing: z.boolean().default(false),
	// Which side of the dot the map puts the name.
	label: z.enum(['right', 'left', 'above', 'below', 'below-left']).default('right'),
	// On a trip in parts (below), the part this stop starts: it and the stops
	// after it belong to that part until the next stop that names one.
	part: z.string().optional(),
	dates: z.string().optional(),
	text: z.string().optional(),
	// About the place itself: what it is, how it came to be. The first
	// paragraph shows; the rest (paragraphs split by a blank line) opens
	// behind "More about <place>". Facts only, checked, in the site's voice.
	about: z.string().optional(),
	// Derek's own words about this stop, beside his sketch (see the row above).
	voice: z.string().optional(),
	// Where we walked from this stop: a trail map of its own, made by
	// scripts/hike.py into src/data/hikes/<entry>.json (see there).
	hike: z
		.object({
			...closeMap,
			walks: z.array(
				z.object({
					name: z.string(),
					date: z.string().optional(),
					back: z.boolean().default(false),
					points: z.array(z.tuple([z.number(), z.number()])).min(2),
				}),
			).min(1),
		})
		.optional(),
	rows: z.array(row).default([]),
});
// A trip to places far apart (islands, a city at the end) is told in parts.
// Each part has its own map, and the entry's `map` is the overview, with
// one mark per part. A part without a map uses the overview for its chapters.
const part = z.object({
	name: z.string(),
	map: z.string().optional(),
	dates: z.string().optional(),
	// Where the part's mark goes on the overview; the middle of its stops by default.
	lat: z.number().min(-90).max(90).optional(),
	lon: z.number().min(-180).max(180).optional(),
	label: z.enum(['right', 'left', 'above', 'below']).default('right'),
	// Names on the part's map that are not stops.
	landmarks: z.array(z.object({ name: z.string(), lat: z.number(), lon: z.number() })).default([]),
});

// `npm run verify` adds the test entries in src/content/fixtures/ (one
// family, one unlisted) so the visibility rules are always exercised. No
// other build reads that folder.
const fixtures = process.env.VERIFY_FIXTURES === '1';

const entries = defineCollection({
	loader: glob({
		base: './src/content',
		pattern: fixtures ? ['entries/*.{md,mdx}', 'fixtures/*.{md,mdx}'] : 'entries/*.{md,mdx}',
		// The id (and so the URL) is the file name, whichever folder it is in.
		generateId: ({ entry }) => entry.replace(/^.*\//, '').replace(/\.mdx?$/, ''),
	}),
	schema: z.discriminatedUnion('kind', [
		z.object({
			kind: z.literal('project'),
			...common,
			role: z.string().optional(),
			organization: z.string().optional(),
			period: z.string().optional(),
		}),
		z.object({
			kind: z.literal('series'),
			...common,
			photos: z.array(photo).default([]),
		}),
		z.object({
			kind: z.literal('film'),
			...common,
			// Cloudflare Stream video id.
			video: z.string().optional(),
			duration: z.string().optional(),
		}),
		z.object({
			kind: z.literal('writing'),
			...common,
		}),
		z.object({
			kind: z.literal('journal'),
			...common,
			// The name in the sidebar's Journal list, when the title is too long.
			short: z.string().optional(),
			place: z.string().optional(),
			photos: z.array(photo).default([]),
			// With a route, the entry is laid out as a trip: a map, then one
			// chapter per stop. `map` names a basemap in src/data/maps/.
			route: z.array(stop).default([]),
			map: z.string().optional(),
			// Names on the map that are not stops: seas, islands, ranges.
			landmarks: z.array(z.object({ name: z.string(), lat: z.number(), lon: z.number() })).default([]),
			parts: z.array(part).default([]),
			// A stay in one place (a cottage weekend): no route, one map of
			// where we were, then a chapter per day. Family-only by nature: the
			// map marks a home.
			stay: z
				.object({
					place: z.string(),
					// Under the map: where the place is ("Muskoka, Ontario").
					region: z.string().optional(),
					map: z.object(closeMap),
				})
				.optional(),
			days: z
				.array(
					z.object({
						name: z.string(),
						dates: z.string().optional(),
						text: z.string().optional(),
						voice: z.string().optional(),
						rows: z.array(row).default([]),
					}),
				)
				.default([]),
		}),
		z.object({
			kind: z.literal('link'),
			...common,
			url: z.url(),
		}),
	]),
});

export const collections = { entries };
