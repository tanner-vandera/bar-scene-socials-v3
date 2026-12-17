/* Bar Scene Socials — v3 chrome + drawn objects.
   Header, footer, the brand mark, the ticket, and the hand-drawn marks
   all live here so they stay identical across the nine pages. */

(function () {
  'use strict';

  /* One place for the two real destinations, so a change to either does not
     mean hunting through the footer and the contact page separately. */
  var IG   = 'https://www.instagram.com/barscenesocials/';
  var MAIL = 'barscenesocials@gmail.com';
  /* Where the header "Get tickets" and the drawer ticket go. Checkout is
     TicketSignup, not this site — but 12 Bars of Christmas sells ONE
     TicketSignup event PER STREET, so there is no single checkout to send
     the chrome to. It goes to the street picker on the event page instead,
     and the three street cards there hand off to TicketSignup.
     Internal, so it opens in the same tab (see TIX_EXT below). When the
     next event sells through one link, point this at it again and set
     TIX_EXT back to true. Was the Haunted Bar Hop checkout until 11/2/26,
     and the 12 Bars street picker (/12barsofchristmas#streets) until
     12/16/26.
     SINCE 12/16/26 NOTHING IS ON SALE: 12 Bars has wrapped and Shamrock
     (3/6/27) is not on sale yet. The chrome goes to /tickets, which says
     exactly that and shows what is next, rather than to a picker that no
     longer exists. When Shamrock goes on sale, point this at its checkout
     (TIX_EXT true) or its page, and put TIX_SUB back to "<event> · <date>". */
  var TIX     = '/tickets';
  var TIX_EXT = false;
  var TIX_SUB = 'All tickets';
  /* The date printed on a ticket's two stubs when the markup gives none —
     in practice the drawer ticket. The next crawl's date (Shamrock) since
     12/16/26; it was 12/12/26. The Haunted page's tickets carry their own
     data-date="10/31/26". */
  var TIX_DATE = '3/6/27';
  function tixAttrs() {
    return TIX_EXT ? ' target="_blank" rel="noopener noreferrer"' : '';
  }

  /* 12 BARS OF CHRISTMAS PARTNERS — the ONE list behind every
     <div class="partners" data-partners="christmas"> on the site: the
     homepage, /12barsofchristmas and the lanyard specials page. Swap a
     logo here and all three change. The specials page also reads this
     (window.BSS_PARTNERS) to put the right logo on a sponsored special.

     The confirmed 12 Bars partners (2026-11-22). Jameson and Sun Cruiser
     were Halloween partners too and reuse those files. Logos live in
     images/sponsors/ as white-on-transparent art, because the strip
     sits on a dark band.

       id    what a sponsored special on the specials page points at
       name  the alt text — the partner's name as they write it
       src   the file in images/sponsors/
       k     optical size nudge (1 = default). Logos are matched on
             height, so a square mark needs ~1.4 and a very wide one ~.8 */
  var XMAS_PARTNERS = [
    /* w/h are the files' real pixel sizes. They go on the <img> so each
       logo has its width BEFORE it loads; without them the strip grew as
       each image arrived, which changed how far the loop slides and made
       it skip mid-cycle. Change them if a file is replaced. */
    { id:'millerlite', name:'Miller Lite',     src:'millerlite.png', k:1.15, w:285,  h:205 },
    { id:'coorslight', name:'Coors Light',     src:'coorslight.png', k:1.4,  w:320,  h:320 },
    { id:'bluemoon',   name:'Blue Moon',       src:'bluemoon.png',   k:1.2,  w:340,  h:269 },
    { id:'absolut',    name:'Absolut Vodka',   src:'absolut.png',    k:.85,  w:1000, h:417 },
    { id:'jameson',    name:'Jameson',         src:'jameson.png',    k:1,    w:755,  h:430 },
    { id:'suncruiser', name:'Sun Cruiser',     src:'suncruiser.png', k:.98,  w:960,  h:430 }
  ];
  window.BSS_PARTNERS = { christmas: XMAS_PARTNERS };

  /* Draws the same .partners strip the Haunted page has in static
     markup: a "set" of marks, then the same set again, the copies
     aria-hidden, 3s per mark (see .partners in bss.css for why both
     halves must match).

     THE SET MUST BE AT LEAST AS WIDE AS THE STRIP. The loop slides
     exactly one set to the left and starts over, so if one set is
     narrower than the strip, the end of every cycle shows empty space
     and then a visible jump. With small logos (the specials page) or a
     wide screen, six marks are not enough — so the set repeats the
     list as many times as it takes, re-measured once the logos have
     loaded and whenever the window is resized. */
  function partners(el) {
    var list = window.BSS_PARTNERS[el.getAttribute('data-partners')];
    if (!list || !list.length) return;
    var reps = 1;
    function item(p, hidden) {
      return '<li class="partners__item"' + (hidden ? ' aria-hidden="true"' : '') + '>' +
        '<img src="/images/sponsors/' + esc(p.src) + '" alt="' + (hidden ? '' : esc(p.name)) + '"' +
        (p.w ? ' width="' + p.w + '" height="' + p.h + '"' : '') +
        ' style="--k:' + (p.k || 1) + '" decoding="async"></li>';
    }
    function draw() {
      var set = [];
      for (var r = 0; r < reps; r++) set = set.concat(list);
      el.innerHTML = '<ul class="partners__track" style="animation-duration:' + (set.length * 3) + 's">' +
        set.map(function (p, i) { return item(p, i >= list.length); }).join('') +
        set.map(function (p) { return item(p, true); }).join('') + '</ul>';
      [].forEach.call(el.querySelectorAll('img'), function (img) {
        if (!img.complete) img.addEventListener('load', fit, { once: true });
      });
    }
    /* Grow the set until one set covers the strip. Only grows — a set
       that is too WIDE costs nothing — and is capped so a strip that
       measures 0 (hidden, not laid out yet) cannot loop forever. */
    function fit() {
      var track = el.firstElementChild;
      if (!track || !el.clientWidth) return;
      // measure only once every logo has its real width
      if ([].some.call(track.querySelectorAll('img'), function (i) { return !i.complete; })) return;
      var setW = track.scrollWidth / 2;
      if (setW > 0 && setW < el.clientWidth && reps < 8) {
        var oneList = setW / reps;           // the six marks, once
        reps = Math.min(8, Math.ceil(el.clientWidth / oneList));
        draw();
      }
    }
    draw();
    fit();
    var t;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(fit, 150); });
  }

  /* The three events sit in the desktop nav at wordmark size, in the
     display face — the closest thing the brand has to a per-event logo
     without drawing a literal pumpkin/tree/shamrock, which the brand
     notes explicitly rule out. They used to carry each event's identity
     colour; they are now flat white on every page, so the only colour in
     the header is the real logo and the ticket. */
  /* In season order from today: the one on sale first, then the next one,
     then the one that just wrapped. Haunted stays in the nav because its
     page is still up (the owners have not decided what it becomes).
     Since 12/16/26 nothing is on sale, so it is next (Shamrock), then the
     two that have wrapped, most recent first — 12 Bars moved down the way
     Haunted did on 11/2/26. */
  var NAV = [
    { href: '/shamrockshuffle',        label: 'Shamrock Shuffle',     key: 'shamrock' },
    { href: '/12barsofchristmas',       label: '12 Bars of Christmas', key: 'christmas' },
    { href: '/hauntedbarhop', label: 'Haunted Bar Hop',      key: 'halloween' }
  ];
  var MORE = [
    { href: '/tickets',       label: 'All tickets',   key: 'tickets' },
    { href: '/happeningnow', label: 'Happening Now', key: 'happening' },
    { href: '/featured', label: 'Featured Bars', key: 'bars' },
    { href: '/about',         label: 'About Us',      key: 'about' },
    { href: '/contact',       label: 'Contact',       key: 'contact' }
  ];

  /* ---------------------------------------------------------
     THE MONTHS — one definition, rendered on both the homepage
     and Happening Now so the two can never drift apart.

     Each month names its year and month and nothing else about
     the grid: the leading blanks and the day count are worked out
     from the date (see grid() below), so a new month is
     `{ y: 2027, m: 1, events: {} }` and cannot be mis-counted.

     Happening Now carries a switcher across all of them. The
     homepage shows one — the month today falls in, clamped to the
     ends of this list. See activeIndex().
     --------------------------------------------------------- */
  /* Two kinds of thing go on this month.

     `events` are single days. Everything that is not ours renders as a
     STICKER — a small tilted label laid on the square, the way somebody
     would stick one on a calendar pinned to a wall. Ours renders as the
     painted cell it always did.

     `spans` are runs of days, drawn as a strip laid ACROSS the squares
     rather than repeated in each one. A run that crosses a Saturday is
     split into one strip per week row automatically — see segments().
     `lane` stacks strips that share a row: 0 sits on the bottom rule, 1
     sits above it.

     NOTHING IN HERE IS ORANGE, EVER. "If it's orange, go" is the whole
     promise of the page and it only holds while orange means us and
     nothing else — the gold and the navy and the blue are what make the
     one orange square read as ours. That block is now the ONLY thing
     carrying our own date, so it has to win on colour alone: the name
     inside it is set in the same label face as every other name on the
     grid.

     `tilt` is authored per item, not randomised at runtime. A fresh
     angle on every navigation reads as a rendering bug rather than a
     hand.

     OUR OWN DATES carry their event's own colour as `theme`. Haunted
     Bar Hop is the orange it always was; 12 Bars of Christmas is the
     red its own page is built on. Both are painted photo cards, which
     is what still separates ours from everybody else's stickers. */
  var MONTHS = [{
    y: 2026, m: 10,
    events: {
      4:  { name: 'Chance the Rapper', where: 'Landmark CU Live',
            tone: 'sky',  tilt: -2.4 },
      14: { name: 'Chief Keef',        where: 'Landmark CU Live',
            tone: 'lime', tilt:  1.9 },
      /* The title of the World Series run: a navy sticker in Brewers
         yellow, set in the same label type as every other sticker, with
         the kick-off time and the "if necessary" key under it. It is not
         orange — the colour is the team's, not ours. */
      23: { name: 'World Series', where: 'Brewers vs. Rays',
            note: ['Every game 7pm CT', '* if necessary'], tone: 'brew', big: true, tilt: -2.2 },
      31: { name: 'Haunted Bar Hop',   where: 'Brady St · 3pm',
            ours: true, href: '/hauntedbarhop', chip: 'That’s a wrap',
            shot: 'haunted-bar-hop-crowd.jpg' }
    },
    spans: [
      /* THE WORLD SERIES. The playoff strip that used to run under the
         first fortnight is this now: Brewers gold, and laid along the TOP
         of the squares, directly under the dates, instead of along the
         bottom like every other strip.

         That is what lets each game carry its own callout. A tag on a
         bottom strip sits right above the NEXT week's numerals — Game 1
         on the 23rd would have read as Game 1 on the 30th — whereas up
         here every tag sits under its own date. It also keeps clear of
         our own card on the 31st, which drops below the strip rather than
         fighting it for the bottom of the square.

         `games` are keyed by day and drawn in that day's own square (see
         gameTag()), not inside the strip, so a screen reader hears the
         game with its date. Every game is 7pm Central — Games 3-5 are
         listed at 8pm Eastern from Tampa — so the time is said once, on
         the title sticker, rather than seven times. `maybe` is "if
         necessary".

         The name rides the first square of the run with no game in it
         (the 25th, a travel day), because the 23rd and 24th are both
         taken by tags. Rows with no free square stay unlabelled — the
         title sticker on the 23rd already says what this is. */
      { from: 23, to: 31, name: 'World Series', where: 'Go Crew!', tone: 'brew',
        top: true, tilt: -0.35, labelOn: 25,
        games: {
          23: { n: 1, home: true },
          24: { n: 2, home: true },
          26: { n: 3 },
          27: { n: 4 },
          28: { n: 5, maybe: true },
          30: { n: 6, home: true, maybe: true },
          31: { n: 7, home: true, maybe: true }
        } },
      /* Two lines, and no reserved opening. This run is only two squares
         wide — about 390px at a full desktop and barely 220px at 1024 —
         and "OKTOBERFEST" beside "Henry Maier Festival Park" does not
         fit on one line in that at any width worth designing for. Set
         as a stack it fits everywhere, and a chunkier two-line tape is
         a better anchor for the row than a thin one. The lockup rests
         on its far END rather than its opening (see the pin), so the
         words keep the left and nothing needs holding clear.
         Lane 0 since the playoff strip under it moved to the World
         Series — left on lane 1 it floated a lane above nothing. */
      { from: 2, to: 4,  name: 'Oktoberfest', where: 'Henry Maier Festival Park',
        tone: 'gold', lane: 0, tilt: 1.4, stack: true, marked: true }
    ],
    /* The pasted-on layer. A pin is a PICTURE and nothing else — no
       name, no date, no link — so it is alt="" and the label in the cell
       or the strip does all the talking. A screen reader that announced
       "Chief Keef" twice in one square would be reading the collage, not
       the calendar.

       Pins are keyed by day and are INDEPENDENT of events: the
       Oktoberfest lockup sits on the 3rd, which has no event of its
       own, because what it marks is the run crossing that week.

       x / y / size / rot are authored one at a time so no two sit the
       same way, and they are sized to OVERRUN their squares — this grid
       is a thing to look at, not a listing to read off, and a sticker
       that stops politely at a cell border stops looking stuck on.

       The day numeral is still the one thing that always wins, but it
       no longer wins by geometry (the pins are far too big to be kept
       out of its corner now). It wins by depth instead: every numeral
       is z-index 6, above all of this, and carries a soft plate of the
       sheet colour so it stays readable over whatever passes beneath
       it. Below 760px the pins ignore x and centre on the square, so
       what they overrun is a neighbour rather than the sheet edge.
       See .cal .pin and .cal .dnum in bss.css. */
    pins: {
      /* `size` is a WIDTH; height follows the file. The Oktoberfest
         lockup is a 2.4:1 banner rather than a square badge, so its
         number is much larger than the others for a mark that is
         actually SHORTER on the page. */
      /* Anchored to its RIGHT edge, on the last square of the gold run,
         so it comes to rest on the far end of the tape and overruns
         BACKWARDS across Oct 2. Two reasons it is not at the opening:
         the words on this tape are long and need the left, and Oct 3 is
         a Saturday — a mark this wide hung off the left edge of that
         square would run off the sheet entirely.
         y rests it on the TOP edge of the tape rather than in the middle
         of it, because this tape is the one carrying two lines of words
         and a mark lying across them takes the venue off the end of the
         line. */
      3:  { img: 'sticker-oktoberfest.png',       x:  3, size: 176, rot: -7,
            anchor: 'bottom', align: 'right', y: 67 },
      4:  { img: 'sticker-chance-the-rapper.png', x: 38, y:  0, size: 108, rot:  7 },
      14: { img: 'sticker-chief-keef.png',        x: 36, y:  0, size: 106, rot: 10 },
      /* The glove came with the run: it used to open the playoff strip
         on the 1st and now heads the World Series title on the 23rd. It
         hangs from the top like the artists' cut-outs, below the gold
         strip rather than on it — the strip up there is carrying the
         Game 1 tag. Far enough right that it overruns into the 24th and
         the title only catches its lower-left edge: the title is the
         widest sticker on the grid, and any further in it would bury
         the glove it is captioning. */
      23: { img: 'sticker-brewers.png',           x: 64, y:  0, size: 100, rot: -8 },
      /* Two of the curtain's tickets, come to rest either side of our own
         square — one in the day above it, one in the day beside it. They
         are not ON the orange block: that block is the loudest thing on
         the page and confetti laid over it would only take bites out of
         it. Sitting just outside, they point at it instead. */
      /* Kept left in the square above: the doodled arrow that points down
         at our own date hangs into the right of it, and a ticket parked
         under the arrowhead reads as the thing being pointed at. */
      24: [{ mark: 'ticket', x: 16, size: 74, rot:  15, anchor: 'bottom', y: 16 }],
      /* pin--crowded: on a phone our own card widens out across the end
         of the month and lands exactly here, so this one stands down.
         The 24th's ticket sits in the row above and is unaffected. */
      30: [{ mark: 'ticket', x: 48, size: 62, rot: -18, anchor: 'bottom', y: 34,
             cls: 'pin--crowded' }]
    }
  }, {
    /* The 12 Bars ticket month. More dates go in `events` as they are
       confirmed. */
    y: 2026, m: 11,
    events: {
      /* The day the early bird closes and full price starts. A sticker and
         not a painted card: it is a date to know, not a night out, and the
         painted square stays the one thing that means "come to this".
         TicketSignup opens general admission and the team-of-four ticket
         at 12:00am Eastern on Mon 11/16 — 11pm Central on the 15th, but
         the 16th is the day a Milwaukee buyer sees it change. */
      16: { name: '12 Bars GA', where: 'Full price from today',
            tone: 'blush', tilt: 1.6 }
    },
    spans: [
      /* THE EARLY BIRD, 11/3 (the owners' on-sale date) through 11/15,
         laid across the squares the way Oktoberfest is in October. It
         keeps the homepage's November — the month it opens on until Dec 1
         — from printing as an empty grid, and it says what the owners
         most want said this month: buy before the 15th. Crosses two
         Saturdays, so it draws as three strips; the name rides the first. */
      { from: 3, to: 15, name: '12 Bars early bird', where: '$11 · three streets',
        tone: 'sky', lane: 0, tilt: -0.6 }
    ]
  }, {
    y: 2026, m: 12,
    events: {
      /* Ours, so a painted photo card like the Haunted one on Oct 31 —
         in the red the 12 Bars page is built on rather than the orange.
         The 12th is a Saturday, the same last-column square the 31st is,
         so the card hangs and overruns exactly the way that one does.
         No venue yet, so the line under the name is the city. */
      /* The chip read "Early bird till 11/15" until general admission
         opened on 11/16, then "On sale now" (bright green, chipGo) until
         12/16/26. Since then it is "That's a wrap", plain, the same as the
         Haunted square on Oct 31. */
      12: { name: '12 Bars of Christmas', where: '3 streets · 12pm',
            ours: true, theme: 'red', href: '/12barsofchristmas',
            chip: 'That’s a wrap', shot: '12bars-of-christmas-hero-2.jpg',
            pos: '50% 52%' }
    },
    pins: {
      /* Same move as the purple tickets either side of Oct 31: confetti
         just outside our square, pointing at it, never on it. Here it is
         a snowflake above (the 12 Bars page's own cursor) and a green
         ticket beside. */
      5:  [{ mark: 'snow',   x: 14, size: 54, rot:  12, anchor: 'bottom', y: 18,
             ink: '#5DA4F0' }],
      11: [{ mark: 'ticket', x: 46, size: 62, rot: -16, anchor: 'bottom', y: 34,
             ink: '#91EC8E', cls: 'pin--crowded' }]
    }
  }];

  var MONTH_NAMES = ['January','February','March','April','May','June','July',
                     'August','September','October','November','December'];

  /* The grid facts for one month, from the calendar rather than by hand:
     `lead` is the blank squares before the 1st (Sunday-first), `days` the
     length. Filled in once, the first time a month is drawn. */
  function grid(mo) {
    if (mo.days) return mo;
    mo.lead  = new Date(mo.y, mo.m - 1, 1).getDay();
    mo.days  = new Date(mo.y, mo.m, 0).getDate();
    mo.name  = MONTH_NAMES[mo.m - 1];
    mo.label = mo.name + ' ' + mo.y;
    mo.slug  = mo.name.toLowerCase();
    return mo;
  }
  MONTHS.forEach(grid);

  /* Which month to open on: the one today is in. Before the first month
     it is the first; after the last it stays on the last rather than
     showing nothing. On Happening Now a #november (or #december …) in
     the address wins over both, so a month can be linked to. */
  function activeIndex() {
    var hash = (location.hash || '').slice(1).toLowerCase();
    for (var i = 0; i < MONTHS.length; i++) if (MONTHS[i].slug === hash) return i;
    var now = new Date(), t = now.getFullYear() * 12 + now.getMonth() + 1;
    for (var j = MONTHS.length - 1; j >= 0; j--) {
      if (MONTHS[j].y * 12 + MONTHS[j].m <= t) return j;
    }
    return 0;
  }
  var MONTH = MONTHS[activeIndex()];

  var page = document.body.getAttribute('data-page') || '';
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

  /* ---------------------------------------------------------
     THE LOGO — the real one now (images/bss-logo.png), a stacked
     "BAR SCENE / SOCIALS" wordmark with the O and C of SOCIALS
     fused into a single lozenge. It replaces the three-wave
     placeholder that stood in here for the whole build.

     It is painted as a CSS mask rather than an <img> or inline
     markup, so one file serves every placement and takes its
     colour from whatever it sits in — white in the header, white
     over a hero, white in the footer, currentColor in the loader
     — with no recoloured copies of the artwork to keep in sync.
     See .logo in bss.css. Everything visual lives there; this
     only emits the box and its accessible name.
     --------------------------------------------------------- */
  function logo(cls, label) {
    return '<span class="logo ' + cls + '"' +
      (label ? ' role="img" aria-label="' + esc(label) + '"' : ' aria-hidden="true"') +
      '></span>';
  }

  /* ---------------------------------------------------------
     THE TICKET — built to the Figma component (node 2081-85):
     a real cinema ticket. Scalloped short edges, a stub at each
     end carrying the date, an inset keyline, heavy centred label.

     Two layouts, same language:
       full     2:1, label on two lines  — page CTAs
       compact  3.4:1, label on one line — the header bar, where a
                2:1 ticket cannot fit under 65px
     --------------------------------------------------------- */
  var TK = 0;

  function luminance(hex) {
    var m = /^#?([0-9a-f]{6})$/i.exec(hex);
    if (!m) return 1;
    var n = parseInt(m[1], 16);
    return (0.2126 * (n >> 16 & 255) + 0.7152 * (n >> 8 & 255) + 0.0722 * (n & 255)) / 255;
  }

  // outline: straight top and bottom, scalloped left and right
  /* The ticket silhouette, traced from the designer's TicketButtonEmpty.svg
     rather than generated. The generated one was a plain rectangle with
     equal semicircular bites down both edges; the drawn one is a different
     object — the four corners are cut back with CONCAVE quarter arcs, and
     the scallops are small half-circles that read as a perforation rather
     than a gear.

     Fixed geometry, 278x136, because the corner arcs and the scallop
     rhythm are drawn proportions, not parameters — regenerating them at
     another size is what lost the character last time. The <svg> scales
     to whatever .ticket's max-width allows. */
  var TICKET_W = 278, TICKET_H = 136;
  var TICKET_PATH = 'M252 0C252 14.3594 263.641 26 278 26C274.686 26 272 28.6863 272 32C272 35.3137 274.686 38 278 38C274.686 38 272 40.6863 272 44C272 47.3137 274.686 50 278 50C274.686 50 272 52.6863 272 56C272 59.3137 274.686 62 278 62C274.686 62 272 64.6863 272 68C272 71.3137 274.686 74 278 74C274.686 74 272 76.6863 272 80C272 83.3137 274.686 86 278 86C274.686 86 272 88.6863 272 92C272 95.3137 274.686 98 278 98C274.686 98 272 100.686 272 104C272 107.314 274.686 110 278 110C263.641 110 252 121.641 252 136H26C26 121.641 14.3594 110 0 110C3.31371 110 6 107.314 6 104C6 100.686 3.31371 98 0 98C3.31371 98 6 95.3137 6 92C6 88.6863 3.31371 86 0 86C3.31371 86 6 83.3137 6 80C6 76.6863 3.31371 74 0 74C3.31371 74 6 71.3137 6 68C6 64.6863 3.31371 62 0 62C3.31371 62 6 59.3137 6 56C6 52.6863 3.31371 50 0 50C3.31371 50 6 47.3137 6 44C6 40.6863 3.31371 38 0 38C3.31371 38 6 35.3137 6 32C6 28.6863 3.31371 26 0 26C14.3594 26 26 14.3594 26 0H252Z';



  /* Jomhuria is ~1.5x wider than the old display face at the same cap
     height, so a fixed-width component like the ticket can no longer
     assume a label fits. Measure the real advance width and step the
     size down only when it has to. Runs again after document.fonts
     resolves, because a first pass before the webfont lands would
     measure the fallback. */
  function fitFs(text, maxW, idealFs, track) {
    var c = fitFs._c || (fitFs._c = document.createElement('canvas'));
    var x = c.getContext('2d');
    x.font = '400 100px Jomhuria, sans-serif';
    var unit = x.measureText(text).width / 100;          // width per 1px of size
    if (!unit) return idealFs;
    var fs = (maxW - track * text.length) / unit;
    return Math.max(12, Math.min(idealFs, Math.floor(fs)));
  }

  function splitLabel(text, lines) {
    var w = String(text).toUpperCase().trim().split(/\s+/);
    if (lines === 1 || w.length === 1) return [w.join(' ')];
    if (w.length === 2) return w;
    var mid = Math.ceil(w.length / 2);
    return [w.slice(0, mid).join(' '), w.slice(mid).join(' ')];
  }

  /* A resting slant and a drift period, assigned once per ticket so a wall
     of them never moves in lockstep. Deterministic from the ticket's index
     via the golden ratio rather than Math.random(): the angles spread
     evenly and never clump, and a given ticket looks the same on every
     load. A stub that sits at a different angle each refresh reads as a
     glitch rather than as printed stock. */
  function slant(el, i) {
    var f = (i * 0.6180339887) % 1;
    el.style.setProperty('--slant', (f * 5.2 - 2.6).toFixed(2) + 'deg');
    el.style.setProperty('--sway-dur', (6.2 + f * 3.4).toFixed(2) + 's');
    el.style.animationDelay = (-f * 7).toFixed(2) + 's';
  }

  function ticket(el) {
    var sold  = el.getAttribute('data-state') === 'sold';
    var label = el.getAttribute('data-main') || 'Get tickets';
    var note  = el.getAttribute('data-sub') || '';
    var date  = el.getAttribute('data-date') || TIX_DATE;
    var id    = 'tk' + (++TK);

    var W = TICKET_W, H = TICKET_H;

    // The light purple is the artwork's own fill. Black on it measures
    // 6.81:1, so every mark on the stock is simply black at an opacity.
    var fill = sold ? '#C9C8C3' : (el.getAttribute('data-fill') || '#B78BCB');
    // data-ink swaps the black for a light ink on a stock too dark for
    // black — the 12 Bars street tickets: yellow on Water's red, white on
    // Third's green. A custom ink prints at full strength, because a
    // light ink at the artwork's 0.7 sinks into a saturated fill.
    var custom = !sold && el.getAttribute('data-ink');
    var ink  = sold ? '#6E6D69' : (custom || '#000000');

    // Keyline inset and stub rules come straight from the artwork:
    // rect 20,20 238x96 r12, and a second rect at x=44 w=190 whose two
    // vertical edges ARE the stub rules.
    var pad = 20, stubX = 44, innerW = W - 2 * pad, innerH = H - 2 * pad;

    // The label is large display type, so the artwork's 0.7 black holds at
    // 4.86:1. The stub dates are small and 0.5 would be 3.02:1 against a
    // 4.5 requirement — they go to 0.85 (6.45:1).
    var labelOp = (sold || custom) ? 1 : 0.7, dateOp = (sold || custom) ? 1 : 0.85;

    // Jomhuria's cap is .3907em and its em box is not centred on it, so the
    // baselines below centre the CAP BAND inside the keyline (20..116),
    // not the em box. Centring the em box sat the label ~3px high and put
    // the first line's cap through the keyline.
    var rows = splitLabel(label, 2);
    var labelW = W - 2 * stubX - 18;
    // 68 is measured off the artwork, not guessed. Its own label outline
    // spans x 75.4..202.5, y 30.1..106.0 — a cap band 75.9 tall centred on
    // (139, 68). The baselines below put the cap band at 1.1107 * fs, so
    // 75.9 / 1.1107 = 68.3, and at 68 this reproduces the drawn label's
    // size and position to within a tenth of a unit. fitFs still takes it
    // down further when a longer word would not fit the width.
    var fsMax = 68;
    var fs = fsMax;
    for (var ri = 0; ri < rows.length; ri++) {
      fs = Math.min(fs, fitFs(rows[ri], labelW, fsMax, 2.5));
    }
    var midY = H / 2;

    var text = rows.length === 1
      ? '<text x="' + (W / 2) + '" y="' + (midY + fs * 0.195) + '" text-anchor="middle" ' +
          'fill="' + ink + '" fill-opacity="' + labelOp + '" font-family="Jomhuria, sans-serif" ' +
          'font-size="' + fs + '" letter-spacing="2.5">' + esc(rows[0]) + '</text>'
      : '<text x="' + (W / 2) + '" y="' + (midY - fs * 0.165) + '" text-anchor="middle" fill="' + ink + '" ' +
          'fill-opacity="' + labelOp + '" font-family="Jomhuria, sans-serif" font-size="' + fs + '" ' +
          'letter-spacing="2.5">' + esc(rows[0]) + '</text>' +
        '<text x="' + (W / 2) + '" y="' + (midY + fs * 0.555) + '" text-anchor="middle" fill="' + ink + '" ' +
          'fill-opacity="' + labelOp + '" font-family="Jomhuria, sans-serif" font-size="' + fs + '" ' +
          'letter-spacing="2.5">' + esc(rows[1]) + '</text>';

    // Also measured: the artwork's stub dates are 13.1 units of cap (fs 33)
    // running 62.1 long, centred at x 32.65 / 245.35. dy carries the
    // rotated glyph column onto that centre. Opacity is the one deliberate
    // departure from the drawing — see dateOp above.
    var stubDate = function (cx) {
      return '<text transform="translate(' + cx + ' ' + midY + ') rotate(-90)" text-anchor="middle" ' +
        'fill="' + ink + '" fill-opacity="' + dateOp + '" font-family="Jomhuria, sans-serif" ' +
        'font-size="33" letter-spacing="1.8" dy="7.1">' + esc(date) + '</text>';
    };

    el.innerHTML =
      '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" ' +
        'aria-label="' + esc(label) + (note ? ' \u2014 ' + esc(note) : '') + '">' +
        '<defs>' +
          // the artwork's own grain: turbulence reduced to alpha, cut to a
          // hard 50/50 dither, clipped to the shape and flooded 5% black
          '<filter id="' + id + 'n" x="0" y="0" width="' + W + '" height="' + H + '" ' +
            'filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">' +
            '<feTurbulence type="fractalNoise" baseFrequency="1 1" stitchTiles="stitch" ' +
              'numOctaves="3" result="noise" seed="4856"/>' +
            '<feColorMatrix in="noise" type="luminanceToAlpha" result="a"/>' +
            '<feComponentTransfer in="a" result="d"><feFuncA type="discrete" ' +
              'tableValues="1 1 1 1 1 0 0 0 0 0"/></feComponentTransfer>' +
            '<feComposite operator="in" in2="SourceGraphic" in="d" result="clipped"/>' +
            '<feFlood flood-color="rgba(0,0,0,0.05)" result="f"/>' +
            '<feComposite operator="in" in2="clipped" in="f" result="grain"/>' +
            '<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="grain"/></feMerge>' +
          '</filter>' +
        '</defs>' +
        '<path d="' + TICKET_PATH + '" fill="' + fill + '" filter="url(#' + id + 'n)"/>' +
        '<rect x="' + pad + '" y="' + pad + '" width="' + innerW + '" height="' + innerH + '" ' +
          'rx="12" fill="none" stroke="' + ink + '" stroke-opacity="' + labelOp + '" stroke-width="2"/>' +
        '<rect x="' + stubX + '" y="' + pad + '" width="' + (W - 2 * stubX) + '" height="' + innerH + '" ' +
          'fill="none" stroke="' + ink + '" stroke-opacity="' + labelOp + '" stroke-width="2"/>' +
        stubDate(pad + (stubX - pad) / 2) + stubDate(W - pad - (stubX - pad) / 2) +
        text +
      '</svg>' +
      (note ? '<span class="ticket__note">' + esc(note) + '</span>' : '');
  }


  /* hand-drawn marks — 2 shapes reused everywhere, never regenerated
     per instance, so the "drawn by a person" feel stays consistent */
    'M170 24C152 8 96 2 54 13 12 24 2 53 15 71 28 89 79 98 123 92 167 86 197 65 190 43 186 29 161 17 139 13"/></svg>';
  /* A torn paper edge for the seams where a light field meets a dark one.
     Not a zigzag: a slowly wandering baseline with fibre-scale jitter on
     top and a few deeper notches where the sheet gave way. Generated once
     and pinned, so the tear is identical on every page and every build —
     a re-randomised edge would flicker between navigations. */
  var TEAR = '<svg viewBox="0 0 1200 26" preserveAspectRatio="none" aria-hidden="true">' +
    '<path d="M0,26.0 L0,15.9 L0.0,15.9 L8.7,16.1 L23.3,13.9 L36.8,14.1 L49.3,16.7 L57.5,15.7 L70.2,16.8 L78.2,16.1 L90.2,14.6 L104.7,16.5 L116.5,14.7 L130.2,14.1 L136.6,16.1 L143.8,16.3 L155.3,15.0 L164.4,15.4 L171.0,14.8 L182.0,14.8 L190.3,15.4 L198.0,14.9 L207.4,13.0 L221.7,15.0 L235.4,9.8 L244.6,12.8 L255.1,12.8 L261.9,14.2 L275.9,14.7 L283.3,15.5 L295.2,15.9 L307.5,15.8 L315.3,14.8 L322.5,15.3 L334.7,14.7 L343.6,13.9 L351.2,14.7 L359.7,15.2 L369.2,17.5 L378.5,16.4 L384.8,16.2 L399.1,11.4 L405.7,16.5 L419.3,17.7 L432.8,15.9 L446.1,14.9 L457.4,14.8 L464.0,9.4 L471.0,17.6 L483.7,16.3 L494.8,16.9 L508.0,13.5 L519.9,14.0 L526.9,15.5 L535.1,13.6 L544.5,15.1 L556.9,13.4 L570.2,12.7 L581.7,13.4 L593.6,12.3 L606.4,12.5 L620.8,8.7 L627.7,8.5 L637.3,8.9 L645.1,11.0 L656.9,10.6 L669.2,7.5 L681.0,8.1 L689.9,9.5 L701.0,7.7 L713.9,9.9 L727.4,6.8 L740.3,7.3 L748.3,9.5 L756.0,8.1 L764.5,9.5 L776.4,7.8 L789.7,10.0 L798.9,10.3 L811.6,11.0 L825.3,10.5 L839.1,11.1 L850.2,12.5 L861.5,13.1 L872.8,10.9 L887.4,13.4 L896.0,13.3 L905.3,10.8 L917.0,11.0 L924.6,12.2 L939.2,14.1 L948.2,14.0 L957.6,13.1 L967.9,13.1 L979.5,11.9 L991.7,12.6 L998.7,11.7 L1010.3,13.3 L1018.2,12.4 L1024.7,11.6 L1037.8,12.5 L1050.2,12.6 L1062.7,10.8 L1077.4,10.7 L1087.4,10.3 L1095.5,10.9 L1102.8,11.5 L1117.6,10.5 L1130.3,11.2 L1139.9,11.7 L1148.5,11.9 L1154.8,12.8 L1167.4,14.4 L1181.9,14.2 L1191.4,13.5 L1200.0,15.3 L1200.0,26.0 Z"/></svg>';

  var CALRING = '<svg class="must" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="' +
    'M84 19C72 7 33 3 15 14 -3 25 2 62 14 76 26 90 71 93 87 80 99 70 97 40 88 26"/></svg>';

  /* Doodled arrows on our own date. Two of them, drawn as if someone had
     gone at the printed calendar with a pen: one sweeping in from the
     left edge of the cell, one short jab from above. Both hang slightly
     outside the cell on purpose — a table cell is a box and the whole
     point of the mark is that it ignores it.

     Separate paths for the shaft and the head rather than a marker,
     because a marker inherits stroke-width and the head then thickens
     with it; drawn open, the head keeps its own weight. */
  var CALARROWS =
    '<svg class="cal__arrow cal__arrow--in" viewBox="0 0 120 70" aria-hidden="true">' +
      '<path d="M3 58C22 30 54 12 104 22"/>' +
      '<path d="M88 8 106 23 84 34"/>' +
    '</svg>' +
    '<svg class="cal__arrow cal__arrow--down" viewBox="0 0 60 90" aria-hidden="true">' +
      '<path d="M30 3C40 26 33 50 22 78"/>' +
      '<path d="M6 58 21 82 39 66"/>' +
    '</svg>';

  /* A string of lights drawn across the top of the 12 Bars card — the
     same pen as the arrows, sagging between three points the way a real
     string does, with a bulb hanging off each dip and rise. Drawn in the
     calendar's own inks rather than Christmas primaries, so it is a
     doodle on the print and not clip art stuck to it. */
  var CALLIGHTS =
    '<svg class="cal__lights" viewBox="0 0 200 34" preserveAspectRatio="none" aria-hidden="true">' +
      '<path class="cal__cord" d="M1 5C30 25 66 26 100 9 134 26 170 25 199 4"/>' +
      [[17, 14, '#F2B01E'], [42, 20, '#91EC8E'], [70, 19, '#F8F8F6'],
       [123, 18, '#5DA4F0'], [152, 21, '#F2B01E'], [180, 15, '#91EC8E']]
        .map(function (b, i) {
          return '<ellipse cx="' + b[0] + '" cy="' + (b[1] + 5) + '" rx="3.2" ry="4.6" fill="' + b[2] +
            '" transform="rotate(' + (i % 2 ? 9 : -9) + ' ' + b[0] + ' ' + (b[1] + 5) + ')"/>';
        }).join('') +
    '</svg>';

  /* A week row is the only grouping the grid actually knows about, so a
     run of days that crosses a Saturday has to be drawn as two strips.
     Returns { startDay: columnsCovered } — one entry per row the run
     touches. */
  function segments(sp, mo) {
    var out = {}, d = sp.from;
    while (d <= sp.to) {
      var col = (mo.lead + d - 1) % 7;
      var n = Math.min(7 - col, sp.to - d + 1);
      out[d] = n;
      d += n;
    }
    return out;
  }

  /* One strip. Only the FIRST segment of a run carries the name — the
     others are the same strip continuing, and repeating the label on
     each one reads as two separate events. It sits at the start because
     that is where a run reads from, and because it is where the mark
     that belongs to it sits. (A narrow first segment will clip its own
     label; the strip hides the overflow rather than letting it spill
     across the squares either side.) */
  function strip(sp, n, labelled, at) {
    var words = labelled
      ? (sp.name ? '<b>' + esc(sp.name) + '</b>' : '') +
        (sp.where ? '<em>' + esc(sp.where) + '</em>' : '')
      : '';
    /* A top strip shares its squares with the game tags, so its words are
       held to the one square they sit in (--at columns along) instead of
       running on underneath the next tag. */
    if (sp.top && words) {
      words = '<span class="span__label" style="--at:' + (at || 0) + '">' + words + '</span>';
    }
    return '<span class="span span--' + sp.tone + (sp.thin ? ' span--thin' : '') +
      (sp.stack ? ' span--stack' : '') + (sp.marked ? ' span--marked' : '') +
      (sp.top ? ' span--top' : '') +
      (sp.lead && labelled ? ' span--lead' : '') + '"' +
      ' style="--n:' + n + ';--lane:' + (sp.lane || 0) + ';--tilt:' + (sp.tilt || 0) + 'deg' +
      (sp.lead ? ';--lead:' + sp.lead + 'px' : '') + '">' +
      words +
      '</span>';
  }

  /* One game of a run, in its own day's square, laid on the strip above.
     "Game 1" at full width and "G1" once a square is too narrow for the
     word — the same text, with the middle of it hidden, so a screen
     reader always hears the whole of it. An "if necessary" game is the
     dashed one with the star, and says so out loud. */
  function gameTag(g) {
    return '<span class="game' + (g.maybe ? ' game--maybe' : '') + '">' +
      '<b>G<span class="game__long">ame </span>' + g.n +
        (g.maybe ? '<i aria-hidden="true">*</i>' : '') + '</b>' +
      '<em>' + (g.home ? 'home' : 'away') + '</em>' +
      (g.maybe ? '<span class="sr">, if necessary</span>' : '') +
    '</span>';
  }

  /* A pin normally hangs from the top of the square, under the numeral.
     `anchor:'bottom'` measures from the bottom instead, which is what
     puts the Brewers glove down ON the playoff strip rather than
     floating in the middle of a week with no visible connection to it. */
  function pin(p) {
    var cls = 'pin' + (p.anchor === 'bottom' ? ' pin--bottom' : '') +
              (p.align === 'right' ? ' pin--right' : '') +
              (p.mark ? ' pin--mark' : '') +
              (p.cls ? ' ' + p.cls : '');
    var st = '--sx:' + p.x + '%;--sy:' + p.y + 'px;--ss:' + p.size +
             'px;--tilt:' + p.rot + 'deg';
    /* An inline mark rather than a file. Purely decorative — a <span>,
       aria-hidden, and deliberately NOT an <a>: it is the same silhouette
       the homepage curtain drops, borrowed as confetti, and a ticket
       shape that navigated somewhere would be a promise the calendar
       cannot keep. */
    if (p.mark === 'ticket') {
      return '<span class="' + cls + ' pin--ticket" aria-hidden="true" style="' + st + '">' +
        miniTicket(p.ink || TIX_INK) + '</span>';
    }
    /* The 12 Bars cursor's snowflake, inked by mask rather than recoloured
       — the file is white, for a dark page, and would vanish on the sheet.
       The mask sits on an inner box so the pin's drop shadow (a filter,
       which runs before the mask) is not cut away with the background. */
    if (p.mark === 'snow') {
      return '<span class="' + cls + ' pin--snow" aria-hidden="true" style="' + st +
        ';--mk:' + (p.ink || '#5DA4F0') + '"><i></i></span>';
    }
    return '<img class="' + cls + '" src="/images/stickers/' + p.img + '" alt="" ' +
      'loading="lazy" decoding="async" style="' + st + '">';
  }

  /* OUR OWN DATE, and the only square on the grid that is a CARD rather
     than a mark on a square. It is built in the same order as the event
     cards on the homepage — picture, name, the line under it, a status
     pill — because it is the same object at a twelfth of the size, and
     the calendar is the one place on the site where ours has to out-read
     four other people's nights.

     It keeps the orange. The field and its halftone are still the td's
     own ::before and ::after; the card lays over them at the same inset
     and the same 1.4deg, so the picture sits INSIDE the orange rather
     than replacing it. That matters twice over: "if it's orange, go" is
     the page's whole promise, and near-black on --orange measures 5.7:1,
     so every word here passes without a scrim, a plate or a halo. Put
     the photograph behind the type instead and this one small square
     would need the whole hero apparatus to stay legible.

     The numeral is not in here — it is the shared .dnum, drawn by the
     cell and sitting above the card at z-index 6, which is why the card
     carries a top padding rather than a first row. */
  function ourCard(ev) {
    return '<a class="ourcard" href="' + (ev.href || '#') + '">' +
      (ev.shot
        ? '<span class="ourcard__shot"><img src="images/' + ev.shot + '" alt="" ' +
          'loading="lazy" decoding="async"' +
          (ev.pos ? ' style="object-position:' + ev.pos + '"' : '') + '></span>'
        : '') +
      '<span class="ourcard__name">' + esc(ev.name) + '</span>' +
      '<span class="ourcard__meta">' + esc(ev.where) + '</span>' +
      (ev.chip ? '<span class="ourcard__chip' + (ev.chipGo ? ' ourcard__chip--go' : '') + '">' + esc(ev.chip) + '</span>' : '') +
    '</a>';
  }

  /* Somebody else's event. A span and not an <a>: there is no ticket
     page of ours behind these, and a link that goes nowhere is worse
     than no link — same call as the dead forms that came off the event
     pages. */
  function sticker(ev) {
    return '<span class="stick stick--' + (ev.tone || 'blush') + (ev.big ? ' stick--big' : '') + '"' +
      ' style="--tilt:' + (ev.tilt || 0) + 'deg">' +
      '<b>' + esc(ev.name) + '</b>' +
      (ev.where ? '<em>' + esc(ev.where) + '</em>' : '') +
      [].concat(ev.note || []).map(function (n) { return '<small>' + esc(n) + '</small>'; }).join('') +
    '</span>';
  }

  function calendar(mo) {
    mo = grid(mo || MONTH);
    var head = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
      .map(function (d) { return '<th>' + d + '</th>'; }).join('');

    /* Which strips begin on which day, which days sit under a top strip,
       and which carry a game. Built first so a cell can be rendered in
       one pass. */
    var starts = {}, under = {}, games = {};
    (mo.spans || []).forEach(function (sp) {
      var seg = segments(sp, mo), k, d;
      var tag = sp.labelOn || sp.from;
      for (k in seg) {
        var on = tag >= +k && tag < +k + seg[k];
        (starts[k] = starts[k] || []).push(strip(sp, seg[k], on, tag - k));
      }
      if (sp.top) for (d = sp.from; d <= sp.to; d++) under[d] = true;
      for (d in sp.games || {}) games[d] = sp.games[d];
    });

    var cells = [];
    for (var i = 0; i < mo.lead; i++) cells.push('<td></td>');
    for (var d = 1; d <= mo.days; d++) {
      var ev = mo.events[d];
      var pn = (mo.pins || {})[d];
      var strips = starts[d] ? starts[d].join('') : '';
      var cls = [];
      if (ev) cls.push('has');
      if (pn && pn.anchor !== 'bottom') cls.push('has-pin');
      if (ev && ev.ours) cls.push('ours', 'ours--' + (ev.theme || 'orange'));
      if (under[d]) cls.push('under-top');
      /* The ring is opt-in now. It used to be on every event cell, which
         was invisible while the month held one painted square and would
         have drawn a circle round all four stickers the moment it did
         not. */
      if (ev && ev.must && !ev.ours) cls.push('must-ring');
      if (strips) cls.push('has-span');

      var body = '<span class="dnum">' + d + '</span>';
      if (games[d]) body += gameTag(games[d]);
      if (pn) body += [].concat(pn).map(pin).join('');
      if (ev && ev.ours) {
        body += ourCard(ev);
      } else if (ev) {
        body += sticker(ev);
      }

      cells.push('<td' + (cls.length ? ' class="' + cls.join(' ') + '"' : '') + '>' +
        body + strips + '</td>');
    }
    while (cells.length % 7) cells.push('<td></td>');

    var rows = '';
    for (var r = 0; r < cells.length; r += 7) rows += '<tr>' + cells.slice(r, r + 7).join('') + '</tr>';

    /* A month with nothing on it yet gets a note pinned over the grid, so
       an empty November reads as "not yet" rather than as broken. It goes
       the moment the month has a single event or run in it. */
    var empty = !Object.keys(mo.events || {}).length && !(mo.spans || []).length;

    return '<table class="cal" aria-label="' + esc(mo.label) + '"><thead><tr>' + head +
      '</tr></thead><tbody>' + rows + '</tbody></table>' +
      (empty
        ? '<p class="cal__empty"><b>Nothing pinned up yet</b>' +
          '<em>dates landing soon</em></p>'
        : '');
  }

  /* The doodles that ride on top of a drawn month: the ring round a
     must-go, the arrows at our own date, and the string of lights over a
     12 Bars card. Run after every draw, not once at boot, because the
     switcher redraws the grid. */
  function decorate(el) {
    /* The ring is for OTHER people's events — ours gets the painted cell
       and the arrows instead, and a ring drawn on top of a solid block
       would only read as a smudge. */
    [].forEach.call(el.querySelectorAll('td.must-ring:not(.ours)'), function (td) {
      td.insertAdjacentHTML('afterbegin', CALRING);
    });
    [].forEach.call(el.querySelectorAll('td.ours'), function (td) {
      td.insertAdjacentHTML('beforeend', CALARROWS);
    });
    [].forEach.call(el.querySelectorAll('td.ours--red'), function (td) {
      td.insertAdjacentHTML('beforeend', CALLIGHTS);
    });
  }

  /* ---------------------------------------------------------
     THE MONTH SWITCHER — Happening Now only. The month's name,
     a back and a forward arrow, and one tab per month. A tab
     carries a dot in the colour of any event of ours inside it,
     so you can see which month has a night of ours on it before
     you open it.

     Tabs in the ARIA sense: the left and right arrow keys move
     between them, and the grid below is the panel they control.
     The month name is a live region, so a screen reader hears
     where it has landed.
     --------------------------------------------------------- */
  var DOT = { orange: 'var(--orange)', red: 'var(--red)' };

  function monthSwitch(host, cal) {
    var cur = activeIndex();
    var calId = cal.id || (cal.id = 'cal-panel');
    cal.setAttribute('role', 'tabpanel');

    var tabs = MONTHS.map(function (mo, i) {
      var dot = '';
      for (var d in mo.events) {
        if (mo.events[d].ours) { dot = DOT[mo.events[d].theme || 'orange']; break; }
      }
      return '<button type="button" role="tab" class="mtab" id="mtab-' + mo.slug + '"' +
        ' aria-controls="' + calId + '" data-i="' + i + '">' +
        mo.name.slice(0, 3) +
        (dot ? '<i class="mtab__dot" style="background:' + dot + '" aria-hidden="true"></i>' : '') +
        '</button>';
    }).join('');

    var ARW = function (d) {
      return '<svg viewBox="0 0 40 24" aria-hidden="true">' +
        (d < 0 ? '<path d="M37 13C27 11 15 12 4 12"/><path d="M13 3 3 12 13 21"/>'
               : '<path d="M3 11C13 13 25 12 36 12"/><path d="M27 3 37 12 27 21"/>') +
        '</svg>';
    };

    host.innerHTML =
      '<div class="monthbar">' +
        '<h2 class="monthbar__label" aria-live="polite"></h2>' +
        '<div class="monthbar__nav">' +
          '<button type="button" class="mstep" data-step="-1" aria-label="Previous month">' + ARW(-1) + '</button>' +
          '<div class="mtabs" role="tablist" aria-label="Choose a month">' + tabs + '</div>' +
          '<button type="button" class="mstep" data-step="1" aria-label="Next month">' + ARW(1) + '</button>' +
        '</div>' +
      '</div>';

    var label = host.querySelector('.monthbar__label');
    var btns  = [].slice.call(host.querySelectorAll('.mtab'));
    var steps = host.querySelectorAll('.mstep');
    var still = window.matchMedia &&
                window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function show(i, dir, focus) {
      if (i < 0 || i >= MONTHS.length) return;
      var mo = MONTHS[i];
      cur = i;
      label.innerHTML = esc(mo.name) + ' <span>' + mo.y + '</span>';
      btns.forEach(function (b, j) {
        b.setAttribute('aria-selected', String(j === i));
        b.tabIndex = j === i ? 0 : -1;
      });
      if (focus) btns[i].focus();
      var held = document.activeElement;
      steps[0].disabled = i === 0;
      steps[1].disabled = i === MONTHS.length - 1;
      /* An arrow that has just run out of months goes dead under the
         keyboard; hand focus to the month it arrived at instead of
         dropping it back to the top of the page. */
      if ((held === steps[0] || held === steps[1]) && held.disabled) btns[i].focus();
      cal.setAttribute('aria-labelledby', btns[i].id);
      cal.innerHTML = calendar(mo);
      decorate(cal);
      /* A short slide in from the side you moved toward, so the change
         reads as turning a page rather than the grid blinking. */
      if (dir && !still) {
        cal.classList.remove('is-turning');
        cal.style.setProperty('--turn', (dir > 0 ? 18 : -18) + 'px');
        void cal.offsetWidth;
        cal.classList.add('is-turning');
      }
      /* The address follows along so a month can be shared, without
         adding a history entry per click. */
      if (history.replaceState) {
        history.replaceState(null, '', location.pathname + location.search + '#' + mo.slug);
      }
    }

    host.addEventListener('click', function (e) {
      var t = e.target.closest('.mtab, .mstep');
      if (!t || t.disabled) return;
      var to = t.classList.contains('mtab') ? +t.getAttribute('data-i')
                                             : cur + +t.getAttribute('data-step');
      if (to !== cur) show(to, to - cur);
    });
    host.querySelector('.mtabs').addEventListener('keydown', function (e) {
      var to = { ArrowLeft: cur - 1, ArrowRight: cur + 1, Home: 0, End: MONTHS.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      to = Math.max(0, Math.min(MONTHS.length - 1, to));
      if (to !== cur) show(to, to - cur, true);
    });

    /* A #month link followed from this same page does not reload it, so
       follow the address when it changes under us too. */
    window.addEventListener('hashchange', function () {
      var to = activeIndex();
      if (to !== cur) show(to, to - cur);
    });

    /* Opening on the month in the address: render without the slide, and
       without writing a #hash into a plain /happeningnow on first load. */
    var hadHash = !!location.hash;
    show(cur, 0);
    if (!hadHash && history.replaceState) {
      history.replaceState(null, '', location.pathname + location.search);
    }
  }

  /* ---------------------------------------------------------
     CHROME
     --------------------------------------------------------- */
  function header() {
    var links = NAV.map(function (n) {
      var cls = 'nav__mark' + (page === n.key ? ' is-active' : '');
      return '<a href="' + n.href + '" class="' + cls + '">' +
        esc(n.label) + (n.soon ? '<span class="soon">Soon</span>' : '') + '</a>';
    }).join('');
    var moreLinks = MORE.map(function (n) {
      return '<a href="' + n.href + '"' + (page === n.key ? ' class="is-active"' : '') + '>' + esc(n.label) + '</a>';
    }).join('');
    var drawerLinks = [{ href:'/', label:'Home', key:'home' }]
      .concat(NAV, MORE).map(function (n) {
        return '<a href="' + n.href + '">' + esc(n.label) +
          (n.soon ? '<span class="soon">Soon</span>' : '') + '</a>';
      }).join('');

    return '' +
    '<header class="hdr"><div class="hdr__in">' +
      '<a class="lockup" href="/" aria-label="Bar Scene Socials — home">' +
        logo('lockup__logo') +
      '</a>' +
      '<nav class="nav">' + links +
        '<div class="more"><button type="button" data-more aria-expanded="false">More</button>' +
        '<div class="more__menu">' + moreLinks + '</div></div>' +
      '</nav>' +
      '<div class="hdr__cta" style="flex:none">' +
        '<a class="btn btn--white" href="' + TIX + '"' + tixAttrs() + '>Get tickets</a>' +
      '</div>' +
      '<button class="burger" type="button" data-burger>Menu</button>' +
    '</div>' +
      '<span class="tear tear--hdr" style="--tear-fill:var(--paper)"></span>' +
    '</header>' +
    '<div class="drawer" data-drawer><div class="row row--between" style="margin-bottom:26px">' +
      '<span class="kicker">Menu</span>' +
      '<button class="btn" type="button" data-close>Close</button></div>' +
      drawerLinks +
      '<a class="ticket ticket--flat" href="' + TIX + '"' + tixAttrs() + ' ' +
        'style="margin-top:26px" data-ticket data-main="Get tickets" ' +
        'data-sub="' + esc(TIX_SUB) + '" data-fill="#91EC8E"></a>' +
      '</div>';
  }

  function footer() {
    return '' +
    '<footer class="ftr grain grain--dark"><div class="shell" style="padding-top:clamp(44px,5vw,76px)">' +
      '<div class="ftr__grid">' +
        // The next crawl. 12 Bars (Saturday 12/12/26, 12–5pm, Brady, Water
        // & MLK/Third) until 12/16/26; Shamrock since. It has a date but no
        // time or route yet, so the second lines say only what the
        // Shamrock page says.
        '<div><p class="ftr__h">When</p><p class="small">Saturday 3/6/27<br>Save the date</p></div>' +
        '<div><p class="ftr__h">Where</p><p class="small">Shamrock Shuffle 18<br>Milwaukee, Wisconsin</p></div>' +
        '<div><p class="ftr__h">Who</p><p class="small">21 and over<br>You\'re never too old for fun</p></div>' +
        '<div><p class="ftr__h">Find us</p><p class="small">' +
          // rel on the external link: noopener closes the window.opener
          // hole that target=_blank leaves open, noreferrer keeps the
          // referrer off Instagram's analytics.
          '<a href="' + IG + '" target="_blank" rel="noopener noreferrer">' +
            '@barscenesocials</a> — Instagram<br>' +
          '<a href="mailto:' + MAIL + '">' + MAIL + '</a></p></div>' +
      '</div>' +
      /* This was an email capture with nothing behind it — no list, no
         endpoint, a form that swallowed the address and said nothing. The
         announcements genuinely go out on Instagram first, so the block now
         sends people to the channel that actually exists. */
      '<div class="ftr__signup">' +
        '<p class="h4">Know before everyone else</p>' +
        '<p class="small">Dates, route drops and the morning-after photos land on Instagram first.</p>' +
        '<a class="btn btn--orange" href="' + IG + '" target="_blank" rel="noopener noreferrer" ' +
          'style="margin-top:clamp(14px,1.8vw,22px)">Follow @barscenesocials</a>' +
      '</div>' +
      /* The sign-off. The logo gets to be big down here — it is the last
         thing on every page and has nothing to compete with, which is the
         one place on the site it can run at wordmark scale rather than
         chrome scale. "Local Milwaukee Social Events" sits under it in the script
         face, the way a signature sits under a printed mark. */
      '<div class="ftr__signoff">' +
        logo('ftr__logo', 'Bar Scene Socials') +
        '<p class="ftr__tag">Local Milwaukee Social Events</p>' +
      '</div>' +
    '</div></footer>';
  }

  /* Entrance reveal.
     The owners previously said the animation on this site was too much, so
     this is deliberately quiet: a 14px rise and a fade, once, on the way in
     — no parallax, no scroll-driven scrubbing, nothing that moves while you
     read. Siblings cascade rather than all landing at once.
     ONE exception, asked for directly (2026-09-20): the charity figure on
     the Shamrock page counts up. See countUp() below. It is scoped to
     [data-countup] and nothing else on the site may move.

     Deliberately NOT IntersectionObserver. IO reports state changes, so an
     element scrolled past between ticks (a fast flick, the End key, a
     restored scroll position) reports isIntersecting:false and would stay
     invisible for good — measured, not theoretical. A rAF-throttled scroll
     check re-evaluates position every frame and cannot miss; it reveals
     anything at or above the trigger line, including everything already
     scrolled past. It unbinds itself once the last group has landed, so it
     costs nothing for the rest of the visit.

     The hidden state is applied by JS (html.has-js), never in the base CSS,
     so a failed or blocked script leaves every page fully readable instead
     of blank. prefers-reduced-motion is honoured by never arming it. */
  function reveal() {
    var root = document.documentElement;
    var reduced = window.matchMedia &&
                  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    var pending = [].slice.call(document.querySelectorAll('[data-reveal]'));
    if (!pending.length) return;
    root.classList.add('has-js');

    function show(g) {
      var kids = g.querySelectorAll(':scope > *');
      var list = kids.length ? kids : [g];
      [].forEach.call(list, function (el, i) {
        el.style.transitionDelay = Math.min(i * 70, 420) + 'ms';
        el.classList.add('is-in');
      });
      g.classList.add('is-in');
    }

    var ticking = false;
    function check() {
      ticking = false;
      var trigger = window.innerHeight * 0.88;
      for (var i = pending.length - 1; i >= 0; i--) {
        if (pending[i].getBoundingClientRect().top < trigger) {
          show(pending[i]);
          pending.splice(i, 1);
        }
      }
      if (!pending.length) {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      }
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(check);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    check();
  }


  /* Count-up, scoped to [data-countup] — currently one element, the charity
     figure on the Shamrock page. The exception to the "nothing moves" note
     on reveal() above, and it stays an exception.

     The element's OWN text is the source of truth: it is parsed into
     prefix / number / suffix, so the markup keeps the real figure and a
     blocked or failed script leaves $133,000+ sitting on the page. The
     animation only ever replaces text it is about to restore exactly.

     Same rAF-throttled scroll check as reveal(), for the same reason an
     IntersectionObserver is wrong there: an element scrolled past between
     ticks would never fire and the number would sit at zero for good.
     Skipped entirely under prefers-reduced-motion — a number ticking is
     exactly the kind of motion that setting is asking us not to make. */
  function countUp() {
    var els = [].slice.call(document.querySelectorAll('[data-countup]'));
    if (!els.length) return;
    if (window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var items = [];
    [].forEach.call(els, function (el) {
      var m = /^(\D*?)([\d][\d,]*)(.*)$/.exec(el.textContent.trim());
      if (!m) return;
      var raw = m[2].replace(/,/g, '');
      var target = parseInt(raw, 10);
      if (!isFinite(target) || target <= 0) return;
      /* Count in the figure's OWN granularity. "133,000" is round to a
         thousand, so the last three digits are noise — animating them
         churns six glyphs a frame and reads as jitter rather than as a
         number going up. Trailing zeros in the source give the step. */
      var zeros = /0*$/.exec(raw)[0].length;
      var step = Math.pow(10, Math.min(zeros, 3)) || 1;
      items.push({ el: el, pre: m[1], suf: m[3], target: target, step: step });
    });
    if (!items.length) return;

    function fmt(item, v) {
      return item.pre + v.toLocaleString('en-US') + item.suf;
    }
    /* Hold the box at the FINAL string's width. The figure is centred, so
       without this every digit that appears re-centres the whole line and
       the number twitches sideways the entire way up. min-width (not
       width) so a narrow viewport can still grow the box. */
    function lockWidth(item) {
      var el = item.el, prev = el.textContent;
      el.style.display = 'inline-block';
      el.style.minWidth = '';
      el.textContent = fmt(item, item.target);
      var w = el.getBoundingClientRect().width;
      el.textContent = prev;
      el.style.minWidth = Math.ceil(w) + 'px';
    }
    function lockAll() { [].forEach.call(items, lockWidth); }

    lockAll();
    /* the first measure may have used the fallback face */
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(lockAll);
    window.addEventListener('resize', lockAll);

    [].forEach.call(items, function (item) { item.el.textContent = fmt(item, 0); });

    var DUR = 2200;
    function run(item) {
      var t0 = null, last = -1, painted = 0;
      function frame(ts) {
        if (t0 === null) t0 = ts;
        var p = Math.min((ts - t0) / DUR, 1);
        /* smoothstep, not ease-out-cubic. Cubic dumps a third of the
           value into the first few frames, which is what read as
           "intense"; this starts slow, rises, and settles. */
        var eased = p * p * (3 - 2 * p);
        var v = Math.round(item.target * eased / item.step) * item.step;
        /* repaint at most ~18/sec — past that the glyphs strobe rather
           than count, however smooth the underlying curve is */
        if (p === 1) v = item.target;
        if (v !== last && (p === 1 || ts - painted >= 55)) {
          item.el.textContent = fmt(item, v);
          last = v; painted = ts;
        }
        if (p < 1) requestAnimationFrame(frame);
        else item.el.textContent = fmt(item, item.target);   /* exact, always */
      }
      requestAnimationFrame(frame);
      /* Belt and braces. rAF stops in a background tab and is throttled
         under low-power modes, so a run interrupted partway would leave a
         WRONG figure sitting on the page — $40,000+ where the real number
         is $133,000+. Measured, not theoretical. setTimeout still fires
         when rAF does not, so the true value always lands whatever
         happens to the frame loop. */
      setTimeout(function () {
        item.el.textContent = fmt(item, item.target);
      }, DUR + 400);
    }

    var ticking = false;
    function check() {
      ticking = false;
      var trigger = window.innerHeight * 0.88;
      for (var i = items.length - 1; i >= 0; i--) {
        if (items[i].el.getBoundingClientRect().top < trigger) {
          run(items[i]);
          items.splice(i, 1);
        }
      }
      if (!items.length) {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      }
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(check);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    check();
  }


  /* Neon ignition. The ambient flicker in bss-neon puts its stutter at 86%
     of a 5.5s cycle, so a headline you have just landed on does nothing for
     four seconds. This strikes the tube once, the first time each headline
     is actually in view: immediately for a hero, on scroll for the closing
     line on the homepage. CSS does the rest — see .fx--lit.

     Same rAF-throttled scroll check as reveal(), and for the same reason:
     an IntersectionObserver misses elements that are scrolled past between
     ticks. Worst case here is only a missed strike, but there is no reason
     to keep two different answers to the same question in one file. */
  /* THE PILE (bss.css, "THE PILE"). On a phone a .pile row of polaroids
     stacks with position:sticky — that part is pure CSS. This only marks
     each print .is-landed once it reaches its place on the pile, and the
     one beneath it .is-buried, so the CSS can settle one and sink the
     other. "Reached its place" is worked out from the ROW's position and
     each print's place in the flow, never from the print's own box: the
     print is tilted and scaled, so its bounding box is not where it sits.
     Does nothing above 560px or under reduced motion, and lets go of
     every class when the screen widens. */
  function pile() {
    var rows = [].slice.call(document.querySelectorAll('.pile'));
    if (!rows.length || !window.matchMedia) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var phone = window.matchMedia('(max-width:560px) and (min-height:540px)');
    var layout = [];

    function measure() {
      layout = rows.map(function (row) {
        var kids = [].slice.call(row.children), y = 0;
        return kids.map(function (el, i) {
          var cs = getComputedStyle(el);
          if (i) y += parseFloat(cs.marginTop) || 0;
          var at = { el: el, flow: y, top: parseFloat(cs.top) || 0 };
          y += el.offsetHeight;
          return at;
        });
      });
    }
    function clear() {
      rows.forEach(function (row) {
        row.classList.remove('is-piling');
        [].forEach.call(row.children, function (el) { el.classList.remove('is-landed', 'is-buried'); });
      });
    }
    var ticking = false;
    function check() {
      ticking = false;
      if (!phone.matches) return;
      rows.forEach(function (row, r) {
        var rowTop = row.getBoundingClientRect().top, items = layout[r] || [];
        items.forEach(function (it, i) {
          var landed = rowTop + it.flow <= it.top + 0.5;
          var next = items[i + 1];
          var buried = !!next && rowTop + next.flow <= next.top + 0.5;
          it.el.classList.toggle('is-landed', landed);
          it.el.classList.toggle('is-buried', buried);
        });
      });
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(check); } }
    function sync() {
      if (phone.matches) {
        rows.forEach(function (row) { row.classList.add('is-piling'); });
        measure(); check();
      } else clear();
    }
    sync();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', sync);
    if (phone.addEventListener) phone.addEventListener('change', sync);
    /* heights change once the pictures and the real faces arrive */
    window.addEventListener('load', sync);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(sync);
  }

  function ignite() {
    var reduced = window.matchMedia &&
                  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    var pending = [].slice.call(document.querySelectorAll('.fx--neon'));
    if (!pending.length) return;

    var ticking = false;
    function check() {
      ticking = false;
      var vh = window.innerHeight;
      for (var i = pending.length - 1; i >= 0; i--) {
        var r = pending[i].getBoundingClientRect();
        if (r.top < vh * 0.9 && r.bottom > 0) {
          pending[i].classList.add('fx--lit');
          pending.splice(i, 1);
        }
      }
      if (!pending.length) {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      }
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(check);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    check();
  }

  /* ── THE DROP ─────────────────────────────────────────────
     A short fall of tickets over the site on first load. It is a
     flourish, so it is built to be impossible for it to become a
     problem: the page underneath is already complete when this
     appears, the curtain never takes pointer events once it starts
     clearing, and removal is on a timer that cannot be blocked by a
     slow image or a font. Skipped entirely for reduced-motion, and
     once per session so moving around the site is not a series of
     curtains. */
  var DROP_INKS = ['#B78BCB', '#FC7C4E', '#91EC8E', '#E1566E', '#5DA4F0', '#F8D282'];
  /* The curtain's purple, reused for the loose tickets on the calendar so
     the two stay the same colour if the curtain is ever re-inked. */
  var TIX_INK = DROP_INKS[0];

  function drop() {
    var reduced = window.matchMedia &&
                  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    // Homepage only, and only on a refresh or a fresh arrival — never when
    // you reach it by clicking around the site. A curtain between every
    // page turns a flourish into a toll booth.
    //   'reload'  — the refresh the brief asks for
    //   otherwise — only when the referrer is off-site, i.e. someone has
    //               just arrived rather than navigated internally
    var path = location.pathname.replace(/\/index\.html$/, '/');
    if (path !== '/' && path !== '/index.html') return;

    var navType = '';
    try {
      var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
      navType = nav ? nav.type : '';
    } catch (e) {}
    var cameFromSite = false;
    try {
      cameFromSite = !!document.referrer &&
                     new URL(document.referrer).origin === location.origin;
    } catch (e) {}
    if (navType !== 'reload' && cameFromSite) return;

    var host = document.createElement('div');
    host.className = 'drop';
    host.setAttribute('aria-hidden', 'true');

    var n = window.innerWidth < 620 ? 16 : 26, html = '', i;
    for (i = 0; i < n; i++) {
      var f = (i * 0.6180339887) % 1;              // even spread, no clumps
      var g = ((i * 7 + 3) * 0.6180339887) % 1;    // a second, decorrelated one
      var fill = DROP_INKS[i % DROP_INKS.length];
      html +=
        '<span class="drop__t" style="' +
          '--x:' + (2 + f * 92).toFixed(1) + 'vw;' +
          '--w:' + (78 + g * 74).toFixed(0) + 'px;' +
          '--drift:' + (g * 90 - 45).toFixed(0) + 'px;' +
          '--r0:' + (f * 60 - 30).toFixed(0) + 'deg;' +
          '--r1:' + (g * 220 - 110).toFixed(0) + 'deg;' +
          '--dur:' + (1.05 + g * 0.7).toFixed(2) + 's;' +
          // delays stay tight so a dozen are in the air at once rather
          // than trickling past one at a time
          '--delay:' + (f * 0.62).toFixed(2) + 's">' +
          miniTicket(fill) +
        '</span>';
    }
    host.innerHTML = html + '<span class="drop__mark">' + logo('drop__logo') + '</span>';
    document.body.appendChild(host);

    // Clear on a timer, not on animationend: one dropped frame or a
    // backgrounded tab must never leave a curtain over the site.
    // Driving the animations directly, the fall peaks with every ticket on
    // screen at ~900ms and the last one is past the bottom by ~1500ms, so
    // the fade starts there rather than holding an empty black frame.
    setTimeout(function () { host.setAttribute('data-done', ''); }, 1480);
    setTimeout(function () { if (host.parentNode) host.parentNode.removeChild(host); }, 2050);
  }

  /* ---------------------------------------------------------
     HERO DRIFT
     The one piece of scroll-linked motion on the site. The hero
     photograph rises at about four fifths of the scroll rate, so
     leaving a hero has a little depth to it instead of the whole
     frame sliding off as one flat sheet.

     Deliberately narrow in scope, because parallax is the easiest
     way to make a site feel cheap:
       · the PICTURE only. Never the type — moving a headline at a
         different rate to its own meta line is the thing that
         reads as broken rather than deep.
       · it stops at the bottom of the hero. No work is done once
         the section is off screen.
       · 12% of the travel, which is felt and not seen.
       · off entirely under prefers-reduced-motion.
     Transform-only inside one rAF, same throttle as everything
     else here.
     --------------------------------------------------------- */
  function drift() {
    if (window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    /* the stylesheet runs the drift itself where scroll-linked animation
       is supported (see HERO DRIFT in bss.css) — smoother, no work here */
    if (window.CSS && CSS.supports && CSS.supports('animation-timeline: view()')) return;

    var media = document.querySelector('.hero--shot .hero__media--shot');
    if (!media) return;
    var hero = media.closest('.hero');
    /* The picture is scaled up by the drift distance so it can move
       without exposing an edge. Set here rather than in the stylesheet:
       a hero with no JS must not be left with a silently cropped image. */
    media.style.willChange = 'transform';

    var ticking = false;
    function frame() {
      ticking = false;
      var h = hero.offsetHeight;
      var y = window.pageYOffset || document.documentElement.scrollTop;
      if (y > h) return;                       // past it — stop drawing
      var shift = Math.min(y, h) * 0.12;
      media.style.transform = 'translate3d(0,' + shift.toFixed(1) + 'px,0) scale(1.06)';
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(frame);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    frame();
  }

  /* ---------------------------------------------------------
     THE CURSOR
     One drawn object per page, turning slowly, opening up on
     anything you can click. It is a pointer, so three rules come
     before the fun:

       · FINE POINTERS ONLY. On touch there is no cursor to
         replace and the native one must never be hidden.
       · The page keeps working if this does nothing. Nothing here
         removes the native cursor until the element is on screen,
         and text fields keep their I-beam — an invisible caret in
         a form is a real cost, a missing doodle is not.
       · Position is transform-only inside one rAF, and the three
         jobs (follow, scale, spin) are on three nested elements so
         no two ever write the same transform.
     --------------------------------------------------------- */
  /* The four drawn cursors. The art is real SVG files in images/cursors/
     rather than inline path strings: it is hand-drawn, two-tone (white
     body, black keyline) and carries far too many nodes to want sitting
     in this file. Because they are <img>, the native arrow must not be
     hidden until one has actually loaded — see `ready` in cursor(). */
  var CURSOR_SRC = {
    ghost:     '/images/cursors/ghost.svg',
    clover:    '/images/cursors/clover.svg',
    snowflake: '/images/cursors/snowflake.svg',
    /* the logo mark, and the default — the only one that is not seasonal */
    logo:      '/images/cursors/logo.svg'
  };
  var CURSOR_FOR = {
    home:      'snowflake',
    halloween: 'ghost',
    shamrock:  'clover',
    christmas: 'snowflake'
  };

  function cursor() {
    var mq = window.matchMedia;
    if (!mq || !mq('(pointer: fine)').matches) return;

    var src = CURSOR_SRC[CURSOR_FOR[page] || 'logo'];
    var el = document.createElement('div');
    el.className = 'cur';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML =
      '<span class="cur__scale"><span class="cur__sway">' +
        '<img src="' + src + '" alt="" decoding="async">' +
      '</span></span>';
    document.body.appendChild(el);

    /* The art is a file now, so it may not have arrived yet. Hiding the
       native arrow before it lands would leave a moment with no pointer
       at all, so the swap waits for the load — and if the file never
       loads, the arrow simply stays and nothing is lost. The fetch
       starts here, at boot, not on the first move. */
    var img = el.querySelector('img');
    var ready = img.complete && img.naturalWidth > 0;
    img.addEventListener('load', function () { ready = true; if (on) show(); });
    img.addEventListener('error', function () { el.remove(); });

    /* Links and controls ONLY — things that actually go somewhere or do
       something. The site has a lot of furniture that already moves under
       the pointer (the taped polaroids, the prize rows, the bar photos),
       and having the cursor open up on all of it spent the gesture on
       scenery. `a[href]` is the test, so a decorative <a> with no
       destination and the <span data-ticket> price tiles stay quiet;
       the event and bar cards are real links and still answer. */
    var HOT = 'a[href],button,summary,[role="button"]';
    var FIELD = 'input,textarea,select';

    var tx = 0, ty = 0, x = 0, y = 0, on = false, ticking = false;
    /* Reduced motion snaps instead of gliding — see the matching CSS,
       which also drops the sway and the hover growth. */
    var EASE = mq('(prefers-reduced-motion: reduce)').matches ? 1 : 0.28;

    function frame() {
      ticking = false;
      /* A little lag is the point — a cursor pinned exactly to the
         pointer reads as a texture bug rather than an object. .28 is
         fast enough that it never feels laggy on a flick. */
      x += (tx - x) * EASE;
      y += (ty - y) * EASE;
      if (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1) queue();
      el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
    }
    function queue() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(frame);
    }

    /* Idempotent, and the only place the native arrow is given up. */
    function show() {
      if (!ready) return;
      document.documentElement.classList.add('has-cur');
      el.classList.add('is-on');
    }

    function place(e) {
      tx = e.clientX; ty = e.clientY;
      if (!on) {
        /* First sighting: jump, do not glide in from the corner. The
           native cursor is only hidden now, so a browser that never
           reports a pointer never loses it. */
        on = true; x = tx; y = ty;
      }
      show();
      queue();
    }

    document.addEventListener('mousemove', place, { passive: true });
    /* mouseover as well, and this one is load-bearing on navigation: click
       a link, hold the mouse still, and the new page would otherwise show
       the native arrow until you happened to move — the drawn cursor
       blinking out between every page. mouseover fires on the element
       under a stationary pointer once the new document is live, so the
       replacement is already in place by the time you see the page. */
    document.addEventListener('mouseover', place, { passive: true });

    /* Leaving the window hides it; re-entering brings it back on the
       next move, already in the right place. */
    document.addEventListener('mouseleave', function () { el.classList.remove('is-on'); });
    document.addEventListener('mouseenter', function () { if (on) show(); });
    window.addEventListener('blur', function () { el.classList.remove('is-on'); });

    /* Delegated, so it costs nothing per frame and works on anything
       added later. mouseover/mouseout fire on every descendant, hence
       the closest() on both sides. */
    document.addEventListener('mouseover', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      el.classList.toggle('is-hot', !!t.closest(HOT));
      el.classList.toggle('is-field', !!t.closest(FIELD));
    });
    document.addEventListener('mouseout', function (e) {
      var t = e.relatedTarget;
      if (!t || !t.closest) { el.classList.remove('is-hot', 'is-field'); return; }
      el.classList.toggle('is-hot', !!t.closest(HOT));
      el.classList.toggle('is-field', !!t.closest(FIELD));
    });
  }

  /* the ticket silhouette on its own, no keylines or type — at this size
     they would only be noise */
  function miniTicket(fill) {
    return '<svg viewBox="0 0 ' + TICKET_W + ' ' + TICKET_H + '" aria-hidden="true">' +
      '<path d="' + TICKET_PATH + '" fill="' + fill + '"/></svg>';
  }

  function boot() {
    var h = document.getElementById('chrome-header');
    var f = document.getElementById('chrome-footer');
    if (h) h.innerHTML = header();
    if (f) f.innerHTML = footer();

    /* The footer tear only earns its place when the section above it is a
       different colour. On pages that close on a .band--ink the two fields
       are both --ink-deep, so the torn silhouette reads as nothing — just a
       flat strip with no grain between two grainy fields, which is exactly
       the grey seam it was supposed to avoid. */
    if (f) {
      var lastSection = document.querySelector('main > section:last-of-type');
      var ftr = f.querySelector('.ftr');
      if (lastSection && ftr) {
        var above = getComputedStyle(lastSection).backgroundColor;
        var below = getComputedStyle(ftr).backgroundColor;
        // a transparent section inherits the page ground
        if (above === 'rgba(0, 0, 0, 0)') above = getComputedStyle(document.body).backgroundColor;
        /* A page whose last section is a white band already closes on its
           own torn edge in the markup. Adding a second one here stacks two
           tears, ~50px of ragged edge, instead of one seam. */
        var mainEl = document.querySelector('main');
        var endsInTear = mainEl && mainEl.lastElementChild &&
                         mainEl.lastElementChild.classList.contains('tear');
        if (above !== below && !endsInTear) {
          ftr.insertAdjacentHTML('beforebegin',
            '<span class="tear tear--down" style="--tear-fill:var(--ink-deep)"></span>');
        }
      }
    }

    /* Happening Now: the switcher draws the grid it controls. Anywhere
       else (the homepage) the grid is drawn once, on the month today is
       in, under a plain label. */
    var sw = document.querySelector('[data-month-switch]');
    var swCal = sw && document.querySelector('[data-calendar]');
    if (sw && swCal) monthSwitch(sw, swCal);
    [].forEach.call(document.querySelectorAll('[data-calendar]'), function (el) {
      if (el === swCal) return;
      el.innerHTML = calendar(MONTH);
      decorate(el);
    });
    [].forEach.call(document.querySelectorAll('[data-month-label]'), function (el) {
      el.textContent = MONTH.label;
    });

    [].forEach.call(document.querySelectorAll('[data-partners]'), partners);

    [].forEach.call(document.querySelectorAll('[data-ticket]'), function (el, i) {
      ticket(el);
      slant(el, i);
    });
    // the first pass may have measured the fallback face; redraw on the real one
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        [].forEach.call(document.querySelectorAll('[data-ticket]'), ticket);
      });
    }
    [].forEach.call(document.querySelectorAll('.tear'), function (el) {
      if (!el.firstElementChild) el.insertAdjacentHTML('beforeend', TEAR);
    });
    /* Tells the pre-paint guard in every <head> that the script arrived, so
       it does not strip .has-js and un-hide everything. Set before the
       work below, not after — a throw further down must not look like a
       failed load and re-show what is already mid-reveal. */
    window.__bssBooted = 1;

    reveal();
    countUp();
    pile();
    drop();
    ignite();
    cursor();
    drift();

    var more = document.querySelector('.more');
    if (more) {
      var btn = more.querySelector('[data-more]');
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = more.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(open));
      });
      document.addEventListener('click', function () {
        more.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false');
      });
    }

    // Over a full-bleed hero the bar is transparent; it goes solid as soon as
    // the picture starts leaving. State change, not decoration.
    var hdr = document.querySelector('.hdr');
    if (hdr && document.body.classList.contains('has-hero')) {
      var sync = function () { hdr.classList.toggle('hdr--over', window.scrollY < 60); };
      sync();
      window.addEventListener('scroll', sync, { passive: true });
    }

    var drawer = document.querySelector('[data-drawer]');
    var burger = document.querySelector('[data-burger]');
    if (drawer && burger) {
      burger.addEventListener('click', function () { drawer.classList.add('is-open'); });
      drawer.querySelector('[data-close]').addEventListener('click', function () { drawer.classList.remove('is-open'); });
      /* Any link in the drawer closes it. A link to another page never
         needed this, but the ticket now goes to /12barsofchristmas#streets,
         and tapped ON that page it is a same-page jump: the drawer stayed
         open over the street picker and the page never moved under it. */
      drawer.addEventListener('click', function (e) {
        if (e.target.closest && e.target.closest('a[href]')) drawer.classList.remove('is-open');
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') drawer.classList.remove('is-open');
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
