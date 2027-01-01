/* THE CALENDAR — every event on the Happening Now calendar, in one list.
   ---------------------------------------------------------------------
   This file is the only thing to edit to add, move or remove an event.
   js/board.js draws the calendar from it; nothing else needs touching.
   Update it monthly by adding entries — see README, "The calendar
   (2026-12)", for the sources to check.

   One event:
     {
       id:    'shamrock-2027',          unique, never reused
       date:  '2027-03-06',             the day, YYYY-MM-DD (Central time)
       end:   '2027-03-08',             optional: the LAST day of a run (inclusive),
                                        drawn as one bar across the days
       time:  '12–6pm',                 optional, as printed: '7pm', '7:30pm', '9pm–1am'.
                                        Leave it out when the source hasn't published
                                        one — never guess.
       name:  'Shamrock Shuffle 18',
       where: 'Fiserv Forum',           the venue or a short line
       color: 'green',                  one of `colors` below — whatever feels like the event
       ours:  true,                     optional: a Bar Scene Socials entry
       crawl: true,                     optional: the day of one of OUR crawls. The whole
                                        square fills with its colour, and NOTHING ELSE shows
                                        on that day: other events are left off automatically
                                        (a longer run just skips it), so they can stay here
       href:  '/shamrockshuffle',       optional. Our own pages open in place; an
                                        outside address (https://…) opens in a new tab
       cta:   'Tickets',                optional: the button's words (default "Details",
                                        or "More info" for outside links)
       img:   'shamrock-shuffle-card.jpg', optional, from /images — shown in the day panel
       note:  'Save the date',          optional: a short line under the details
       price: '$20',  age: '18+',       optional, shown with the details
       priority: 1,                     1 feature · 2 list · 3 optional. Sorts a day's
                                        events (1 first); everything is still shown.
       marker: true                     a date to note, not an event (a holiday, a school
                                        break): shown as a light tag or band, never a card
       sticker: 'clover'                optional: a sticker slapped on this day's square
                                        and on its ticket. The set is in js/board-stickers.js
                                        (clover, drop, nye, heart, hoops, pint, sun, bolt,
                                        star, vinyl, snowflake, smiley, twentyone, mke, logo). Keep
                                        them rare — one or two a month is the point
     }

   Past dates hide themselves: anything that ended before today drops
   off the calendar on its own. Keep the entry; it is the archive.
   Our own events (`ours: true`) stay through the end of their month,
   marked "That's a wrap" — so give a finished crawl a recap link.

   Order does not matter; the calendar sorts. A day can hold any number
   of events: the square shows what fits and a "+N more", the day panel
   shows them all. */

