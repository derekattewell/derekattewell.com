# derekattewell.com

Derek's personal site: a long-term home for everything he makes, with a
professional profile, photography, film, writing, journal posts, and a
family-only section for the family history.

**Read `BRIEF.md` before doing anything.** It holds the positioning, the
content model, the principles and every decision made so far. If a request
conflicts with it, say so and settle it in the brief before building.

Rules that hold everywhere:

- Media (photos, video) never goes in git. Photos and short clips live in R2;
  longer films with sound will go to Cloudflare Stream.
- Family data and anything with `visibility: family` must never be served
  publicly. Living relatives are family-only by default.
- A published URL never changes.
- Record new decisions in `BRIEF.md` section 12 with the date.
- No real family content is deployed until Cloudflare Access protects
  `/family/*` on the live domain. Family photos must not go in a public bucket.

## Commands

```bash
npm run dev       # local site at http://localhost:4321, drafts shown
npm run check     # type-check
npm run verify    # build WITH drafts into .verify/ and check the visibility rules
npm run build     # production build into dist/, drafts excluded
```

## Deploying

Cloudflare builds and deploys from GitHub (Workers Builds): a push to `main`
goes live at derekattewell.com; any other branch gets a preview URL. Nothing
is deployed from a cloud session: `wrangler deploy` fails here because the
network proxy replaces the asset-upload key with the saved Cloudflare token.
The token is still used for the Cloudflare API (DNS, Access, zone status).

The Worker (`worker/site.js`, entered through `worker/index.js`) redirects www
to the bare domain, serves family pages and photos only after sign-in, holds
the comments API at `/family/api/`, and serves `dist/` for everything else.

Comments live in D1 (`derekattewell-comments`, schema in `migrations/`). To
try them locally: `npx wrangler d1 migrations apply derekattewell-comments
--local`, `npm run build`, then `npx wrangler dev worker/dev.js` and set a
`dev_email` cookie in the browser to be signed in as that address. A new
migration is applied to the live database with `--remote`, before the push
that needs it.

Run `npm run verify` after any change to routing, indexes, the sitemap or the
entry queries. It checks the built HTML, not the source, and it was confirmed
to catch a family entry served publicly, an unlisted entry linked from an
index, and an unlisted entry in the sitemap.

## Photos

Derek exports from Lightroom to Dropbox; Claude pulls the files with the
Dropbox connector (`download_link`, then curl into a fresh scratch folder,
since the links are single-use) and runs:

```bash
npm run photos -- <folder> --entry <slug> [--dry-run]
```

On Derek's Mac, where wrangler is signed in, add `--wrangler` to upload with
`wrangler r2 object put` instead of the API (the photos can also be copied
from his local Dropbox folder, `~/Dropbox/Photos/Travel/<trip>`).

It strips ALL metadata from each file except the colour profile, without
re-encoding (pixel-identical, checked), so no GPS, camera serial numbers or
Lightroom settings are ever public. It keeps the useful details (date, camera,
lens, settings, any Lightroom title, caption, alt text, keywords) and prints
the `photos:` list for the entry, also written to `<folder>/photos.yaml`.
Every photo needs `alt` text: if Lightroom had none, look at the photo and
write it.

Storage: R2 bucket `derekattewell-media`, served at media.derekattewell.com.
Keys are `<entry-slug>/<filename>`. Sizes are made on request through
`/cdn-cgi/image/` (see `src/lib/media.ts`); never store resized copies.
Transformations are on Cloudflare's paid plan; on the free plan they stop at
5,000 a month with error 9422. Don't check photos by requesting every width
of every photo: each new size counts.
Nothing family-only goes in this bucket: it is public.

## Video

Footage lives on Derek's drive `/Volumes/VIDEO 2TB`, mostly under
`Originals (working)/` (for example `Southwest GOPRO`). The Southwest GoPro dates
are wrong (the camera clock was never set), so match those clips to stops by
what they show; the PNW GoPro (GX files, 4K HEVC) has correct dates.
To browse, grab frames from each clip with AVFoundation rather than opening
the files whole; they run to gigabytes.

A trip chapter can hold a short silent clip as a row:

```yaml
- video: zion-tunnel.mp4
  poster: zion-tunnel.jpg
  alt: "What the clip shows, for screen readers."
  caption: "Optional, light, in Derek's voice."
```

It plays muted on a loop at full width while on screen. Cut it from the
original with:

