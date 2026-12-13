// Photos live in the R2 bucket derekattewell-media, served at
// media.derekattewell.com. Cloudflare resizes them on request through the
// /cdn-cgi/image/ path and serves AVIF or WebP to browsers that take them.
const BASE = 'https://media.derekattewell.com';

// Widths offered to the browser; it picks the smallest that fills the slot.
const WIDTHS = [480, 800, 1200, 1600, 2400, 3200];

export function imageUrl(key: string, width: number): string {
	return `${BASE}/cdn-cgi/image/width=${width},quality=82,format=auto,fit=scale-down/${key}`;
}

/** A file in R2 as it was uploaded, not resized: video clips. */
export function mediaUrl(key: string): string {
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
	if (originalWidth && originalWidth <= LARGEST) set.push(`${imageUrl(key, originalWidth)} ${originalWidth}w`);
	return set.join(', ');
}
