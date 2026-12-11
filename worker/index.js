// The Worker in front of the static site. Its only job so far: send
// www.derekattewell.com to the bare domain, keeping path and query, so
// every page has one address. Everything else is served from dist/.
export default {
	async fetch(request, env) {
		const url = new URL(request.url);
		if (url.hostname === 'www.derekattewell.com') {
			url.hostname = 'derekattewell.com';
			return Response.redirect(url.toString(), 301);
		}
		return env.ASSETS.fetch(request);
	},
};
