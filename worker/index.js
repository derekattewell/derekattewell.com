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
// - Everything else is served from dist/.

const WIDTHS = new Set([480, 800, 1200, 1600, 2400, 3200]);

export default {
	async fetch(request, env, ctx) {
		const url = new URL(request.url);
		if (url.hostname === 'www.derekattewell.com') {
			url.hostname = 'derekattewell.com';
			return Response.redirect(url.toString(), 301);
		}
		if (url.pathname === '/family' || url.pathname.startsWith('/family/')) {
			if (!(await signedIn(request, env))) {
				return new Response('Family pages need sign-in.', {
					status: 403,
					headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
				});
			}
			if (url.pathname.startsWith('/family/media/')) return familyMedia(request, env, ctx, url);
			const res = await env.ASSETS.fetch(request);
			const out = new Response(res.body, res);
			out.headers.set('Cache-Control', 'private, no-cache');
			return out;
		}
		return env.ASSETS.fetch(request);
	},
};

// --- sign-in -----------------------------------------------------------------

/** Whether the request carries a valid Cloudflare Access token for this site. */
async function signedIn(request, env) {
	const team = env.ACCESS_TEAM_DOMAIN;
	const aud = env.ACCESS_AUD;
	if (!team || !aud) return false;
	const token = request.headers.get('Cf-Access-Jwt-Assertion') ?? cookie(request, 'CF_Authorization');
	if (!token) return false;
	try {
		const [h, p, s] = token.split('.');
		const header = JSON.parse(text(h));
		const payload = JSON.parse(text(p));
		if (header.alg !== 'RS256') return false;
		const now = Date.now() / 1000;
		if (!(payload.exp > now) || (payload.nbf && payload.nbf > now + 60)) return false;
		if (payload.iss !== `https://${team}`) return false;
		if (![].concat(payload.aud).includes(aud)) return false;
		const key = await signingKey(team, header.kid);
		if (!key) return false;
		return await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, bytes(s), new TextEncoder().encode(`${h}.${p}`));
	} catch {
		return false;
	}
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
