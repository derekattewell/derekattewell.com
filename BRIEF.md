# derekattewell.com: project brief

The reference document for every decision on this site. When a choice comes up
that this file does not settle, settle it here first, then build it.

Started 2026-12-11, from scratch. Nothing from the earlier `website` repo
(February 2026) is carried over: not its code, not its strategy.

---

## 1. What this is

A long-term home on the internet: one place where everything Derek makes
lives, shown to different people at different levels of access. It is not a
portfolio with a blog attached, and it is not a job-search site. Career is one
part of it.

It should still make sense in ten years. That rules out anything that locks
the content into one tool, and it means URLs, once published, do not change.

## 2. Who it is for

| audience | what they need |
|---|---|
| Professional visitors: recruiters, collaborators, peers | who he is, why he is credible, a way to reach him |
| People interested in the creative work | the photography, film and other work, presented well |
| Friends and family | trip journals; the family history |
| Derek | a permanent, well-kept archive he controls |

## 3. Positioning

**One person, one body of work.** The site does not split Derek into a
professional and a creative, and does not ask the visitor to pick one. The
home page says who he is in a sentence or two and shows a mix of work from
both sides. A dedicated page makes the professional case for whoever wants it.

In his words: a mix of creative and analytical. A discerning eye and
sophisticated taste in visual form. A tendency toward systems thinking and
problem solving that probably comes from a background in science, and that is
at least the common thread between the two sides.

That thread is the identity: **the same habits of attention applied to
different material.** A photograph, a product, a go-to-market system and a
family history are all things to be observed carefully, structured well and
finished properly.

**The site is the evidence.** It does not claim taste; the care in its making
shows it. Every page is held to that standard, which is why sections are built
one at a time and finished before the next.

## 4. Principles

1. **One content model.** Everything published is an entry. Sections are
   views over entries, not separate silos.
2. **Featured is a setting, not a place.** The portfolio is the set of
   featured entries. Promoting or retiring a piece changes a setting, never
   moves or copies anything.
3. **Visibility on every entry**: public, unlisted (reachable by link, hidden
   from navigation and search) or family (sign-in required).
4. **Posting must be cheap.** If putting up a trip takes an evening, it will
   not happen. Lightroom export to a Dropbox folder, then a request to Claude,
   is the whole workflow.
5. **Own the data, in plain formats.** Words in Markdown, structured data in
   text files or a database Derek controls, media in his own storage. Any of it
   can be moved to another tool without loss.
6. **Private stays private.** Family data, living relatives and unlisted
   material never sit in a public repository or a public URL.
7. **Durable URLs.** Once a URL is published it keeps working.

## 5. Content model

Every entry has a **kind**:

| kind | what it is |
|---|---|
| project | professional work: a case study, a system, a product |
| series | a set of photographs with a through-line |
| film | a video piece |
| writing | an essay or piece of thinking |
| journal | a dated dispatch: a trip, an event, a set of photos not meant for the portfolio |
| link | a project that lives elsewhere (Slope and others), with its own entry here |

And these fields, common to all kinds:

| field | meaning |
|---|---|
| title, slug | slug fixed once published |
| date | when the work was made or the event happened, not when it was posted |
| summary | one or two sentences, used in indexes and link previews |
| visibility | `public`, `unlisted`, `family` |
| featured | in the portfolio or not |
| tags / collections | cross-cutting groupings (a place, a theme, a client) |
| cover | the image that represents it |

Kind-specific fields (a series' photo list, a film's video id, a project's
role and outcome) are defined when each kind is built.

## 6. Site structure (draft)

To be settled during design; names especially are placeholders.

- **Home**: who he is, briefly; a mixed selection of featured work; what is recent
- **Work**: every featured entry, filterable by kind
- **Journal**: public journal entries (trips so far), newest first, each with its cover; also listed in the sidebar (see section 12, 2026-12-13)
- **About**: the person and the professional story, with a clear way to get in touch
- **Elsewhere**: projects that live on their own sites
- **Family**: the family history and family-only posts, behind sign-in

## 7. Family history

Research is manual for now; a viewer will be built later. To keep the research
from being trapped in notes, it is recorded as structured data from the start:

- **Person**: names (with variants and spellings as found), sex, living or not
- **Fact / event**: birth, marriage, death, residence, occupation, migration;
  each with a date (exact, approximate or a range) and a place
- **Relationship**: parent/child and partner, each with its own evidence
- **Source**: a census, register, certificate, headstone, a relative's account;
  each fact cites the sources it rests on, and conflicting sources are kept
  side by side rather than resolved silently
- **Research notes**: what was searched, where, and what was not found

Living people are family-only by default; deceased ancestors may be public
later if Derek chooses. The format must be exportable to GEDCOM, the standard
genealogy interchange format, so the data can move to or from other tools.

## 8. Media pipeline

1. Derek exports from Lightroom to a Dropbox folder: `Website/YYYY-MM Name/`.
   Exports include all metadata, so titles, captions and keywords written once
   in Lightroom carry through.
2. Claude pulls the folder, makes web derivatives, uploads originals to R2,
   and drafts the entry.
3. Images are resized and reformatted per screen at delivery time, from the
   originals.

Short silent clips in journal entries go to R2 beside the photos and play
as plain video files. Longer films with sound go to Cloudflare Stream: the
site's own player, no third-party branding or recommendations.

Media never goes in git.

## 9. Infrastructure

