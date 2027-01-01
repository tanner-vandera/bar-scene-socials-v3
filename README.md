# Bar Scene Socials — v3 (designed)

Nine pages, raw HTML/CSS/JS, no build step. The architecture from
`../bar-scene-socials-wireframe/` with the visual direction applied.

## Run it

```
/usr/bin/python3 _serve.py 5173
```

Then <http://localhost:5173>. Or use the `bar-scene-socials` config in
`.claude/launch.json`, which runs the same thing. `_serve.py` reads
`vercel.json`, so extension-less URLs and the redirects behave as they do on
Vercel — a plain `http.server` 404s on `/12barsofchristmas`. Unknown URLs get
`404.html` with a 404 status, as on Vercel. (Plain `python3`
in this folder can fail on an asdf version check; `/usr/bin/python3` avoids it.)

## Direction

Per the `bss-visual-direction` skill: **a hand-made zine pinned to a bar wall,
not a ticketing platform.** Torn paper, riso ink, collage grids, halftone,
taped photos, one rust accent. Nothing glossy, nothing 3D, no clip art.

**Type** — Anton (display, monumental, ~10:1 against body at desktop),
Yellowtail (the script half of a headline pairing only — the standalone
hand-written asides are gone), Space Grotesk (body/UI).

**Colour** — black and white grounds, three electric accents, nothing else.
Near-white `#F8F8F6` and near-black `#111110` (never pure `#fff`/`#000`) carry
every surface; white `#FFFFFF` is for cards, and `#EFEFEC` is the one grey band.
The accents are **orange `#FF7A33`** (THE accent — CTAs, marks, links, live
state; `#FF4D14` -> `#FF8A4D` -> here on 2026-09-20), **green `#00C24E`** and **red `#E8202A`**, each with a darker sibling
(`--orange-d`, `--green-d`, `--red-d`) for text sizes on white.

**One colour rule worth knowing:** the orange is mid-luminance, so *white text
on it fails AA* — 2.6:1 against the current `#FF7A33`, and it was never better
than 3.3:1 on any orange this site has used. Everything on an orange surface —
chips, buttons, the orange band — carries **ink type**, which is 7.27:1 and
reads punchier anyway. Never put white on `--orange`.

**Accent bands (`.on-accent`).** A section can take a flat block of event
colour: `.on-accent.on-accent--orange` / `--green` / `--red`. It works the same
way `.on-white` does — the SCOPE remaps the tokens and nothing inside has to
know what ground it is standing on. `--fx-c` already defaults to `--ink`, so a
headline follows on its own; only the glow and the grain have to be switched
off. There are TWO polarities, because the three accents do not share one:
orange and green are bright and take near-black type (7.27:1, 6.93:1), while
**red is built on `--red-d`, not `--red`** — `#E8202A` measures 4.20:1 against
near-black and 4.23:1 against off-white, so *neither* clears the 4.5 floor for
body copy. `--red-d` gives off-white 6.26:1. If the red band is ever moved back
to `--red`, the copy on it fails at any text colour.

The green band does NOT use `--green`. `--green` is electric (S 100%) and it is
the SHAMROCK lockup's ink, which stays as it is; as a full-bleed ground that
value shouts, so there is a separate `--green-band` (`#18B456`, the same hue at
S 76% / L 40%). **The torn edges reference `--green-band` too** — the band and
its edges must name the same token or the seam shows as a stripe of a different
green. Orange and red need no equivalent: their bands use `--orange` and
`--red-d` directly, and their tears name the same.

A band that is an accent must be bracketed by torn edges filled with that
accent (`tear--down` above, `tear--up` below), or the colour ends on a straight
line and reads as a border. See "the tear is a sheet, not a strip" in
`css/bss.css`: a tear paints only its SVG path and now pulls back over its
neighbour, so the torn-away part reveals that neighbour rather than the page
ground. Before that fix, any tear next to a photo or an accent showed a black
band through the gap.

**Controls** — buttons and chips are pills, solid-filled, level (no rotation),
with modern focus rings. The printed, hand-made character lives in the artwork
(grain, halftone, taped photos, hand-drawn calendar circles), not in the things
people click.

**Heroes** — home and the three event pages open on a full-bleed picture with a
centred stacked headline, modelled directly on the Shamrock Shuffle page: viewport-height
image, header riding transparently over it until you scroll, kicker / headline / detail
line / one ticket, all centred. The other five pages keep a paper head, also centred.

**Navigation** — the top bar is Haunted Bar Hop / 12 Bars / Shamrock / More;
"All tickets" sits at the top of the More menu. On a phone the bar carries three
things in order: mark, ticket, Menu.

**Header** — fixed, not sticky. Over a full-bleed hero it starts transparent with cream
type and goes solid paper once you scroll past 60px. Below 760px it drops the ticket and
shows just the mark and Menu, as the reference does; the drawer carries a ticket instead.

**Motion** — deliberately almost none. The owners said the animation was too
much, so there is no parallax and nothing that moves while you read. What is
left is a quiet entrance reveal, interaction feedback (hover, focus, the ticket
lift, the mobile drawer), and **one counter**: the charity figure on the
Shamrock page counts up when it scrolls into view, asked for directly on
2026-09-20. It is scoped to `[data-countup]` and nothing else may move — see
`countUp()` in `js/bss.js`. `prefers-reduced-motion` kills all of it.

## Pages

Every page is served at an extension-less URL. `vercel.json` sets
`cleanUrls: true`, so Vercel serves `/about` from `about.html` and redirects
`/about.html` to `/about` on its own. **The file name IS the URL** — keep them
matching, and a rename is a URL change.

| URL | file |
| --- | --- |
| `/` | `index.html` |
| `/hauntedbarhop` | `hauntedbarhop.html` |
| `/12barsofchristmas` | `12barsofchristmas.html` |
| `/shamrockshuffle` | `shamrockshuffle.html` |
| `/tickets` | `tickets.html` |
| `/happeningnow` | `happeningnow.html` |
| `/featured` | `featured.html` |
| `/about` | `about.html` |
| `/contact` | `contact.html` |
| any URL that matches nothing | `404.html` |

**`404.html` is the not-found page.** Vercel serves it automatically, with a
real 404 status, for any URL that matches no file or redirect — it replaces
Vercel's own grey "404: NOT_FOUND" screen, so a mistyped link never shows the
host. No `vercel.json` entry is needed. It differs from every other page in
three ways, all deliberate:

- **Every path in it starts with `/`** (`/css/bss.css`, `/images/…`). It can be
  served at any depth (`/a/b/c`), where a relative `css/bss.css` would resolve
  to `/a/b/css/bss.css` and the page would load unstyled. For the same reason
  `js/bss.js` builds its cursor and sticker image paths from `/`.
- **`noindex`, and not in `sitemap.xml` or `bin-seo.py`'s `PAGES`.** Search
  engines should never list it, and the SEO script must not rewrite its head.
  `bin-bump.sh` still covers it (it globs `*.html`).
- **`data-page="404"`** matches no nav key, so nothing in the nav lights up and
  it gets the default logo cursor.

Five of these were renamed on 2026-09-10 (`haunted-bar-hop`, `christmas`,
`shamrock`, `happening-now`, `featured-bars`). `cleanUrls` cannot redirect a
path whose file no longer exists, so those old paths are listed explicitly in
`vercel.json`'s `redirects` — **do not delete them**, they are what keeps any
already-shared link alive.

Internal links are absolute (`/tickets`, not `tickets.html`), including the
nav tables at the top of `js/bss.js`. Nav highlighting matches `data-page` on
`<body>` against each entry's `key`, NOT the URL, so a rename does not touch it.

The wireframe's sitemap page is gone — it was explicitly not part of the site.

## Search & sharing

**`bin-seo.py` is the source of truth, not the HTML.** Every page's `<title>`,
meta description, canonical, Open Graph / Twitter tags and JSON-LD are generated
from the `PAGES` table at the top of that script and written into each file
between `<!-- SEO:begin -->` and `<!-- SEO:end -->`. **Edit the table and re-run
`python3 bin-seo.py`** — hand-editing inside the markers works until the next
run overwrites it. The script is idempotent and rewrites the block in place.

What it emits per page:

- **canonical** — needed because `/about` and `/about.html` both resolve
  (the second redirects), and a canonical stops that reading as duplicate content.
- **Open Graph + Twitter `summary_large_image`** — controls the preview when a
  link is pasted into Instagram, iMessage, Facebook or Slack. Absolute URLs:
  scrapers do not resolve relative ones.
- **`Event` JSON-LD** on the three event pages. This is the one with real upside —
  it makes the page eligible for Google's event rich results (date, venue and a
  ticket link shown in the result). `Organization` + `WebSite` sit on the homepage.

Two traps already hit, do not undo them:

1. **`organizer` is inlined on each event, not `{"@id": ".../#org"}`.** The
   Organization node only exists on the homepage, and a crawler parsing an event
   page on its own cannot resolve a cross-document `@id`.
