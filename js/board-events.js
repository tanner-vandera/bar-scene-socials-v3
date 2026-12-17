/* THE CALENDAR — every event on the Happening Now calendar, in one list.
   ---------------------------------------------------------------------
   This file is the only thing to edit to add, move or remove an event.
   js/board.js draws the calendar from it; nothing else needs touching.

   One event:
     {
       id:    'shamrock-2027',          unique, never reused (stamps are saved against it)
       date:  '2027-03-06',             the day, YYYY-MM-DD
       end:   '2027-03-08',             optional: the LAST day of a run (inclusive) —
                                        drawn as a strip of tape across the days
       time:  '12pm',                   optional, as printed: '7pm', '7:30pm', '12–6pm'
       name:  'Shamrock Shuffle',
       where: 'Four districts',         the venue or a short line
       cat:   'ours',                   one of `cats` below — sets the colour and the filter
       href:  '/shamrockshuffle',       optional: where the event's button goes
       cta:   'See the districts',      optional: the button's words (default "Details")
       img:   'shamrock-shuffle-card.jpg', optional, from /images — shown in the day panel
       note:  'Save the date',          optional: a short line under the details
       sample: true                     a stand-in. Shown ONLY in review (localhost or
                                        ?review), tagged "Sample", never to visitors.
     }

   Order does not matter; the calendar sorts. A day can hold any number
   of events: the square shows what fits and a "+N more", the day panel
   shows them all. */