```bash
swift scripts/clip.swift <original> <out.mp4> --start <s> --duration <s> [--flip]
```

Every clip is graded in the same pass, in the site's look, `film` (Derek chose it
on 2026-12-13 to match his photo edits): a white-balance and tone correction
measured once per clip, then softer contrast, lifted blacks, quieter colour,
and blues moved toward teal and muted. The look is defined in `LOOKS` at the
top of the script; `--look none` keeps the camera's colour, `--lut f.cube`
adds a LUT exported from Final Cut Pro or Lightroom, and `--still` writes just
the graded frame at `--start`, to compare looks. A change to the look applies to clips cut after it; published clips keep the
look they were cut in unless Derek asks for them to be re-cut (under new file
names, because of the cache, below).

H.264 at 1920 wide, 4 Mbps, 30 fps, no sound and no metadata, about 5 MB for
12 seconds; `--flip` turns upside-down hood-mounted GoPro footage the right
way up. It also writes `<out>.jpg`, the first frame, as the poster. Keep clips
to about 10 to 12 seconds. Write them to `public/local-media/<slug>/` first
(ignored by git): in `npm run dev` a clip found there is played instead of the
R2 copy, so Derek can review new clips before they are public. Once he
approves, upload both to R2 under the entry's slug and delete the local copies:

```bash
npx wrangler r2 object put derekattewell-media/<slug>/<file> --file <file> --content-type video/mp4 --cache-control "public, max-age=31536000, immutable" --remote
```

(`image/jpeg` for the poster.) Uploads are cached for a year, so a re-cut
clip gets a new file name. Clips are served as they are (`mediaUrl` in
`src/lib/media.ts`), and posters are resized like photos.

## Previews

A push to any branch but `main` builds a preview on workers.dev. Previews
show drafts and leave out every family entry, because the /family/ sign-in
does not cover workers.dev (`isPreview` in `src/lib/entries.ts`).

## Design

The layout restores the old Squarespace site (BRIEF section 12): a white
sidebar with the name and a small nav, and the photos to its right, each shown
whole in a small white border (never cropped), with a crossfade, arrow keys,
swipe, and an index of thumbnails in justified rows (each photo keeps its
shape, every row fills the width, nothing is cropped). The photo hangs from the top-right corner,
so the border is even at the top and right; spare width joins the sidebar's
white and spare height falls below. The sidebar shows the series name and
each photo's date and settings. The home page autoplays every 8 seconds (not
under reduced motion, with a pause button).

Typography follows canvas direction C: Geist only (no monospace anywhere;
Derek asked for none), ink `#0f1b2a` and slate `#4f5b69`. The tokens are at
the top of `src/styles/site.css`.

`/about/` is about Derek broadly before it is professional. Above the fold:
creative and analytical together, the things he makes, and his interest in
systems, information and AI. The professional part starts at `#work`, which
"9 to 5" in the nav links to; it is drafted from his positioning document.
Keep it to positioning, the work and background: nothing about pay,
promotion or job searching, which that document also contains.

A journal entry with a `route` is a trip (`src/components/TripPage.astro`):
cover, intro, a route map, then a chapter per stop with a locator map and
rows of photos. Rows name photos by file name and keep every photo whole: a
row's photos share one height and every row fills the full width, so the
edges line up. A row taller than it is wide (a portrait alone) fails the
build: pair it. The map (`TripMap.astro`) is SVG drawn at build time from a basemap in
`src/data/maps/`: coastlines with `scripts/basemap.py` from ISTAT boundaries,
inland trips with `scripts/basemap-overture.py` (OpenStreetMap lakes and
roads via Overture Maps, Natural Earth borders), long coastal road trips
with `scripts/basemap-ne.py` (Natural Earth alone; a basemap with `aspect`
below 1 is drawn tall and set beside the list of stops); for a whole
country, such as Ireland, give it a small `pad` (0.1), `national` borders
only, and whole countries for the inset (`"Ireland,United Kingdom"`); a long country with many stops (New Zealand) reads better full width, at `aspect` 1.25 and `pad` 0.15, where the labels have room (check none overlap, at phone width too). A trip
over water in separate places (Portugal: São Miguel, Madeira, Lisbon) is in
`parts`: the entry's map shows one dot per part joined by flights, each part
with a `map` gets its own map and heading, and a stop starts a part with
`part:` (a flight into it is `by: air`). An island's map comes from
`scripts/basemap-island.py` (OpenStreetMap coastline, lakes and main roads via
Overture, Natural Earth for the inset). A name near a map's right edge can
sit under its dot and end there (`label: below-left`). For a topographic map
`scripts/relief.py` adds shaded relief and contours from the Copernicus DEM as
one image in R2 under `maps/`. Each basemap carries its own `credit`, shown
under the map. Stops are typed in by hand at town level; never use
photo GPS on a map. The line between stops follows real roads (or trails, on
foot): `python3 scripts/route.py <slug>` routes each road and foot leg through
its `via` waypoints over OpenStreetMap data from Overture and writes
`src/data/routes/<slug>.json`. A via must be on the road or trail taken (a
town on the highway, a pass); put a stop on the road or trail too, not in the
middle of a lake. Check every leg by eye. The build fails if a stop or via no
longer matches that file, so rerun the script after changing one. Keep the
words light and in Derek's voice, describe only what the photos show, and
leave anything personal for him to write.

