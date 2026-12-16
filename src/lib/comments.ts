// Comments from family and friends on a trip page (BRIEF.md section 12,
// 2026-12-15). A built page holds none: once it loads, it asks the Worker
// (/family/api/, behind sign-in) for them. Signed out, that fails and the page
// stays as it is, with its "sign in to comment" line. Signed in, every day of
// the trip gets a thread at its end, and every photo one in the slideshow.
//
// Comments are only ever put on the page as text (textContent), never as HTML.

type Comment = { id: number; target: string; body: string; created: string; edited: string | null; name: string; mine: boolean };
type Me = { name: string | null; owner: boolean };

const API = '/family/api';

export async function startComments(root: HTMLElement) {
	const entry = root.dataset.entry!;
	let res: Response;
	try {
		res = await fetch(`${API}/comments?entry=${encodeURIComponent(entry)}`, {
			headers: { Accept: 'application/json' },
			redirect: 'manual',
			cache: 'no-store',
		});
	} catch {
		return;
	}
	if (!res.ok || !(res.headers.get('Content-Type') ?? '').includes('json')) return;
	const data = (await res.json()) as { me: Me; comments: Comment[] };
	let me = data.me;
	const all = data.comments;

	document.documentElement.classList.add('is-signed-in');
	const icon = (name: string) => (document.querySelector<HTMLTemplateElement>(`template[data-icon="${name}"]`)!.content.cloneNode(true) as DocumentFragment);
	const on = (target: string) => all.filter((c) => c.target === target);

	// --- one thread: its comments, then a box to add one -------------------

	type Thread = { el: HTMLElement; target: string; draw: () => void };
	const threads = new Set<Thread>();
	const redraw = () => {
		threads.forEach((t) => t.draw());
		badges();
	};

	function thread(el: HTMLElement, target: string, prompt: string): Thread {
		el.replaceChildren();
		const head = make('p', 'comments-label');
		head.append(icon('message-circle'), make('span', '', 'Comments'));
		const count = make('span', 'comments-count');
		head.append(count);
		const list = make('ol', 'comments-list');
		const form = composer(target, prompt);
		el.append(head, list, form);
		const t: Thread = {
			el,
			target,
			draw() {
				const mine = on(target);
				count.textContent = mine.length ? String(mine.length) : '';
				list.replaceChildren(...mine.map(item));
				list.hidden = mine.length === 0;
				(form as HTMLFormElement & { sync(): void }).sync();
			},
		};
		threads.add(t);
		t.draw();
		el.hidden = false;
		return t;
	}

	function item(c: Comment): HTMLElement {
		const li = make('li', 'comment');
		li.id = `comment-${c.id}`;
		const by = make('p', 'comment-by');
		const time = make('time', '', when(c.created)) as HTMLTimeElement;
		time.dateTime = c.created;
		time.title = new Date(c.created).toLocaleString('en-GB', { dateStyle: 'long', timeStyle: 'short' });
		by.append(make('span', 'comment-name', c.name), time);
		if (c.edited) by.append(make('span', 'comment-edited', 'edited'));
		const body = make('div', 'comment-body');
		body.append(...paragraphs(c.body));
		li.append(by, body);
		if (c.mine || me.owner) {
			const acts = make('p', 'comment-actions');
			if (c.mine) acts.append(button('Edit', () => edit(li, body, c)));
			acts.append(
				button('Remove', async () => {
					if (!confirm(c.mine ? 'Remove your comment?' : `Remove ${c.name}’s comment?`)) return;
					const r = await send('DELETE', `comments/${c.id}`);
					if (!r.ok) return alert(r.error);
					all.splice(all.indexOf(c), 1);
					redraw();
				}),
			);
			li.append(acts);
		}
		return li;
	}

	function edit(li: HTMLElement, body: HTMLElement, c: Comment) {
		const box = make('form', 'comment-edit') as HTMLFormElement;
		const area = textarea(c.body, 'Your comment');
		const err = make('p', 'comment-error');
		err.setAttribute('role', 'alert');
		const save = make('button', 'button comment-post', 'Save') as HTMLButtonElement;
		const foot = make('div', 'comment-foot');
		foot.append(button('Cancel', () => redraw()), save);
		box.append(area, foot, err);
		body.replaceWith(box);
		li.querySelector('.comment-actions')?.remove();
		area.focus();
		area.setSelectionRange(area.value.length, area.value.length);
		box.addEventListener('submit', async (e) => {
			e.preventDefault();
			save.disabled = true;
			const r = await send('PATCH', `comments/${c.id}`, { body: area.value });
			save.disabled = false;
			if (!r.ok) return void (err.textContent = r.error);
			Object.assign(c, r.data.comment);
			redraw();
		});
	}

	// The box at the foot of a thread. The name a commenter shows under is
	// asked for the first time only, then kept (and can be changed).
	function composer(target: string, prompt: string): HTMLFormElement {
		const form = make('form', 'comment-form') as HTMLFormElement & { sync(): void };
		const area = textarea('', prompt);
		const foot = make('div', 'comment-foot');
		const as = make('p', 'comment-as');
		const name = make('input', 'comment-name-input') as HTMLInputElement;
		name.type = 'text';
		name.maxLength = 60;
		name.autocomplete = 'name';
		name.placeholder = 'Your name';
		name.setAttribute('aria-label', 'Your name, as it shows on your comments');
		const post = make('button', 'button comment-post', 'Post') as HTMLButtonElement;
		const err = make('p', 'comment-error');
		err.setAttribute('role', 'alert');
		foot.append(as, post);
		form.append(area, foot, err);

		let naming = false;
		form.sync = () => {
			if (naming && me.name) return;
			naming = !me.name;
			if (naming) {
				as.replaceChildren(name);
			} else {
				as.replaceChildren('As ', make('span', 'comment-as-name', me.name!), ' · ', button('change', () => {
					naming = true;
					name.value = me.name ?? '';
					as.replaceChildren(name);
					name.focus();
				}));
			}
		};
		form.sync();
		const open = () => form.classList.toggle('is-open', area.value.trim() !== '' || form.contains(document.activeElement));
		form.addEventListener('focusin', open);
		form.addEventListener('focusout', () => setTimeout(open));
		area.addEventListener('input', open);

		form.addEventListener('submit', async (e) => {
			e.preventDefault();
			err.textContent = '';
			if (!area.value.trim()) return area.focus();
			if (naming && !name.value.trim()) {
				err.textContent = 'Add your name, as you’d like it to show.';
				return name.focus();
			}
			post.disabled = true;
			const r = await send('POST', 'comments', { entry, target, body: area.value, ...(naming ? { name: name.value } : {}) });
			post.disabled = false;
			if (!r.ok) {
				err.textContent = r.error;
				return;
			}
			all.push(r.data.comment);
			me = r.data.me;
			naming = false;
			area.value = '';
			fit(area);
			redraw();
			form.classList.remove('is-open');
		});
		return form;
	}

	// --- where the threads go -----------------------------------------------

	for (const el of root.querySelectorAll<HTMLElement>('[data-thread]')) {
		thread(el, el.dataset.thread!, 'Add a comment, a memory or a story');
	}
	root.querySelector<HTMLElement>('[data-signin]')?.setAttribute('hidden', '');

	// A small count on each photo that has comments.
	const photos = [...root.querySelectorAll<HTMLAnchorElement>('a[data-photo][data-key]')];
	function badges() {
		for (const a of photos) {
			const n = on(`photo:${a.dataset.key}`).length;
			let b = a.querySelector<HTMLElement>('.photo-comments');
			if (!n) {
				b?.remove();
				continue;
			}
			if (!b) {
				b = make('span', 'photo-comments');
				a.append(b);
			}
			b.replaceChildren(icon('message-circle'), String(n));
			b.setAttribute('aria-label', n === 1 ? '1 comment' : `${n} comments`);
		}
	}
	badges();

	// In the slideshow, the thread for the photo shown. On a small screen it
	// opens from a button in the bar at the bottom.
	const viewer = document.querySelector<HTMLDialogElement>('[data-viewer]');
	const panel = viewer?.querySelector<HTMLElement>('[data-viewer-thread]');
	const toggle = viewer?.querySelector<HTMLButtonElement>('[data-viewer-comments]');
	if (viewer && panel && toggle) {
		let current: Thread | undefined;
		const counter = toggle.querySelector<HTMLElement>('[data-count]')!;
		const show = (key: string) => {
			if (current) threads.delete(current);
			current = thread(panel, `photo:${key}`, 'Comment on this photo');
			const base = current.draw;
			current.draw = () => {
				base();
				counter.textContent = String(on(current!.target).length || '');
			};
			current.draw();
		};
		toggle.hidden = false;
		toggle.addEventListener('click', () => {
			const open = viewer.classList.toggle('show-comments');
			toggle.setAttribute('aria-expanded', String(open));
		});
		viewer.addEventListener('photo', (e) => show((e as CustomEvent<{ key: string }>).detail.key));
		viewer.addEventListener('close', () => {
			viewer.classList.remove('show-comments');
			toggle.setAttribute('aria-expanded', 'false');
		});
		const key = viewer.dataset.current;
		if (key) show(key);
	}
}

