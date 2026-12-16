// The Worker in front of the static site.
//
// - www.derekattewell.com redirects to the bare domain, keeping path and
//   query, so every page has one address.
// - Everything under /family/ is family-only. Cloudflare Access asks for
//   sign-in (an emailed code) before a request reaches this Worker; the
//   Worker checks Access's token again on every /family/ request and refuses
//   any without a valid one, so a mistake in the Access settings can't
//   expose a family page or photo. With ACCESS_TEAM_DOMAIN or ACCESS_AUD
//   unset it refuses them all.
// - /family/media/<key> serves family photos and clips from the private
//   bucket. ?w=<width> resizes a photo (one of the widths the site asks
//   for) and sends AVIF or WebP where the browser takes them.
// - /family/api/ holds the comments family and friends leave on trip pages
//   (see api below). Being under /family/, only a signed-in visitor reaches it.
// - /family/sign-in?to=<path> just sends a visitor back to <path> once Access
//   has signed them in: the "Sign in to comment" link on a public trip page.
// - Everything else is served from dist/.
//
// index.js serves it with Cloudflare Access's sign-in; `npx wrangler dev
// worker/dev.js` runs it locally with a pretend one.

const WIDTHS = new Set([480, 800, 1200, 1600, 2400, 3200]);

/** `who(request, env)` gives the signed-in visitor ({ email }) or null. */
export async function handle(request, env, ctx, who) {
	const url = new URL(request.url);
	if (url.hostname === 'www.derekattewell.com') {
		url.hostname = 'derekattewell.com';
		return Response.redirect(url.toString(), 301);
	}
	if (url.pathname === '/family' || url.pathname.startsWith('/family/')) {
		const user = await who(request, env);
		if (!user) {
			return new Response('Family pages need sign-in.', {
				status: 403,
				headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
			});
		}
		if (url.pathname.startsWith('/family/api/')) return api(request, env, url, user);
		if (url.pathname === '/family/sign-in') return backTo(url);
		if (url.pathname.startsWith('/family/media/')) return familyMedia(request, env, ctx, url);
		const res = await env.ASSETS.fetch(request);
		const out = new Response(res.body, res);
		out.headers.set('Cache-Control', 'private, no-cache');
		return out;
	}
	return env.ASSETS.fetch(request);
}

// --- sign-in -----------------------------------------------------------------

/** The visitor a valid Cloudflare Access token for this site names, or null. */
export async function accessUser(request, env) {
	const team = env.ACCESS_TEAM_DOMAIN;
	const aud = env.ACCESS_AUD;
	if (!team || !aud) return null;
	const token = request.headers.get('Cf-Access-Jwt-Assertion') ?? cookie(request, 'CF_Authorization');
	if (!token) return null;
	try {
		const [h, p, s] = token.split('.');
		const header = JSON.parse(text(h));
		const payload = JSON.parse(text(p));
		if (header.alg !== 'RS256') return null;
		const now = Date.now() / 1000;
		if (!(payload.exp > now) || (payload.nbf && payload.nbf > now + 60)) return null;
		if (payload.iss !== `https://${team}`) return null;
		if (![].concat(payload.aud).includes(aud)) return null;
		const key = await signingKey(team, header.kid);
		if (!key) return null;
		const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, bytes(s), new TextEncoder().encode(`${h}.${p}`));
		return ok ? { email: typeof payload.email === 'string' ? payload.email.toLowerCase() : undefined } : null;
	} catch {
		return null;
	}
}

/** After sign-in, back to the page the visitor came from (a path on this site only). */
function backTo(url) {
	const to = url.searchParams.get('to') ?? '';
	const safe = /^\/(?![\/\\])[^\s]*$/.test(to) ? to : '/family/';
	return new Response(null, { status: 302, headers: { Location: new URL(safe, url.origin).toString(), 'Cache-Control': 'no-store' } });
}

let keys = { at: 0, byKid: new Map() };
async function signingKey(team, kid) {
	if (!keys.byKid.has(kid) || Date.now() - keys.at > 3600_000) {
		const res = await fetch(`https://${team}/cdn-cgi/access/certs`);
		if (!res.ok) return undefined;
		const { keys: jwks } = await res.json();
		const byKid = new Map();
		for (const jwk of jwks) {
			byKid.set(jwk.kid, await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']));
		}
		keys = { at: Date.now(), byKid };
	}
	return keys.byKid.get(kid);
}

function cookie(request, name) {
	const all = request.headers.get('Cookie') ?? '';
	const m = all.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
	return m?.[1];
}
function bytes(b64url) {
	const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
	return Uint8Array.from(atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4)), (c) => c.charCodeAt(0));
}
function text(b64url) {
	return new TextDecoder().decode(bytes(b64url));
}

// --- family photos -----------------------------------------------------------

