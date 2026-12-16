// Uploads a folder of exported photos to R2 for one entry.
//
//   node scripts/photos.mjs <folder> --entry <slug> [--family] [--dry-run] [--wrangler]
//
// --family is for an entry with visibility: family. Its photos go to the
// private bucket derekattewell-family instead, which has no public address,
// and their keys start family/ so the site serves them only after sign-in.
// Family photos are scaled to at most 3200 px on the long side first (macOS
// sips), the largest size the site shows: the Worker resizes them itself, and
// a page of 10 MB originals asked for all at once breaks some of them.
//
// For each JPEG in the folder, in natural filename order:
//   1. reads the details worth keeping (date taken, camera, lens, settings,
//      and any title, caption, alt text or keywords written in Lightroom)
//   2. strips ALL metadata from the file except the colour profile, without
//      re-encoding: no GPS, no serial numbers, no Lightroom edit settings
//   3. checks the stripped file carries no metadata, then uploads it to
//      derekattewell-media at <slug>/<filename>
//   4. prints the photo list for the entry's frontmatter, and writes it to
//      <folder>/photos.yaml
//
// Uploads go through the Cloudflare API; the session's network proxy adds
// the token, so no key is read here.
// On a Mac where wrangler is signed in (and no proxy), --wrangler uploads
// the same stripped file with `wrangler r2 object put` instead.

import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import exifr from 'exifr';

const ACCOUNT = '98fbce6e29389bb3bfc554c87d141ff4';
const args = process.argv.slice(2);
const family = args.includes('--family');
const BUCKET = family ? 'derekattewell-family' : 'derekattewell-media';
const folder = args.find((a) => !a.startsWith('--') && args[args.indexOf(a) - 1] !== '--entry');
const entry = args[args.indexOf('--entry') + 1];
const dryRun = args.includes('--dry-run');
const viaWrangler = args.includes('--wrangler');
if (!folder || !entry || args.indexOf('--entry') === -1) {
	console.error('usage: node scripts/photos.mjs <folder> --entry <slug> [--family] [--dry-run]');
	process.exit(2);
}
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(entry)) {
	console.error(`entry slug "${entry}" must be lowercase words joined by hyphens`);
	process.exit(2);
}

// --- JPEG segments -----------------------------------------------------------