// --- small helpers --------------------------------------------------------------

function make(tag: string, cls = '', text?: string): HTMLElement {
	const el = document.createElement(tag);
	if (cls) el.className = cls;
	if (text !== undefined) el.textContent = text;
	return el;
}

function button(label: string, act: () => void): HTMLButtonElement {
	const b = make('button', 'comment-link', label) as HTMLButtonElement;
	b.type = 'button';
	b.addEventListener('click', act);
	return b;
}

function textarea(value: string, label: string): HTMLTextAreaElement {
	const t = make('textarea', 'comment-input') as HTMLTextAreaElement;
	t.value = value;
	t.rows = 1;
	t.maxLength = 5000;
	t.placeholder = label;
	t.setAttribute('aria-label', label);
	t.addEventListener('input', () => fit(t));
	requestAnimationFrame(() => fit(t));
	return t;
}

/** A box grows with what's written in it. */
function fit(t: HTMLTextAreaElement) {
	t.style.height = 'auto';
	t.style.height = `${t.scrollHeight + 2}px`;
}

/** Paragraphs at blank lines; a single line break stays a line break (CSS). */
function paragraphs(text: string): HTMLElement[] {
	return text.split(/\n{2,}/).map((p) => make('p', '', p));
}

function when(iso: string): string {
	const then = new Date(iso);
	const mins = (Date.now() - then.getTime()) / 60_000;
	if (mins < 1) return 'just now';
	if (mins < 60) return `${Math.floor(mins)} minute${mins < 2 ? '' : 's'} ago`;
	const day = (d: Date) => Math.floor((d.getTime() - d.getTimezoneOffset() * 60_000) / 86_400_000);
	const days = day(new Date()) - day(then);
	if (days === 0) return 'today';
	if (days === 1) return 'yesterday';
	if (days < 7) return `${days} days ago`;
	return then.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

async function send(method: string, path: string, data?: unknown): Promise<{ ok: true; data: any } | { ok: false; error: string }> {
	try {
		const r = await fetch(`${API}/${path}`, {
			method,
			headers: data ? { 'Content-Type': 'application/json', Accept: 'application/json' } : { Accept: 'application/json' },
			body: data ? JSON.stringify(data) : undefined,
			redirect: 'manual',
		});
		const out = (r.headers.get('Content-Type') ?? '').includes('json') ? await r.json() : {};
		if (r.ok) return { ok: true, data: out };
		if (r.type === 'opaqueredirect' || r.status === 401 || (r.status === 403 && !out.error)) {
			return { ok: false, error: 'Your sign-in has run out. Reload the page to sign in again.' };
		}
		return { ok: false, error: out.error ?? 'That didn’t work. Try again in a moment.' };
	} catch {
		return { ok: false, error: 'Couldn’t reach the site. Check your connection and try again.' };
	}
}