| layer | choice | why |
|---|---|---|
| domain | derekattewell.com, registered at GoDaddy, DNS on Cloudflare | same arrangement as slopegolf.app; no existing email or site on the domain, so the move is clean |
| framework | Astro | content-first, static by default, interactive pieces only where needed (galleries, the tree) |
| hosting | Cloudflare | one account with Slope; preview URL per branch |
| images | Cloudflare R2 + image transformations | cheap storage, no fees for views, sized per screen |
| video | R2 for short silent clips; Cloudflare Stream for films | clips: no extra service or player, pennies to store; films: adaptive quality, own player, no branding |
| family sign-in | Cloudflare Access, email one-time code | free at this scale, no passwords to manage; replaceable with custom sign-in if its look is not good enough |
| repository | `derekattewell/derekattewell.com`, private | holds unlisted and family material |
| authoring | Markdown in the repo, written with Claude | no CMS; revisit only if posting without Claude becomes a need |

## 10. Order of work

1. **Brief**: this file.
2. **Inventory**: what work exists, by kind; what can be discussed publicly.
3. **Design direction**: references from Derek, then two or three distinct
   directions built as live pages to react to. Most of the time goes here.
4. **Foundation**, in parallel with 3: hosting, domain, content model, the
   photo pipeline, family sign-in; styled with placeholders.
5. **Sections**, one at a time, each finished before the next.

## 11. Open questions

- Design references and direction (deferred by Derek, 2026-12-11).
- The inventory: "quite a lot", not yet counted.
- Derek's existing professional writing about himself: to be gathered and
  used as the starting material for About.
- Section names.
- Whether deceased ancestors are ever public.
- Moving an entry between family and public changes its URL (`/family/x/`
  to `/x/`); acceptable so far, revisit if it bites.

## 12. Decisions