async function familyMedia(request, env, ctx, url) {
	if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405 });
	const key = decodeURIComponent(url.pathname.slice('/family/media/'.length));
	if (!key || key.includes('..')) return new Response('Not found', { status: 404 });
	const width = Number(url.searchParams.get('w'));
	const isImage = /\.(jpe?g|png|webp)$/i.test(key);

	if (isImage && WIDTHS.has(width)) {
		const accept = request.headers.get('Accept') ?? '';
		const format = accept.includes('image/avif') ? 'image/avif' : accept.includes('image/webp') ? 'image/webp' : 'image/jpeg';
		// Cached per data centre after sign-in has been checked above, so a
		// photo is resized once, not on every view.
		const cacheKey = new Request(`${url.origin}/family/media-cache/${encodeURIComponent(key)}?w=${width}&f=${format}`);
		const cache = caches.default;
		let res = await cache.match(cacheKey);
		if (!res) {
			const obj = await env.FAMILY_MEDIA.get(key);
			if (!obj) return new Response('Not found', { status: 404 });
			const out = await env.IMAGES.input(obj.body).transform({ width, fit: 'scale-down' }).output({ format, quality: 82 });
			res = new Response(out.response().body, { headers: { 'Content-Type': format, 'Cache-Control': 'public, max-age=31536000, immutable' } });
			ctx.waitUntil(cache.put(cacheKey, res.clone()));
		}
		return privately(res, 'Accept');
	}

	// A clip, or a photo at full size: straight from the bucket, with ranges
	// so video can seek.
	const obj = await env.FAMILY_MEDIA.get(key, { range: request.headers, onlyIf: request.headers });
	if (!obj) return new Response('Not found', { status: 404 });
	const headers = new Headers();
	obj.writeHttpMetadata(headers);
	headers.set('ETag', obj.httpEtag);
	headers.set('Accept-Ranges', 'bytes');
	if (!('body' in obj)) return privately(new Response(null, { status: 304, headers }));
	let status = 200;
	if (obj.range && request.headers.has('Range')) {
		const { offset = 0, length = obj.size - offset } = obj.range;
		headers.set('Content-Range', `bytes ${offset}-${offset + length - 1}/${obj.size}`);
		headers.set('Content-Length', String(length));
		status = 206;
	}
	return privately(new Response(request.method === 'HEAD' ? null : obj.body, { status, headers }));
}

/** The browser may keep it; nothing shared between visitors may. */
function privately(res, vary) {
	const out = new Response(res.body, res);
	out.headers.set('Cache-Control', 'private, max-age=31536000, immutable');
	if (vary) out.headers.set('Vary', vary);
	return out;
}

// --- comments ----------------------------------------------------------------
//
// Family and friends on the sign-in list comment on a day of a trip or on one
// of its photos. They are shown only to signed-in visitors, fetched by the
// page after it loads; a built page never holds a comment. Stored in D1
// (migrations/0001_comments.sql). Other readers see a commenter's chosen
// name, never their email. Anyone can edit or remove their own comments;
// Derek (people.owner) can remove anyone's.
//
//   GET    /family/api/comments?entry=<slug>  { me, comments }
//   POST   /family/api/comments               { entry, target, body, name? }
//   PATCH  /family/api/comments/<id>          { body }
//   DELETE /family/api/comments/<id>
//   PUT    /family/api/me                     { name }

const ENTRY = /^[a-z0-9-]{1,100}$/;
const TARGET = /^(chapter|photo):[a-z0-9._-]{1,100}$/;
const MAX_BODY = 5000;
const MAX_NAME = 60;
const PER_TEN_MINUTES = 30;

