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

const entries = defineCollection({
	loader: glob({ base: './src/content/entries', pattern: '*.{md,mdx}' }),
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
			place: z.string().optional(),
			photos: z.array(photo).default([]),
		}),
		z.object({
			kind: z.literal('link'),
			...common,
			url: z.url(),
		}),
	]),
});

export const collections = { entries };