2. **Shamrock carries a date-only `startDate` and NO `offers`.** Its running
   time is not announced and it is not on sale; a guessed time or a fake
   `InStock` offer is worse than an absent one. **12 Bars of Christmas has
   times** (12–5pm, last year's finish, placeholder until confirmed). It
   carried one `Offer` per street from 11/2/26 until the crawl; **since
   12/16/26 it carries NO `offers`** — the `offers=xmas_offers()` argument
   was taken off its `event(...)` call in `bin-seo.py`, the same as Haunted's
   after 10/31. Put it back when next year's street links are live — see
   "12 Bars of Christmas" below.

**Timezones are hand-checked, not guessed.** `2026-10-31T15:00:00-05:00` is CDT
because US DST ends Sun 11/01/2026 — the day AFTER the crawl. 12/12/26 and
3/6/27 both fall in CST (`-06:00`); DST 2027 starts 3/14.

**The social cards are generated too.** `images/og/*.jpg` are 1200x630 renders of
a template built from the site's own CSS, so a share preview looks like the page
it opens. Regenerate by re-creating the `_og_*.html` templates and screenshotting
at 1200x630 with headless Chrome, then `sips -s format jpeg -s formatOptions 82`
— the PNGs come out ~700KB and the JPEGs ~100KB. **Set `padding:0` on `body` in
the template**: `bss.css` puts `padding-top:var(--hdr-h)` there for the fixed
header, which otherwise shunts the whole card down and clips the URL off the bottom.

**The canonical host is `www.barscenesocials.com`, not the apex.** The apex
308-redirects to www on Vercel, so every canonical, `og:url`, sitemap `<loc>`
and JSON-LD `url` uses www — pointing them at the apex made each one name a URL
that immediately redirects, which is the exact thing a canonical exists to
prevent. It is one constant (`SITE`) at the top of `bin-seo.py`; if the Vercel
primary domain is ever flipped to the apex, change that line, re-run, and fix
`sitemap.xml` + `robots.txt` to match.

Legacy `.html` URLs take three hops — apex→www, then Vercel's `cleanUrls`
strips `.html`, then the rename redirect fires. **That middle hop is why
`vercel.json` lists BOTH `/haunted-bar-hop.html` and bare `/haunted-bar-hop`:**
cleanUrls strips the extension before the redirect table is consulted, so the
`.html` rule never matches and only the bare rule saves the URL from a 404.

`favicon.svg` is the linked-O element from the previous logo, `images/bss-logo.svg`
(kept for that, and as the structured-data logo — see below) — the only part
of the lockup that survives at 16px. `apple-touch-icon.png` is that SVG rendered
at 180. `sitemap.xml` lists all nine URLs and is referenced from `robots.txt`.

**Search engines never see `favicon.svg`.** Google Search accepts raster icons
only, so for its result-page icon it was falling back to `apple-touch-icon.png`;
Bing found nothing and showed a grey globe. `favicon.ico` (16/32/48) is the raster
copy for both. **All three are the same mark — re-render the two rasters whenever
the SVG changes.** The SVG went orange → white on 2026-09-20 and the PNG was missed,
so Google showed the old orange icon for weeks while every browser tab was white:

```sh
W=$(mktemp -d)
for s in 16 32 48; do rsvg-convert -w $s -h $s favicon.svg -o $W/$s.png; done
magick $W/16.png $W/32.png $W/48.png favicon.ico
rsvg-convert -w 180 -h 180 -b '#111110' favicon.svg -o $W/t.png
magick $W/t.png -alpha off -strip apple-touch-icon.png   # full-bleed: iOS rounds it
```

Search engines re-fetch icons on their own schedule — days to weeks. Request
indexing of the homepage in Google Search Console and Bing Webmaster Tools to
hurry it.

## Shared pieces

`js/bss.js` holds the header, footer, logo, ticket, and the hand-drawn marks,
so all nine pages stay in sync. Edit the `NAV` and `MORE` arrays at the top of
that file to change navigation everywhere.

**The logo is the real one** — `images/bss-logo.png`, the 2026-10 stacked
"BAR SCENE / SOCIALS" wordmark with the O and C of SOCIALS joined into a single
lozenge. White on transparent, cropped tight, 1200px wide; only its shape is
used. It replaced `bss-logo.svg` on 2026-10-06.

It is painted as a **CSS mask**, never as an `<img>`, so one file serves every
placement and takes its colour from whatever it sits in — white in the header,
white over a hero, white in the footer, `currentColor` in the loader. See
`.logo` in `bss.css` (which also holds its 1200:389 aspect ratio — update it
if the artwork is ever swapped for a different shape); `logo()` in `bss.js`
only emits the box and its accessible name. To recolour it anywhere, set
`color` on the container. Never add a second, recoloured copy of the artwork.

Three placements: `.lockup__logo` (header, 126px), `.ftr__logo` (the footer
sign-off, at wordmark scale with "Local Milwaukee Social Events" under it in the script
face), and `.drop__logo` (the falling-ticket loader).

**Two places still point at the old `bss-logo.svg`, on purpose:** the favicon
(above) and the Organization `logo` in the structured data (`bin-seo.py`,
stamped into `index.html`). Google shows that logo on a white results page,
where a white-on-transparent PNG would vanish. Swap it when a dark version of
the new mark exists.

**"On Brady" is part of the Haunted Bar Hop mark**, not a caption — it ships on
the two heroes and the two section lockups, in `--orange` in the script face.
**Not on the event cards.** At card size it was competing with the name above it
in a box that is mostly title already, and the cards are the one place the
lockup sits inside a hover transform.
Two elements, both load-bearing, and both of them cost a bug to get right:

- `.hl__on-line` is a plain block carrying no text of its own. It opens the line
  AND zeroes the strut: a line box is at least as tall as its container's
  font-size x line-height, which inside a headline is .46 x 190px = 87px of
  empty space under a 34px tagline. Its margin is in the PARENT's em, so the gap
  scales with the lockup rather than with the clamped tagline.
- `.hl__on` is **plain painted text, not an `.ink`** — the only run in a headline
  that is. Every other one paints itself as a background clipped to its own
  glyphs; this one sets `color` directly and takes a `text-shadow` halo. That is
  the fix for a ghosting bug, not a stylistic preference: it is also the only run
  that is *transformed* (the -2deg tilt), and `background-clip:text` plus a
  transform does not survive a parent transform. Hovering an event card animates
  `translateY` on `.event__title`, which repainted the clipped fill from the
  element's untransformed origin and left a second "On Brady" lying across
  "HAUNTED". The stylesheet already carried the warning — *keep the headline out
  of transforms* — and this run was breaking it.
- It must still be an **atomic inline** (`display:inline-block`). A `.fx`
  headline's clip reaches every glyph in its subtree *except* inside an atomic
  inline, which is why `.fx .ink` and `.fx .scr` are inline-block too. Set to
  `display:block` it stopped being atomic and the parent painted "On Brady" a
  second time in the headline's own colour — the first double-render.
- **It carries no transform.** It had a -2deg tilt, and that produced the
  second, more stubborn double-render: on the HEROES only, a ghost copy lying
  across "HAUNTED". The tell was that the section lockups never showed it —
  `.fx--neon` animates `filter` on the parent *continuously*, and a transformed
  child inside an animating-filter subtree is rasterised from the wrong origin.
  Dropping the clip did not fix it because the hazard is the transform. The
  stylesheet already said so: **keep the headline out of transforms.**

**The ticket** is the signature object, built to the Figma component
(`Shamrock-Shuffle`, node `2081-85`): a real cinema ticket — scalloped short
edges, a stub at each end carrying the event date, an inset keyline, and a heavy
centred Anton label on orange stock (`#FF9152`) with a red keyline and print
grain. 248px wide at full size. Two layouts, one language:
`full` (2:1, label on two lines) for page CTAs, and `ticket--compact` (3.4:1,
one line) for the header, where a 2:1 ticket cannot fit under a 65px bar. A
`data-sub` renders as a small note under the ticket rather than inside it, since
the Figma component has no slot for it.

**Photography is in colour.** It was fully desaturated and two stops down
everywhere until the pictures got good enough to run as pictures. The grade is
now barely there — `saturate(1.05) contrast(1.03)` and nothing else — in all
four places a picture appears: `.hero__media--shot img`, `.event__shot > img`,
`.band--shot > .band__bg img`, `.photo > img`. Slots still without a photograph
stay honest riso colour fields with halftone, grain and a label.

**The neon is derived, not hand-written.** Every colourway is one line
(`--ink-c`) and `--neon` builds the glow from it with `color-mix`, so an ink can
never have a halo that disagrees with its fill and a sixth colour is free. It
replaced two hand-tuned rgba stops per ink.

Four stops on a roughly geometric radius progression (`.006 / .022 / .05 /
.105em`) with alpha falling away much faster than radius grows. **That ratio is
the whole trick** — light falls off with distance, so a glow that keeps its
density as it widens looks like fog, and one that loses it looks like light. The
previous version had two stops, 90% and 40%, with nothing between: a step, not a
falloff, which read as a sticker with a coloured outline.

The first stop is the tube itself — a *lightened* tint of the ink, one pixel
wide at hero size. Real neon blows its core toward white and saturates outward,
and that single hot line is most of what separates "glowing" from "coloured".
`--neon-lift` tunes how far; `.on-white` drops it to ~0 so a dark ink on a white
ground does not get a white core.

`saturate/brightness` lead the chain so they grade the FILL only — filters apply
in order, so anything after a `drop-shadow` grades the shadows too and muddies
the falloff.

**A hero carries a flat 50% overlay and nothing else.** The scrim went through
five settings to get here — a heavy radial plus a full-height wash, then a 13%
wash plus a plate cut to the type, then nothing at all, then 20%, then this.
Flat is the point: it is an exposure decision applied evenly to the picture, not
a shape cut around the words, so the photograph reads the same in the corners as
it does behind the lockup. **It is a hero-only number** — the event cards are
tuned separately on `.event__shot::before` and must not be moved with it. On top of it sits a shallow gradient over the top 18% of the
frame, and that one is chrome rather than a photo treatment — the fixed header
floats transparently over every hero and its links need something predictable to
sit on.

**Legibility still lives on the type.**
`.hero--shot .fx .ink` draws three tight dark shadows behind each glyph before
its colour glows, so every letter carries its own backing board — which is how a
neon sign actually photographs: bright tube, dark backing, bloom outside both.
`.hero__meta`, the ticket note and the "On Brady" tagline get the same idea as a
`text-shadow`, since they are ordinary text rather than background-clip fills.
The overlay and the halo were tuned together: on the Haunted hero the halo alone
held the worst painted edge at 2.31:1, a flat 20% took the same word to 3.36,
and at 50% every hero on the site clears its floor outright. See Accessibility
for the full ladder.

**Every halo radius carries a px floor via `max()`.** Pure `em` radii scale with
the word, which is right for a glow and wrong for a halo: at 175px `.016em` is
2.8px and does the job, at 34px it is 0.4px and is invisible. The floor is what
small type needs; the em term stops big type wearing a hard outline.

**A card is different and still has a real scrim.** Its title is centred on a
16:9 thumbnail and its box IS most of the card, so there is no sub-region to
plate and no room for a halo to breathe. `.event__shot::before` absorbed what
the grade gave up: the composited card sits at mean luminance .025 against the
.028 it measured while greyscale — the same darkness, arriving as a neutral wash
over a colour photograph instead of a desaturation plus two stops. The one
exception is `.event__title .hl__on`, the tagline, which is the only run on a
card small enough to need 4.5:1 rather than 3:1 and gets a halo of its own.
`.band--shot` is the same argument again, harder: a whole section of 16px body
copy needs 4.5:1 edge to edge.

**Exposure and crop are per-picture, not per-component**, set inline where they
are used: `--hero-b` / `--shot-b` (both default to 1, untouched) and
`--hero-pos`. Nothing currently overrides any of them. **Re-measure if you swap
a picture** — with no scrim left there is no margin absorbing a bad frame.

**Mid-luminance inks are the trap.** `--violet` (#C13BFF, L=.19) and `--red`
(#E8202A, L=.18) sit in the MIDDLE of the range, so unlike white they are
squeezed from both ends: a blown highlight and a lit mid-tone are equally fatal,
and no plate strength fixes one without the ground passing through the other on
the way. Both take the deeper card scrim; green and orange live on the base.
When measuring either, sample the pixels the glyphs actually paint — a diagonal
script word is mostly empty box, and the box measure is off by a full point in
both directions.

**`brady-street.webp` is a MONOCHROME SOURCE FILE** (mean saturation 0.000). The
homepage hero, the Haunted event cards and both section backgrounds will stay
black and white however the CSS is set, because there is no colour in the file.
It is also the brightest and flattest frame on the site, which made it the last
hero to clear its contrast floor. A colour original would fix the colour; no
code change needed.

## The page-to-page flicker

Two separate causes, both fixed, both worth knowing because both are the kind
that only show up when you actually navigate rather than reload one page.

**1. The hero fallback was bright orange.** `.hero > .hero__media--shot` carried
the full `--orange -> --red -> black` gradient as its background, written when
the heroes had no photographs and that gradient *was* the hero. Every hero now
loads a 300-500KB image, and this painted for the frame or two before it
decoded — so moving between pages flashed orange and then cut to a dark photo.
It is now a dark warm gradient that lands on the page's own ground, so a gap
reads as the site continuing. Still a gradient, not flat, so a genuinely missing
image looks composed rather than broken.

**2. The reveal groups painted visible, then hid, then faded in.**
`.has-js` was added inside `reveal()`, which runs at `DOMContentLoaded` from a
script at the end of `<body>` — late enough that the browser could paint the
content first. Result: content appears, vanishes, fades back. It is now set by a
small inline script at the top of every `<head>`, before first paint.

That script is **guarded twice**, because hiding content pre-paint is exactly
the kind of thing that leaves a blank page:

- **Reduced motion never hides anything.** `reveal()` returns early under
  `prefers-reduced-motion` and never adds `is-in`, so if the head script hid
  things there they would stay hidden forever. Both use the same query.
- **A failed script self-heals.** If `window.__bssBooted` is not set within
  2.5s, the class is stripped and everything becomes visible. `bss.js` failing
  to load, being blocked, or 404ing can no longer blank a page. Verified by
  loading a copy of the guard with no `bss.js` at all: hidden at 0s, visible at
  3.2s.

`__bssBooted` is set at the *top* of `boot()`, not the bottom — a throw further
down must not look like a failed load and re-show content that is mid-reveal.

**3. The cursor blinked out on every navigation.** `.has-cur` was added on the
first `mousemove`, so clicking a link and holding still gave you the native
arrow on the new page until you happened to move. `mouseover` now initialises it
too, and that fires on the element under a stationary pointer as soon as the new
document is live.

## The cursor

One drawn object per page — **ghost** (home, Haunted), **four-leaf clover**
(Shamrock), **snowflake** (Christmas), **sparkle** (everywhere else) — turning
slowly, and opening up (faster spin, 1.6x) on anything you can act on. Shapes in
`CURSOR_ART`, behaviour in `cursor()`, everything visual under `.cur`.

Three rules came before the fun, and they are the difference between playful and
broken:

- **Fine pointers only.** On touch there is no cursor to replace, and hiding the
  native one is unrecoverable.
- **The native cursor is hidden only once the drawn one is on screen.**
  `.has-cur` is added on the first `mousemove`, never at boot, so a browser that
  never fires one keeps its arrow. Text fields keep their I-beam and the drawn
  cursor fades out over them — a missing caret is a real cost, a missing doodle
  is not.
- **Three nested elements, one job each.** `.cur` is moved by the rAF loop,
  `.cur__scale` takes the hover growth, `.cur__spin` takes the rotation. All
  three write `transform`, and a CSS animation beats a plain declaration on the
  same element — put two of these on one node and the hover silently stops
  working. Same trap as the polaroid tilts.

Reduced motion keeps the object and drops the movement: no spin, no growth, and
the follow snaps instead of gliding.

## Motion

Still deliberately restrained, but no longer absent:

- **The press.** Every interactive object gives when clicked — hover lift drops,
  the object compresses ~2%. It was two `:active` rules across the whole site,
  which is why clicks felt soft. Written through the same
  `--tx/--ty/--rot/--sc` variables the reveal composes, so it survives inside a
  `[data-reveal]` group; a plain `transform` would be beaten by the reveal at
  (0,3,0).
- **Hero drift.** The hero photograph rises at ~88% of scroll rate. The
  *picture* only — moving a headline at a different rate to its own meta line is
  what reads as broken rather than deep — capped at the hero's own height, and
  off entirely under reduced motion.
- **Body links** draw a rule that thickens on hover, so colour is no longer the
  only affordance (WCAG 1.4.1).
- **The pile** (12/16/26). On a phone (below 561px) a polaroid row marked
  `.pile` stacks as you scroll instead of running as one tall column: each
  print rises, lands on the one before with a small settle, the one beneath
  sinks back, and the pile then leaves together. Since 12/17 each print
  follows the last a short gap below it rather than overlapping it, so every
  photo is seen whole before the next slides over it (before, the next print
  covered half of each photo as it landed); the settle is transform-only and
  quicker (.26s) so the scroll stays smooth.
  All five polaroid rows opt in (homepage x2, Haunted, 12 Bars, Shamrock).
  The stacking is plain `position:sticky` (works with scripts blocked);
  `pile()` in `bss.js` only adds the landed/buried states. Wider screens are
  untouched, and so is any screen under 540px tall (a phone on its side):
  there a print would not fit under the header. Touch and hover never
  reorder the pile — the house hover's lift-over-neighbours is switched
  off inside it. Checked at 320x568, 360x640, 375x812, 390x844, 430x932,
  540x720, 540x500, 812x375 and 768x1024. Gotcha: an `overflow:hidden`
  on any ancestor kills sticky — see "THE PILE" in `bss.css`.
- **The Shamrock page moves more than the rest of the site, on purpose** —
  see "Event skins", Motion.

## Performance

Below-fold images are `loading="lazy" decoding="async"`; the four hero images are
eager with `fetchpriority="high"`. **This affects the audit harness**: lazy
images never load in an offscreen iframe, so anything auditing cards must force
`loading="eager"` and await them first, or it silently skips every card.

## Dates

All dates are **MM/DD/YY** — including the ticket stubs. `js/board-events.js`
(the calendar) and `TIX_DATE` (the date a ticket prints on its stubs when the markup gives no
`data-date`) are the two places a date is defined in code; everything else is
literal in the markup. `TIX_DATE` was 12/12/26 from 11/2/26 and is 3/6/27 (the
next crawl, Shamrock) since 12/16/26; in practice it only prints on the drawer
ticket now. The Haunted page's tickets carry their own `data-date="10/31/26"`.

## The calendar (2026-12)

One events calendar (branch `calendar-board`), on both the homepage and
Happening Now — the same script, stylesheet and event list on each page, so
the two cannot drift. The homepage's copy carries `data-board-hash="off"`
so it never writes `#month` into the homepage's address. The older collage
calendar (`MONTHS` in `js/bss.js` and the "RISO CALENDAR" styles) was
removed on 2026-12-17.

**Where things live.**
- `js/board-events.js` — the list of events. **Add, change or remove events
  here and nowhere else.** Each event has a `date` (YYYY-MM-DD), an optional
  `end` for runs of several days, `time`, `name`, `where`, a category (`cat`),
  and optionally `href`/`cta` (the button), `img` (a photo from /images, shown
  in the day panel) and `note`. The six categories and their colours are at
  the top of the same file.
- `js/board.js` — draws the calendar. `css/board.css` — how it looks.

**What a visitor gets.** A month grid with each event as a small chip on its
day (a coloured edge per category; our own events in solid orange) and runs of
days as one bar across them. Picking a day lists all its events in the panel
beside the grid (below it on tablets and phones). A Month/List switch, Today, back/forward arrows,
and Full screen, which lets the calendar take the whole window (Esc or the
browser's Back closes it). Arrow keys move day to day; PageUp/PageDown change
month. On phones the grid shows a dot per event and swiping the day's events
sideways walks day by day.

**Months on the calendar** run from the first event's month to the last's,
always including the current month; it opens on today.

**Links.** `/happeningnow#march-2027` opens a month; `#2026-12-19` opens a day.

**Squares never overflow.** After drawing, `fit()` measures each square and
folds what does not fit into "+N more" (trying one-line chips first). The
calendar is one screen tall on desktops (never under 800px).

**The events (loaded 2026-12-17)** come from the researched import list
(Dec 18, 2026 → Nov 2027): New Year's Eve parties, Fiserv Forum and Landmark
Credit Union Live shows, Marquette home games, Foo Fighters, Summerfest, school
breaks and holidays. Times the source had not
published are left blank, never guessed. The Shamrock ticket drop (Jan 3) has
no release time yet: add `time` to it in `js/board-events.js` once it's set.

**Colours, not categories (owners, 12/26/26).** The category filters and labels
are gone. Each event names a `color` from the palette at the top of
`js/board-events.js`, whatever feels like that event (Marquette is gold, a glow
party violet). Green belongs to Shamrock Shuffle and St. Patrick's Day.

**Crawl days (owners, 12/26/26).** `crawl: true` marks the day of one of our
crawls: the whole square fills with its deep colour and its name, and NOTHING
ELSE is listed that day. `js/board.js` enforces it (`clear()`): other events on
the date are left off, and a longer run skips it, so PBR (3/6-3/7) shows on 3/7
only. The ticket drop and early bird are `ours: true` but not crawls, so other
events still show on those days.

**Past events hide themselves.** Anything that ended before today is left off
the calendar; its entry stays in the file as the archive. **Except our own**
(`ours: true`, since 12/22/26): they stay through the end of their month,
faded and tagged "That's a wrap", so 12 Bars still shows on December 2026.
Give a finished crawl a recap link (`cta: 'See the recap'`).

**Dates to know** (`marker: true`) — holidays and school breaks — are a grey
label by the day number, or a hatched band across a run in its own colour, and a slim
dashed line in the day panel. Never a card.

**Links.** Our own pages open in place; outside addresses (tickets, venue
pages) open in a new tab, with `rel="noopener"`. Buttons default to "More
info" for outside links.

**Event cards are tickets** (2026-12-17): a stub on the left in the
event's colour with the start time large ("7:30 / PM"; a run's length,
"3 / DAYS"; or "TBA / TIME" when none is published), a perforation with
notches cut top and bottom, then the details and a text link underlined in
the same colour. A crawl's stub is its deep colour with white type. The small
chips on the grid are the solid colour — no coloured edge.

**List view** is the whole month, so the day panel is hidden there; each
date shows once, however many events share it.

**Priority** (1 feature · 2 list · 3 optional) orders a day's events; all are
shown. **Monthly update:** add entries to `js/board-events.js`. Sources to
check each month: fiservforum.com/events, landmarkculive.com/shows,
gomarquette.com (men's basketball), marquette.edu/national-marquette-day,
summerfest.com, milwaukeeworldfestival.com (PrideFest, Polish Fest, Festa,
Irish Fest dates), the Marquette and UWM academic calendars, and Milwaukee
Magazine / Urban Milwaukee for NYE, Valentine's and St. Patrick's roundups.

**Sample events.** Entries marked `sample: true` show ONLY in review
(localhost, or `?review` on a deployed page), tagged "Sample". There are none
now.

**Lineage.** The layout ideas (month list, filters, runs as bars, arrow keys, dots
on phones, `#month` links) came from the 2026 "Last Call" prototype
(`~/bar-scene-socials`, branch `prototype/new-visual-direction`).

## The calendar as a cork board (2026-12-22)

The owners found the clean white calendar too corporate and asked for the
dorm-room pin board feel back. The calendar now hangs on a cork board, with
FigJam-style craft on top; inside the paper it stays as legible as before.

- **Cork:** `images/cork.jpg`, a 720px seamless tile drawn procedurally by
  `images/stickers/source/cork-generator.html` (granules, pores, flecks, a
  little relief). It's shown at 360px for retina. Used on `.band--board` and
  in full screen.
- **Paper:** the month is a wall calendar (`.bd__sheet`), held on with washi
  tape and two push pins.
- **The day you pick** sits straight on the cork, outside the paper:
  - its name on a strip of masking tape;
  - its events as pinned tickets, each a little crooked (they straighten on
    hover);
  - dates to know as yellow sticky notes;
  - an empty day as a blue sticky note with what's next.

  The column's bottom fades into the cork where it scrolls.
- **Today** is ringed in orange marker.
- **Stickers** are original art in `js/board-stickers.js`: inline SVG so the
  lettering uses the site's faces, flat colour, a white die-cut border and a
  soft shadow.
  - **On dates:** an event in `js/board-events.js` names one with
    `sticker: 'clover'`. It goes on that day's square and on the event's
    ticket. Since 12/26/26 they are bigger and straddle the line into the
    square above, whose chips stop short of them (`fit()`). Keep them rare, one or two a month. Placed now: drop (Jan 3),
    nye, star (TSO), heart, hoops (National Marquette Day, Villanova finale),
    clover (Shamrock), pint (St. Patrick's), sun (spring break), bolt (Foo
    Fighters), vinyl (Phoebe Bridgers), star (Summerfest wk 1), snowflake
    (12 Bars).
  - **Loose:** fixed in `js/board.js`:
    - BSS logo and MKE, tucked under the paper's bottom edge;
    - 21+ and a record, on the cork behind the tickets.

    (The header's smiley came off on 12/26/26.)

    None sits over anything to read or tap.
- **Seams:** the neighbouring sheets tear over the cork (homepage: the
  FAQ's cream above, the Shamrock close's green below; Happening Now: the
  paper below).

Fixed along the way:
- **Clipped chip text:** a clamped chip name could show a sliver of its third
  line. The chip's bottom padding is now a transparent border.
- **Squeezed chips:** chips were being squashed in a full square instead of
  folding into "+N more" (`flex:none`, and `fit()`'s margin is 4px).
- **Mid-width height:** from 1100–1279px the board may run past one screen
  (min 920px), so a chip still fits under a run's bar.
- **Cursor in full screen:** the custom cursor (`.cur`, css/bss.css) sat
  below the full-screen calendar and vanished there. It's now on top of
  everything (z-index 1000).

## 12 Bars of Christmas (2026-11-02)

**The headline event from 11/2/26**, the way Haunted Bar Hop was through
October. The owners asked for three things: make it the main page, match the
homepage to it, and show what a ticket includes. Sources: the owners' message,
last year's poster and last year's attendee sheet, which they said to use.

**The facts, and where each came from.**

- 13th annual, Saturday 12/12/26, 21+ — owners.
- Choose from three streets: Brady Street, Water Street, MLK Drive / Third
  Street — owners (three streets) + last year's sheet (which three).
- Ticket includes: holiday drinking mug, passport lanyard with food & drink
  specials, donation to Toys for Tots — owners. "No cover with your lanyard"
  and "the best Christmas party in the city" — last year's sheet.
- **General admission since Mon 11/16/26** (TicketSignup switched at 12:00am
  Eastern), the same on all three streets — read off the three TicketSignup
  pages on 11/16:
  - Single: **$15.63 including TicketSignup's $1.63 fee** ($14.00 + $1.63).
  - Team of 4: **$52.67 including a $2.67 fee** ($50.00 + $2.67), $13.17 each.
    TicketSignup also prints a strikethrough "$58.85" next to it; the site does
    not repeat that, and does not quote a saving, because $58.85 is not four
    singles (4 × $15.63 = $62.52) and the two numbers would disagree.
- Early bird was **$11 including a $1 fee** ($10 + $1), 11/3/26 to 11/15 —
  owners (dates) + TicketSignup (price).
- The bars on each street, and this year's pickup bars and window (Up-Down,
  Brothers, The New Fashioned, 10:30–11:30am) — the TicketSignup pages, 11/2.
  The 12pm start is confirmed there too. The bar names are as TicketSignup
  lists them, with apostrophes added (Pourman's, McGillycuddy's, Uncle Buck's)
  and matched to the spellings the rest of the site already uses: Jo-Cats,
  HiHat, Up-Down, and Water Street Brewery for TicketSignup's "The Brewery".
- Over $22,000 raised for Toys for Tots since 2013 — owners.
- No refunds (mugs and lanyards are ordered in advance), have your QR code
  ready, ugliest sweaters encouraged — last year's sheet.

**PLACEHOLDERS — last year's, until the owners confirm this year's.** Each is
marked `PLACEHOLDER` in a comment next to it:

| what | value shown | where it lives |
| --- | --- | --- |
| finish time | 5pm (12pm start is confirmed) | hero + closing on `12barsofchristmas.html` and `index.html`, the 12 Bars search description and `endDate` in `bin-seo.py`. (Until 12/16/26 also `tickets.html`, the Happening Now listing and the footer, which no longer show it.) |

The pickup bars, pickup window, bar lists and Toys for Tots logo were
placeholders until 11/2 and are now real. The logo is
`images/toys-for-tots-logo.webp`, the official file the owners supplied: red on
a solid white box, so `.t4t-logo` in `bss.css` draws it with
`mix-blend-mode:multiply` to drop the white onto the off-white band. Do not
recolour it — it is not our mark.

**"Thirteenth annual" is spelled out.** The owners flagged that the 13th year on
December 12th is confusing when both are numerals, so the year is words and the
date stays MM/DD/YY like the rest of the site. Keep it that way in new copy.

**Three streets means three checkouts.** TicketSignup has one event per street,
so there is no single ticket link any more. (This is how it worked 11/2–12/16/26,
while 12 Bars was on sale. Since the wrap the street picker and every link to
`#streets` are gone — see "12 Bars is a wrap" below — but this is the setup to
restore next December.)

- Every "Get tickets" for 12 Bars — the hero, the closing, the header button,
  the drawer ticket, Shamrock's "one to join now", the Happening Now row — goes
  to the **street picker**, `#streets` on `/12barsofchristmas` (or `#streets`
  on the homepage, which has its own copy). `TIX` in `bss.js` is now that
  internal address, with `TIX_EXT = false` so the header no longer opens a new
  tab. The drawer closes itself on any link tap, because on the 12 Bars page
  that ticket is a same-page jump and the open drawer used to swallow it.
- The street picker is the `.stubs--streets` block: the same torn `.stub`
  cards as the Haunted price tiers, three across, red strip, no "pick" card.
  It appears on **three pages** — `12barsofchristmas.html`, `index.html`,
  `tickets.html` — copied verbatim.

**The three ticket links** (in on 11/2, decoded from the owners' QR codes):

| street | TicketSignup |
| --- | --- |
| Brady Street | `https://www.ticketsignup.io/TicketEvent/12barsofchristmasBradySt` |
| Water Street | `https://www.ticketsignup.io/TicketEvent/12BarsOfChristmasWaterSt` |
| MLK & Third | `https://www.ticketsignup.io/TicketEvent/12BarsOfChristmasThirdSt` |

Until 12/16/26 they were on every `[data-street]` link (three on each of
`12barsofchristmas.html`, `index.html`, `tickets.html`); since the wrap they
are only in `XMAS_TIX` in `bin-seo.py` (and git history). While on sale,
`xmas_offers()` wrote one `Offer` per street into the Event markup: $15.63
general admission, no `validThrough` (it runs to the event). The team-of-four ticket was on the pages
but not in the markup, so Google's "from" price is the single ticket. Ask
Google to re-crawl `/12barsofchristmas` in Search Console after a price change.

**Early bird → general admission, done 11/16/26.** What moved, so the next
price change (or next year's early bird) knows where to look:

1. The three street stubs ×3 pages (`12barsofchristmas.html`, `index.html`,
   `tickets.html`) now carry **two** `stub__amt` lines: "$15.63 general
   admission" and "$52.67 team of four". `.stub__amt + .stub__amt` in
   `bss.css` pulls the second one up under the first so they read as a pair.
   The ticket `data-sub` on each stub reads "On sale now".
2. The status stickers that said "Early bird till 11/15" now say **"On sale
   now"**: the hero on the 12 Bars page and homepage, the homepage event card,
   the tickets-page pitch row, About, and the Happening Now row's `data-sub`.
   The sticker beside the "Choose from three streets" heading (12 Bars page
   and homepage) says **"Fees included"** instead, because it sits right
   above the prices and that is the thing a buyer wants to know there.
3. `bss.js`: the Dec 12 calendar chip reads "On sale now". The November
   early-bird strip (11/3–11/15) and the 11/16 "12 Bars GA" sticker stay as
   history.
4. `bin-seo.py`: `XMAS_PRICE = '15.63'`, `XMAS_UNTIL = ''`, and the homepage,
   12 Bars and tickets descriptions. Re-run it, then `./bin-bump.sh`.

`grep -rn '15\.63\|52\.67\|On sale now\|Fees included' *.html js/bss.js bin-seo.py`
finds all of it.

**12 Bars is a wrap, done 12/16/26.** The crawl was Saturday 12/12/26. It
follows the Haunted wrap of 11/2/26 (below), with one difference: Haunted
handed the site to an event that was ON SALE, and this one hands it to
Shamrock, which is NOT on sale yet. So nothing on the site sells anything,
and every "Get tickets" that pointed at `/12barsofchristmas#streets` now
goes somewhere else. What moved:

1. **12 Bars page and homepage hero** (kept identical): "Join us next
   year!" in place of the date, hero ticket off, "That's a wrap" sticker
   (`sticker--ghost-paper`). The street picker (`#streets`, the three
   stubs with prices, pickup bars and bar lists) is off both pages; the
   12 Bars page's red "The day of" band is off; the closing tickets are
   off. The homepage closing now has a "Next up: Shamrock Shuffle" button.
2. **"Up next"** at the foot of the 12 Bars and Haunted pages, a verbatim
   pair: the Shamrock card alone, no ticket, because nothing is on sale.
   The Shamrock page's own foot pitch (which sold 12 Bars) is off.
3. **Event cards** (homepage, About): Shamrock first ("Early bird tickets Jan 3",
   the big card on the homepage), then 12 Bars and Haunted, both locked
   with "That's a wrap". **Tickets page**: the 12 Bars block stays on top
   with "That's a wrap", a past-tense lede and a "nothing on sale" line;
   its street stubs are off. **Happening Now**: the 12 Bars row came off
   and, with nothing left, so did the list band.
4. `bss.js`: `TIX` → `/tickets`, `TIX_SUB` "All tickets", `TIX_DATE`
   3/6/27; the nav reads Shamrock, 12 Bars, Haunted; the Dec 12 calendar
   chip reads "That's a wrap" (no `chipGo`); the footer When/Where is
   Shamrock's. **404**: "Get tickets" → `/tickets`.
5. `bin-seo.py`: no `offers` on the 12 Bars Event (`XMAS_TIX`,
   `XMAS_PRICE` and `xmas_offers()` stay for next year); past-tense
   descriptions for the homepage, 12 Bars and tickets; the tickets title
   names no event. `sitemap.xml`: 12 Bars drops to 0.6, like Haunted did.
   Ask Google to re-crawl `/12barsofchristmas` and `/tickets`.

Untouched on purpose: the lanyard specials page (unlisted, still says
"today"), the "Your ticket includes" block, the Toys for Tots figure,
the partners carousel and the street-picker CSS (`.stubs--streets`,
`#streets`), which next December's stubs will need. The removed markup is
in the commit before this one. When Shamrock goes on sale, the "Up next"
pair goes back to "One to join now" with a ticket, and `TIX` points at it.

**Shamrock takes the homepage, 12/18/26.** The homepage now leads with
Shamrock Shuffle, the way it led with Haunted through October and 12 Bars
from 11/2/26. Sections 01–05 (inside one `data-skin="shamrock"` wrapper) are
copied from `shamrockshuffle.html`; change both together:

- **Ported:** the hero (lockup, date, "Not on sale yet", "Follow for the
  drop", all five season states), the "Milwaukee's biggest St. Patrick's
  party" info block with the four areas (each links to its district card on
  the event page) plus a new "See the districts" button, the ribbon, "What
  you get", the three "Last March" prints, the $133,000+ photo band, and
  the "So, are we shuffling?" close in place of the 12 Bars-red one.
- **Kept on the event page only:** the district picker with its prices and
  sold-out states, the FAQ, and the hidden 2026 charity list. Those are
  decisions you make once you're on the event page; the homepage hands you
  over with "See the districts" and the area names.
- **Off the homepage:** the 12 Bars hero and red band, "Your ticket
  includes", the Toys for Tots figure, the 12 Bars partners carousel (no
  Shamrock partners are confirmed, so there is no Shamrock carousel), and
  `css/xmas-poster.css` with its icicles and snow. The 12 Bars card stays in
  the event row, locked, "That's a wrap".
- `bin-seo.py`: the homepage description leads with Shamrock and the share
  image is `images/og/shamrockshuffle.jpg`.

Everything below in this paragraph and the next is the 12 Bars era, kept for
next November. The 12 Bars homepage is in git history (before 12/18/26).

**The homepage (11/2/26–12/18/26)** sections 01–05 were the 12 Bars page's own, verbatim: hero,
the red "Ugly sweaters for a good cause" band with last year's two prints,
"Your ticket includes", the street picker (until 12/16/26) and the $22,000+
figure (which the owners asked to look like the Shamrock one). The event row
led with 12 Bars from 11/2/26, with Haunted in the small slot, locked, "That's
a wrap"; since 12/16/26 it leads with Shamrock ("Early bird tickets Jan 3", locked, because
nothing is on sale) and 12 Bars sits above Haunted in the small slot. The
**Event partners** carousel is back (11/22) with the 12 Bars partners, on the
homepage, the 12 Bars page and the lanyard specials page. All three draw from
ONE list, `XMAS_PARTNERS` near the top of `js/bss.js`: Miller Lite, Coors
Light, Blue Moon, Absolut, Jameson and Sun Cruiser (confirmed 11/22). Jameson
and Sun Cruiser reuse the Halloween files. The Haunted page keeps its own
static Halloween strip.

**Lanyard specials** (`/12barsofchristmas/specials`, file
`12barsofchristmas/specials.html`) is the page the lanyard QR opens. Unlisted
on purpose: noindex, not in the nav, `bin-seo.py` or the sitemap. It carries
the FINAL list from Paxton (12/5): drink specials (`SPECIALS`), food specials
by bar and street (`FOOD`), and the 90s2K after party (plain markup, same on
every street). Both lists are at the bottom of that file. Any other bar deals
are still left to the bartender, which the page says. Saint Brady Green T is
not a partner, so its card gives its own `logo` instead of a `partner` id and
it stays out of the carousel. Food is per street, so the street switcher
always shows; `?street=brady|water|mlk` preselects one. The page's type
system (five roles, three display sizes) is written up at the top of its
`<style>` block — keep new elements inside it. `bin-bump.sh` covers this
subfolder too. The Haunted-era homepage is in git history.

**The Haunted page itself is mostly unchanged** (the owners are deciding what
it becomes). Since 11/2: its tickets carry their own date, the hero line reads
"Join us next year! · 3pm–8pm · 21+" instead of the date, and it sells nothing:
the hero and closing tickets, the "Join the bar crawl, bring friends" price
tiers and the Event `offers` in `bin-seo.py` are all gone (git history has them
for next year). The hero's "On sale" sticker is the same "That's a wrap" the
Haunted cards carry elsewhere. Best solo's prize is "Gift cards & merch", with
`images/stickers/sticker-gift-card.svg`. The orange "Halloween day" band
(check-in, rules) is gone. The page ended on Shamrock's "One to join now"
12 Bars pitch until 12/16/26; it now ends on the "Up next" Shamrock card,
a verbatim pair with the foot of `12barsofchristmas.html` — change the two
together. The header's "Get tickets" is the site-wide one and stays. Everywhere else
it reads as wrapped: last in the nav, "That's a wrap" on its cards and its
calendar square, off the Happening Now list.

**The calendar.** Dec 12 reads "3 streets · 12pm" / "That's a wrap" since
12/16/26 (it said "Early bird till 11/15" until general admission opened on
11/16, then a bright green "On sale now" until the wrap).
November (the month the homepage opens on until Dec 1) carries a sky-blue
"12 Bars early bird · $11 · three streets" strip from 11/3 to 11/15, and a pink
"12 Bars GA · Full price from today" sticker on 11/16 — strips and stickers,
not painted squares, because they are dates to know rather than nights out.

**Search & sharing.** New titles and descriptions for the homepage, 12 Bars,
tickets, Happening Now and About, all in `bin-seo.py`. The 12 Bars title says
"Ugly Sweater Bar Crawl" and "Milwaukee" because that is what people search in
December, and "12 Bars of Christmas" alone is a phrase many cities share. The
Event is one `Place` named for all three streets rather than three Events:
Google's event results take a single location. **New share card**:
`images/og/12barsofchristmas.jpg`, rendered from `_og-12bars.html` (local-only and git-ignored, like `_og-card.html`); the homepage
and tickets page use it too while 12 Bars is the headline (the default card is a
Halloween frame). `sitemap.xml` moves 12 Bars to priority 1.0 and Haunted to 0.6.
Since the wrap (12/16/26) 12 Bars is at 0.6 too. The share card was left as it
is: it says only "Saturday 12/12/26 · Three streets · Toys for Tots" — no price,
no "on sale" — the same reasoning as the Haunted card, which kept its date
after 10/31.

**Brand note.** Last year's poster is the "legacy Swarmm-Events" look the brand
guide says to move away from (3D clip-art Santa, bubble lettering). It was used
for its facts only, not its look — "Swarmm Events presents" is not on the site.

## Event skins (2026-12-16)

**One house, a poster for each event.** The house is `css/bss.css` +
`js/bss.js`: seasonless, near-black, the venue. A *skin* is one event's
poster laid over it — its colours, its type, its mark — switched on by
`data-skin="<event>"` on `<body>` (a whole event page) or on one card
anywhere else. Shamrock Shuffle is the first. Files:

- `css/event-skin.css` — the skin. Its header lists the rules; sections
  are numbered (1 settings, 2 surfaces, 3 type, 4 lockup, 5 seasons,
  6 info block, 7 district picker, 8 what you get, 9 FAQ, 10 shamrocks,
  11 the ribbon, 12 the shamrocks in motion, 13 the photo band).
- `js/event-skin.js` — seasons, the review switcher, the sway, and the
  scroll's push on the ribbon. The page works with it blocked.
- `bin-shamrock.py` — owns the shamrock drawing and writes it into the
  CSS (`--sk-glyph`). Edit the drawing there, run it with `--write`.

Loaded by `shamrockshuffle.html` and the homepage (CSS + JS) and, for the
Shamrock card's logo only, by About, Tickets, and the "Up next" blocks on
the 12 Bars and Haunted pages (CSS only).

**A skin on part of a page (12/18/26).** `data-skin` also works on a plain
wrapper `<div>`: the homepage wraps its Shamrock sections in one, so only
they wear the skin and the rest of the page stays the house. Three rules
that used to need `body[data-skin]` (the big figure, its caption, the caption
on the photo band) now take any `[data-skin]`. Seasons still live on
`<html data-season>`, so a page carrying Shamrock sections carries that
attribute too, and the review switcher shows there on localhost.

**Where it came from.** The "Day Party" prototype in the
`shamrock-day-party` worktree (12/9, never pushed), brought over piece by
piece, one commit each: colours + type, the lockup and its sway, the
districts and seasons, the shamrocks. Taken: the palette, Lilita One,
the Shrikhand lockup, the sway, the shamrock (redrawn), the district
picker and every state of it, the info block, what you get, the FAQ.
**Left behind on purpose:** the keg-badge hero (the house photo hero
stays, with the lockup in it), the hard outlines and offset "sticker"
shadows on cards, photos, FAQ and buttons, the chunky Lilita buttons (the
house `.btn` stays, with a `.btn--sk` fill), the rounded photo frames (the
house's taped polaroids stay), the foam section edges (the house's torn
paper stays) and the 12 Bars cross-promo (12 Bars wrapped).

**What a skin never replaces:** the header, menu and footer, the photo
hero, `.btn`, `[data-ticket]` tickets, stickers, taped polaroids, `.tear`
edges, the reveal and the count-up. A skin surface (`.sk-light`,
`.sk-mint`, `.sk-stripe`, `.sk-deep`) only re-points the house's own colour
tokens, the move `.on-white` makes, so those pieces read right on the
event's grounds with no rules of their own.

**The second pass (12/16, same day), from review.** The info block lost
its lime dividers (each area is a clover in its colour over its name, and
links to its card); the charity list is held back (below); the clover in
the lockup is a lit spring-green gradient; the lockup's tilt is the
`rotate` property, so the cards' house hover lifts it without flattening
it; the page closes on "So, are we shuffling?" in the lockup's build;
flag orange took on more (below); one band got a photograph; and the
polaroid rows pile up on phones site-wide (see "Photography").

**Type, with restraint.** Two event faces, one job each: Lilita One for
section headlines, district names, the ribbon and the big figure;
Shrikhand for the lockup and the page's closing line, built the same way,
and nothing else. Labels, buttons, chips and body copy stay in the
house's Space Grotesk.

**Flag orange** (`--sk-pop`, `#FF863A`) is the page's accent and is only
ever a FILL or a mark, never small type (as text it needs `#B4500F`): the
ribbon, the hero's ticket, every button on pub green (hover turns cream —
an orange outline there would put the type at 3.1:1), the "Sold out"
stamps, the strike through a sold district, the open FAQ mark, the clover
before every section label and a few of the margin clovers.

**The ribbon** is the event's facts (date, "Est. 2010", four districts,
Milwaukee, 21+) on an orange band laid across the seam where the cream
info panel meets the pub-green picker — green, cream and orange in one
place. A marquee; the page's scroll pushes it (faster down, backwards up)
and it eases back. Its run is written three times in the markup so the
loop has no seam: edit all three.

**The photo band.** The charity band is the house's `.band--shot`,
printed as a green duotone (`mix-blend-mode:luminosity` over pub green)
under a plate darkest where the type sits. Its contrast was MEASURED: the
band rebuilt in a canvas with the same blend, filter and plate, every
pixel behind each line sampled (the house `_audit.js` does not model the
blend). Worst pixel, at 1600 / 1280 / 768 / 375px: the 13px lime label
5.1 / 4.8 / 6.0 / 4.8 (needs 4.5), the figure 3.6 / 3.35 / 5.5 / 5.2 and
the caption 7.3 / 7.4 / 9.4 / 8.7 (need 3). Below 861px the plate is
wider, because there the type runs nearly edge to edge. The first pass, at full picture brightness, put the figure at 1.1:1
over the brightest faces — if the picture changes, re-measure.

**Motion.** The owners said "too much" once; on 12/16 they asked for this
page "electric and alive". So the clovers move — but each only on a cue,
quickly, and never in a loop: the lockup's clover turns as the hero
appears and under the pointer; the four areas' clovers pop in and turn
when hovered; each section label's clover pops with its heading; the
kit's bullets tick in; "Sold out" lands like a stamp; a burst of clovers
flies out when the charity figure finishes counting; the margin clovers
turn and drift with the scroll (scroll-linked, so Firefox leaves them
still). The only loops are the two swaying words ("Shuffle!",
"shuffling?") and the ribbon. All of it rides the house reveal's
`.is-in`, so none of it needs its own script, and reduced motion turns
every bit of it off.

### Seasons — one page for the event's whole life

`<html data-season="…">` on `shamrockshuffle.html` is the live state:

| Season | What the page says |
|---|---|
| `onsale` (now, since 1/1/27) | On sale now; "Early bird tickets through January: $19.50" under the headline; a ticket and the $19.50 early-bird price on each district |
| `selling` | "Two districts left"; Water and Brady stamped "Sold out" in the picker and priced at the $35 placeholder (after the early bird) |
| `dayof` | Happening today; each district links to its specials |
| `recap` | That's a wrap on #18; see the photos |

Anything with `data-when="onsale selling"` shows only in those seasons;
everything else shows in all of them. `data-sold-when` on a district lists
the seasons it shows as sold. **To preview:** on localhost a pill bar at the
bottom flips seasons; on a deployed page add `?review` (then `?season=`
works too). Without `?review`, a link cannot change what the page claims.

**Placeholders** are tagged `.sk-ph` and show only in review: district
copy, bar counts, prices ($35), the lanyard sponsor, the music lineup, the
sale date, check-in and transfer policy. The words beside each tag show to
everyone, so confirm or replace them before launch. Also unconfirmed and
untagged: **noon–6pm** (hero and closing line) and **which district gets
which colour**.

**Held back entirely: the charity list.** The five names ("Proudly
benefiting") were read off the 2026 poster, so they are last year's.
The block carries `.sk-review-only`: hidden from every visitor, shown in
review inside a dashed frame. When the owners confirm 2027's list, update
the names and take the class off. The charity FIGURE ($133,000+) is the
live site's own and stays. "Est. 2010" is printed on the event's shirt
(`images/shamrock-shuffle-polaroid-3.jpg`).

### When Shamrock goes on sale — one command

    ./bin-season.sh onsale

Since 12/30/26 every page carries `<html data-season>`, and that command
changes all of them, plus `SEASON` in `bin-seo.py` (search and share text,
one `Offer` per street), then bumps the cache token. Publish as usual.
(The `save` season was retired 1/1/27.) What switches:

- **Home, /shamrockshuffle:** hero, street cards (straight to each street's
  TicketSignup page, new tab), the "When do tickets go on sale?" FAQ.
- **/tickets:** the four street names go straight to checkout.
- **12 Bars, Haunted:** "Up next" becomes "One to join now" with a ticket.
- **About card, footer, header and menu "Get tickets", the 3/6 calendar note.**

Preview any page locally with `?season=onsale`. The show/hide rules are at
the end of `css/bss.css`. The four links are in `index.html`,
`shamrockshuffle.html`, `tickets.html` and `SHAMROCK_TIX` in `bin-seo.py`;
change all four files together.

**2/1/27, when early bird ends:** there is no plain "regular price" season.
`selling` shows $35 (unconfirmed) but also marks Water and Brady sold out.

Selling out: `data-season="selling"`, put the right districts in
`data-sold-when`, and make the notice and the hero chip name them. Day of:
`dayof`, and point the four "specials" buttons at a real specials page (the
12 Bars lanyard page, `12barsofchristmas/specials.html`, is the model).
Recap: `recap`, then the "That's a wrap" steps in the 12 Bars section.

**Shrikhand is gone (1/1/27):** the logo is art now and the closing line
uses the house headline, so no font loads from Google any more. The "save"
season was retired the same day, when tickets went on sale; its content is
in git history (commit 17a804c) for the next event.

**The owners' logo (1/1/27)** replaced the typed lockup and the "18th
annual" line: `images/shamrock-shuffle-logo.webp` (1400w) and `-760.webp`,
class `.sk-logo`, in both heroes, the event cards (About, 12 Bars, Haunted),
the tickets page and the share image. Its alt text is the page's headline.
It says "18th", so it needs new art each year. Earlier notes here about the lockup's clover and sway describe
the typed version.

## Shamrock page order and copy (2026-12-23)

The owners' notes, on both the homepage and /shamrockshuffle:

- **Order:** hero, orange ribbon, green tickets section (the four
  district cards). The cream "what this is" section — the four clovers
  and the hidden "Proudly benefiting" charity list — came off; its copy
  moved onto the tickets section. The charity block is in git history
  (before 2026-12-23) for when the 2027 list is confirmed, styles
  (`.sk-areas`, `.sk-benefit`) included — they were cleared out of
  css/event-skin.css in the pre-publish pass.
- **The tickets section copy no longer changes by season.** The four
  stage lines under its headline came off by request.
- **Headlines use the house pairing** — `d3 fx` with the last word in
  `.scr` script, no label above — like 12 Bars and Haunted. Set in the
  skin's own face (the skin points `--display` at Lilita One). The
  charity figure keeps its label: it captions the number, it is not a
  section headline.
- **"Shuffle ticket includes"** is the house 2x2 `.incl` block (Day of green /
  Your street / The party / Giving back), the same structure as 12 Bars'
  "Your ticket includes".
- **The homepage now carries the full ticket picker** (`id="districts"`),
  so its hero buttons point at `#districts` on the same page.
- **Homepage order (2026-12-23):** hero, ribbon, tickets, Shuffle ticket
  includes, A Milwaukee Tradition (photos), Event partners, the $133,000+
  charity band, FAQ's, the Happening Now calendar, "So, are we shuffling?".
  The events row ("Milwaukee's most anticipated bar crawls") and Featured
  bars came off; /featured, /12barsofchristmas and /hauntedbarhop are still
  in the nav. The FAQ is a hand-kept copy of /shamrockshuffle#faq —
  change one, change both.
- **Partners strip:** `SHAMROCK_PARTNERS` in js/bss.js (Miller Lite,
  Jameson, Guinness, Sun Cruiser, Black Irish, Carbliss), on the house black
  like the other events' strips.

## Seams, buttons and polish (2026-12-18)

**Torn edges, redrawn.** Every `.tear` is drawn by `js/bss.js` ("THE TORN
EDGE") at its real width, instead of one pinned 1200-wide edge stretched to
fit (squeezed 3x on a phone, so it turned to fuzz, and identical at every
seam). Each seam has its own edge, seeded from the page and its position, so
it never changes between visits. On top of the shape:
- **The rim:** dark and coloured sheets show the paper's pale core along the
  tear, softer on the near-blacks (`.tear--hush`). Not on the header.
- **The lift:** a faint two-layer shadow, cast toward the torn side only,
  drawn inside the SVG and clipped (a CSS drop-shadow drew a line at the
  join).
- **Grain:** sheets whose section has `.grain` carry it.
- **Patterns:** a sheet whose section has a gradient background (the
  Shamrock FAQ stripes) is cut from that background.

The sheet runs 2px past its box so no hairline shows. If the script fails, a
`.tear` is an empty strip and nothing breaks.

**Rules for placing them** (checked on every page 12/18/26):
- One edge per join, filled with the colour of the sheet that lies on top.
- None between two fields of the same colour.
- The ribbon is its own seam: no tear under it, and its tilt is capped so
  its ends stay on the join.
- A wrapper `<div data-skin>` is looked through: the footer tear finds the
  last real section inside one.
- The 12 Bars icicles and snowdrifts are deliberate shapes, not tears.

Added 12/18: the near-black steps into the closing bands (12 Bars, Haunted,
Tickets), Haunted's photo band, and the homepage's photo band into the
events row. The homepage's doubled tears are fixed.

**Buttons: the pour.** Every `.btn` and the Menu button fill from the bottom
on hover, in `--btn-pour`, eased through a registered `--pour` property
(browsers without `@property` just swap). Variants set variables, never the
`background` shorthand, which would wipe the fill.
- The white CTA pours house orange.
- On Shamrock light grounds `.btn--sk` pours flag orange.
- Keyboard focus shows the same filled state.

Two old clashes fixed:
- `.sk-light .btn:hover` made "See the districts" cream on cream (1.0:1).
- `.ftr a` made the footer's orange button white on orange (2.4:1).

Every button measured at rest and on hover: lowest 4.8:1.

**Polish.**
- Prose avoids orphans (`text-wrap:pretty`).
- Shamrock selection is lime.
- The scrollbar is themed, in the house colours and the Shamrock ones.
- Late-loading lazy photos fade up as they land (`img.is-arriving`, only on
  images not yet loaded).
- "Toys for Tots" stays on one line.
- The homepage cursor is the clover.

## Two layout traps in this stylesheet

Both already bit once. `.photo` and the `.collage`/`.hero` container rules sit at equal
specificity (0,1,0), and the containers are declared **later** in the file, so they win:

- `.collage > *` was repainting every photo inside a collage — now scoped to `:not(.photo)`.
- `.photo{position:relative}` was overriding `.hero__media{position:absolute}` — the hero
  layers are now `.hero > .hero__media` to outrank it.

Separately: `.photo` carries `min-height:130px`, which combined with an `aspect-ratio`
becomes a hard **minimum width** (130 x 4/3 = 173px). That was blowing the homepage's
4-column strip 71px past a 375px phone. The `.ar-*` classes now reset `min-height:0`.

## Accessibility

Text is audited against WCAG AA by measurement, never by eye. `_audit.js` (local
only, gitignored, never deployed) is the harness: load it into any page and call
`BSSAudit()`. It composites the real graded photograph and the real *computed*
scrims into a canvas, rasterises each run with its own font and size as a mask,
and then does one of two things:

- **Where there is a scrim** (cards, section backgrounds) it samples the pixels
  the glyphs actually paint.
- **Where there is not** (the heroes) it composites every DARK `drop-shadow` the
  element declares — and any `text-shadow` — and samples the RING just outside
  the glyphs, because the halo is what the strokes actually sit against. The
  coloured bloom is deliberately excluded: a glow is not a ground.

Large text (≥24px, or ≥18.66px bold) is held to 3:1, everything else to 4.5:1.

**Everything off a hero passes**, at rest and on hover. The tightest is the
Christmas card title at 3.17:1 against a 3.0 floor.

**The heroes do not, and it is a deliberate, visible trade.** A hero lockup and
a section lockup are the same sign and have to look like it, so the hero now
runs the *same* glow as everywhere else — one tight 4.5px dark layer plus the
standard `.034em/.085em` colour bloom. The heavier halo that preceded it read as
a soft purple cloud beside a section headline that stayed crisp, which is a
worse fault than a contrast number. Current worst painted edge, and the share of
that edge under 3:1:

| Hero | Worst | Edge under 3:1 |
|---|---|---|
| Haunted Bar Hop | 1.83 | ≤6.9% |
| 12 Bars of Christmas | 2.63 | ≤0.5% |
| Shamrock Shuffle | 2.00 | ≤0.2% (measured on the neon lockup; since 12/16/26 the skin's outlined lockup, see "Event skins") |
| Home (Brady Street) | 1.90 | ≤6.1% |

**The look and the darkness are coupled, and the overlay is the only honest
lever.** A section headline reads crisp because its band sits on an 86-93%
plate; the hero sits on 50%. Matching the type treatment exactly cannot make up
that difference — the same purple over a bright ground simply reads washed.
Measured on the homepage, the hardest frame:

| Hero overlay | Worst edge (no halo) | Worst edge (tight halo) |
|---|---|---|
| 50% | 1.03 (72% of edge) | 1.90 (≤6%) |
| 62% | — | 2.65 (≤0.2%) |
| 78% | 2.81 (≤4.6%) | — |

So: **62% closes it with the glow left exactly as it is.** Going the other way —
dropping the halo entirely so the filters are byte-identical — needs ~78%, i.e.
a much darker photograph, which is the thing that was rejected twice. The halo
is what buys the bright picture.

**The overlay is a hero-only number.** The event cards carry their own scrim on
`.event__shot::before`, tuned separately because a card has no room to plate
only its type. The two were never the same instrument and must not be moved
together.

**Order is the whole thing, and it cost four passes to learn.** Chained
`drop-shadow` filters each cast from the RESULT of the last. With the dark
backing declared FIRST, every colour stop after it was pushed outward by the
dark's own radius — so the bloom stopped hugging the glyph and became a detached
ring floating ~6px off it. A ring reads as a big soft halo; a bloom that starts
at the letter reads as a lit tube. The giveaway was that the hero's colour radii
were by then SMALLER than the section headline's and it still looked like more
glow.

The dark now goes LAST. It casts from (glyph + finished glow) and paints behind
all of it, so the neon is pixel-identical to every other lockup on the site and
the dark is a soft aura on the photograph rather than a spacer inside the type.
That is also how a real sign sits on a wall — and it measured BETTER, because a
wide trailing aura darkens more of the picture around the letters than a tight
leading one did.

**The halo has a shape, and every rule about it cost a bug.** It shipped once as
three layers, the innermost fully opaque and the outermost wider than the neon
glow, and read as a black keyline drawn around the letters. Then as two, which
still bloomed wider than the section lockups. It is now one:

- **Nothing fully opaque.** A tight shadow at alpha 1 has a crisp edge, and a
  crisp dark edge on a letterform is an outline, not a shadow.
- **The dark stays well inside the colour.** Chained `drop-shadow` filters each
  cast from the *result* of the last, so a wide dark layer pushes the neon bloom
  outward and leaves a black band between a glyph and its own glow.
- **The colour radii must match the site default exactly.** A filter list
  replaces wholesale, so `.hero--shot .fx .ink` has to restate `.034em/.085em`
  rather than widen them. Widening them is what made the hero read as a
  different sign from the section headline below it.

Four findings worth keeping:

- **Size the plate before you strengthen it.** A plate that missed the cap line
  by 90px read as a strength problem and was a geometry problem.
- **A hover state is the worst moment to thin a scrim.** The event cards used
  to lift their plate to `opacity:.82` on hover — "the picture opens up" —
  which took every card title under 3:1 exactly while someone was reading it.
  The scale and the title lift carry the interaction on their own now.
- **Sample the glyphs, not the box.** Measured over its bounding box the
  Christmas script word reads a full point away from its true value in both
  directions, because most of that box is empty.
- **A translucent chip is its own background.** `.sticker` ships
  `rgba(248,248,246,.12)`, which is fine over a known ground and a liability
  over a photograph: it lifts whatever is behind it 12% toward white, straight
  into `--orange-on`'s own luminance. On the Haunted hero that read 3.08:1
  against a 4.5 floor. Chips on photography — including the hollow
  `--ghost-paper` variant, which was 1.48:1 on the Shamrock hero once the scrim
  came off — now take a solid `#2A2A28`, exactly what the translucent version
  composites to over `--paper`, so nothing changes where it already looked
  right. **Composite the semi-transparent layer before measuring, or the number
  is fiction** — in both directions; the naive measurement said 4.23.

One known exception: placeholder captions sitting on the night gradient measure
~3.4:1 against the gradient's lightest stop. They carry a text-shadow and they
go away when real photography lands.

## Ticketing, prices and the forms that went (2026-09-09)

**Checkout is TicketSignup, not this site.** Every control that offers to sell
a ticket — the header button, the drawer stub, the hero tickets, the two price
stubs on Haunted and on the tickets page, the closing CTAs, and the "one you
can buy now" pitch on Shamrock and Christmas — points at
`https://www.ticketsignup.io/TicketEvent/HauntedBarHopOnBrady`, in a new tab
with `rel="noopener noreferrer"`. The URL is the `TIX` constant in `js/bss.js`
for the two chrome placements; the page CTAs carry it inline. **`tickets.html`
survives as a page**, and the only links still pointing at it are navigational:
"All tickets" in the More menu and the drawer, plus one inline "tickets page"
sentence on Haunted. The homepage pitch ticket used to say "Get tickets" and go
to the event page — it now goes to checkout, because a button that says it
sells you something should.

**Prices came off the live TicketSignup event, and the tiers changed shape.**
Single **$14.99**, and the group tier is a **group of four for $49.96**
($12.49 each) — not the group of five the site had been carrying. The saving is
$10.00 on four, so the chip reads "Save $10" rather than the old "Save 20%",
which is no longer the arithmetic. Every dependent line moved with it: "Bring
three friends, pay less", "$49.96 for the four of you", the small-print
"group of four is one purchase, four tickets", the `data-sub` notes now reading
"From $12.49 each", and the tickets-page meta description. **The listed prices
are the base price; TicketSignup adds its own fee at checkout** ($16.65 and
$14.07 respectively on the day this was written) and the site does not mention
that anywhere.

**Three email captures and the contact form are gone.** None of them had an
endpoint — this is a static site on Vercel, so every one of them swallowed the
address or the message and said nothing, which is worse than not asking. The
footer signup, the "stay up to date" block on Shamrock and the identical one on
Christmas are now Instagram buttons, and the two locked event cards on the
tickets page say "Follow for the date" instead of "Notify me". The contact page
lost its form entirely and is a two-column pair of cards, Instagram and email.
Announcements genuinely break on Instagram first, so this is the honest
mechanism rather than a downgrade.

**Real Shamrock photography.** `images/shamrock-shuffle-polaroid-{1,2,3}.jpg` —
the crew in the green tees, the DJ, and the back patio — replace the three flat
colour placeholders in "What it'll be" (since 12/16/26 "What it'll look
like", on the mint band of the Shamrock skin — still the house polaroids). All three are cropped to the same 3:4
so they read as prints off one camera; the third is a landscape original and is
centre-cropped. Letting it keep its native 4:3 left it 210px shorter than its
neighbours and the row read as a broken grid. Captions moved off the `.photo`
overlay onto the tape labels.

**The homepage calendar headline** is "Happening now", matching the page it
links to. It was "What's worth leaving for".

## Still open

- **12 Bars, from the owners:** this year's finish time (5pm is last year's,
  still on the wrapped page), and the Toys for Tots total including 2026 (the
  site still says "$22,000+ since 2013"). (The general admission and
  team-of-four prices came in 11/16 — see "12 Bars of Christmas".)
- **Nothing on sale, 12/16/26 until Shamrock opens.** The header "Get tickets"
  and the drawer ticket (stamped 3/6/27) go to `/tickets`, which says nothing
  is on sale. Whether to relabel or hide them until Shamrock sells is open.
  So is the lanyard specials page, which still says "Today's specials".
- **On the owners' own TicketSignup pages** (not ours to fix, worth telling
  them): the Water Street page says "Saturday, December 13th" — the event is
  the 12th; the Brady Street page says "raised over $20,000" where the other
  two and this site say $22,000.
- **What becomes of the Haunted page** now that the crawl has happened.
- **Shamrock, before early bird opens on 1/3/27:**
  - run `./bin-season.sh onsale` and publish (the links went in 12/30/26).
  - the regular price: the `selling` cards say $35, a placeholder.
- **Shamrock, from the owners, later:** the pickup location (the FAQ says
  TBD), the 2027 charity list, and whether Walker's Point needs its
  cross-street (2nd & National came off the card with the district labels).
- `images/og/default.jpg` says "Since 2018" over a Halloween frame. 12 Bars is
  in its thirteenth year (since 2013) and Shamrock its eighteenth, so "since
  2018" reads oddly next to them — worth checking with the owners.

- **Tickets as a page or a header button?** Both exist right now — the page,
  and the persistent Admit One button in the header. Not yet decided.
- **`brady-street.webp` needs a colour original.** It is a monochrome file, so
  the homepage hero, the Haunted cards and both section backgrounds are the only
  pictures on the site still reading black and white; nothing in the CSS can fix
  that. It is also the flattest, most blown-out frame here, so it was the last
  hero to clear its contrast floor. Contrast is no longer the argument at 50%,
  but the colour still is.
- How much of the MKE ecosystem ships. The five dashed category tabs and the
  neighbourhood chips came off Featured Bars — it is a straight grid of bars now.
- Whether Happening Now should link out to competitors' events.
- The homepage no longer links to About anywhere in the body. The numbers
  section carried that link, and the charity story with it; both went when the
  metrics came out. About is still one click away in the More menu.
- The About charity block is now a figure and a paragraph with no logos. The
  named charities and what the money paid for are still to come.
- All copy is placeholder written in the Shamrock voice. It reads like finished
  copy on purpose, so the tone can be judged — but the owners should write it.

## Related

`../bar-scene-socials/` (v1), `../bar-scene-socials-v2/` (the deployed
one-pager), `../bar-scene-socials-wireframe/` (the low-fi architecture) are all
untouched.