async function api(request, env, url, user) {
	if (!env.COMMENTS) return json({ error: 'Comments are not set up.' }, 503);
	if (!user.email) return json({ error: 'Sign in with an email to comment.' }, 403);
	const { method } = request;
	// Writes only from this site's own pages, so another site can't post in a
	// signed-in visitor's name.
	if (method !== 'GET' && method !== 'HEAD') {
		if (request.headers.get('Origin') !== url.origin) return json({ error: 'Not from this site.' }, 403);
		if (method !== 'DELETE' && !(request.headers.get('Content-Type') ?? '').startsWith('application/json')) {
			return json({ error: 'Send JSON.' }, 415);
		}
	}
	const db = env.COMMENTS;
	const email = user.email;
	const path = url.pathname.slice('/family/api/'.length);
	const me = await db.prepare('SELECT name, owner FROM people WHERE email = ?').bind(email).first();

	if (path === 'comments' && method === 'GET') {
		const entry = url.searchParams.get('entry') ?? '';
		if (!ENTRY.test(entry)) return json({ error: 'No such page.' }, 400);
		const { results } = await db
			.prepare(
				`SELECT c.id, c.target, c.body, c.created, c.edited, c.email, p.name
				 FROM comments c JOIN people p ON p.email = c.email
				 WHERE c.entry = ? AND c.deleted IS NULL ORDER BY c.created, c.id`,
			)
			.bind(entry)
			.all();
		return json({
			me: { name: me?.name ?? null, owner: !!me?.owner },
			comments: results.map(({ email: by, ...c }) => ({ ...c, mine: by === email })),
		});
	}

	if (path === 'comments' && method === 'POST') {
		const input = await body(request);
		if (!input) return json({ error: 'Send JSON.' }, 400);
		const entry = String(input.entry ?? '');
		const target = String(input.target ?? '');
		const text = clean(input.body);
		if (!ENTRY.test(entry) || !TARGET.test(target)) return json({ error: 'Nothing to comment on there.' }, 400);
		if (!text) return json({ error: 'Write something first.' }, 400);
		if (text.length > MAX_BODY) return json({ error: `Keep it under ${MAX_BODY} characters.` }, 400);
		let name = me?.name;
		if (input.name !== undefined || !name) {
			name = oneLine(input.name);
			if (!name) return json({ error: 'Add your name.', need: 'name' }, 400);
			if (name.length > MAX_NAME) return json({ error: 'That name is too long.' }, 400);
		}
		const since = new Date(Date.now() - 10 * 60_000).toISOString();
		const recent = await db.prepare('SELECT COUNT(*) AS n FROM comments WHERE email = ? AND created > ?').bind(email, since).first();
		if (recent.n >= PER_TEN_MINUTES) return json({ error: 'That is a lot of comments at once. Try again in a few minutes.' }, 429);
		const now = new Date().toISOString();
		const [, made] = await db.batch([
			db.prepare('INSERT INTO people (email, name, created) VALUES (?, ?, ?) ON CONFLICT (email) DO UPDATE SET name = excluded.name').bind(email, name, now),
			db.prepare('INSERT INTO comments (entry, target, email, body, created) VALUES (?, ?, ?, ?, ?) RETURNING id').bind(entry, target, email, text, now),
		]);
		const id = made.results[0].id;
		return json({ comment: { id, target, body: text, created: now, edited: null, name, mine: true }, me: { name, owner: !!me?.owner } }, 201);
	}

	const one = path.match(/^comments\/(\d{1,12})$/);
	if (one && (method === 'PATCH' || method === 'DELETE')) {
		const id = Number(one[1]);
		const c = await db.prepare('SELECT email FROM comments WHERE id = ? AND deleted IS NULL').bind(id).first();
		if (!c) return json({ error: 'That comment is gone.' }, 404);
		const now = new Date().toISOString();
		if (method === 'DELETE') {
			if (c.email !== email && !me?.owner) return json({ error: 'Only its writer can remove that.' }, 403);
			await db.prepare('UPDATE comments SET deleted = ? WHERE id = ?').bind(now, id).run();
			return json({ ok: true });
		}
		if (c.email !== email) return json({ error: 'Only its writer can change that.' }, 403);
		const input = await body(request);
		const text = clean(input?.body);
		if (!text) return json({ error: 'Write something first.' }, 400);
		if (text.length > MAX_BODY) return json({ error: `Keep it under ${MAX_BODY} characters.` }, 400);
		await db.prepare('UPDATE comments SET body = ?, edited = ? WHERE id = ?').bind(text, now, id).run();
		return json({ comment: { id, body: text, edited: now } });
	}

	if (path === 'me' && method === 'PUT') {
		const name = oneLine((await body(request))?.name);
		if (!name) return json({ error: 'Add your name.' }, 400);
		if (name.length > MAX_NAME) return json({ error: 'That name is too long.' }, 400);
		await db
			.prepare('INSERT INTO people (email, name, created) VALUES (?, ?, ?) ON CONFLICT (email) DO UPDATE SET name = excluded.name')
			.bind(email, name, new Date().toISOString())
			.run();
		return json({ me: { name, owner: !!me?.owner } });
	}

	return json({ error: 'Not found.' }, 404);
}

async function body(request) {
	try {
		const v = await request.json();
		return v && typeof v === 'object' ? v : null;
	} catch {
		return null;
	}
}
/** A comment's text: trimmed, line endings evened, no more than one blank line in a row. */
function clean(v) {
	return typeof v === 'string' ? v.replace(/\r\n?/g, '\n').replace(/[^\S\n]+$/gm, '').replace(/\n{3,}/g, '\n\n').trim() : '';
}
function oneLine(v) {
	return typeof v === 'string' ? v.replace(/\s+/g, ' ').trim() : '';
}
function json(data, status = 200) {
	return new Response(JSON.stringify(data), {
		status,
		headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
	});
}
