/* THE CALENDAR — Happening Now's events calendar.
   ---------------------------------------------------------------------
   Reads window.BSS_BOARD (js/board-events.js) and draws into
   [data-board]. See README, "The calendar (2026-12)".

   · A month grid. Each event is a chip on its day, in its category's
     colour; a run of days is one bar across them.
   · Every square shows as many chips as fit it, at any screen size, and
     folds the rest into "+N more" (fit(), measured after drawing).
   · Pick a day — click, tap, arrow keys, or swipe the day panel on a
     phone — and the panel lists all of its events.
   · Filters by category, a list view, Today, and Full screen, which
     lets the calendar take over the whole window.
   · Addressable: #december-2026 opens a month, #2026-12-19 a day.
   · Anything that ended before today is left off (the data keeps it).
   · `marker` entries (holidays, school breaks) are a light tag on the
     day or a pale band across a run — never a card.
   · Outside links open in a new tab; our own pages open in place.

   Motion is a short slide between months and a fade in the day panel,
   both off under reduced motion. */
(function () {
  'use strict';
  var DATA = window.BSS_BOARD;
  var host = document.querySelector('[data-board]');
  if (!host || !DATA) return;

  /* Review: localhost, or ?review on a deployed page — the same rule
     the event skins use. Only review shows the `sample` events. */
  var REVIEW = /^(localhost|127\.0\.0\.1|\[::1\])$|\.localhost$/.test(location.hostname) ||
               /[?&]review\b/.test(location.search);
  var REDUCED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PHONE = window.matchMedia('(max-width:759px)');
  var CATS = DATA.cats, CAT_KEYS = Object.keys(CATS);
  /* data-board-hash="off" (the homepage): never read or write #month */
  var HASH = host.getAttribute('data-board-hash') !== 'off';
  var MN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DOW = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  /* ── dates as plain numbers: 2026-12-12 → 20261212 ─────────── */
  function K(y, m, d) { return y * 10000 + m * 100 + d; }
  function parse(s) { var p = String(s).split('-'); return K(+p[0], +p[1], +p[2]); }
  function ky(k) { return Math.floor(k / 10000); }
  function km(k) { return Math.floor(k / 100) % 100; }
  function kd(k) { return k % 100; }
  function dim(y, m) { return new Date(y, m, 0).getDate(); }
  function dow(k) { return new Date(ky(k), km(k) - 1, kd(k)).getDay(); }
  function addDays(k, n) {
    var t = new Date(ky(k), km(k) - 1, kd(k) + n);
    return K(t.getFullYear(), t.getMonth() + 1, t.getDate());
  }
  function short(k) { return MN[km(k) - 1].slice(0, 3) + ' ' + kd(k); }
  var now = new Date();
  var TODAY = K(now.getFullYear(), now.getMonth() + 1, now.getDate());
  var MONTH_START = K(now.getFullYear(), now.getMonth() + 1, 1);

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ── the events ─────────────────────────────────────────────── */
  /* a square shows only the start time ("10pm", not "10pm–2am");
     the day panel shows it whole */
  function startTime(t) {
    var a = String(t).split(/\s*[–&-]\s*/)[0], ap = String(t).match(/[ap]m/i);
    return /[ap]m$/i.test(a) || !ap ? a : a + ap[0].toLowerCase();   /* "12–6pm" → "12pm" */
  }
  function rank(e) { return (e.marker ? 0 : 10) + (e.cat === 'ours' ? 0 : 5) + (e.priority || 2); }
  var EVENTS = DATA.events.filter(function (e) { return (REVIEW || !e.sample) && CATS[e.cat]; })
    .map(function (e) {
      var s = parse(e.date), en = e.end ? parse(e.end) : s;
      return Object.assign({}, e, { s: s, e: Math.max(s, en), run: en > s });
    })
    /* The past drops off by itself; the entry stays in the data. Our own
       events are the exception: they stay through the end of their month
       as "That's a wrap", with the recap link, so the month we just threw
       a crawl in still shows it (12/22/26). */
    .filter(function (e) { return e.e >= TODAY || (e.cat === 'ours' && e.e >= MONTH_START); })
    .sort(function (a, b) { return a.s - b.s || rank(a) - rank(b) || a.e - b.e; });
  function isExt(h) { return /^https?:\/\//.test(h || ''); }

  /* The months on the calendar: the first event's to the last's, always
     including this month, so it opens on today. */
  var MONTHS = (function () {
    var lo = Math.floor(TODAY / 100), hi = lo;
    EVENTS.forEach(function (e) { lo = Math.min(lo, Math.floor(e.s / 100)); hi = Math.max(hi, Math.floor(e.e / 100)); });
    var out = [], y = Math.floor(lo / 100), m = lo % 100;
    while (y * 100 + m <= hi) { out.push([y, m]); m++; if (m > 12) { m = 1; y++; } }
    return out;
  })();
  var LM = MONTHS[MONTHS.length - 1];
  var FIRST = K(MONTHS[0][0], MONTHS[0][1], 1), LAST = K(LM[0], LM[1], dim(LM[0], LM[1]));

  /* ── state ──────────────────────────────────────────────────── */
  var on = {}; CAT_KEYS.forEach(function (k) { on[k] = true; });
  var mi = 0, sel = TODAY, view = 'month';
  MONTHS.forEach(function (ym, i) { if (ym[0] === ky(TODAY) && ym[1] === km(TODAY)) mi = i; });
  function curY() { return MONTHS[mi][0]; }
  function curM() { return MONTHS[mi][1]; }
  function inMonth(k) { return ky(k) === curY() && km(k) === curM(); }
  function eventsOn(k) { return EVENTS.filter(function (e) { return on[e.cat] && k >= e.s && k <= e.e; }); }
  function color(e) { return '--c:' + CATS[e.cat].color; }

  /* the day a month opens on: today, else its first event of ours,
     else its first event, else the 1st */
  function defaultDay() {
    var y = curY(), m = curM();
    if (y === ky(TODAY) && m === km(TODAY)) return TODAY;
    var first = null, ours = null, a = K(y, m, 1), b = K(y, m, dim(y, m));
    EVENTS.forEach(function (e) {
      if (!on[e.cat] || e.e < a || e.s > b) return;
      var k = Math.max(e.s, a);
      if (!first || k < first) first = k;
      if (e.cat === 'ours' && (!ours || k < ours)) ours = k;
    });
    return ours || first || a;
  }

  /* #december, #december-2026 or #2026-12-19 */
  function fromHash() {
    if (!HASH) return false;
    var h = decodeURIComponent(location.hash.slice(1)).toLowerCase();
    if (!h) return false;
    var d = h.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (d) {
      var k = K(+d[1], +d[2], +d[3]);
      for (var i = 0; i < MONTHS.length; i++) if (MONTHS[i][0] === ky(k) && MONTHS[i][1] === km(k)) { mi = i; sel = k; return true; }
      return false;
    }
    var mm = h.match(/^([a-z]+)(?:-(\d{4}))?$/), hit = -1;
    if (!mm) return false;
    MONTHS.forEach(function (ym, j) {
      if (MN[ym[1] - 1].toLowerCase() !== mm[1] || (mm[2] && ym[0] !== +mm[2])) return;
      /* a bare month name means the next one coming, not last year's */
      if (hit < 0 || (MONTHS[hit][0] * 100 + MONTHS[hit][1] < Math.floor(TODAY / 100))) hit = j;
    });
    if (hit < 0) return false;
    mi = hit; sel = defaultDay(); return true;
  }

  /* ── the frame, drawn once ──────────────────────────────────── */
  var title = host.querySelector('[data-board-title]');
  host.classList.add('bd');
  /* The board (12/22/26): the month is a paper wall calendar taped to
     the cork; the day you pick is pinned beside it, straight onto the
     cork, as tickets. Stickers are drawn by js/board-stickers.js. */
  var STK = window.BSS_STICKERS;
  function stk(name, cls, rot) {
    return STK && name ? '<span class="stk ' + cls + '" aria-hidden="true" style="--r:' + rot + 'deg">' + STK.svg(name) + '</span>' : '';
  }
  /* LOOSE stickers, fixed on purpose: two tucked under the calendar's
     bottom edge (drawn before the sheet, so the paper lies over them),
     two stuck on the cork behind the tickets, one on the paper in the
     empty run of the header. None of them sits over anything to read
     or tap. */
  var TUCKED = stk('logo', 'stk--tuck stk--tuck-l', -9) + stk('mke', 'stk--tuck stk--tuck-r', 7);
  var CORK = stk('twentyone', 'stk--cork stk--cork-a', 12) + stk('vinyl', 'stk--cork stk--cork-b', -14);
  host.innerHTML =
    '<div class="bd__frame">' + CORK +
     '<div class="bd__paper">' + TUCKED +
     '<div class="bd__sheet">' +
      '<i class="bd__tape" aria-hidden="true"></i><i class="bd__pin bd__pin--l" aria-hidden="true"></i><i class="bd__pin bd__pin--r" aria-hidden="true"></i>' +
      '<div class="bd__head">' +
        '<div class="bd__lead"></div>' +
        '<div class="bd__month">' +
          '<h2 class="bd__mname" aria-live="polite"></h2>' +
          '<div class="bd__arrows">' +
            '<button type="button" class="bd__icon" data-step="-1" aria-label="Previous month"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5"/></svg></button>' +
            '<button type="button" class="bd__icon" data-step="1" aria-label="Next month"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5 13 10l-5.5 5.5"/></svg></button>' +
          '</div>' + stk('smiley', 'stk--head', -12) +
        '</div>' +
        '<div class="bd__tools">' +
          '<button type="button" class="bd__btn" data-act="today">Today</button>' +
          '<div class="bd__seg" role="group" aria-label="View">' +
            '<button type="button" data-view="month" aria-pressed="true">Month</button>' +
            '<button type="button" data-view="list" aria-pressed="false">List</button>' +
          '</div>' +
          '<button type="button" class="bd__icon bd__icon--max" data-act="max" aria-pressed="false" aria-label="Full screen">' +
            '<svg class="i-open" viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 8V3.5H8M12 3.5h4.5V8M16.5 12v4.5H12M8 16.5H3.5V12"/></svg>' +
            '<svg class="i-close" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div class="bd__filters" role="group" aria-label="Show these kinds of event"></div>' +
        '<div class="bd__main">' +
          '<div class="bd__month-view">' +
            '<div class="bd__dow" aria-hidden="true">' + DOW.map(function (d) { return '<span><b>' + d.slice(0, 3) + '</b><i>' + d[0] + '</i></span>'; }).join('') + '</div>' +
            '<div class="bd__grid" role="group"></div>' +
          '</div>' +
          '<div class="bd__list" hidden></div>' +
        '</div>' +
     '</div></div>' +
      '<aside class="bd__day" aria-live="polite" aria-label="The day you picked"></aside>' +
    '</div>';
  if (title) {
    host.querySelector('.bd__lead').appendChild(title);
    /* on tablets and phones the header's empty run is beside the title */
    title.insertAdjacentHTML('afterend', stk('smiley', 'stk--head stk--head-sm', -12));
  }

  var $ = function (s) { return host.querySelector(s); };
  var grid = $('.bd__grid'), monthView = $('.bd__month-view'), list = $('.bd__list');
  var dayEl = $('.bd__day'), mname = $('.bd__mname'), filters = $('.bd__filters');

  /* ── the month ──────────────────────────────────────────────── */
  /* Each run gets a lane for the month, so its bar keeps its height
     from day to day and two runs never cross; a week only makes room
     for the lanes its own runs use. */
  function lanes() {
    var y = curY(), m = curM(), a = K(y, m, 1), b = K(y, m, dim(y, m));
    var runs = EVENTS.filter(function (e) { return e.run && on[e.cat] && e.e >= a && e.s <= b; });
    var ends = [], lane = {};
    runs.forEach(function (r) {
      for (var i = 0; i <= ends.length; i++) if (i === ends.length || ends[i] < r.s) { ends[i] = r.e; lane[r.id] = i; break; }
    });
    var lead = new Date(y, m - 1, 1).getDay(), weeks = [];
    for (var w = 0; w * 7 - lead < dim(y, m); w++) {
      var ws = K(y, m, Math.max(1, w * 7 - lead + 1)), we = K(y, m, Math.min(dim(y, m), w * 7 - lead + 7)), n = 0;
      runs.forEach(function (r) { if (r.e >= ws && r.s <= we) n = Math.max(n, lane[r.id] + 1); });
      weeks.push(n);
    }
    return { lane: lane, weeks: weeks, lead: lead };
  }

  function cell(k, L) {
    var y = curY(), m = curM(), d = kd(k), wd = dow(k);
    var evs = eventsOn(k);
    var runs = evs.filter(function (e) { return e.run; });
    var singles = evs.filter(function (e) { return !e.run && !e.marker; });
    var marks = evs.filter(function (e) { return !e.run && e.marker; });
    var bars = '', nLanes = L.weeks[Math.floor((L.lead + d - 1) / 7)] || 0;
    for (var i = 0; i < nLanes; i++) {
      var r = runs.filter(function (e) { return L.lane[e.id] === i; })[0];
      if (!r) { bars += '<span class="bar bar--gap"></span>'; continue; }
      var label = k === r.s || wd === 0 || d === 1;
      /* how many squares this stretch covers, so its label can run along it */
      var span = Math.min(km(r.e) !== m || ky(r.e) !== y ? 99 : kd(r.e), d + (6 - wd), dim(y, m)) - d + 1;
      bars += '<span class="bar' + (r.marker ? ' bar--mark' : '') + (k === r.s ? ' bar--s' : '') + (k === r.e ? ' bar--e' : '') + (r.e < TODAY ? ' is-past' : '') +
        '" style="' + color(r) + '">' + (label ? '<span class="bar__n" style="--span:' + span + '">' + esc(r.name) + '</span>' : '') + '</span>';
    }
    var shown = singles.slice(0, 4), more = singles.length - shown.length;
    var withStk = evs.filter(function (e) { return e.sticker && (k === e.s || d === 1); })[0];
    var aria = DOW[wd] + ', ' + MN[m - 1] + ' ' + d + (k === TODAY ? ', today' : '') +
      (evs.length ? ': ' + evs.map(function (e) { return e.name; }).join(', ') : ', nothing on');
    return '<button type="button" class="dd' + (k < TODAY ? ' is-past' : '') + (k === TODAY ? ' is-today' : '') +
      (k === sel ? ' is-sel' : '') + (evs.length ? ' has-ev' : '') + (withStk ? ' has-stk' : '') +
      '" data-k="' + k + '" tabindex="' + (k === sel ? 0 : -1) + '" aria-pressed="' + (k === sel) + '" aria-label="' + esc(aria) + '">' +
      (withStk ? stk(withStk.sticker, 'stk--day', tilt(k)) : '') +
      '<span class="dd__top" aria-hidden="true"><span class="dd__n">' + d + '</span>' +
        (marks.length ? '<span class="dd__mark">' + esc(marks.map(function (e) { return e.name; }).join(' · ')) + '</span>' : '') + '</span>' +
      (nLanes ? '<span class="dd__bars" aria-hidden="true">' + bars + '</span>' : '') +
      '<span class="dd__chips" aria-hidden="true" data-more="' + more + '">' +
        shown.map(function (e) {
          return '<span class="chip' + (e.cat === 'ours' ? ' chip--ours' : '') + (e.e < TODAY ? ' is-past' : '') + '" style="' + color(e) + '">' +
            (e.time ? '<span class="chip__t">' + esc(startTime(e.time)) + '</span>' : '') + '<span class="chip__n">' + esc(e.name) + '</span></span>';
        }).join('') +
        '<span class="dd__more"' + (more > 0 ? '' : ' hidden') + '>+' + more + ' more</span>' +
      '</span>' +
      '<span class="dd__dots" aria-hidden="true">' + evs.filter(function (e) { return !e.marker; }).slice(0, 4).map(function (e) { return '<i style="' + color(e) + '"></i>'; }).join('') +
        (marks.length ? '<i class="is-mark"></i>' : '') + '</span>' +
    '</button>';
  }

  /* a sticker's lean, fixed per date so it never shifts between visits */
  function tilt(k) { var t = ((k * 2654435761) >>> 0) % 25; return t - 12; }

  function drawGrid() {
    var y = curY(), m = curM(), lead = new Date(y, m - 1, 1).getDay(), n = dim(y, m);
    var L = lanes(), html = '';
    for (var b = 0; b < lead; b++) html += '<span class="dd dd--blank" aria-hidden="true"></span>';
    for (var d = 1; d <= n; d++) html += cell(K(y, m, d), L);
    var tail = (7 - ((lead + n) % 7)) % 7;
    for (var t = 0; t < tail; t++) html += '<span class="dd dd--blank" aria-hidden="true"></span>';
    grid.innerHTML = html;
    grid.setAttribute('aria-label', MN[m - 1] + ' ' + y);
    grid.style.setProperty('--weeks', (lead + n + tail) / 7);
  }

  /* Every square shows the chips that fit it and folds the rest into
     "+N more" — measured, because names wrap and rows change height with
     the screen. A cramped square first tries one-line chips. */
  function fit() {
    if (view !== 'month' || PHONE.matches) return;
    [].forEach.call(grid.querySelectorAll('.dd__chips'), function (w) {
      var c = w.parentNode, chips = [].slice.call(w.querySelectorAll('.chip'));
      var more = w.querySelector('.dd__more'), extra = +w.getAttribute('data-more') || 0;
      c.classList.remove('is-tight');
      if (!chips.length) return;
      var limit = c.getBoundingClientRect().bottom - 4;
      function settle() {
        chips.forEach(function (x) { x.hidden = false; });
        for (var hidden = 0; ; hidden++) {
          var n = extra + hidden, shown = chips.length - hidden;
          more.hidden = n <= 0;
          more.textContent = shown ? '+' + n + ' more' : n + ' events';
          var last = shown ? chips[shown - 1] : null;
          var bottom = Math.max(last ? last.getBoundingClientRect().bottom : 0, more.hidden ? 0 : more.getBoundingClientRect().bottom);
          if (bottom <= limit || !last) return hidden;
          last.hidden = true;
        }
      }
      var h = settle();
      if (h > 0) {
        c.classList.add('is-tight');
        if (settle() >= h) { c.classList.remove('is-tight'); settle(); }
      }
    });
  }
  var fitQ = 0;
  function refit() { cancelAnimationFrame(fitQ); fitQ = requestAnimationFrame(fit); }
  window.addEventListener('resize', refit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);

  /* ── the day panel and the list ─────────────────────────────── */
  var ARROW = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5.5 15.5 10 11 14.5"/></svg>';
  var OUT = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5h8v8M15 5 5.5 14.5"/></svg>';
  function link(e, cls) {
    if (!e.href) return '';
    var ext = isExt(e.href);
    return '<a class="' + cls + '" href="' + esc(e.href) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' +
      esc(e.cta || (ext ? 'More info' : 'Details')) + (ext ? '<span class="bd__sr"> (opens in a new tab)</span>' + OUT : ARROW) + '</a>';
  }
  /* a date to note: one slim line, not a card */
  function mark(e) {
    var when = e.run ? short(e.s) + ' – ' + short(e.e) : '';
    return '<div class="mk">' +
      '<p class="mk__n"><span class="mk__k">' + esc(CATS[e.cat].label) + '</span>' + esc(e.name) + '</p>' +
      (when || e.note ? '<p class="mk__d">' + [when, e.note].filter(Boolean).map(esc).join(' · ') + '</p>' : '') +
      link(e, 'mk__go') +
    '</div>';
  }
  /* The ticket stub: the start time large ("7:30" over "PM"), a run's
     length ("3" over "DAYS"), or "TBA" when no time has been published. */
  function stub(e) {
    var big, small;
    if (e.time) {
      var st = startTime(e.time), m = st.match(/^(.*?)\s*([ap]m)$/i);
      big = m ? m[1] : st; small = m ? m[2].toUpperCase() : '';
    } else if (e.run) {
      var n = 0; for (var k = e.s; k <= e.e; k = addDays(k, 1)) n++;
      big = String(n); small = 'Days';
    } else { big = 'TBA'; small = 'Time'; }
    return '<div class="ev__stub" aria-hidden="true"><b>' + esc(big) + '</b>' + (small ? '<small>' + esc(small) + '</small>' : '') + '</div>';
  }
  /* An event is a ticket: a tinted stub with the time, a perforation,
     and the details. Our own events get the solid orange stub. */
  function card(e) {
    if (e.marker) return mark(e);
    var c = CATS[e.cat], past = e.e < TODAY;
    var when = e.run ? short(e.s) + ' – ' + short(e.e) : '';
    var meta = [when, e.time, e.where, e.price, e.age].filter(Boolean).map(esc).join('<span aria-hidden="true"> · </span>');
    return '<article class="ev' + (e.cat === 'ours' ? ' ev--ours' : '') + (past ? ' is-past' : '') + '" style="' + color(e) + '">' +
      (e.sticker ? stk(e.sticker, 'stk--ev', tilt(e.s) + 4) : '') + '<i class="ev__pin" aria-hidden="true"></i>' +
      (e.img ? '<div class="ev__ph"><img src="/images/' + esc(e.img) + '" alt="" loading="lazy" decoding="async"></div>' : '') +
      '<div class="ev__tk">' + stub(e) +
      '<div class="ev__body">' +
        '<p class="ev__cat"><i aria-hidden="true"></i>' + esc(c.label) +
          (past ? '<span class="ev__tag">That’s a wrap</span>' : '') +
          (e.sample ? '<span class="ev__tag ev__tag--sample">Sample</span>' : '') + '</p>' +
        '<h3 class="ev__name">' + esc(e.name) + '</h3>' +
        (meta ? '<p class="ev__meta">' + meta + '</p>' : '') +
        (e.note ? '<p class="ev__note">' + esc(e.note) + '</p>' : '') +
        link(e, 'ev__go') +
      '</div></div>' +
    '</article>';
  }

  function nextUp(from) {
    var hit = null;
    EVENTS.forEach(function (e) { if (on[e.cat] && !e.marker && e.e >= from && (!hit || Math.max(e.s, from) < Math.max(hit.s, from))) hit = e; });
    return hit;
  }

  function drawDay() {
    var evs = eventsOn(sel);
    var head = '<header class="bd__dhead"><p class="bd__dname">' + DOW[dow(sel)] + (sel === TODAY ? '<span>Today</span>' : '') + '</p>' +
      '<p class="bd__ddate">' + MN[km(sel) - 1] + ' ' + kd(sel) + '</p></header>';
    if (evs.length) {
      dayEl.innerHTML = head + '<div class="bd__evs">' + evs.map(card).join('') + '</div>';
    } else {
      var from = addDays(sel, 1), nx = nextUp(from);
      dayEl.innerHTML = head + '<div class="bd__empty"><p>Nothing on this day.</p>' +
        (nx ? '<button type="button" class="bd__next" data-k="' + Math.max(nx.s, from) + '"><span>Next up</span><b>' + esc(nx.name) + '</b><em>' +
          DOW[dow(Math.max(nx.s, from))].slice(0, 3) + ', ' + short(Math.max(nx.s, from)) + '</em></button>' : '') + '</div>';
    }
    if (!REDUCED) { dayEl.classList.remove('is-in'); void dayEl.offsetWidth; dayEl.classList.add('is-in'); }
    dayEl.scrollTop = 0;
    edges();
  }
  /* The day column fades at an edge only while there is more to scroll
     that way (css: .bd__day.is-more-up / is-more-down). */
  function edges() {
    var top = dayEl.scrollTop, room = dayEl.scrollHeight - dayEl.clientHeight;
    dayEl.classList.toggle('is-more-up', top > 2);
    dayEl.classList.toggle('is-more-down', room - top > 2);
  }
  var edgeQ = 0;
  dayEl.addEventListener('scroll', function () { cancelAnimationFrame(edgeQ); edgeQ = requestAnimationFrame(edges); }, { passive: true });
  window.addEventListener('resize', function () { requestAnimationFrame(edges); });
  /* pictures arriving change the height */
  dayEl.addEventListener('load', function () { requestAnimationFrame(edges); }, true);

  function drawList() {
    var y = curY(), m = curM(), a = K(y, m, 1), b = K(y, m, dim(y, m));
    var evs = EVENTS.filter(function (e) { return on[e.cat] && e.e >= a && e.s <= b; });
    list.innerHTML = evs.length
      ? '<ol class="bd__rows">' + evs.map(function (e, i) {
          /* the date once per day, not once per event */
          var same = i > 0 && evs[i - 1].s === e.s;
          return '<li' + (same ? ' class="is-same"' : '') + '>' + (same ? '<span class="bd__date-gap" aria-hidden="true"></span>' :
            '<button type="button" class="bd__date" data-k="' + Math.max(e.s, a) + '" aria-label="Show ' + esc(DOW[dow(e.s)] + ', ' + short(e.s)) + ' on the month">' +
            '<small>' + (e.s < a ? MN[km(e.s) - 1].slice(0, 3) : DOW[dow(e.s)].slice(0, 3)) + '</small><b>' + kd(e.s) + '</b></button>') + card(e) + '</li>';
        }).join('') + '</ol>'
      : '<p class="bd__none">Nothing in ' + MN[m - 1] + ' for these filters.</p>';
  }

  function drawChrome() {
    mname.innerHTML = esc(MN[curM() - 1]) + ' <span>' + curY() + '</span>';
    $('[data-step="-1"]').disabled = mi === 0;
    $('[data-step="1"]').disabled = mi === MONTHS.length - 1;
    var allOn = CAT_KEYS.every(function (k) { return on[k]; });
    filters.innerHTML = '<button type="button" class="pill" data-cat="*" aria-pressed="' + allOn + '">All</button>' +
      CAT_KEYS.map(function (k) {
        return '<button type="button" class="pill" data-cat="' + k + '" aria-pressed="' + (!allOn && on[k]) + '" style="--c:' + CATS[k].color + '">' +
          '<i aria-hidden="true"></i>' + esc(CATS[k].label) + '</button>';
      }).join('');
  }

  function drawAll() {
    drawChrome(); drawGrid(); drawDay();
    if (view === 'list') drawList();
    fit();
  }

  /* ── moving around ──────────────────────────────────────────── */
  function select(k, focus) {
    if (k < FIRST || k > LAST) return;
    if (!inMonth(k)) { goMonth(k, focus); return; }
    sel = k;
    [].forEach.call(grid.querySelectorAll('.dd[data-k]'), function (b) {
      var is = +b.getAttribute('data-k') === k;
      b.classList.toggle('is-sel', is); b.setAttribute('aria-pressed', is); b.tabIndex = is ? 0 : -1;
      if (is && focus) b.focus({ preventScroll: true });
    });
    drawDay();
  }
  function setHash() {
    if (HASH && history.replaceState) history.replaceState(history.state, '', '#' + MN[curM() - 1].toLowerCase() + '-' + curY());
  }
  function goMonth(k, focus, idx) {
    var t = typeof idx === 'number' ? idx : -1;
    if (t < 0) MONTHS.forEach(function (ym, j) { if (ym[0] === ky(k) && ym[1] === km(k)) t = j; });
    if (t < 0) return;
    if (t === mi) { if (k) select(k, focus); return; }
    var dir = t > mi ? 1 : -1;
    mi = t;
    sel = k && inMonth(k) ? k : defaultDay();
    drawAll(); setHash();
    if (!REDUCED) {
      var el = view === 'list' ? list : monthView;
      el.classList.remove('is-from-r', 'is-from-l'); void el.offsetWidth;
      el.classList.add(dir > 0 ? 'is-from-r' : 'is-from-l');
    }
    if (focus) { var b = grid.querySelector('.dd[data-k="' + sel + '"]'); if (b) b.focus({ preventScroll: true }); }
  }
  function stepMonth(n) {
    var t = Math.max(0, Math.min(MONTHS.length - 1, mi + n));
    if (t !== mi) goMonth(null, false, t);
  }
  function setView(v) {
    view = v;
    [].forEach.call(host.querySelectorAll('[data-view]'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-view') === v); });
    host.classList.toggle('is-list', v === 'list');
    monthView.hidden = v === 'list'; list.hidden = v !== 'list';
    if (v === 'list') drawList(); else fit();
  }

  /* ── full screen: the calendar takes the whole window ───────── */
  var lastFocus = null;
  function setMax(open, fromPop) {
    var root = document.documentElement;
    if (open === root.classList.contains('bd-max')) return;
    root.classList.toggle('bd-max', open);
    var b = $('[data-act="max"]');
    b.setAttribute('aria-pressed', open);
    b.setAttribute('aria-label', open ? 'Close full screen' : 'Full screen');
    if (open) {
      lastFocus = document.activeElement;
      if (history.pushState && !fromPop) history.pushState({ bdMax: 1 }, '', location.href);
      host.scrollTop = 0;
      b.focus({ preventScroll: true });
    } else {
      if (!fromPop && history.state && history.state.bdMax) history.back();
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
    refit();
  }
  window.addEventListener('popstate', function () { setMax(!!(history.state && history.state.bdMax), true); });

  /* ── input ──────────────────────────────────────────────────── */
  host.addEventListener('click', function (ev) {
    var t = ev.target.closest('button');
    if (!t || !host.contains(t)) return;
    if (t.hasAttribute('data-step')) return stepMonth(+t.getAttribute('data-step'));
    if (t.hasAttribute('data-view')) return setView(t.getAttribute('data-view'));
    if (t.hasAttribute('data-cat')) {
      var c = t.getAttribute('data-cat'), allOn = CAT_KEYS.every(function (k) { return on[k]; });
      if (c === '*') CAT_KEYS.forEach(function (k) { on[k] = true; });
      else if (allOn) CAT_KEYS.forEach(function (k) { on[k] = k === c; });
      else {
        on[c] = !on[c];
        if (!CAT_KEYS.some(function (k) { return on[k]; })) CAT_KEYS.forEach(function (k) { on[k] = true; });
      }
      drawAll();
      var again = filters.querySelector('[data-cat="' + c + '"]'); if (again) again.focus({ preventScroll: true });
      return;
    }
    if (t.hasAttribute('data-k')) {
      if (t.classList.contains('bd__date') && view === 'list') setView('month');
      select(+t.getAttribute('data-k'));
      if (PHONE.matches && t.classList.contains('dd')) {
        var r = dayEl.getBoundingClientRect();
        if (r.top > innerHeight - 140) dayEl.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
      }
      return;
    }
    var act = t.getAttribute('data-act');
    if (act === 'today') { goMonth(TODAY, false); select(TODAY); }
    else if (act === 'max') setMax(!document.documentElement.classList.contains('bd-max'));
  });

  /* arrow keys move day to day, like a date picker */
  grid.addEventListener('keydown', function (ev) {
    var t = ev.target; if (!t.hasAttribute || !t.hasAttribute('data-k')) return;
    var k = +t.getAttribute('data-k'), wd = dow(k), n = null;
    switch (ev.key) {
      case 'ArrowLeft': n = addDays(k, -1); break;
      case 'ArrowRight': n = addDays(k, 1); break;
      case 'ArrowUp': n = addDays(k, -7); break;
      case 'ArrowDown': n = addDays(k, 7); break;
      case 'Home': n = addDays(k, -wd); break;
      case 'End': n = addDays(k, 6 - wd); break;
      case 'PageUp': ev.preventDefault(); return stepMonth(-1);
      case 'PageDown': ev.preventDefault(); return stepMonth(1);
      default: return;
    }
    ev.preventDefault();
    select(n, true);
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && document.documentElement.classList.contains('bd-max')) setMax(false);
  });

  /* swipe the day panel sideways (touch only) to walk day by day */
  (function () {
    var x0 = null, y0 = 0;
    dayEl.addEventListener('pointerdown', function (e) { if (e.pointerType === 'touch') { x0 = e.clientX; y0 = e.clientY; } });
    dayEl.addEventListener('pointerup', function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if (Math.abs(dx) < 56 || Math.abs(dy) > Math.abs(dx) * 0.6) return;
      select(addDays(sel, dx < 0 ? 1 : -1));
    });
    dayEl.addEventListener('pointercancel', function () { x0 = null; });
  })();

  if (HASH) window.addEventListener('hashchange', function () { if (fromHash()) drawAll(); });

  /* ── go ─────────────────────────────────────────────────────── */
  if (!fromHash()) sel = defaultDay();
  if (!inMonth(sel)) sel = defaultDay();
  drawAll();
  host.classList.add('is-ready');
})();