window.BSS_BOARD = {
  /* The colours an event can name. Pick the one that feels like the event
     (Marquette is gold, a glow party is violet); there are no categories.
     Type on them is near-black, 7:1 or better, so keep new ones light.
     GREEN IS SHAMROCK SHUFFLE'S (and St. Patrick's Day's): nothing else
     on the calendar uses it.
     The three deep ones fill a whole crawl day, under white type. */
  colors: {
    green:     '#5CC873',
    gold:      '#FFC72C',   /* Marquette */
    butter:    '#FFE45C',
    champagne: '#EBD9A0',
    tan:       '#DDB17E',
    tangerine: '#FF9F55',
    coral:     '#FF8B7D',
    rose:      '#FFB3C1',
    pink:      '#FF92C4',
    lilac:     '#D0B2FF',
    violet:    '#B794FF',
    blue:      '#8DB8FF',
    sky:       '#9BDCFF',
    aqua:      '#6FDCE3',
    ghost:     '#CDD2DC',

    forest:    '#1B7A3D',   /* Shamrock Shuffle day */
    cranberry: '#B3202C',   /* 12 Bars of Christmas day */
    grape:     '#6B2FB3'    /* Haunted Bar Hop day */
  },

  events: [
    /* ── ARCHIVE — past, hidden automatically ─────────────── */
    { id: 'oktoberfest-2026', date: '2026-10-02', end: '2026-10-04', name: 'Oktoberfest', where: 'Henry Maier Festival Park', color: 'sky' },
    { id: 'chance-2026', date: '2026-10-04', name: 'Chance the Rapper', where: 'Landmark Credit Union Live', color: 'coral' },
    { id: 'chief-keef-2026', date: '2026-10-14', name: 'Chief Keef', where: 'Landmark Credit Union Live', color: 'ghost' },
    { id: 'world-series-2026', date: '2026-10-23', end: '2026-10-31', time: '7pm', name: 'World Series', where: 'Brewers vs. Rays', color: 'blue' },
    { id: 'haunted-2026', date: '2026-10-31', time: '3pm', name: 'Haunted Bar Hop', where: 'Brady Street', color: 'grape', ours: true, crawl: true,
      href: '/hauntedbarhop', cta: 'See the recap', img: 'haunted-bar-hop-crowd.jpg' },
    { id: '12bars-earlybird-2026', date: '2026-11-03', end: '2026-11-15', name: '12 Bars early bird', where: '$11 · three streets', color: 'coral', ours: true },
    { id: '12bars-ga-2026', date: '2026-11-16', name: '12 Bars on general sale', where: 'Full price from today', color: 'coral', ours: true },
    { id: 'mubb-vs-wisconsin-2026', date: '2026-12-05', time: '1pm', name: 'Marquette vs. Wisconsin', where: 'Fiserv Forum', color: 'gold', priority: 3,
      href: 'https://gomarquette.com/sports/mens-basketball/schedule', note: 'Final: Marquette 85, Wisconsin 52.' },
    { id: '12bars-2026', sticker: 'snowflake', date: '2026-12-12', time: '12pm', name: '12 Bars of Christmas', where: 'Brady, Water or MLK & Third', color: 'cranberry', ours: true, crawl: true,
      href: '/12barsofchristmas', cta: 'See the recap', img: '12bars-of-christmas-hero-2.jpg' },

    /* ── OURS ─────────────────────────────────────────────── */
    { id: 'bss-shamrock-ticket-drop-2027', sticker: 'drop', date: '2027-01-03', name: 'Shamrock Shuffle 18 — Ticket Drop', where: 'barscenesocials.com', color: 'green', ours: true, priority: 1,
      href: '/shamrockshuffle', note: 'Tickets go on sale for Shamrock Shuffle 18 (3/6/27). Early bird $19.50 through January.' },
    { id: 'shamrock-earlybird-2027', date: '2027-01-03', end: '2027-01-31', name: 'Shamrock Shuffle early bird', where: '$19.50 · four districts', color: 'green', ours: true,
      href: '/shamrockshuffle' },
      /* TODO: add `time` once the release time is set */
    { id: 'shamrock-2027', sticker: 'clover', date: '2027-03-06', time: '12–6pm', name: 'Shamrock Shuffle 18', where: 'Four districts · 21+', color: 'forest', ours: true, crawl: true, priority: 1,
      href: '/shamrockshuffle', cta: 'See the districts', img: 'shamrock-shuffle-card.jpg', /* follows the site's season (bin-season.sh) */
      note: { onsale: 'Early bird on sale now, $19.50', selling: 'Tickets on sale now' }[document.documentElement.getAttribute('data-season')] },

    /* ── December 2026 ────────────────────────────────────── */
    { id: 'mubb-vs-xavier', date: '2026-12-19', time: '5:30pm', name: 'Marquette vs. Xavier', where: 'Fiserv Forum', color: 'gold', priority: 2,
      href: 'https://gomarquette.com/sports/mens-basketball/schedule' },
    { id: 'fiserv-tso-2026', sticker: 'star', date: '2026-12-26', time: '3pm & 7:30pm', name: 'Trans-Siberian Orchestra — The Ghosts of Christmas Eve', where: 'Fiserv Forum', color: 'sky', priority: 3,
      href: 'https://www.fiservforum.com/events/detail/tso-26', cta: 'Tickets' },

    /* New Year's Eve (Thursday) */
    { id: 'marker-nye-2026', sticker: 'nye', date: '2026-12-31', name: 'New Year’s Eve', color: 'champagne', marker: true, priority: 1 },
    { id: 'nye-safehouse-bond-ball', date: '2026-12-31', time: '10pm–2am', name: 'New Year’s Eve Bond Ball', where: 'SafeHouse', address: '779 N Front St, Milwaukee, WI 53202', color: 'champagne', priority: 1,
      href: 'https://www.milwaukeemag.com/close-out-2026-at-these-new-years-eve-events/', note: '007-themed gala, DJs, magicians, all-you-can-drink tickets; buy in advance.' },
    { id: 'nye-hyatt-lets-go-dancing', date: '2026-12-31', time: '9pm–1am', name: 'Let’s Go Dancing — NYE at Vue Rooftop Ballroom', where: 'Hyatt Regency Milwaukee', address: '333 W Kilbourn Ave, Milwaukee, WI 53203', color: 'pink', priority: 2,
      href: 'https://www.milwaukeemag.com/close-out-2026-at-these-new-years-eve-events/', note: 'Live DJs including BG GOOD.' },
    { id: 'nye-cooperage-la-gozadera', date: '2026-12-31', time: '8pm–2am', name: 'La Gozadera Social MKE: New Year’s Eve', where: 'The Cooperage, Walker’s Point', address: '822 S Water St, Milwaukee, WI 53204', color: 'tangerine', priority: 2, price: '$20',
      href: 'https://www.wpr.org/event/la-gozadera-social-mke-new-years-eve-at-the-cooperage' },
    { id: 'nye-xray-glow-party', date: '2026-12-31', time: '9pm–2am', name: 'NYE 2027 Blacklight Glow Party ft. Goth Barge & Subspace', where: 'X-Ray Arcade, Cudahy', address: '5036 S Packard Ave, Cudahy, WI 53110', color: 'violet', priority: 3, price: '$10 at door', age: '18+',
      href: 'https://www.wpr.org/event/nye-2027-blacklight-glow-party-ft-goth-barge-and-subspace/' },

    /* ── January 2027 ─────────────────────────────────────── */
    { id: 'mubb-vs-providence', date: '2027-01-05', time: '7pm', name: 'Marquette vs. Providence', where: 'Fiserv Forum', color: 'gold', priority: 3,
      href: 'https://gomarquette.com/sports/mens-basketball/schedule' },
    { id: 'mubb-vs-depaul', date: '2027-01-16', time: '12:30pm', name: 'Marquette vs. DePaul', where: 'Fiserv Forum', color: 'gold', priority: 2,
      href: 'https://gomarquette.com/sports/mens-basketball/schedule' },
    { id: 'marker-mu-spring-term-start', date: '2027-01-19', name: 'Marquette spring semester begins', color: 'gold', marker: true, priority: 3,
      href: 'https://www.marquette.edu/central/registrar/2027-spring-academic-calendar.php' },
    { id: 'mubb-vs-creighton', date: '2027-01-20', time: '6pm', name: 'Marquette vs. Creighton', where: 'Fiserv Forum', color: 'gold', priority: 3,
      href: 'https://gomarquette.com/sports/mens-basketball/schedule' },
    { id: 'marker-uwm-spring-term-start', date: '2027-01-25', name: 'UWM spring classes begin', color: 'sky', marker: true, priority: 3,
      href: 'https://uwm.edu/secu/resources/calendars-schedules/academic-year-calendar-2026-27/' },
    { id: 'mubb-vs-butler', date: '2027-01-30', time: '12:30pm', name: 'Marquette vs. Butler', where: 'Fiserv Forum', color: 'gold', priority: 2,
      href: 'https://gomarquette.com/sports/mens-basketball/schedule' },
    { id: 'fiserv-dwts-live-2027', date: '2027-01-31', time: '7:30pm', name: 'Dancing with the Stars: Live! 2027 Tour', where: 'Fiserv Forum', color: 'pink', priority: 3,
      href: 'https://www.fiservforum.com/events/detail/dwts', cta: 'Tickets' },

    /* ── February 2027 ────────────────────────────────────── */
    { id: 'mubb-vs-st-johns', date: '2027-02-02', time: '6:30pm', name: 'Marquette vs. St. John’s', where: 'Fiserv Forum', color: 'gold', priority: 3,
      href: 'https://gomarquette.com/sports/mens-basketball/schedule' },
    { id: 'fiserv-we-them-ones-2027', date: '2027-02-05', time: '8pm', name: 'We Them One’s Comedy Tour 2027', where: 'Fiserv Forum', color: 'tangerine', priority: 2,
      href: 'https://www.fiservforum.com/events/detail/wto-2027', cta: 'Tickets' },
    { id: 'national-marquette-day-2027', sticker: 'hoops', date: '2027-02-06', time: '12:30pm', name: 'National Marquette Day — Marquette vs. Georgetown', where: 'Fiserv Forum', color: 'gold', priority: 1,
      href: 'https://www.marquette.edu/national-marquette-day/', note: 'The biggest Marquette game-day bar day of the year. Alumni and student events all weekend.' },
    { id: 'lcu-xscape-room-tour-2027', date: '2027-02-09', name: 'The Xscape Room Tour (Xscape, Lloyd, Eric Benét)', where: 'Landmark Credit Union Live', color: 'lilac', priority: 3,
      href: 'https://www.ticketmaster.com/event/0700656B08C4C7DB', cta: 'Tickets' },
    { id: 'lcu-aries-spears-2027', date: '2027-02-12', name: 'Aries Spears', where: 'Landmark Credit Union Live', color: 'coral', priority: 3,
      href: 'https://www.ticketmaster.com/event/0700650D9D42390D', cta: 'Tickets' },
    { id: 'marker-valentines-2027', sticker: 'heart', date: '2027-02-14', name: 'Valentine’s Day', color: 'pink', marker: true, priority: 1, note: 'A Sunday — Saturday the 13th is the big night out.' },
    { id: 'vday-candlelight-hilton-2027', date: '2027-02-14', time: '4:30pm & 6:45pm', name: 'Candlelight: Valentine’s Day Special', where: 'Hilton Milwaukee City Center', address: '509 W Wisconsin Ave, Milwaukee, WI 53203', color: 'rose', priority: 3,
      href: 'https://feverup.com/m/675285', cta: 'Tickets' },
    { id: 'fiserv-flat-out-friday-2027', date: '2027-02-19', time: '7pm', name: 'Flat Out Friday', where: 'Fiserv Forum', color: 'tangerine', priority: 2,
      href: 'https://www.fiservforum.com/events/detail/fof-27', cta: 'Tickets', note: 'Indoor flat-track motorcycle racing.' },
    { id: 'mubb-vs-uconn', date: '2027-02-20', time: '1:30pm', name: 'Marquette vs. UConn', where: 'Fiserv Forum', color: 'gold', priority: 1,
      href: 'https://gomarquette.com/sports/mens-basketball/schedule' },
    { id: 'mubb-vs-seton-hall', date: '2027-02-23', time: '8pm', name: 'Marquette vs. Seton Hall', where: 'Fiserv Forum', color: 'gold', priority: 3,
      href: 'https://gomarquette.com/sports/mens-basketball/schedule' },
    { id: 'lcu-polyphia-2027', date: '2027-02-24', name: 'Polyphia — Be Not Afraid World Tour', where: 'Landmark Credit Union Live', color: 'aqua', priority: 2,
      href: 'https://www.ticketmaster.com/event/070064C9A3332F5D', cta: 'Tickets' },
    { id: 'mubb-vs-villanova', sticker: 'hoops', date: '2027-02-26', time: '8pm', name: 'Marquette vs. Villanova (Home Finale)', where: 'Fiserv Forum', color: 'gold', priority: 2,
      href: 'https://gomarquette.com/sports/mens-basketball/schedule' },
    { id: 'lcu-mersiv-2027', date: '2027-02-26', name: 'Mersiv — Nostalgia Tour', where: 'Landmark Credit Union Live', color: 'violet', priority: 2,
      href: 'https://www.ticketmaster.com/event/07006554E0D3885E', cta: 'Tickets' },

    /* ── March 2027 ───────────────────────────────────────── */
    { id: 'fiserv-phoebe-bridgers-2027', sticker: 'vinyl', date: '2027-03-04', time: '7:30pm', name: 'Phoebe Bridgers — The Lost Tour', where: 'Fiserv Forum', color: 'ghost', priority: 1,
      href: 'https://www.fiservforum.com/events/detail/phoebe-bridgers', cta: 'Tickets', note: 'Support: Paper Wings.' },
    { id: 'fiserv-pbr-2027', date: '2027-03-06', end: '2027-03-07', name: 'PBR: Unleash The Beast', where: 'Fiserv Forum', color: 'tan', priority: 3,
      href: 'https://www.fiservforum.com/events/detail/pbr-2027', cta: 'Tickets' },
    { id: 'lcu-tamar-braxton-2027', date: '2027-03-06', name: 'Tamar Braxton: An Intimate Evening with Tamar Part II', where: 'Landmark Credit Union Live', color: 'rose', priority: 3,
      href: 'https://www.ticketmaster.com/event/07006574A1D94AD4', cta: 'Tickets' },
    /* 3/13 is the parade's day: the owners took the two concerts off it (12/26/26) */
    { id: 'mke-st-patricks-parade-2027', date: '2027-03-13', time: '12pm', name: 'St. Patrick’s Day Parade', where: 'Downtown Milwaukee', color: 'green', priority: 1,
      href: 'https://www.saintpatricksparade.org/', note: 'The 59th annual, put on by the Shamrock Club of Wisconsin.' },
    { id: 'marker-st-patricks-day-2027', sticker: 'pint', date: '2027-03-17', name: 'St. Patrick’s Day', color: 'green', marker: true, priority: 2 },
    { id: 'marker-mu-spring-break-2027', sticker: 'sun', date: '2027-03-18', end: '2027-03-29', name: 'Marquette spring/Easter break', color: 'gold', marker: true, priority: 1,
      href: 'https://www.marquette.edu/central/registrar/2027-spring-academic-calendar.php', note: 'Undergrad. The Law School’s break is separate: Mar 8–14.' },
    { id: 'fiserv-lituation-tour-2027', date: '2027-03-19', time: '7:30pm', name: 'The LITuation Tour', where: 'Fiserv Forum', color: 'tangerine', priority: 2,
      href: 'https://www.fiservforum.com/events/detail/lituation-tour', cta: 'Tickets', note: 'Boosie BadAzz, Webbie, Juvenile, Waka Flocka, Young Dro, Yung Joc, Lil Scrappy, Travis Porter, Hurricane Chris.' },
    { id: 'marker-uwm-spring-break-2027', date: '2027-03-21', end: '2027-03-28', name: 'UWM spring recess', color: 'sky', marker: true, priority: 1,
      href: 'https://uwm.edu/secu/resources/calendars-schedules/academic-year-calendar-2026-27/' },
    { id: 'fiserv-nickelback-2027', date: '2027-03-27', time: '6:30pm', name: 'Nickelback — Everything Under The Sun Tour', where: 'Fiserv Forum', color: 'butter', priority: 3,
      href: 'https://www.fiservforum.com/events/detail/nickelback', cta: 'Tickets', note: 'With Don Broco & The Props.' },

    /* ── April 2027 ───────────────────────────────────────── */
    { id: 'lcu-passion-pit-2027', date: '2027-04-02', name: 'Passion Pit — Spring Tour 2027', where: 'Landmark Credit Union Live', color: 'pink', priority: 1,
      href: 'https://www.ticketmaster.com/event/07006582AEFB57DE', cta: 'Tickets' },
    { id: 'fiserv-treaty-oak-revival-2027', date: '2027-04-09', time: '7pm', name: 'Treaty Oak Revival — Best Behavior World Tour', where: 'Fiserv Forum', color: 'tan', priority: 2,
      href: 'https://www.fiservforum.com/events/detail/treaty-oak-revival', cta: 'Tickets', note: 'With Avery Anna and 80 Acres.' },
    { id: 'fiserv-ella-langley-2027', date: '2027-04-24', time: '7pm', name: 'Ella Langley — The Dandelion Tour', where: 'Fiserv Forum', color: 'butter', priority: 1,
      href: 'https://www.fiservforum.com/events/detail/ella-langley', cta: 'Tickets', note: 'With Flatland Cavalry and Madeline Edwards.' },
    { id: 'lcu-fontaines-dc-2027', date: '2027-04-30', name: 'Fontaines D.C.', where: 'Landmark Credit Union Live', color: 'pink', priority: 2,
      href: 'https://www.ticketmaster.com/event/0700653AD1B3839F', cta: 'Tickets' },

    /* ── May 2027 ─────────────────────────────────────────── */
    { id: 'lcu-two-friends-2027', date: '2027-05-07', name: 'Two Friends: Big Bootie World', where: 'Landmark Credit Union Live', color: 'aqua', priority: 1,
      href: 'https://www.ticketmaster.com/event/07006563913628A1', cta: 'Tickets' },
    { id: 'lcu-two-door-cinema-club-2027', date: '2027-05-08', name: 'Two Door Cinema Club — Tourist History 15th Anniversary Tour', where: 'Landmark Credit Union Live', color: 'sky', priority: 1,
      href: 'https://www.ticketmaster.com/event/07006544B7BA32BE', cta: 'Tickets' },
    { id: 'amfam-foo-fighters-2027', sticker: 'bolt', date: '2027-05-11', name: 'Foo Fighters — Take Cover Tour', where: 'American Family Field', address: '1 Brewers Way, Milwaukee, WI 53214', color: 'coral', priority: 1,
      href: 'https://biztimes.com/foo-fighters-to-perform-at-american-family-field-next-year/', note: 'With Garbage and Teen Mortgage. The North American tour opener.' },

    /* ── June 2027 ────────────────────────────────────────── */
    { id: 'fiserv-def-leppard-goo-goo-dolls-2027', date: '2027-06-05', time: '7pm', name: 'Def Leppard and Goo Goo Dolls', where: 'Fiserv Forum', color: 'blue', priority: 3,
      href: 'https://www.fiservforum.com/events/detail/defleppard', cta: 'Tickets' },

    /* Summerfest — Henry Maier Festival Park. Headliner times TBA. */
    { id: 'summerfest-2027-wk1', sticker: 'star', date: '2027-06-24', end: '2027-06-26', name: 'Summerfest 2027 — Weekend 1', where: 'Henry Maier Festival Park', color: 'tangerine', priority: 1, href: 'https://www.summerfest.com' },
    { id: 'summerfest-2027-wk2', date: '2027-07-01', end: '2027-07-03', name: 'Summerfest 2027 — Weekend 2', where: 'Henry Maier Festival Park', color: 'tangerine', priority: 1, href: 'https://www.summerfest.com' },
    { id: 'summerfest-2027-wk3', date: '2027-07-08', end: '2027-07-10', name: 'Summerfest 2027 — Weekend 3', where: 'Henry Maier Festival Park', color: 'tangerine', priority: 1, href: 'https://www.summerfest.com' },
    { id: 'sf27-zac-brown-band', date: '2027-06-25', name: 'Summerfest: Zac Brown Band', where: 'American Family Insurance Amphitheater', color: 'tan', priority: 2, href: 'https://www.summerfest.com' },
    { id: 'sf27-limp-bizkit', date: '2027-06-26', name: 'Summerfest: Limp Bizkit', where: 'American Family Insurance Amphitheater', color: 'coral', priority: 2, href: 'https://www.summerfest.com' },

    /* ── July 2027 ────────────────────────────────────────── */
    { id: 'sf27-sublime', date: '2027-07-01', name: 'Summerfest: Sublime & Slightly Stoopid w/ Atmosphere, Iration', where: 'American Family Insurance Amphitheater', color: 'butter', priority: 1, href: 'https://www.summerfest.com' },
    { id: 'sf27-chris-stapleton', date: '2027-07-02', name: 'Summerfest: Chris Stapleton', where: 'American Family Insurance Amphitheater', color: 'tan', priority: 2, href: 'https://www.summerfest.com' },
    { id: 'sf27-slayyyter', date: '2027-07-03', name: 'Summerfest: Slayyyter', where: 'American Family Insurance Amphitheater', color: 'pink', priority: 2, href: 'https://www.summerfest.com' },
    { id: 'sf27-mumford-sons', date: '2027-07-09', name: 'Summerfest: Mumford & Sons', where: 'American Family Insurance Amphitheater', color: 'tan', priority: 1, href: 'https://www.summerfest.com' },
    { id: 'lcu-all-time-low-2027', date: '2027-07-30', name: 'All Time Low Presents: So Wrong, It’s Right Forever', where: 'Landmark Credit Union Live', color: 'lilac', priority: 2,
      href: 'https://www.ticketmaster.com/event/07006574D9539176', cta: 'Tickets' },

    /* ── Later in 2027 ────────────────────────────────────── */
    { id: 'lcu-leon-bridges-2027', date: '2027-09-15', name: 'Leon Bridges Presents: The Happiness Anytime Tour', where: 'Landmark Credit Union Live', color: 'butter', priority: 2,
      href: 'https://www.ticketmaster.com/event/0700653EB9C18B89', cta: 'Tickets' },
    { id: 'fiserv-hilary-duff-2027', date: '2027-11-12', time: '7:30pm', name: 'Hilary Duff — The Lucky Me Tour', where: 'Fiserv Forum', color: 'aqua', priority: 2,
      href: 'https://www.fiservforum.com/events/detail/hilary-duff', cta: 'Tickets' }
  ]
};