window.BSS_BOARD = {
  /* The kinds of event. `color` marks the event's bar, dot and filter;
     type always sits in near-black or white beside it, so the colour
     never has to carry text or meaning on its own. */
  cats: {
    ours:     { label: 'Ours',         color: '#FF7A33' },
    music:    { label: 'Live music',   color: '#A63BEA' },
    sports:   { label: 'Game day',     color: '#2F6FE4' },
    food:     { label: 'Food & drink', color: '#E5A100' },
    festival: { label: 'Festivals',    color: '#12A150' },
    news:     { label: 'Ticket drops', color: '#6B6B66' }
  },

  events: [
    /* ── October 2026 ─────────────────────────────────────── */
    { id: 'oktoberfest-2026', date: '2026-10-02', end: '2026-10-04', name: 'Oktoberfest', where: 'Henry Maier Festival Park', cat: 'festival' },
    { id: 'chance-2026', date: '2026-10-04', name: 'Chance the Rapper', where: 'Landmark CU Live', cat: 'music' },
    { id: 'chief-keef-2026', date: '2026-10-14', name: 'Chief Keef', where: 'Landmark CU Live', cat: 'music' },
    { id: 'world-series-2026', date: '2026-10-23', end: '2026-10-31', time: '7pm CT', name: 'World Series', where: 'Brewers vs. Rays', cat: 'sports', note: 'Go Crew!' },
    { id: 'haunted-2026', date: '2026-10-31', time: '3pm', name: 'Haunted Bar Hop', where: 'Brady Street', cat: 'ours',
      href: '/hauntedbarhop', cta: 'See the recap', img: 'haunted-bar-hop-crowd.jpg' },

    /* ── November 2026 ────────────────────────────────────── */
    { id: '12bars-earlybird-2026', date: '2026-11-03', end: '2026-11-15', name: '12 Bars early bird', where: '$11 · three streets', cat: 'news' },
    { id: '12bars-ga-2026', date: '2026-11-16', name: '12 Bars on general sale', where: 'Full price from today', cat: 'news' },

    /* ── December 2026 ────────────────────────────────────── */
    { id: '12bars-2026', date: '2026-12-12', time: '12pm', name: '12 Bars of Christmas', where: 'Brady, Water or MLK & Third', cat: 'ours',
      href: '/12barsofchristmas', cta: 'See the recap', img: '12bars-of-christmas-hero-2.jpg' },

    /* ── March 2027 ───────────────────────────────────────── */
    { id: 'shamrock-2027', date: '2027-03-06', time: '12–6pm', name: 'Shamrock Shuffle', where: 'Four districts · 21+', cat: 'ours',
      href: '/shamrockshuffle', cta: 'See the districts', img: 'shamrock-shuffle-card.jpg', note: 'Save the date' },

    /* ── SAMPLES — review only, never shown to visitors ───────
       Stand-ins so the board can be judged full: crowded days, runs
       that cross a week and a month, every category. Replace them
       with real dates (and drop `sample`) or delete them. */
    { sample: true, id: 's-trivia-1217', date: '2026-12-17', time: '8pm', name: 'Trivia night', where: 'A Brady Street bar', cat: 'food' },
    { sample: true, id: 's-sweater-1218', date: '2026-12-18', time: '7pm', name: 'Ugly sweater warm-up', where: 'Water Street', cat: 'food' },
    { sample: true, id: 's-bucks-1219', date: '2026-12-19', time: '7:30pm', name: 'Bucks watch party', where: 'Third Street', cat: 'sports' },
    { sample: true, id: 's-band-1219', date: '2026-12-19', time: '9pm', name: 'Local band showcase', where: 'Riverwest', cat: 'music' },
    { sample: true, id: 's-market-1219', date: '2026-12-19', time: '11am', name: 'Holiday market', where: 'Third Ward', cat: 'festival' },
    { sample: true, id: 's-lights-1220', date: '2026-12-20', end: '2026-12-31', name: 'Holiday lights', where: 'Downtown', cat: 'festival' },
    { sample: true, id: 's-pack-1227', date: '2026-12-27', time: '3:25pm', name: 'Packers watch party', where: 'Brady Street', cat: 'sports' },
    { sample: true, id: 's-nye-1231', date: '2026-12-31', time: '9pm', name: 'New Year’s Eve countdown', where: 'Water Street', cat: 'music', note: 'Champagne at midnight' },
    { sample: true, id: 's-brunch-0101', date: '2027-01-01', time: '11am', name: 'Recovery brunch', where: 'Bay View', cat: 'food' },
    { sample: true, id: 's-trivia-0107', date: '2027-01-07', time: '8pm', name: 'Trivia night', where: 'A Brady Street bar', cat: 'food' },
    { sample: true, id: 's-pack-0109', date: '2027-01-09', time: 'TBA', name: 'Packers playoff watch', where: 'Water Street', cat: 'sports' },
    { sample: true, id: 's-cold-0116', date: '2027-01-16', end: '2027-01-17', name: 'Winter beer fest', where: 'Lakefront', cat: 'festival' },
    { sample: true, id: 's-dj-0123', date: '2027-01-23', time: '10pm', name: 'Throwback DJ night', where: 'Third Street', cat: 'music' },
    { sample: true, id: 's-shamrock-drop', date: '2027-01-27', time: '10am', name: 'Shamrock tickets drop', where: 'First come, first served', cat: 'news', href: '/shamrockshuffle', cta: 'Get ready' },
    { sample: true, id: 's-bowl-0207', date: '2027-02-07', time: '5:30pm', name: 'Big game watch party', where: 'Brady Street', cat: 'sports' },
    { sample: true, id: 's-valentine-0213', date: '2027-02-13', time: '8pm', name: 'Galentine’s karaoke', where: 'Water Street', cat: 'music' },
    { sample: true, id: 's-fish-0226', date: '2027-02-26', time: '5pm', name: 'Friday fish fry', where: 'Bay View', cat: 'food' },
    { sample: true, id: 's-mardi-0209', date: '2027-02-09', time: '7pm', name: 'Fat Tuesday', where: 'Third Street', cat: 'festival' },
    { sample: true, id: 's-warmup-0305', date: '2027-03-05', time: '8pm', name: 'Shuffle eve warm-up', where: 'Brady Street', cat: 'food' },
    { sample: true, id: 's-parade-0313', date: '2027-03-13', time: '12pm', name: 'St. Patrick’s parade', where: 'Downtown', cat: 'festival' },
    { sample: true, id: 's-madness-0318', date: '2027-03-18', end: '2027-03-21', name: 'Tournament opening weekend', where: 'Every screen in town', cat: 'sports' }
  ]
};