// Markers kept when stripping. Everything else before the image data goes:
// APP1 (EXIF, XMP), APP13 (IPTC), COM (comments) and any other APPn.
//   APP0 JFIF header, APP2 ICC colour profile, APP14 Adobe colour transform,
//   and the structural markers needed to decode the image.
const KEEP = new Set([0xe0, 0xe2, 0xee, 0xdb, 0xc4, 0xdd, 0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);

function segments(buf) {
	if (buf[0] !== 0xff || buf[1] !== 0xd8) throw new Error('not a JPEG');
	const out = [];
	let i = 2;
	while (i < buf.length) {
		if (buf[i] !== 0xff) throw new Error(`bad marker at byte ${i}`);
		const marker = buf[i + 1];
		if (marker === 0xda) {
			// Start of scan: the rest of the file is image data.
			out.push({ marker, start: i, end: buf.length });
			break;
		}
		const len = buf.readUInt16BE(i + 2);
		out.push({ marker, start: i, end: i + 2 + len });
		i += 2 + len;
	}
	return out;
}

function strip(buf) {
	const parts = [buf.subarray(0, 2)];
	for (const s of segments(buf)) {
		if (s.marker === 0xda || KEEP.has(s.marker)) parts.push(buf.subarray(s.start, s.end));
		// An ICC profile lives in APP2 segments tagged ICC_PROFILE; any other
		// APP2 payload (FlashPix, MPF) is dropped.
		if (s.marker === 0xe2 && buf.toString('latin1', s.start + 4, s.start + 15) !== 'ICC_PROFILE') parts.pop();
	}
	return Buffer.concat(parts);
}

function dimensions(buf) {
	for (const s of segments(buf)) {
		if (s.marker >= 0xc0 && s.marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(s.marker)) {
			return { height: buf.readUInt16BE(s.start + 5), width: buf.readUInt16BE(s.start + 7) };
		}
	}
	throw new Error('no frame header');
}

// --- metadata ----------------------------------------------------------------

function text(v) {
	if (v == null) return undefined;
	if (typeof v === 'string') return v.trim() || undefined;
	if (typeof v === 'object' && 'value' in v) return text(v.value);
	if (typeof v === 'object') return text(Object.values(v)[0]);
	return String(v);
}

function shutter(t) {
	if (!t) return undefined;
	return t >= 1 ? `${t}s` : `1/${Math.round(1 / t)}s`;
}

async function details(buf) {
	const m = (await exifr.parse(buf, { tiff: true, exif: true, xmp: true, iptc: true, gps: false, mergeOutput: true })) ?? {};
	const taken = m.DateTimeOriginal ?? m.CreateDate;
	const settings = [
		m.FocalLength && `${Math.round(m.FocalLength)}mm`,
		m.FNumber && `f/${m.FNumber}`,
		shutter(m.ExposureTime),
		m.ISO && `ISO ${m.ISO}`,
	].filter(Boolean);
	const keywords = m.subject ?? m.Keywords;
	return {
		title: text(m.title) ?? text(m.ObjectName),
		caption: text(m.description) ?? text(m.Caption),
		alt: text(m.AltTextAccessibility),
		keywords: keywords ? [].concat(keywords).map(String) : undefined,
		// The camera's own day. exifr reads a time with no zone as this
		// machine's local time, so the local date is the one on the camera;
		// toISOString would turn an evening photo into the next day.
		taken: taken instanceof Date ? `${taken.getFullYear()}-${String(taken.getMonth() + 1).padStart(2, '0')}-${String(taken.getDate()).padStart(2, '0')}` : undefined,
		camera: [m.Make, m.Model].filter(Boolean).join(' ').replace(/^(\w+) \1 /, '$1 ') || undefined,
		lens: text(m.LensModel) ?? text(m.Lens),
		settings: settings.length ? settings.join(' · ') : undefined,
	};
}

async function hasMetadata(buf) {
	const m = await exifr.parse(buf, { tiff: true, exif: true, gps: true, xmp: true, iptc: true, icc: false });
	return m && Object.keys(m).length > 0;
}

// --- upload ------------------------------------------------------------------

async function upload(key, body) {
	if (viaWrangler) {
		const dir = mkdtempSync(join(tmpdir(), 'photos-'));
		const file = join(dir, 'photo.jpg');
		try {
			writeFileSync(file, body);
			execFileSync('npx', ['wrangler', 'r2', 'object', 'put', `${BUCKET}/${key}`, '--file', file, '--content-type', 'image/jpeg', '--remote'], { stdio: 'ignore' });
		} finally {
			rmSync(dir, { recursive: true, force: true });
		}
		return;
	}
	const url = `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT}/r2/buckets/${BUCKET}/objects/${key.split('/').map(encodeURIComponent).join('/')}`;
	const res = await fetch(url, {
		method: 'PUT',
		// The proxy replaces this header with the saved token.
		headers: { Authorization: 'Bearer proxy-injected', 'Content-Type': 'image/jpeg' },
		body,
	});
	if (!res.ok) throw new Error(`upload of ${key} failed: ${res.status} ${await res.text()}`);
}

// --- main --------------------------------------------------------------------

const yaml = (s) => JSON.stringify(s);
const files = readdirSync(folder)
	.filter((f) => /\.jpe?g$/i.test(f))
	.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
if (files.length === 0) {
	console.error(`no JPEGs in ${folder}`);
	process.exit(1);
}

const lines = ['photos:'];
const FAMILY_MAX = 3200;
const scratch = family ? mkdtempSync(join(tmpdir(), 'photos-')) : null;
function scaled(path, buf) {
	const { width, height } = dimensions(strip(buf));
	if (!family || Math.max(width, height) <= FAMILY_MAX) return buf;
	const out = join(scratch, basename(path));
	execFileSync('sips', ['-Z', String(FAMILY_MAX), '-s', 'formatOptions', '90', path, '--out', out], { stdio: 'ignore' });
	return readFileSync(out);
}

for (const f of files) {
	const original = readFileSync(join(folder, f));
	const clean = strip(scaled(join(folder, f), original));
	if (await hasMetadata(clean)) throw new Error(`${f}: metadata survived stripping`);
	const { width, height } = dimensions(clean);
	const d = await details(original);
	const key = `${entry}/${basename(f).toLowerCase().replace(/\s+/g, '-')}`;

	if (!dryRun) await upload(key, clean);
	console.error(`${dryRun ? 'would upload' : 'uploaded'} ${BUCKET}/${key}  ${width}x${height}  ${(original.length / 1e6).toFixed(1)} MB -> ${(clean.length / 1e6).toFixed(1)} MB`);

	lines.push(`  - src: ${family ? 'family/' : ''}${key}`, `    width: ${width}`, `    height: ${height}`, `    alt: ${yaml(d.alt ?? '')}`);
	for (const k of ['title', 'caption', 'taken', 'camera', 'lens', 'settings']) {
		if (d[k]) lines.push(`    ${k}: ${yaml(d[k])}`);
	}
	if (d.keywords?.length) lines.push(`    keywords: ${yaml(d.keywords)}`);
}

if (scratch) rmSync(scratch, { recursive: true, force: true });
const out = lines.join('\n') + '\n';
writeFileSync(join(folder, 'photos.yaml'), out);
console.log(out);
