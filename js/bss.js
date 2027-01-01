/* Bar Scene Socials — v3 chrome + drawn objects.
   Header, footer, the brand mark, the ticket, and the hand-drawn marks
   all live here so they stay identical across the nine pages. */

(function () {
  'use strict';

  /* THE SEASON (onsale | selling | dayof | recap) is on every
     page's <html data-season>; ./bin-season.sh changes it. ?season=
     previews another one, on localhost or with ?review only, the same
     rule as js/event-skin.js, so a link can never make the live site
     claim tickets are on sale. Runs first: js/board-events.js reads it. */
  (function (root, q) {
    var want = q.get('season');
    var reviewing = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || q.has('review');
    if (reviewing && /^(onsale|selling|dayof|recap)$/.test(want || '')) root.setAttribute('data-season', want);
    else if (!root.hasAttribute('data-season')) root.setAttribute('data-season', 'onsale');
  })(document.documentElement, new URLSearchParams(location.search));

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
  /* Where they go instead while Shamrock is on sale (data-season onsale
     or selling): its street picker, since each street has its own
     checkout. Both links are drawn; the season shows one. */
  var TIX_SALE     = '/shamrockshuffle#districts';
  var TIX_SALE_SUB = 'Shamrock Shuffle · 3/6/27';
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
  /* SHAMROCK SHUFFLE 18 SPONSORS (owners, 2026-12-23). The fifth
     spot was Saint Brady Green T, then Coors Light (12/30/26); Black
     Irish, the Irish cream, took it on 1/1/27. Coors Light is out "for
     now" and may return; its file stays, 12 Bars uses it. Carbliss joined
     1/1/27.
     guinness.png is the owner's
     logo turned white. A partner with no src would show as its name in
     the display face (.partners__name). Miller Lite and Jameson run a
     step larger here than in the 12 Bars list, to sit optically level
     with the Guinness mark (12/23/26). */
  var SHAMROCK_PARTNERS = [
    { id:'millerlite', name:'Miller Lite', src:'millerlite.png', k:1.3,  w:285, h:205 },
    { id:'jameson',    name:'Jameson',     src:'jameson.png',    k:1.15, w:755, h:430 },
    { id:'guinness',   name:'Guinness',    src:'guinness.png',   k:1.15, w:680, h:347 },
    { id:'suncruiser', name:'Sun Cruiser', src:'suncruiser.png', k:.98,  w:960, h:430 },
    { id:'blackirish', name:'Black Irish', src:'blackirish.png', k:1.6,  w:712, h:580 },
    { id:'carbliss',   name:'Carbliss',    src:'carbliss.png',   k:.94 , w:1064, h:372 }
  ];
  window.BSS_PARTNERS = { christmas: XMAS_PARTNERS, shamrock: SHAMROCK_PARTNERS };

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
      if (!p.src) return '<li class="partners__item"' + (hidden ? ' aria-hidden="true"' : '') + '>' +
        '<span class="partners__name">' + esc(p.name) + '</span></li>';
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
  /* ---------------------------------------------------------
     THE TORN EDGE (redrawn 12/18/26)
     Every .tear is a sheet of paper torn across, laid over the field
     next to it. Until 12/18 the site had ONE pinned 1200-wide edge,
     stretched to fit: on a phone it was squeezed 3x and turned to fuzz,
     on a wide screen it went soft, and every seam on a page was the
     same seam. Now each one is drawn at its real pixel width, so the
     tooth of the tear is the same on every screen, and each seam gets
     its own edge.
       · SEEDED, not random. The seed is the page path + the tear's
         place on the page, so a seam looks the same every visit and
         never flickers between navigations. The header's seed is fixed,
         so its edge is the same on every page.
       · THE SHAPE: a slow wander (two long waves), fibre-scale
         roughness on top (a mean-reverting walk, 2–6px steps), and
         every 100–350px a place where the sheet gave way — a bite into
         the sheet or a flap of fibre left standing.
       · THE RIM: tear a printed sheet and the white core of the paper
         shows along the edge. Dark and coloured sheets get that rim,
         thin and uneven (never an outline); light sheets do not, since
         white on white is nothing.
       · GRAIN: if the field the sheet belongs to carries .grain, its
         torn edge carries the same tooth, so the edge is not a flat
         strip on a textured sheet.
       · THE LIFT: a faint two-layer shadow cast toward the torn side.
     Redrawn when the seam's width changes. If this never runs the
     .tear is an empty, transparent strip: nothing breaks. */
  function mulberry(a) {
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hashStr(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function tearEdge(W, H, seed) {
    var r = mulberry(seed);
    var TAU = 6.2832;
    var p1 = r() * TAU, p2 = r() * TAU, l1 = 520 + r() * 520, l2 = 170 + r() * 140;
    var mid = H * 0.56, a1 = H * 0.15, a2 = H * 0.06;
    var lo = H * 0.1, hi = H * 0.9;
    var walk = 0, x = 0, pts = [], notch = 40 + r() * 220;
    function clamp(v) { return v < lo ? lo : v > hi ? hi : v; }
    function base(x) { return mid + a1 * Math.sin(x / l1 * TAU + p1) + a2 * Math.sin(x / l2 * TAU + p2); }
    while (x < W) {
      walk = walk * 0.82 + (r() - 0.5) * H * 0.1;
      pts.push([x, clamp(base(x) + walk + (r() - 0.5) * H * 0.05)]);
      x += 2 + r() * 4;
      if (x > notch && x < W - 30) {
        /* where the sheet gave way: 70% a bite into the sheet, 30% a low
           flap of fibre left standing above the line */
        var dir = r() < 0.7 ? 1 : -1;
        var w = 7 + r() * 16, d = H * (dir > 0 ? 0.12 + r() * 0.18 : 0.06 + r() * 0.08) * dir;
        var y0 = base(x) + walk;
        pts.push([x + w * 0.25, clamp(y0 + d * 0.7)]);
        pts.push([x + w * 0.5, clamp(y0 + d)]);
        pts.push([x + w * 0.8, clamp(y0 + d * 0.45)]);
        x += w;
        notch = x + 100 + r() * 250;
      }
    }
    pts.push([W, clamp(base(W) + walk)]);
    return pts;
  }
  /* the sheet runs 2px past its own box (the svg is overflow:visible),
     so the last, half-covered row of pixels can never let the field it
     lies on show through as a pale hairline at the join */
  function pathOf(pts, W, H, lift) {
    H += 2;
    var d = 'M0,' + H;
    for (var i = 0; i < pts.length; i++) {
      d += 'L' + pts[i][0].toFixed(1) + ',' + (pts[i][1] - (lift ? lift(i) : 0)).toFixed(1);
    }
    return d + 'L' + W + ',' + H + 'Z';
  }
  function lumOf(rgb) {
    var m = /(\d+),\s*(\d+),\s*(\d+)/.exec(rgb || '');
    return m ? (0.2126 * m[1] + 0.7152 * m[2] + 0.0722 * m[3]) / 255 : 1;
  }
  /* the field this sheet belongs to: the section it tears away FROM is
     its neighbour; the one it belongs to is below a --down, above an --up */
  function ownerOf(el) {
    var n = el.classList.contains('tear--up') ? el.previousElementSibling : el.nextElementSibling;
    while (n && n.tagName === 'DIV' && n.hasAttribute('data-skin') && !n.classList.contains('band')) {
      n = el.classList.contains('tear--up') ? n.lastElementChild : n.firstElementChild;
    }
    return n;
  }
  var tearN = 0;
  function drawTear(el) {
    /* the real, fractional size: a rounded viewBox letterboxes inside
       a 27.36px strip and leaves a hairline of the field behind showing */
    var box = el.getBoundingClientRect();
    var W = +box.width.toFixed(2), H = +box.height.toFixed(2);
    if (!W || !H || (el.__tw === W && el.__th === H)) return;
    el.__tw = W; el.__th = H;
    if (el.__seed == null) {
      el.__seed = el.classList.contains('tear--hdr') ? hashStr('bss-header') :
                  hashStr(location.pathname + '#' + (tearN++));
    }
    var pts = tearEdge(W, H, el.__seed);
    var owner = ownerOf(el);
    /* rim on dark and coloured sheets; softer on the near-blacks, where
       two almost identical fields meet and the seam wants a whisper */
    var L = lumOf(getComputedStyle(el).color);
    var rim = L < 0.72;
    el.classList.toggle('tear--hush', L < 0.12);
    var grain = owner && owner.classList && owner.classList.contains('grain');
    var id = 'tg' + el.__seed;
    var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true" focusable="false">';
    if (grain) {
      out += '<filter id="' + id + '" x="0" y="0" width="100%" height="100%">' +
        '<feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch" result="n"/>' +
        '<feColorMatrix in="n" type="matrix" values="1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 0 0 0 .16" result="g"/>' +
        '<feBlend in="g" in2="SourceGraphic" mode="overlay" result="b"/>' +
        '<feComposite in="b" in2="SourceGraphic" operator="in"/></filter>';
    }
    /* THE LIFT: the sheet's shadow on the field it is laid over, cast
       toward the torn side only. Drawn here rather than as a CSS
       drop-shadow, which also bled out of the sheet's flat far side and
       drew a soft line across the join. The clip stops it at the box. */
    var shade = 'ts' + el.__seed, clip = 'tc' + el.__seed;
    out += '<filter id="' + shade + 'a" x="-5%" y="-100%" width="110%" height="300%"><feGaussianBlur stdDeviation=".6"/></filter>' +
           '<filter id="' + shade + 'b" x="-5%" y="-100%" width="110%" height="300%"><feGaussianBlur stdDeviation="2.6"/></filter>' +
           '<clipPath id="' + clip + '"><rect x="-20" y="-40" width="' + (W + 40) + '" height="' + (H + 40) + '"/></clipPath>';
    var shadowShape;
    if (rim) {
      /* the paper's core, 0.35–2px proud of the printed edge, uneven */
      var rr = mulberry(el.__seed ^ 0x9E37), ph = rr() * 6.28, run = 0;
      var lift = function (i) {
        run = run * 0.72 + rr() * 0.5;
        return 0.35 + 0.8 * (1 + Math.sin(pts[i][0] / 41 + ph)) * 0.5 + run * 0.7;
      };
      shadowShape = pathOf(pts, W, H, lift);
    }
    var body = pathOf(pts, W, H);
    shadowShape = shadowShape || body;
    out += '<g class="tear__lift" clip-path="url(#' + clip + ')">' +
             '<path d="' + shadowShape + '" transform="translate(0,-3)" fill-opacity=".13" filter="url(#' + shade + 'b)"/>' +
             '<path d="' + shadowShape + '" transform="translate(0,-1)" fill-opacity=".24" filter="url(#' + shade + 'a)"/>' +
           '</g>';
    if (rim) out += '<path class="tear__rim" d="' + shadowShape + '"/>';
    /* A PATTERNED SHEET (the Shamrock FAQ's stripes): a flat fill would
       stop the pattern dead at the edge, so the sheet is cut from the
       owner's own background instead — an HTML layer wearing it, masked
       to the torn shape. On an --up tear the layer turns back the other
       way so the pattern stays the right way up, and its mask turns with
       it. */
    var pattern = owner && getComputedStyle(owner).backgroundImage;
    pattern = pattern && pattern.indexOf('gradient') > -1 ? pattern : '';
    if (!pattern) {
      out += '<path d="' + body + '"' + (grain ? ' filter="url(#' + id + ')"' : '') + '/>';
    }
    out += '</svg>';
    if (pattern) {
      var up = el.classList.contains('tear--up');
      var mask = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + (H + 2) + '" preserveAspectRatio="none">' +
        '<path d="' + body + '"' + (up ? ' transform="rotate(180 ' + W / 2 + ' ' + H / 2 + ')"' : '') + '/></svg>';
      var url = 'url("data:image/svg+xml,' + encodeURIComponent(mask) + '")';
    }
    el.innerHTML = out;
    if (pattern) {
      /* set as properties, not a style="" string: the mask's url("…")
         quotes would end the attribute */
      var sheet = document.createElement('span');
      sheet.className = 'tear__sheet';
      sheet.style.backgroundColor = getComputedStyle(owner).backgroundColor;
      sheet.style.backgroundImage = pattern;
      ['webkitMask', 'mask'].forEach(function (k) { sheet.style[k] = url + ' 0 0 / 100% 100% no-repeat'; });
      if (up) sheet.style.transform = 'rotate(180deg)';
      el.appendChild(sheet);
    }
  }
  /* THE ARRIVAL (12/18/26). A lazy photo that is still downloading when
     its section scrolls in used to pop in, whole, a beat later. Now it
     fades up over .5s as it lands. Only pictures that are NOT already
     loaded are touched, and the class comes off on error too, so this
     can never hide a picture that is ready or leave one hidden. Reduced
     motion: the CSS drops the fade, the picture just appears. */
  function arrive() {
    [].forEach.call(document.querySelectorAll('img[loading="lazy"]'), function (img) {
      if (img.complete) return;
      img.classList.add('is-arriving');
      function done() { img.classList.remove('is-arriving'); }
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    });
  }
  function tears() {
    var all = document.querySelectorAll('.tear');
    [].forEach.call(all, drawTear);
    if (!window.ResizeObserver) return;
    var queued = false;
    var ro = new ResizeObserver(function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () { queued = false; [].forEach.call(document.querySelectorAll('.tear'), drawTear); });
    });
    [].forEach.call(all, function (el) { ro.observe(el); });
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
        '<a class="btn btn--white" data-when="dayof recap" href="' + TIX + '"' + tixAttrs() + '>Get tickets</a>' +
        '<a class="btn btn--white" data-when="onsale selling" href="' + TIX_SALE + '">Get tickets</a>' +
      '</div>' +
      '<button class="burger" type="button" data-burger>Menu</button>' +
    '</div>' +
      '<span class="tear tear--hdr" style="--tear-fill:var(--paper)"></span>' +
    '</header>' +
    '<div class="drawer" data-drawer><div class="row row--between" style="margin-bottom:26px">' +
      '<span class="kicker">Menu</span>' +
      '<button class="btn" type="button" data-close>Close</button></div>' +
      drawerLinks +
      '<a class="ticket ticket--flat" data-when="dayof recap" href="' + TIX + '"' + tixAttrs() + ' ' +
        'style="margin-top:26px" data-ticket data-main="Get tickets" ' +
        'data-sub="' + esc(TIX_SUB) + '" data-fill="#91EC8E"></a>' +
      '<a class="ticket ticket--flat" data-when="onsale selling" href="' + TIX_SALE + '" ' +
        'style="margin-top:26px" data-ticket data-main="Get tickets" ' +
        'data-sub="' + esc(TIX_SALE_SUB) + '" data-fill="#91EC8E"></a>' +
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
        '<div><p class="ftr__h">When</p><p class="small">Saturday 3/6/27' +
          '<span data-when="onsale"><br>Early bird on sale now</span>' +
          '<span data-when="selling"><br>Tickets on sale now</span></p></div>' +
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
       width) so a narrow viewport can still grow the box.
       12/22/26: the lock was a fixed px figure, and it could go stale —
       measured in the fallback face before the real one arrived, or mid-
       reveal (getBoundingClientRect counts transforms) — leaving a box
       far wider than a phone, with the figure centred inside it and
       hanging off the right edge. Now it is measured as layout width
       (offsetWidth ignores transforms), held in em so it follows the
       font size, capped at the container (min(…, 100%)), and released
       the moment the count ends, so at rest nothing is locked at all. */
    function lockWidth(item) {
      var el = item.el, prev = el.textContent;
      if (item.done) return;
      el.style.display = 'inline-block';
      el.style.minWidth = '';
      el.textContent = fmt(item, item.target);
      var w = el.offsetWidth, fs = parseFloat(getComputedStyle(el).fontSize) || 16;
      el.textContent = prev;
      el.style.minWidth = 'min(' + (w / fs + 0.02).toFixed(3) + 'em, 100%)';
    }
    function release(item) { item.done = true; item.el.style.minWidth = ''; }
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
        else { item.el.textContent = fmt(item, item.target); release(item); }   /* exact, always */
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
        release(item);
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
    home:      'clover',      /* the headline event's — Shamrock since 12/18/26 */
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
      /* the last block of the page, looking inside a skin wrapper
         (<div data-skin>) — the homepage closes on one since 12/18/26 */
      var mainEl = document.querySelector('main');
      var lastBlock = mainEl && mainEl.lastElementChild;
      while (lastBlock && lastBlock.tagName === 'DIV' && lastBlock.hasAttribute('data-skin')) lastBlock = lastBlock.lastElementChild;
      var lastSection = lastBlock && lastBlock.tagName === 'SECTION' ? lastBlock :
                        document.querySelector('main > section:last-of-type');
      var ftr = f.querySelector('.ftr');
      if (lastSection && ftr) {
        var above = getComputedStyle(lastSection).backgroundColor;
        var below = getComputedStyle(ftr).backgroundColor;
        // a transparent section inherits the page ground
        if (above === 'rgba(0, 0, 0, 0)') above = getComputedStyle(document.body).backgroundColor;
        /* A page whose last section is a white band already closes on its
           own torn edge in the markup. Adding a second one here stacks two
           tears, ~50px of ragged edge, instead of one seam. */
        var endsInTear = lastBlock && lastBlock.classList.contains('tear');
        if (above !== below && !endsInTear) {
          ftr.insertAdjacentHTML('beforebegin',
            '<span class="tear tear--down" style="--tear-fill:var(--ink-deep)"></span>');
        }
      }
    }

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
    tears();
    arrive();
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