| date | decision |
|---|---|
| 2026-12-11 | Start from scratch; earlier repo and strategy not carried over |
| 2026-12-11 | Long-term home; career is one part |
| 2026-12-11 | Positioning: one person, one body of work |
| 2026-12-11 | No email or existing site on the domain |
| 2026-12-11 | Posting goes through Claude; no CMS |
| 2026-12-11 | New private repo |
| 2026-12-11 | URLs: an entry lives at `/<slug>/` whatever its kind or featured state, so promoting or re-categorising never moves it; family entries at `/family/<slug>/`. Section names are reserved and cannot be slugs |
| 2026-12-11 | Canonical address is derekattewell.com; www redirects to it |
| 2026-12-11 | Deploys come from GitHub through Cloudflare Workers Builds: `main` is production, other branches get preview URLs |
| 2026-12-12 | Photo files are published with all metadata stripped except the colour profile; useful details live in the entry instead |
| 2026-12-12 | Branch previews show drafts and never include family entries |
| 2026-12-11 | Visibility is enforced at build and checked against the built HTML by `npm run verify` |
| 2026-12-12 | First design is a restoration of the old Squarespace site: a narrow white sidebar with a small nav, photographs filling the rest of the screen, Julius Sans One and Cabin. The home page opens full screen on a series (landscape-orientation photos, cropped to fill); series pages show each photo whole. The old nav structure stays for now, with items that have no page yet shown dimmed |
| 2026-12-12 | Fonts are self-hosted from `public/fonts/` (SIL Open Font License), not fetched from Google at build or view time |
| 2026-12-12 | Section names `photography`, `illustration`, `video`, `projects` and `contact` are reserved for later section pages |
| 2026-12-12 | Gallery photos are never cropped: the home slideshow and series pages both show each photo whole inside a small white border (replaces the cropped full-screen home page) |
| 2026-12-12 | Landscapes published as the first public series and the home slideshow |
| 2026-12-12 | Typography follows design direction C ("The thread"): Geist for text and Geist Mono for details, in an ink and slate palette. Replaces Julius Sans One and Cabin. The photo-first layout stays |
| 2026-12-12 | Gallery photos hang from the top-right corner: the white border is even at the top and right, spare width joins the sidebar's white, spare height falls below the photo |
| 2026-12-12 | The home slideshow changes every 8 seconds with a 1.4 second crossfade |
| 2026-12-12 | /about/ is the professional page, drafted from the positioning document. It never mentions pay, promotion or job searching. "9 to 5" in the nav points to /about/#work. The headshot is `about/headshot.webp` in R2 |
| 2026-12-12 | No monospace type anywhere: Geist alone, with tabular figures for dates, settings and counts (Geist Mono dropped) |
| 2026-12-12 | /about/ opens on Derek broadly (creative and analytical, the things he makes, systems, information and AI) and only then turns to professional work at /about/#work, where "9 to 5" lands |
| 2026-12-12 | Landscapes holds the whole `Photos/Portfolio/Landscape` export (116 photos) and a new Adventure series holds `Photos/Portfolio/Adventure` (75), both in file-number order. About a dozen photos appear in both series, as on the old site. The `Wallpapers` exports are crops of the same photos and are not published |
| 2026-12-12 | The photo index uses justified rows: every thumbnail keeps its own shape, photos in a row share one height and each row fills the width. Replaces the uniform 3:2 grid, which left white space around portrait photos |
| 2026-12-12 | Trips are journal entries with a `route`: a title and cover, a few lines, a route map, then one chapter per stop (a short paragraph, a small locator map, rows of photos). Words stay light; the photos carry it. First one: Sicily, June 2026 (`/sicily-2026/`), 104 of the 109 photos (only near-duplicates left out; Derek asked for more than the first cut of 59) |
| 2026-12-12 | Trip maps are drawn at build time from ISTAT boundaries (CC BY 4.0, credited under the map), with no tile service or map script. Stops are placed by hand at town level; photo GPS is never drawn or published |
| 2026-12-13 | Second trip: the Great Divide Trail, 29 August to 4 September 2020 (`/great-divide-trail-2020/`), 166 of the 214 photos in the 2-Star export (near-duplicates left out). It starts at the Mount Shark trailhead (Derek confirmed). Published the same day at Derek's request; the other camps and the exit point were read from the photos and are still to be confirmed. The "3-Star copy" export also held a personal phone photo, which was left out and must never be published |
| 2026-12-13 | Inland trip maps come from `scripts/basemap-overture.py`: lakes and highways from OpenStreetMap via Overture Maps (ODbL, credited under the map) and borders from Natural Earth (public domain), drawn the same way as the coastline maps: grey land, white water. The caption under every map is made from how the trip travelled and the basemap's own credit |
| 2026-12-13 | The Great Divide Trail map is topographic (Derek asked): shaded relief, 100 m contours (heavier every 500 m) and glaciers, rendered by `scripts/relief.py` from the Copernicus 30 m DEM into one image in R2 (`maps/canadian-rockies-relief.png`, served resized like a photo) and laid under the route, lakes and names, which stay vector. Credit for the Copernicus DEM and OpenStreetMap under the map. Coastline maps stay as they are |
| 2026-12-13 | Third trip, started as a draft: the Pacific Northwest, 19 May to 1 June 2018, Vancouver to San Francisco (`/pacific-northwest-2018/`, slug and title to be confirmed by Derek before publishing). 164 of the 168 photos in `Travel/PNW/PNW_friends` (which holds all of `PNW_web`); only four near-duplicates are left out. Derek says the trip began at Bram and Susie's wedding in Vancouver on 20 May, so the Vancouver chapter (19–20 May) ends with six of the 66 photos in `Photos/Events/Brams Wedding` (he asked for only a few), and the summary opens with the wedding. At Derek's request the close-up portraits went in too, with Portland (26 May, the rhododendron portraits) as its own chapter. Places were read from the photos and are to be confirmed. The camera clock was three hours ahead of Pacific time, so each photo's date is the local date (taken minus three hours) |
| 2026-12-13 | Long coastal trips get a basemap from Natural Earth alone (`scripts/basemap-ne.py`: land, lakes, rivers, highways by number, borders; public domain, credited under the map). A map taller than it is wide stands beside the lede and the list of stops instead of below them, its chapter maps are narrower, and the scale bar picks the first round length (10, 20, 50 km and up) that reads at the map's size |
| 2026-12-13 | Derek confirmed that friends are fine to appear in photos on every page of the site (the Pacific Northwest portraits and the Great Divide Trail included), and that the corgi in San Francisco is Benji. Title, slug and the places read from the photos are still to be confirmed before publishing |
| 2026-12-13 | Fourth trip, started as a draft: the American Southwest with Brian King, 22 to 30 October 2016 (`/american-southwest-2016/`, slug and title to be confirmed by Derek before publishing). Nine chapters: Death Valley, Yosemite, the Eastern Sierra, Nevada, Zion, Bryce Canyon, Lake Powell, Monument Valley and the Grand Canyon. 154 of the 160 photos in `Photos/Travel/Southwest` are used, leaving out six near-duplicates; the subfolders there (test, Stock, portrait) are not used. The camera clock was on Eastern time, so dates are shifted back three hours in California, Nevada and Arizona and two in Utah and the Navajo Nation. The map uses a Natural Earth basemap (`american-southwest`); the drive from Death Valley to Yosemite is drawn over Tioga Pass, and the Nevada stop at Tonopah, both guesses to confirm. Brian is named in the summary and intro only, not in alt text. |
| 2026-12-13 | Trip maps follow real roads and trails (Derek asked): `scripts/route.py` routes every road and foot leg along OpenStreetMap (via Overture Maps, ODbL, credited under each map) and stores the way in `src/data/routes/<slug>.json`; the build fails if a stop or via changes without rerouting. By road it takes the quickest way, by foot the shortest along trails, preferring waymarked hiking routes such as the Great Divide Trail and avoiding named scrambles. Vias are now waypoints on the road or trail taken: Sicily and the first and last Great Divide Trail legs no longer need theirs, and the Southwest crosses Nevada by Highway 375 (Rachel, Caliente) rather than back through Las Vegas. Stops that sat in a lake or off the road moved onto it: Marvel Lake, Lake Magog, Og Lake and Egypt Lake onto their lakeside trails, the Mount Shark trailhead, Hurricane Ridge's visitor centre for the Olympic Peninsula, and the Monument Valley visitor centre. The Southwest starts and ends in Las Vegas (Derek confirmed), drawn as an unnumbered stop with no chapter. Legs still ahead on a chapter map are drawn a shade darker than the basemap's roads so they read as route. Still guesses to confirm: Tioga Pass from Death Valley to Yosemite, Cottonwood Canyon Road from Bryce to Page, and the road round Tacoma rather than a ferry to the Olympics. |
| 2026-12-13 | Published the Pacific Northwest (`/pacific-northwest-2018/`) and the American Southwest (`/american-southwest-2016/`) at Derek's go-ahead, with the road- and trail-following maps for all four trips; both slugs are now permanent. The Southwest opens on the figure on the dune crest under the storm (southwest-13), which Derek counts among his best photos; it also stands alone at full width in the Death Valley chapter |
| 2026-12-13 | The example entries are gone (Derek: real entries only). `npm run verify` instead adds two test entries from `src/content/fixtures/` (one family, one unlisted), which no other build reads, and fails if either is missing. `/journal/` lists journal entries only, each with its cover, date, place and summary |
| 2026-12-13 | Journal joins the sidebar after Projects and opens out to list the five newest entries by a short name (`short` in the frontmatter, else the title), then "All entries", which links to `/journal/` and gives the count once the list is cut short. The entry being read is always listed, even when older, so the list stays five or six lines however long the journal gets |
| 2026-12-13 | The Pacific Northwest opens on the figure on the dune crest against the sun at the Oregon Dunes (IMG_1424), Derek's choice; it also leads the Oregon Dunes chapter |
| 2026-12-13 | Journal entries can hold short silent clips (Derek asked): a `video` row plays a 10 to 12 second loop at full width, muted, only while on screen, and still with controls under reduced motion. Clips are cut from the camera originals with `scripts/clip.swift` (macOS, no other software: H.264, no sound, no metadata, about 5 MB, flips upside-down GoPro footage) and stored in R2 at `<slug>/<file>` with a poster frame, not Cloudflare Stream: Derek chose R2 for clips, since it needs no subscription or player library. Stream stays the plan for longer films with sound. First five in the American Southwest: Badwater, an open road in Nevada, the Zion tunnel, the Bryce hoodoos and the Monument Valley road |
| 2026-12-13 | Eleven clips in the Pacific Northwest, matched to stops by the GoPro's dates (correct on this trip): the Vancouver seawall, Gas Works Park, Hurricane Ridge, Ruby Beach, Cape Perpetua, the Oregon Dunes, Sunset Bay, Samuel H. Boardman, Prairie Creek, the Sonoma road and the Golden Gate. No wedding footage (a private event). New clips are reviewed in `npm run dev` from `public/local-media/<slug>/` before they go to R2 |
| 2026-12-13 | Clips are colour-graded as they are cut, in one look for the whole site, `film`, Derek's choice to match his photo edits: a white-balance and tone correction measured per clip, then softer contrast, lifted blacks, quieter colour, and blues moved toward teal and muted. All sixteen published clips re-cut in it under new names (`-film`), and the Pacific Northwest gains fifteen more, about two per stop, covering Cannon Beach, the Gorge, Portland and Fort Bragg for the first time |
| 2026-12-13 | The film look mutes its blues further (saturation 0.65, was 0.78), Derek's call, for clips cut from now on; the published Southwest and Pacific Northwest clips stay as they are |
| 2026-12-13 | Twenty-one clips in the Great Divide Trail, two to five per stop, matched by the GoPro's dates (correct on this trip), cut in the film look with the more muted blues. `scripts/clip.swift` now holds clips to 30 fps; grading had been passing the GoPros' 60 fps through, so the published Pacific Northwest clips and Badwater are 60 fps, left as they are |
| 2026-12-13 | A journal entry for Ireland (29 August to 8 September 2018), from Derek's 180 Lightroom exports in Dropbox; 162 are on the page, with alt text written by looking at each. Derek's call: it is public and includes relatives (portraits, the family visit near Meelick, the dinner at the farm). The route (Galway, Meelick, Cliffs of Moher, the Killimer to Tarbert ferry, Killarney, Cork, Westport, Giant's Causeway, Belfast, Dublin) is Derek's, confirmed; town-level stops typed by hand, with dates checked against the phone clips (Dublin was 7 to 8 September, Belfast 6 September). The dairy farm outside Cork is a private home, so it is not a stop on the map: it is told under Cork. The map is a whole-country Natural Earth basemap with only the national border, and an inset of Ireland and Britain |
| 2026-12-13 | Twenty-two clips in Ireland, cut in the film look from the GoPro (2.7K at 120 fps, its clock never set, so matched to stops by what they show) and two landscape phone clips (the tune in the farmhouse kitchen, a session in a Dublin pub). Five phone clips filmed upright (Clew Bay, the Causeway twice, the hurling, the flight home) are left out: a portrait clip does not fit a full-width row. The Cork stop now also tells the morning at the old Jameson distillery in Midleton |
| 2026-12-13 | Image transformations are on Cloudflare's paid plan (Derek turned it on): the free 5,000 unique transformations a month ran out once Ireland went up (error 9422, photos broken site-wide). About 950 photos at up to six widths need more than 5,000 a month; the paid plan includes 5,000, then $0.50 per 1,000. Sizes are still made on request, not stored |
| 2026-12-13 | A journal entry for New Zealand (19 February to 7 March 2020), from Derek's 159 Lightroom exports in Dropbox; 157 are on the page, with alt text written by looking at each. The Canon's clock was about 16 hours off, so photos were dated by lining them up with the phone's; `taken` holds the corrected NZ date. Route confirmed by Derek: flew into Christchurch, a loop of the South Island by car and tent (Aoraki/Mount Cook, Wānaka, Lake Hāwea, Glenorchy, Milford Sound, a night on Doubtful Sound, the Haast Pass, Fox Glacier, Arthur's Pass, Castle Hill), then flew to Auckland for the Coromandel, Waiheke Island and Piha with friends. Campsites are not named or mapped. Basemap: whole country, inset of Australia and New Zealand; `scripts/basemap-ne.py` now takes `Region@Country` for a region name two countries share. The map is full width (aspect 1.25): beside the stops it was too small for the labels. `scripts/route.py` now joins road ends that meet at one point but were never connected in the data (the Milford Road north of Te Anau), and routes over the part of the network nearest the waypoints rather than the biggest (farm roads over the divide outnumber the Haast highway); re-running Ireland with it fixed its Cliffs of Moher to Killimer leg, which had been a near-straight line. 22 GoPro clips, from 156; the GoPro clock was on Toronto time, so NZ time is its date plus 18 hours (its photos then sit within 0.2 km of the phone's). The phone's 150 clips are almost all upright, so none are used |
| 2026-12-13 | A journal entry for Portugal (28 May to 10 June 2019), from Derek's 96 Canon exports in Dropbox; 95 are on the page (IMG_9022 is the same frame as its edit), with alt text written by looking at each. Route confirmed by Derek: São Miguel in the Azores (Ponta Delgada, Nordeste, Furnas, Sete Cidades, Mosteiros, Caldeira Velha), a flight to Madeira (a cabin at Achadas da Cruz, Porto Moniz, Ribeira da Janela, Seixal, Ponta de São Lourenço, Funchal, Pico do Arieiro, Ponta do Sol), then Lisbon; dated from the Canon (its clock close to right) and the GoPro's GPS. Derek chose a map per part: trip entries can now be in `parts`, each with its own heading, dates and map; the entry's map shows the parts as dots joined by flights, with no inset. A part that is one stop of its own name with no map (Lisbon) shows only that chapter. New `scripts/basemap-island.py` for the islands; `scripts/route.py` now simplifies each run of stops between flights at its own scale, so island roads keep their bends |
| 2026-12-13 | Fixes to every trip map, found while checking Portugal: a numbered stop on a map linked to a missing page (its href lacked the `#`), so clicking one gave a 404 on all live trips; it now jumps to the chapter. A map whose box is too small to see on the corner inset (the Great Divide Trail, the Portuguese islands) shows a ring there instead. New Zealand's full-width map crowds its labels at phone width (about 30 touching); left as it is for now |
| 2026-12-13 | Nineteen clips in Portugal, cut in the film look from the GoPro (2.7K). Its video clock was close to UTC, which is Azores time, and about 30 minutes behind the Canon, so clips were matched to stops by date and by what they show. Left out: footage with the camera lens, a phone or hands in frame, crowded streets with strangers close up (Funchal, the Bica funicular), the hotel pool at Ponta do Sol and the villa near Santa Bárbara. The page now also mentions the evening in the Furnas hot pools and the surf lesson at Santa Bárbara beach, both seen in the clips |
| 2026-12-14 | A journal entry for Europe, 2 to 25 July 2014 (`/europe-2014/`, title and route confirmed by Derek): Zurich, the Aletsch Glacier, Berlin for the World Cup final, Prague, Vienna, Ljubljana, Bled, Bohinj and Innsbruck, on one map of central Europe (`central-europe`, from `scripts/basemap-ne.py`). All 149 photos in Dropbox `Travel/EUROPE/All` (the other folders there are subsets of it), from the Canon Rebel XS, with alt text written by looking at each; the cover is Lake Bled from above (IMG_9624). Derek says they took the bus from Zurich to Berlin, then a rented car from Berlin to Prague and the rest of the cities: those legs follow the roads (the bus leg passes through Zurich after the Aletsch day). Zurich to the Aletsch Glacier was by train (Derek): drawn along the railway through Bern, the Lötschberg base tunnel, Visp and Brig, the usual way, which Derek didn't spell out. Ljubljana, Bled and Bohinj sit close together on the map, and their marks crowd at phone width |
| 2026-12-14 | `scripts/route.py` routes a long drive (a leg wider than 1 degree) on motorways and trunk roads alone, in 2-degree tiles, with every road only within half a degree of its stops and vias: every street across a country would be millions of segments the quickest way never uses. |
| 2026-12-14 | `scripts/route.py` routes rail legs too, along mainline and narrow-gauge track (no trams, metros or funiculars), the shortest way through the stations given as vias, so a train leg follows the real line instead of a smooth curve. |
| 2026-12-14 | The Europe map was too tall at full width (about 1250 px on a wide screen; Derek): `central-europe` is now 1.7 wide to 1 tall, about 800 px, over a wider basemap (bbox -1 40 25 58), with a margin of 0.17 so the Ljubljana and Aletsch labels stay inside the map at phone width. |
| 2026-12-14 | Trip types (Derek): each trip entry gets a type: journey, canoe, ski, beach, cottage or weekend. Journeys are the Journal proper, a high bar (a route, several days, photographs for strangers), listed in the Journal and its sidebar. Canoe trips are public, in their own group on the Journal page, with campsites as stops and paddle legs drawn by hand. Ski, beach, cottage and weekend trips are family albums by default, in a lighter format (no route; an album for beach and weekends, one entry per summer for the cottage), or stay in Dropbox. The type never changes the URL, so a trip can move between groups. Single photographs from family trips can still be public in Photography series, without the trip |
| 2026-12-14 | Photos of Derek's kids are never public, whatever the entry's visibility (Derek). Adult family in context, as in Ireland, can be public; intimate family photos (a beach week) are family-only |
| 2026-12-14 | Next journeys for the Journal (Derek): the Rockies, July 2017; Banff, December 2016; the South, March 2015 (Derek's own photos on a Rebel T3i, one of his first trips, before the 6D) |
| 2026-12-14 | Dropbox/Photos is to be reorganized (Derek agreed the direction): Trips/ by type (Journeys, Canoe, Ski, Beach, Weekends), one folder per trip named `YYYY-MM Name`, `All` and `Selects` inside; Cottage by year; Kids becomes Family; Events and Social merge; Projects becomes Work; Minolta becomes Film; Dump and Other become Inbox; best-of folders become Lightroom collections. One step at a time. `Photos (CLAUDE DO NOT TOUCH)` is Derek's untouched copy and is never modified |
| 2026-12-14 | Family sign-in is an emailed code (Derek): Cloudflare Access with the one-time PIN login only, an allow-list of family emails, one month per device before a new code. No passwords, accounts or Google button. Family photos and clips live in a second, private R2 bucket, `derekattewell-family`, with no public address; their keys start `family/` (`scripts/photos.mjs --family`) and the Worker serves them at `/family/media/`, resized through the Images binding to the site's widths. The Worker also checks the Access token itself on every `/family/` request and refuses all of them until `ACCESS_TEAM_DOMAIN` and `ACCESS_AUD` are set, so a mistake in the Access settings can't expose anything. Derek set up the Access application in the dashboard: team `muddy-snow-0c17` (Cloudflare's generated name; if it is renamed, `ACCESS_TEAM_DOMAIN` must change with it). A family photo is never a link preview, and `npm run verify` fails if a page outside `/family/` shows one |
| 2026-12-14 | Dropbox/Photos reorganized (all exports; Lightroom's originals are on the PHOTO 4TB drive and don't depend on it). Trips/ is Journeys (Europe, South, Southwest, Banff, Rockies, Pacific Northwest with its raw dump inside, Ireland, Portugal, New Zealand, Great Divide Trail, Tofino 2021 and the 2024 Sabbatical, both real trips per Derek, Sicily), Canoe (Algonquin split into its 2017, 2018 and 2019 trips), Ski (Fernie23 kept whole as 2023-01: its January 2016 dates are a GoPro clock), Beach (Jamaica kept as one folder, per Derek) and Weekends; every trip folder is `YYYY-MM Name`. Events and Social merged into Events, dated by photo, except Graduation and Basement (camera clock unset). The Ottawa wedding and the 2015 Connor Grad set moved from Travel to Events. Kids became Family, Projects Work, Minolta Film; Portfolio, Prints, Instagram, Outgoing and Waterfalls are under Selects; Dump and Other under Inbox. Inside each folder nothing changed yet (rating subfolders such as 2-Star or Best stay). New entries take photos from these paths. Two different exports were both named IMG_2792.jpg in the merged Minneapolis folder; the second is `IMG_2792 (2).jpg`, copied back from Derek's untouched backup |
| 2026-12-14 | A journal entry for the American South, 21 to 29 March 2015 (`/american-south-2015/`, title and route confirmed by Derek): one of his first trips, on a Canon Rebel T3i, before the 6D. Seven chapters: Palm Coast and the foggy coast at Washington Oaks, Savannah, Old Sheldon Church, Charleston and the Angel Oak, a night camping in the Great Smoky Mountains, New Orleans, and Panama City Beach with the longleaf pines. Asheville, Nashville and Mobile were stops too (Derek) but have no photos, so they are named on the map without a number or chapter. The city photos of 27 March were first placed in Atlanta by guess; Derek corrected the route (no Atlanta: Nashville, then New Orleans), and their palms and the river floodwall put them in New Orleans. They flew in and drove a rented minivan, starting and (Derek thinks) ending at Palm Coast: the map is a loop, with the drive back from Panama City Beach as a last leg to Palm Coast again, which takes no second number or chapter. The airport isn't recorded, so there is no flight leg. 32 of the 33 photos in `Photos/Trips/Journeys/2015-03 South` (IMG_2693-2, a second edit of the minivan photo, is left out), alt text written by looking at each; the cover is the three people wading into the fog (IMG_2469). Basemap `american-south` from Natural Earth, 1.7 wide to 1 tall with state borders and the interstates; all legs follow the roads |
| 2026-12-14 | The main content area's id is `site-main`, not `content`. A browser extension in Derek's Chrome injects `#content { width: 100% }`, which with the sidebar margin pushed every page 264 px past the right edge of the window; extension styles are invisible to the page and to other browsers, so it only showed there. A less generic id avoids it for any visitor with the same extension. The skip link points at `#site-main` |
| 2026-12-14 | A journal entry for California, 11 to 22 April 2024 (`/california-2024/`), from the folder `Trips/Journeys/2024-04 Sabbatical`. Derek: not called a sabbatical; title "California"; California only, Pender Island and Butchart Gardens (26 to 29 April) left out. Seven chapters: the ranch near Paso Robles, Morro Bay, Malibu Creek (Derek: a hike in the Santa Monica Mountains; the Goat Buttes in the photos put it at Malibu Creek State Park), Joshua Tree, Los Angeles (Griffith, a bike ride with a friend, Venice), Point Dume, Santa Barbara. 52 photos, none with the kids in them (any photo where a child of ours is visible is out, even small); friends and strangers in crowds stay. The 6D's clock ran about four hours ahead, so two evening photos have their dates corrected. The Keys View panorama (26858x5691) was scaled to 12000 px wide for upload, since image resizing stops at 100 megapixels. No flight leg: the airport isn't recorded. Basemap `california` |
| 2026-12-14 | Trip pages can have photos of the kids, for family and friends only (Derek). A photo whose src starts `family/` is family-only: uploaded with `photos.mjs --family` to the private bucket, it sits in a trip's rows like any other. The public page at `/<slug>/` leaves out every row that has one, and says under the intro: "There are more photos from this trip, with the kids in them, for family and friends. Sign in with your email to see the whole page." The whole page is built at `/family/<slug>/`, behind the same email-code sign-in, noindex and without a share image. `npm run verify` checks that such a trip has its whole page and that the public page links to it, and still fails if a family photo's address appears on any page outside `/family/`. The cover is never family-only. Friends get in on the same list as family: one Access policy, so anyone on it sees everything under `/family/` (Derek chose one list over two) |
| 2026-12-14 | The California map starts in Los Angeles (Derek): a pass-through stop at LAX, then the drive north to Paso Robles. A trip may start, passing, in a place that has a chapter later on: the pass-through takes no mark of its own, and the later stop keeps the dot, the number and the chapter |
| 2026-12-14 | Family photos are stored at most 3200 px on the long side, the largest size the site shows: `photos.mjs --family` scales them with sips before stripping and uploading (the date, camera and lens are still read from the original). With full-size originals (up to 13.5 MB, 48 megapixels from the iPhone), about a third of the photos on the whole California page failed to load: each one resized fine on its own, so the likely cause is the Worker resizing so many big files at once. The kids' photos were re-uploaded at the new size. Public photos are unchanged: Cloudflare resizes those from the public bucket, not the Worker |
| 2026-12-14 | Inside Dropbox/Photos/Family and Shoots, one naming rule like Trips (Derek approved): event folders are `YYYY-MM Name` from the photos' own dates, in title case with spaces and "&" (no CamelCase, underscores or `25` suffixes), and a smaller pick of the same photos sits inside as `Selects`. Family is Around Home (split by year), Births (2021-04 Elodie with Private and Shareable for the old X-Rated and PG-Rated; 2023-10 Adeline with the pregnancy shoot), Holidays (birthdays included: Elle 5th Bday is Elodie's 5th, per Derek), Outings, Relatives (Attewells by month, Kilackeys), Friends as one dated list, Printing (Photobooks by year, Framing, Old, Grandma Prints) and `2026 Highlights`. Shoots is one dated list; `2018-10 Our Engagement` is Derek's own. Only renames and moves: file counts the same before and after (3,426 and 1,637); 19 empty folders removed, the empty Phone Photos tree among them |
| 2026-12-14 | The same naming rule inside Events, Cottage, Work, Film, Inbox and Selects (Derek: "do the rest"). Event folders `YYYY-MM Name`, a holiday dated by its own month (Labour Day is September); inside each Cottage year the weekends are `YYYY-MM Name` too (`2021-05 May Long`, `2021-06 Father's Day`). Picks of a parent folder are `Selects` (Kids Camp Pics, OttawaSelects, best, baby sharing, V2_selects, Mike+Caroline); `Large`/`Small` for two sizes of the same export; "and" becomes "&". Work projects are dated by their first photo (`2014-11 Info-Tech`, `2016-09 Convenience`, `2017-04 Sparrow`, `2022-11 Bloom Event`). Names left alone where the meaning isn't known: SMR, BATL, CPFCSC, T26, Crok, the Bach folders, `5 D&T` in Kyle & Mel's wedding, Ormershers, Basement and Graduation (camera clock unset). Only renames: file counts unchanged in all six folders. `Cottage/2026/2026-07 US Cottage Weekend` held an exact duplicate of itself, nested (99 photos); Derek said to delete it, so it went to the Mac Trash |
| 2026-12-14 | California: the drive from Los Angeles to Paso Robles went up the coast through Ventura and Santa Barbara (Derek confirmed), so that leg has vias on US-101 at both and its text says so; it was drawn inland before. |
| 2026-12-14 | A journal entry for the Rockies (7–15 July 2017), from the Lightroom exports in `Trips/Journeys/2017-07 Rockies`: V1 (full size, August 2017) preferred where a frame is in it, else V2/V3 (the later exports are near-identical edits); 175 of 236 frames are on the page, scaled to 4000 px like the other public entries, with alt text written by looking at each. The Canon's clock was on Eastern time, two hours ahead, so `taken` holds the local (Mountain) date; nothing was shot on 8 July. Route as proposed and accepted by Derek ("if not I will adjust when I see it live"): Banff (Lake Minnewanka, Two Jack Lake, the Bow Valley Parkway past Morant's Curve), Wapta Falls, Sherbrooke Lake (a best guess from the photos), Takakkaw Falls and Twin Falls, Emerald Lake, Moraine Lake, Peyto Lake, Sunwapta Falls, Maligne Lake (by way of Jasper; Medicine Lake at sunset), Athabasca Falls, the Columbia Icefield and Wilcox Pass, and two days at Lake O'Hara. Friends are not named; campsites are not named or mapped. New basemap `rockies` (Alberta and British Columbia, -118.3 to -115.25, 50.95 to 53.05), tall (aspect 0.85, pad 0.1), since the trip runs north–south and the Banff map stops short of Jasper. |
| 2026-12-14 | Trip pages can carry two kinds of note beside the stop's own text (Derek's idea, tried first on the Rockies). `about` on a stop: facts about the place and its land (what it is, how it came to be, where a name comes from), in the site's voice, checked; the first paragraph shows under "About the place" and the rest opens behind "More about <place>" (a plain `<details>`, no script). `voice` on a stop, or a `{ voice: … }` row between photos: Derek's own words, on a wash beside his pen-and-ink sketch and his name, so his voice is never mistaken for the page's; only words he wrote or told us, never written for him. A page with either sets its intro and chapter text a size smaller (1rem and 0.9375rem); other trip pages are unchanged for now. The Rockies' notes were checked where sources disagree: Takakkaw is given as "more than 300 m, 254 m in its main fall" (totals from 302 to 384 m are published), Wapta Falls as Parks Canada's 30 m by 150 m, and the Lake O'Hara trails as Tommy Link's and Lawrence Grassi's. Sherbrooke Lake's note is about Kicking Horse Pass and the Spiral Tunnels, true whether or not the stop is right. |
| 2026-12-14 | Derek's note on a stop (`voice`) sits in the left column under the stop's name on wide screens (Derek: in the text column it made the section too tall, with awkward white space). The text and map columns span every row, so the note sits snug under the name; on phones it follows the stop's text. At mid widths (48–80em) a chapter's small map now sits in the left column under the name (and under Derek's note), with the text spanning beside it: before, a tall chapter map dropped to the bottom right under the text, on every trip with a tall map. |
| 2026-12-14 | Trail maps (Derek's idea): a stop where we walked can have a `hike` (box, labels, walks through waypoints typed by hand on the trail, never photo GPS), and `scripts/hike.py <entry>` makes a map of its own into `src/data/hikes/<entry>.json`: every trail in the box faint and dashed, our walks routed along the trails (route.py's foot routing; route.py's command-line part now runs only when called directly, with identical output, so hike.py can share it), lakes, streams, names placed where OpenStreetMap has them, and a relief image (Copernicus DEM) in warm stone tones with contours every 50 m and glaciers, uploaded to R2 at `maps/<entry>-<stop>.png`. The warm relief and the walks in rust and ink set it apart from the cool grey road maps. A stop with a trail map lays out in two columns: name, text, the place note and Derek's note down the left; the trail map large on the right with the trip's small map in its corner, and a legend (walk, date, length) and credits under it; on phones it comes last, full width. The page won't build if a stop's `hike` changes without rerunning hike.py. First used at Lake O'Hara: Lake McArthur on 14 July (6.7 km there and back, by Schaffer Lake and the High Level Trail) and the Alpine Circuit on 15 July (8.6 km: Wiwaxy Gap, the Huber Ledges to Lake Oesa, the Yukness Ledges to the Opabin Plateau, and down the East Opabin trail, which is a guess). |
| 2026-12-14 | Trail maps take the site's cool greys, not warm stone (Derek: the yellowish hue didn't suit the page). The relief, contours, glaciers and label halos are grey and blue-grey, still shaded and contoured, which keeps them distinct from the flat road maps. The relief image is now named by its contents (`maps/<entry>-<stop>-<hash>.png`), so a redrawn image gets a new address and no cache can serve the old one. |
| 2026-12-14 | More trail maps on the Rockies page: Sherbrooke Lake (to the upper valley, 14 km there and back; how far up is a guess), Takakkaw Falls to Laughing Falls and Twin Falls (16.9 km), and Wilcox Pass (5.7 km, to the first saddle; a guess). Lake McArthur redrawn from Derek: down by the All Souls' route around the bowl to Opabin Prospect and the West Opabin trail (9.4 km loop). Trail maps can now label waterfalls, glaciers and viewpoints, and take a label placed by hand where OpenStreetMap has no name (`{name, kind, at}`). Walks are routed leg by leg so one can go out and come back part of the way; `route.py`'s snapping now replaces a split trail with its halves (it kept the whole, which made out-and-back stubs when two points fell on one trail; existing route files are byte-identical). On desktop a trail map is kept to about 36rem tall and narrows instead. |
| 2026-12-14 | Great Divide Trail: a trail map and "About the place" notes for each of its seven days (Derek asked for both). Each day's walk is routed between campgrounds and passes typed by hand from OpenStreetMap, not the overview route's rough stops: Mount Shark trailhead (east end of the Watridge Lake Trail) to Watridge Lake; Big Springs to the Marvel Lake camp (BR13); Wonder Pass to the Lake Magog camp; the Nub to the Og Lake camp; the Valley of the Rocks and Citadel Pass to Rock Isle Lake; Simpson and Healy Passes to the Egypt Lake camp; Whistling Pass, Haiduk Lake, Ball Pass Junction and Ball Pass down Hawk Creek to Highway 93. Camps were read from the photos (picnic tables, tents, the cabin), never their GPS; the nights of 29 August (by a lake near Watridge Lake and Karst Spring) and 2 September are not known and are not marked. New label kinds: `camp` (a night's campground, a small rust tent) and `area` (a valley, set like a glacier's name); springs label like waterfalls. A lake's label sits on its biggest piece inside the map. The trip's small map goes in the corner the walk and its names leave emptiest (`src/lib/hike.ts`), and a lake's name at the map's edge hugs the edge. Notes were checked on the web; left out because not confirmed: who named Marvel Lake and the Egyptian names, and "largest alpine meadow in Canada". |
| 2026-12-15 | Great Divide Trail, corrected by Derek: on 1 September they climbed the Nub by the Niblet and Nublet and came down by Elizabeth Lake (the reverse of the first map), and did not camp at Og Lake but pushed on through the Valley of the Rocks to a camp down in the Golden Valley. Marked as Porcupine campground (OpenStreetMap node 815099031, the only campground there, at the foot of Citadel Pass); 2 September now starts there. The chapter keeps the name Og Lake, so its id and anchor don't change. The Valley of the Rocks note moved to that day. |
| 2026-12-15 | Great Divide Trail, from Derek: the first night (29 August) they camped on the shore of Watridge Lake itself, not a designated campground. Marked "Camp on Watridge Lake" where the day's walk ends; the lake's own label is dropped there so the two don't collide. |
| 2026-12-15 | Comments from family and friends on trip pages (Derek). Only people on the Access allow-list can comment, and only they can read comments; nothing about a comment is in a built page. They show right away (no approval); anyone can edit or remove their own, and Derek can remove anyone's (`people.owner`). Every day of a trip has a thread at its end, and every photo one in the slideshow (beside the photo on a wide screen, a sheet from the bar on a phone); a photo with comments shows a small count in its corner. Signed-out visitors see one line under a trip's intro, "Were you there? Family and friends can sign in with their email to read and leave comments", linking to `/family/sign-in?to=<page>` (on trips with photos of the kids, the existing sign-in box says it instead). Stored in Cloudflare D1, `derekattewell-comments` (SQLite: plain, exportable); removing a comment only marks it removed. Commenters choose the name shown on their first comment; other readers never see their email. The Worker moved to `worker/site.js` so a local `worker/dev.js` can stand in for sign-in. |
| 2026-12-15 | The comment box restyled (Derek chose the grey fill from three mock-ups): a soft grey well at rest, white with an ink edge while writing, with who's posting and a smaller Post button inside it. No initials beside comments for now. |
| 2026-12-15 | Stays, the first of the lighter trip types (Derek): a trip where we don't move, such as a cottage weekend, is a journal entry with `stay` and `days` instead of a route. Same page as a trip (`TripPage.astro`): cover, a few lines, then a chapter per day with rows of photos and a comment thread, and every photo in the slideshow with its own comments. In place of the route map, one map of where we stayed (`scripts/hike.py`, filed as "stay": relief, lakes, towns, no trails), beside the list of days, with where we stayed marked (`kind: home`) at the spot Derek gives, never from photo GPS. A stay marks a home, so the build refuses one that isn't `visibility: family`. First one: `/family/us-cottage-weekend-2026/`, 23 to 25 July 2026 on Lake of Bays, Muskoka, with friends mostly from the US; 92 of the 99 exports, four near-duplicates left out, and three (IMG_8702, 8707, 8710) held back because they are small PNGs named .jpg, dated 2 August, not Lightroom exports |
| 2026-12-15 | `scripts/photos.mjs` dates a photo by the camera's own day: it used UTC, so evening photos were dated the next day. Entries uploaded before this may have evening photos a day late; none was rechecked |