A journal entry with `stay` and `days` instead of a route is a stay (a cottage
weekend): the same page, a chapter per day, and one map of where we stayed
beside the days, made by `scripts/hike.py` from `stay.map` (a box and
labels; `kind: town` for a town, `kind: home` for where we stayed, at the spot
Derek gives). Upload its relief image to R2 under `maps/` like a trail map's.
A stay must be `visibility: family`: its map marks a home.

Nav items without a page are listed in `src/site.ts` with no `href` and show
dimmed; give one an `href` once its page exists.

The design skills in `.claude/skills/` (design-taste, frontend-design,
web-design-guidelines) apply to any design work here.

## Layout

```
BRIEF.md                    strategy and decisions: read first
src/content.config.ts       the content model: one `entries` collection, six kinds
src/content/entries/        one Markdown file per entry; the file name is the URL
src/content/fixtures/       test entries for npm run verify only
src/lib/entries.ts          the only place that decides which entries a page may use
src/lib/media.ts            photo key -> resized URL and srcset
scripts/photos.mjs          strip metadata, upload to R2, write the photo list
scripts/clip.swift          cut a short silent web clip and poster from a video original (macOS)
src/pages/[slug].astro      public and unlisted entries, at /<slug>/
src/pages/family/           family entries, at /family/<slug>/, behind sign-in
src/pages/sitemap.xml.ts    public entries only
src/pages/about.astro       about Derek, then his professional work at #work (headshot in R2 at about/headshot.webp)
src/site.ts                 the sidebar nav, social links and the series the home page opens on
src/layouts/Base.astro      the shell: white sidebar (top bar and drawer on phones) and content
src/components/GalleryPage.astro  full-screen photo gallery for the home page and series pages
src/components/TripPage.astro     journal entries with a route: map, chapters, rows of photos
src/components/TripMap.astro      the route map, drawn at build time from src/data/maps/
scripts/basemap.py          makes a coastline basemap from ISTAT boundaries (needs shapely)
scripts/basemap-overture.py makes an inland basemap: lakes, roads, borders (needs pyarrow, shapely)
scripts/basemap-ne.py       makes a long coastal basemap from Natural Earth (needs shapely)
scripts/basemap-island.py   makes an island basemap: coastline, lakes, main roads (needs pyarrow, shapely)
scripts/relief.py           adds a topographic relief image to a basemap (needs rasterio, matplotlib)
scripts/route.py            routes a trip's legs along real roads and trails (needs pyarrow, shapely, networkx, pyyaml)
src/data/routes/            one file per trip: the way each leg went, drawn by TripMap
src/styles/site.css         all styling; fonts are self-hosted in public/fonts/
scripts/verify-build.mjs    the visibility check
wrangler.jsonc              Cloudflare: the Worker, its static assets and both custom domains
worker/index.js             the Worker's entry: site.js with Cloudflare Access sign-in
worker/site.js              www redirect, family sign-in check, family media, comments API, dist/
worker/dev.js               site.js with a pretend sign-in, for wrangler dev only
migrations/                 the comments database's schema (D1)
src/lib/comments.ts         the comment threads on a trip page, for a signed-in visitor
```

`src/content/fixtures/` holds two test entries, one family and one unlisted,
that only `npm run verify` builds (`VERIFY_FIXTURES=1`), so the visibility
rules are always exercised; verify fails if either is missing. Never put real
content there.

The sidebar's Journal item lists the newest public journal entries
(`latest` in `src/site.ts`, by `short` name or title), plus the entry being
read, then "All entries" to `/journal/`.
