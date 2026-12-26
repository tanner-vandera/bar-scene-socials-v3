# Images

| File | Where it is used |
|---|---|
| `bss-logo.png` | The logo (2026-10). White on transparent, cropped tight. Painted as a **CSS mask** (`.logo`), so it takes its colour from the element. Do not add recoloured copies. |
| `bss-logo.svg` | The previous logo. No page draws it; kept as the source of `favicon.svg` and as the structured-data logo (dark-on-white contexts). |
| `haunted-bar-hop-hero.jpg` | **The official Haunted picture.** Homepage hero, Haunted page hero, and every Haunted event card (homepage, about, Christmas and Shamrock pitch cards). Three crawlers in Spider-Man suits. Portrait 2:3 — see the crop note below. |
| `haunted-bar-hop-polaroid-1/2/3.jpg` | The three taped prints, on BOTH the homepage and the Haunted page. Those two rows are deliberately identical — change one, change the other. |
| `haunted-bar-hop-crowd.jpg` | Both `.band--shot` backgrounds (homepage "Next up", Haunted "What you get") AND the square taped print on the tickets page, captioned "The floor". |
| `12bars-of-christmas-hero-2.jpg` | **The official 12 Bars picture (11/22/26).** Christmas hero (homepage + 12 Bars page), every Christmas event card (homepage, about, the Happening Now calendar; the Haunted and Shamrock pitch cards until 12/16/26), and the 12 Bars share card. Cropped from the owners' IMG_9023 (portrait 1365x2048) to 1365x1200, faces centred; the crop also trims the photographer's and "12BOC" watermarks off the bottom. |
| `12bars-of-christmas-sweaters.jpg` | The hero until 11/22/26 (renamed from `12bars-of-christmas-hero.jpg`). Now only the "The sweaters" print on the homepage and 12 Bars page. |
| `12bars-of-christmas-polaroid-2.jpg` | "The mugs" print, homepage and 12 Bars page. The owners' IMG_9020, resized to 1800 wide. |
| `12bars-of-christmas-polaroid.jpg` | "The cheer" print (homepage, 12 Bars page) and the tickets page print. |
| `toys-for-tots-logo.webp` | The official Toys for Tots logo (owners cleared it, 11/2/26), under the $22,000+ figure on the 12 Bars page and homepage. Red on a SOLID WHITE box — drawn with `mix-blend-mode:multiply` (`.t4t-logo`) so the white drops out. Not our mark: do not recolour or crop it. |
| `shamrock-shuffle-hero-2.jpg` | **The official Shamrock picture (12/26/26).** Hero on the homepage and the Shamrock page, and the ground of the share card (`og/shamrockshuffle.jpg`). Irish flags over a green-lit bar, 2000x1125. The crowd's shirts say "16" (the 16th annual). |
| `shamrock-shuffle-hero.jpg` | Not used since 12/26/26. The daylit bar, the hero before it. |
| `shamrock-shuffle-polaroid-1.jpg` | The green-lit night shot (the DJ booth, a "Third Street" lanyard). Since 12/16/26 the ground of the Shamrock page's charity band, printed as a green duotone — no longer one of the taped prints. |
| `shamrock-shuffle-polaroid-2.jpg` / `-3.jpg` | "Friends" (the Brady Street lanyards) and "Vibes" (the top hat; the "EST. 2010" shirt) prints on the Shamrock page. |
| `shamrock-shuffle-polaroid-4.jpg` | Not used since 12/26/26. Was "Packed", a 630x840 stand-in crop of the hero. |
| `shamrock-shuffle-polaroid-5.jpg` | "Say cheers", the first Shamrock print since 12/26/26, on BOTH the homepage and the Shamrock page: the five-friend selfie. |
| `shamrock-shuffle-card-2.jpg` | `shamrock-shuffle-hero-2.jpg` at 1200 wide: the Shamrock card on About and Tickets, the "Up next" card at the foot of the 12 Bars and Haunted pages, and the 3/6 event on the calendar (`js/board-events.js`). |
| `shamrock-shuffle-card.jpg` | Not used since 12/26/26. The same daylit bar as the old hero. |
| `skeleton-hand.svg` | The pointing hand anchoring each of the three costume-contest prizes on the Haunted page. Painted as a **CSS mask** (`.prize__hand`), like `bss-logo.png`, so it takes its colour from the element — do not add a recoloured copy. Cropped tight and pointing UP at 0deg; the three angles are set per column in `bss.css`. |
| `cursors/*.svg` | The drawn pointer — `logo` (default), `ghost`, `clover`, `snowflake`. One per page, picked by `CURSOR_FOR` in `bss.js`. Two-tone and untinted; see `cursors/README.md`. |
| `TicketButtonEmpty.svg` | Source artwork the ticket silhouette in `bss.js` was traced from. Not loaded at runtime. |

