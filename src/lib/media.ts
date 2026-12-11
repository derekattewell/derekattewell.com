// Turns a media key into a URL. Originals live in R2; until the bucket and
// its domain exist, PUBLIC_MEDIA_BASE is unset and pages show a placeholder.
const base = import.meta.env.PUBLIC_MEDIA_BASE as string | undefined;

export function mediaUrl(key: string, opts: { width?: number } = {}): string | undefined {
	if (!base) return undefined;
	const url = `${base.replace(/\/$/, '')}/${key}`;
	// Image transformations are added here once the media domain is set up.
	void opts;
	return url;
}
