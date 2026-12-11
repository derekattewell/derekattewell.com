import type { APIRoute } from 'astro';
import { entryUrl, listedEntries } from '../lib/entries';

// Public pages only. Unlisted and family entries never appear here.
export const GET: APIRoute = async ({ site }) => {
	const paths = ['/', '/work/', '/journal/', '/about/', ...(await listedEntries()).map(entryUrl)];
	const urls = paths.map((p) => `  <url><loc>${new URL(p, site)}</loc></url>`).join('\n');
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
		{ headers: { 'Content-Type': 'application/xml' } },
	);
};