## Replacing a photo in place needs a ?v=

Vercel serves this folder with `max-age=86400, stale-while-revalidate=604800`.
Overwriting a file keeps its URL, so a returning visitor holds the OLD picture
for a day and the CDN may serve it stale for a week — the image is simply never
re-fetched. When a photo is replaced under its existing name, add or bump a
`?v=` on its `src` (the same token the stylesheets use; `bin-bump.sh` rewrites
every `?v=` in the HTML, so it stays in step). `haunted-bar-hop-polaroid-1.jpg`
carries one for this reason. A NEW filename needs none.

## Sponsor logos live in `sponsors/`

`sponsors/budlight.png`, `jameson.png`, `nutrl.png`, `suncruiser.png`,
`saintbrady.png` (Saint Brady Green T), `skrewball.png` — the Event partners
carousel, which appears on BOTH the homepage (below the Brady Street bars) and
the Haunted page. The two lists are copies: add or remove a partner in both.
**They are white-on-transparent, so the band they sit on has to stay dark**;
on a light or accent ground every one of them vanishes.

They are matched on HEIGHT, not width, because their aspect ratios are not
close (1.00 for NUTRL up to 2.75 for Saint Brady). `.partners__item img`
carries a per-mark `--k` nudge for the ones that need it, keyed on the file
name (`img[src$="nutrl.png"]`), not on position, so adding or reordering
partners does not move a nudge onto the wrong logo. The loop runs 5s per
mark (30s for six) — raise the duration on `.partners__track` when adding one,
or the carousel speeds up.

Each list carries its marks TWICE (the second set `aria-hidden`): the loop is
a translate of exactly -50%, so both halves must match.

## Calendar stickers live in `stickers/`

The collage marks on the Happening Now calendar are their own folder,
`images/stickers/`, with their own README covering naming, format and the two
rules that are easy to get wrong (they sit on a WHITE sheet, and none of them
may be orange). Slots are keyed by the `mark` field on an event or span in
`MONTH` in `js/bss.js`. Two of them, `sticker-bucks.png` and `sticker-admirals.png`,
are also the prize stickers on the Haunted page costume contest.

## The Halloween photographs are not from Brady Street

`haunted-bar-hop-hero.jpg`, the three polaroids and `haunted-bar-hop-crowd.jpg`
are from a different Halloween event last year, not from Brady. That is why the
polaroid captions are vague ("The lineup", "Peak hour", "No notes") and carry no
venue, street or year. **Do not caption them with a Brady bar or call them "Last
Halloween on Brady"** - the pictures cannot back the claim. The alt text
describes what is in frame and names no location, for the same reason.

`haunted-bar-hop-polaroid-3.jpg` was replaced on 2026-09-20 with a photograph
supplied by the owners (two crawlers in costume under purple lighting; it also
brought the row into line at 2:3 — the old Ghostface frame was the only square
one). Its provenance is NOT recorded here, so the rule above still applies to
it by default: the caption stays "No notes" and the alt text names no venue,
street or year. If it *is* from Brady, that is worth writing down, because it
would be the only picture on the site that can back the claim.

## The Haunted hero needs BOTH knobs, and that was measured

`--hero-pos:85%` + `--hero-b:.7`, set inline on the `.hero` of index.html and
hauntedbarhop.html. Both are load-bearing:

- **Crop.** The Spider-Man trio sits in the bottom half of a 2:3 frame. The
  default 50% throws them away.
- **Exposure.** The frame is flash-lit. Mean luminance is only .023, but the
  flash leaves hot highlights (lit faces, a white striped shirt) exactly where
  the headline lands, and `--violet` is a mid-luminance ink that loses from both
  ends. **At exposure 1 every crop from 50% to 95% fails** - `BSSAudit()` puts
  "Haunted" between 2.25 and 2.75 against a 3:1 floor. This is the case the
  note above warns about: moving the crop cannot save a mid-tone ink, so the
  exposure has to come down. `.7` puts the worst word at 3.44; `.85` passes at
  only 3.02, which is too thin to survive a re-encode.

