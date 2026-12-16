// Local development only: `npx wrangler dev worker/dev.js`. The real Worker
// (site.js) with a pretend sign-in, since Cloudflare Access can't run
// locally: a `dev_email` cookie names the signed-in visitor, and without one
// the visitor is signed out. Never deployed: wrangler.jsonc's main is index.js.
import { handle } from './site.js';

export default {
	fetch: (request, env, ctx) =>
		handle(request, env, ctx, async (req) => {
			const m = (req.headers.get('Cookie') ?? '').match(/(?:^|;\s*)dev_email=([^;]+)/);
			return m ? { email: decodeURIComponent(m[1]).toLowerCase() } : null;
		}),
};
