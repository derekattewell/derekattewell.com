// Photos live in the R2 bucket derekattewell-media, served at
// media.derekattewell.com. Cloudflare resizes them on request through the
// /cdn-cgi/image/ path and serves AVIF or WebP to browsers that take them.
const BASE = 'https://media.derekattewell.com';

// Family photos and clips are in a private bucket instead, with keys that
// start family/ (scripts/photos.mjs --family). The Worker serves them at
// /family/media/ on this site, only after sign-in, and resizes them itself
// (worker/index.js); a public page never refers to one (npm run verify).
const FAMILY = 'family/';
const isFamily = (key: string) => key.startsWith(FAMILY);
const familyUrl = (key: string) => `/family/media/${key.slice(FAMILY.length).split('/').map(encodeURIComponent).join('/')}`;

// Widths offered to the browser; it picks the smallest that fills the slot.
// The Worker resizes family photos to these widths only.
const WIDTHS = [480, 800, 1200, 1600, 2400, 3200];

export function imageUrl(key: string, width: number): string {
	if (isFamily(key)) {
		const w = WIDTHS.find((x) => x >= width) ?? WIDTHS[WIDTHS.length - 1];
		return `${familyUrl(key)}?w=${w}`;
	}
	return `${BASE}/cdn-cgi/image/width=${width},quality=82,format=auto,fit=scale-down/${key}`;
}

/**
 * The picture a link preview shows (Slack, iMessage, social sites): cropped
 * to the 1200 by 630 they all expect, and JPEG, since not every one takes
 * WebP or AVIF.
 */
export const SHARE_WIDTH = 1200;
export const SHARE_HEIGHT = 630;
export function shareImageUrl(key: string): string {
	// A link preview is fetched by someone else's server, which can't sign in.
	if (isFamily(key)) throw new Error(`${key}: a family photo can't be a link preview`);
	return `${BASE}/cdn-cgi/image/width=${SHARE_WIDTH},height=${SHARE_HEIGHT},fit=cover,quality=82,format=jpeg/${key}`;
}

/** A file in R2 as it was uploaded, not resized: video clips. */
export function mediaUrl(key: string): string {
	if (isFamily(key)) return familyUrl(key);
	return `${BASE}/${key}`;
}

const LARGEST = WIDTHS[WIDTHS.length - 1];

/**
 * A srcset that never asks for more pixels than the original has, nor more
 * than the largest width. Resizing a 10,000px original on request can time
 * out at Cloudflare (a 504, so the photo never shows), and no screen needs it.
 */
export function imageSrcset(key: string, originalWidth?: number): string {
	const widths = originalWidth ? WIDTHS.filter((w) => w < originalWidth) : WIDTHS;
	const set = widths.map((w) => `${imageUrl(key, w)} ${w}w`);
	if (isFamily(key)) {
		// The Worker only makes the listed widths: the next one up stands in
		// for the original's own width (it never enlarges).
		const next = WIDTHS.find((w) => originalWidth && w >= originalWidth);
		if (next) set.push(`${imageUrl(key, next)} ${originalWidth}w`);
		return set.join(', ');
	}
	if (originalWidth && originalWidth <= LARGEST) set.push(`${imageUrl(key, originalWidth)} ${originalWidth}w`);
	return set.join(', ');
}
