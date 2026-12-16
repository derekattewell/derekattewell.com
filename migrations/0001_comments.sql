-- Comments from family and friends on trip pages (BRIEF.md section 12,
-- 2026-12-15). Only people on the Cloudflare Access allow-list can sign in,
-- and only they can read or write these; the Worker serves them at
-- /family/api/, never in a built page.

-- Everyone who has commented: the name they chose to show. Their email is
-- the one Access confirmed; it is never sent to other readers. `owner` marks
-- Derek, who can remove any comment.
CREATE TABLE people (
	email TEXT PRIMARY KEY,
	name TEXT NOT NULL,
	owner INTEGER NOT NULL DEFAULT 0,
	created TEXT NOT NULL
);

-- One comment on a day of a trip (target "chapter:<stop id>") or on one of
-- its photos (target "photo:<photo name>"). Removing a comment only stamps
-- `deleted`, so nothing is lost by a slip.
CREATE TABLE comments (
	id INTEGER PRIMARY KEY AUTOINCREMENT,
	entry TEXT NOT NULL,
	target TEXT NOT NULL,
	email TEXT NOT NULL,
	body TEXT NOT NULL,
	created TEXT NOT NULL,
	edited TEXT,
	deleted TEXT
);
CREATE INDEX comments_by_entry ON comments (entry, created);
CREATE INDEX comments_by_email ON comments (email, created);
