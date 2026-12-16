// The Worker in front of the static site (see site.js), signed in through
// Cloudflare Access.
import { accessUser, handle } from './site.js';

export default {
	fetch: (request, env, ctx) => handle(request, env, ctx, accessUser),
};