Verified 0 failures across 26 texts on the homepage and 21 on the Haunted page,
at 1440x900 and at 375x812.

## The social cards are separate renders and go stale silently

The cards in `og/` are separate 1200x630 renders. They do NOT update when a hero
changes, so swapping a hero without re-rendering means every share on iMessage,
Facebook and Twitter keeps showing the old photograph.

- `og/12barsofchristmas.jpg` — the 12 Bars card, fronting the homepage, the
  12 Bars page and tickets. Re-rendered 11/22/26 over `12bars-of-christmas-hero-2.jpg`
  from `_og-12bars.html`.
- `og/hauntedbarhop.jpg` — the event card. Haunted headline over the Spider-Man
  picture. Rendered from `_og-card.html`.
- `og/default.jpg` — the BRAND card: "Bar Scene Socials / Milwaukee bar crawls ·
  since 2018" over the same Spider-Man picture. Rendered from `_og-brand.html`.
  **It fronts five pages** — home, about, contact, featured, happening-now — so
  it is the card most people see, and it is currently a Halloween photograph.
  When the season turns, re-render it from whatever the homepage hero is then;
  that is the only thing keeping the two in agreement.

Both are rendered from `_og-card.html` / `_og-brand.html` (local-only,
`_*`-ignored) with headless Chrome at
`--window-size=1200,630`, then `sips -s format jpeg -s formatOptions 82` — PNG
~800KB down to ~117KB. **Trap:** set `padding:0` on `body` in that template;
`bss.css` carries `padding-top:var(--hdr-h)` for the fixed header, which shunts
the composition down and clips the URL off the bottom edge. `bin-seo.py` owns
the meta tags that point at these files.

## Swapping a picture

Pictures now run **in colour** with only a light wash over them; the darkness
that keeps type legible is a *plate* sized to the type, not a grade on the
image. That makes swapping a file more consequential than it used to be, not
less: **re-measure the type that sits on it.** Load `_audit.js` into the page
and call `BSSAudit()`.

Three knobs, all set inline where the picture is used, all carrying a comment
recording what was measured:

- `--hero-b` / `--shot-b` — exposure. Both default to `1` (untouched).
- `--hero-pos` — the vertical crop, and the most useful of the three. A portrait
  file in a 16:10 hero throws away 60% of its height; which 40% survives decides
  whether a bright subject lands behind the headline or below it. The Haunted
  hero runs `15%` for exactly that reason.

Two rules that cost real time to learn:

- **Size the plate before you strengthen it.** A plate that misses the cap line
  looks like a strength problem and is a geometry problem.
- **Mid-luminance inks (`--violet`, `--red`) are squeezed from both ends.** No
  plate strength saves them from a lit mid-tone, because the ground passes
  through their own value on the way down. Move the crop instead.

## Two files were deleted on 2026-09-10

`brady-street.webp` (the monochrome historic street scene) and
`haunted-bar-hop-shot.jpg` (the mummy in the window). Both went unused when the
Spider-Man picture became the official Haunted image and both social cards were
re-rendered off it. They are in git history if either is ever wanted back —
`git show HEAD:images/brady-street.webp > images/brady-street.webp`.

## Sizes

No `cwebp`/`magick` on this machine — `sips` only, which cannot write WebP.
New photography is therefore JPEG, resized to ~1800-2200px on the long edge at
quality 50-70, which lands each file between 150KB and 520KB.

## Bar photography

Eight real bars, all `bar-<slug>.jpg`, all 900px on the long edge:
`water-street-brewery`, `jacks-american-pub`, `jo-cats`, `deer-camp`,
`burnhearts`, `finks`, `the-sofie`, `up-down` (Up-Down Arcade Bar, added
2026-10-01).

The first four also run as the polaroid strip on the homepage; all eight are the
Featured Bars grid. Those cards are **photo and name only** — the neighbourhood
line, the write-up and the route chip came off, because there is nothing written
up yet and a card carrying three lines of invented copy under a real photograph
is worse than one carrying none. They go back in per bar as the owners write
them.
