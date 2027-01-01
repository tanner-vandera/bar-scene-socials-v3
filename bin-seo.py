import io, json, re

# The apex 308-redirects to www — www IS the canonical host on Vercel.
# Pointing canonical/og:url/sitemap at the apex made every one of them
# name a URL that immediately redirects, which is exactly what a
# canonical is supposed to prevent. If the Vercel primary domain is ever
# flipped to the apex, change this ONE line and re-run.
SITE = 'https://www.barscenesocials.com'
# Cache-bust token for assets replaced UNDER THEIR EXISTING NAME. Kept in
# step with the stylesheets by bin-bump.sh, which rewrites every ?v= in the
# HTML; the value here only matters when this script regenerates the block.
ASSET_V = '1798832557'
TIX  = 'https://www.ticketsignup.io/TicketEvent/HauntedBarHopOnBrady'
IG   = 'https://www.instagram.com/barscenesocials/'

ORG = {"@type":"Organization","@id":SITE+"/#org","name":"Bar Scene Socials",
       "url":SITE+"/","logo":SITE+"/images/bss-logo.svg",
       "email":"barscenesocials@gmail.com","sameAs":[IG],
       "areaServed":{"@type":"City","name":"Milwaukee","addressRegion":"WI"}}

def place(street=None, name=None):
    a={"@type":"PostalAddress","addressLocality":"Milwaukee","addressRegion":"WI","addressCountry":"US"}
    if street: a["streetAddress"]=street; a["postalCode"]="53202"
    return {"@type":"Place","name":name or street or "Milwaukee","address":a}

# ── 12 Bars of Christmas ticket links ──────────────────────────────
# One TicketSignup event PER STREET — decoded from the owners' three QR
# codes on 11/2/26. The same three URLs are on every [data-street] link in
# the HTML (12barsofchristmas, index, tickets); change all four together.
# If any is emptied the Event carries NO offers — see trap 2 in README
# "Search & sharing": a fake InStock offer is worse than none.
XMAS_TIX = {
    'brady': ('Brady Street', 'https://www.ticketsignup.io/TicketEvent/12barsofchristmasBradySt'),
    'water': ('Water Street', 'https://www.ticketsignup.io/TicketEvent/12BarsOfChristmasWaterSt'),
    'mlk':   ('MLK & Third',  'https://www.ticketsignup.io/TicketEvent/12BarsOfChristmasThirdSt'),
}
# GENERAL ADMISSION since 11/16/26, quoted WITH the fee like the Haunted
# prices: TicketSignup shows "$15.63 incl. $1.63 Fee" on all three streets
# ($14.00 base). The "Team of 4" ticket ($52.67 incl. $2.67 fee, $50.00
# base) is shown on the pages but not offered here: one Offer per street
# at the single price keeps Google's "from" price honest.
# No validThrough: GA runs to the event, and TicketSignup gives no end.
# Early bird was $11.00 (incl. $1 fee), validThrough 2026-11-15T23:00-06:00
# — in git history.
XMAS_PRICE = '15.63'
XMAS_UNTIL = ''

def xmas_offers():
    if not all(u for _, u in XMAS_TIX.values()):
        return None
    out = []
    for name, url in XMAS_TIX.values():
        o = {"@type":"Offer","name":"12 Bars of Christmas — "+name,"url":url,
             "price":XMAS_PRICE,"priceCurrency":"USD",
             "availability":"https://schema.org/InStock"}
        if XMAS_UNTIL: o["validThrough"] = XMAS_UNTIL
        out.append(o)
    return out

# ── Shamrock Shuffle 18 ────────────────────────────────────────────
# SEASON is set by ./bin-season.sh, in step with every page's
# <html data-season>. The offers and the "on sale" descriptions appear
# only when it is "onsale" (or "selling"). The same four links are on the
# street cards (index, shamrockshuffle) and on tickets.html.
SEASON = 'onsale'
SHAMROCK_TIX = {
    'brady': ('Brady Street', 'https://www.ticketsignup.io/TicketEvent/ShamrockShuffleBRADYST27'),
    'water': ('Water Street', 'https://www.ticketsignup.io/TicketEvent/ShamrockShuffleWATER27'),
    'third': ('3rd St. / MLK Dr.', 'https://www.ticketsignup.io/TicketEvent/ShamrockShuffleTHIRDST27'),
    'walkers': ("Walker's Point", 'https://www.ticketsignup.io/TicketEvent/ShamrockShuffleWALKERS27'),
}
# Early bird, BEFORE fees (owners, 1/1/27), 1/3–1/31/27 (owners, 12/23/26).
SHAMROCK_EARLY = '19.50'
SHAMROCK_EARLY_UNTIL = '2027-01-31T23:59:59-06:00'
SHAMROCK_WHEN = {'onsale': "Early bird $19.50 through January.",
                 'selling': "Tickets on sale now."}.get(SEASON, "Saturday 3/6/27.")

# What the titles, summaries and share cards say while tickets sell. Google
# and a texted link are often read instead of the page, so they say it first.
ON_SALE = SEASON in ('onsale', 'selling')
NEXT_UP = (" Next up: Shamrock Shuffle 3/6/27, tickets on sale now." if ON_SALE
           else " Join us next year.")
# Pages with no event of their own share the Shamrock card while it sells;
# default.jpg is a Halloween frame.
GENERAL_CARD = 'shamrockshuffle' if ON_SALE else 'default'

def shamrock_offers():
    # The regular price is not confirmed, so "selling" quotes none.
    if SEASON != 'onsale': return None
    return [{"@type":"Offer","name":"Shamrock Shuffle — "+name,"url":url,
             "price":SHAMROCK_EARLY,"priceCurrency":"USD",
             "availability":"https://schema.org/InStock",
             "validThrough":SHAMROCK_EARLY_UNTIL} for name, url in SHAMROCK_TIX.values()]

def event(name,slug,start,end,loc,desc,offers=None,status="EventScheduled"):
    e={"@context":"https://schema.org","@type":"Event","name":name,
       "startDate":start,
       "eventStatus":"https://schema.org/"+status,
       "eventAttendanceMode":"https://schema.org/OfflineEventAttendanceMode",
       "location":loc,"description":desc,
       # versioned like og:image above — Google caches the image it pulls
       # for a rich result against this URL too, and three of these
       # renders changed on 2026-09-20 without changing filename
       "image":[SITE+"/images/og/"+slug+".jpg?v="+ASSET_V],
       "url":SITE+"/"+slug,
       # inlined, NOT {"@id": .../#org} — that node only exists on the
       # homepage, and a crawler parsing this page alone cannot resolve a
       # cross-document @id reference.
       "organizer":{"@type":"Organization","name":"Bar Scene Socials",
                    "url":SITE+"/","sameAs":[IG]},
       "isAccessibleForFree":False,
       "typicalAgeRange":"21-"}
    if end: e["endDate"]=end
    if offers: e["offers"]=offers
    return e

HAUNTED_DESC = ("Milwaukee's only Halloween bar crawl on Brady Street. Fourteen bars, free cover at all "
                "of them, drink and food specials, costume prizes and daytime DJs. 21+.")

PAGES = {
 'index.html': dict(
   # The share card follows the headline event: 12 Bars from 11/2/26,
   # Shamrock Shuffle from 12/18/26 (the homepage now leads with it).
   # default.jpg is a Halloween frame — don't fall back to it mid-season.
   url='/', slug='shamrockshuffle',
   title="Bar Scene Socials — Milwaukee's Most Anticipated Bar Crawls",
   # Leads with the headline event, and with "on sale" while it is.
   desc=(("Shamrock Shuffle tickets are on sale now. " if ON_SALE else "Milwaukee's bar crawls. ")+
         "Wisconsin's biggest St. Patrick's Day bar crawl, 3/6/27 in Milwaukee. "+SHAMROCK_WHEN+" 21+."),
   ogtype='website',
   ld=[{"@context":"https://schema.org","@graph":[
        ORG,
        {"@type":"WebSite","@id":SITE+"/#site","url":SITE+"/","name":"Bar Scene Socials",
         "publisher":{"@id":SITE+"/#org"},"inLanguage":"en-US"}]}]),

 'hauntedbarhop.html': dict(
   url='/hauntedbarhop', slug='hauntedbarhop',
   title="Haunted Bar Hop 2026 — Milwaukee Halloween Bar Crawl",
   # Past tense since 11/2/26: the 2026 crawl has happened, and a snippet
   # that reads as a live sale sends people to a page with no tickets.
   desc=("Milwaukee's Halloween bar crawl on Brady Street. Fourteen bars, costume prizes. "
         "2026 was a wrap."+NEXT_UP+" 21+."),
   ogtype='article',
   ld=[event("Haunted Bar Hop on Brady","hauntedbarhop",
        # 10/31/2026 is still CDT — US DST ends Sun 11/01/2026
        "2026-10-31T15:00:00-05:00","2026-10-31T20:00:00-05:00",
        # No offers since 11/2/26: the crawl has happened and the page no
        # longer sells tickets. The 2026 AggregateOffer ($13.98–$16.65,
        # quoted with fees, validThrough 10/31 11:59am CDT) is in git
        # history for next year.
        place("Brady Street"), HAUNTED_DESC)]),

 '12barsofchristmas.html': dict(
   url='/12barsofchristmas', slug='12barsofchristmas',
   # "Ugly sweater bar crawl" is what people actually search for in
   # December; "12 Bars of Christmas" alone is a phrase many cities share,
   # so Milwaukee goes in the title, not just the description.
   title="12 Bars of Christmas 2026 — Milwaukee Ugly Sweater Bar Crawl",
   # Past tense since 12/16/26, the way Haunted's went on 11/2/26: the
   # 2026 crawl has happened, and a snippet that reads as a live sale
   # sends people to a page with no tickets.
   # Kept under ~155 characters, where Google cuts a snippet off.
   desc=("Milwaukee's ugly sweater bar crawl on Brady, Water and MLK & Third. "
         "2026 was a wrap."+NEXT_UP+" 21+."),
   ogtype='article',
   # 12pm start confirmed by TicketSignup (11/2). PLACEHOLDER: the 5pm
   # finish is last year's, shown on the page too until the owners confirm
   # this year's. 12/12/26 is CST, -06:00.
   # One Place for the whole crawl, named for the three streets: Google's
   # event results take a single location, and three separate Events for
   # one ticketed night would read as three events.
   ld=[event("12 Bars of Christmas 2026","12barsofchristmas",
        "2026-12-12T12:00:00-06:00","2026-12-12T17:00:00-06:00",
        place(name="Brady Street, Water Street and MLK Drive / Third Street, Milwaukee"),
        "The thirteenth annual 12 Bars of Christmas, Milwaukee's ugly sweater bar crawl. "
        "Choose from three streets — Brady, Water or MLK & Third. Every ticket includes a "
        "holiday drinking mug, a passport lanyard with food and drink specials, no cover, and a "
        "donation to Toys for Tots, which this crawl has raised over $22,000 for since 2013. 21+.",
        # No offers since 12/16/26: the crawl has happened and no page sells
        # tickets any more (trap 2 in README "Search & sharing": a fake
        # InStock offer is worse than none). XMAS_TIX, XMAS_PRICE and
        # xmas_offers() above stay for next December — put
        # offers=xmas_offers() back when the street links are live again.
        )]),

 'shamrockshuffle.html': dict(
   url='/shamrockshuffle', slug='shamrockshuffle',
   title=("Shamrock Shuffle Milwaukee 2027 — Tickets On Sale Now" if ON_SALE
          else "Shamrock Shuffle 2027 — Milwaukee St. Patrick's Bar Crawl"),
   desc=(("Tickets on sale now for " if ON_SALE else "")+"Wisconsin's biggest St. Patrick's Day party: 18th annual, "
         "3/6/27, noon–6pm, four streets. "+SHAMROCK_WHEN+" 21+."),
   ogtype='article',
   # Noon–6pm (the page's date line). 3/6/27 is still CST, -06:00 — US
   # DST starts 3/14/27. Offers only once SEASON is "onsale" (trap 2
   # in README "Search & sharing": a fake InStock offer is worse than none).
   ld=[event("Shamrock Shuffle #18","shamrockshuffle",
        "2027-03-06T12:00:00-06:00","2027-03-06T18:00:00-06:00",
        place(name="Brady Street, Water Street, 3rd St. / MLK Dr. and Walker's Point, Milwaukee"),
        "The 18th annual Shamrock Shuffle, the biggest St. Patrick's Day party in Wisconsin. "
        "Pick one of four streets — Brady, Water, 3rd St. / MLK Dr. or Walker's Point. Every "
        "ticket includes a t-shirt, a Jameson passport lanyard with food and drink specials, no "
        "cover at participating bars, and a donation to local Milwaukee charities, which the "
        "Shuffle has raised over $133,000 for since 2010. 21+.", shamrock_offers())]),

 'tickets.html': dict(
   # Leads with Shamrock since 12/23/26, like the page itself. Was the
   # 12 Bars share card and "Nothing on sale right now".
   url='/tickets', slug='shamrockshuffle',
   title="Shamrock Shuffle Tickets — Bar Scene Socials, Milwaukee",
   desc=("Shamrock Shuffle tickets are on sale now. Saturday 3/6/27, four Milwaukee streets. "
         "Early bird $19.50 plus fees, through January 31. 21+."),
   ogtype='website', ld=[]),

 'happeningnow.html': dict(
   url='/happeningnow', slug=GENERAL_CARD,
   title="Happening Now — Milwaukee Events Calendar",
   desc=("A very short answer to “is anything on in Milwaukee?” — what is worth leaving "
         "the house for this month, picked by the people who run the bar crawls."),
   ogtype='website', ld=[]),

 'featured.html': dict(
   url='/featured', slug=GENERAL_CARD,
   title="Featured Bars — Brady Street & Milwaukee",
   desc=("The Milwaukee bars worth your night, chosen by the people who run the crawls — Brady "
         "Street regulars and the ones we send everyone to."),
   ogtype='website', ld=[]),

 'about.html': dict(
   url='/about', slug=GENERAL_CARD,
   title="About — Bar Scene Socials, Milwaukee Bar Crawls",
   # Events in the page's own season order (next, then just wrapped).
   desc=("We host Milwaukee’s most anticipated bar crawl traditions: the Shamrock Shuffle, "
         "12 Bars of Christmas and the Haunted Bar Hop."+(" Shamrock tickets on sale now." if ON_SALE else "")),
   ogtype='website', ld=[]),

 'contact.html': dict(
   url='/contact', slug=GENERAL_CARD,
   title="Contact — Bar Scene Socials, Milwaukee",
   desc=("Get in touch with Bar Scene Socials about the Milwaukee bar crawls — crawler questions, "
         "bars and sponsors who want in, or press."),
   ogtype='website', ld=[]),
}

# ── injector ────────────────────────────────────────────────────────
MARK_OPEN  = '<!-- SEO:begin — generated, see README "Search & sharing" -->'
MARK_CLOSE = '<!-- SEO:end -->'

def esc(t):
    return (t.replace('&','&amp;').replace('<','&lt;').replace('>','&gt;').replace('"','&quot;'))

def block(cfg):
    u   = SITE + cfg['url']
    # The og/ renders are cached by the SCRAPERS, not just by browsers:
    # Facebook, iMessage and X keep a preview against the image URL and do
    # not re-fetch it on their own. Three of these were re-rendered on
    # 2026-09-20 (new accent orange; the Shamrock lockup had Shuffle and
    # 18 the wrong way round) and the filenames did not change, so the
    # URL has to. Same rule as images/README.md states for in-place swaps.
    img = SITE + '/images/og/' + cfg['slug'] + '.jpg' + '?v=' + ASSET_V
    L = [MARK_OPEN,
      '<link rel="canonical" href="%s">' % u,
      # Search engines do not read SVG icons. Google Search only takes raster
      # formats, so with the SVG alone it fell back to apple-touch-icon.png;
      # Bing found nothing at all and showed its grey globe. favicon.ico is
      # the raster copy for them. sizes="32x32" (not "any") keeps browsers
      # that understand SVG on the sharper SVG below. No ?v= — Google wants a
      # stable favicon URL, and Bing probes the bare /favicon.ico path anyway.
      '<link rel="icon" href="/favicon.ico" sizes="32x32">',
      # The mark changed from orange to white on 2026-09-20 under the SAME
      # filename, and favicon.svg is served max-age=604800 — a whole week of
      # the old icon for anyone who had already loaded the site. A ?v= is the
      # only thing that moves them onto the new one. bin-bump.sh rewrites
      # every ?v= in the HTML, so this stays in step with the stylesheets.
      '<link rel="icon" href="/favicon.svg?v=%s" type="image/svg+xml">' % ASSET_V,
      '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
      '<meta name="theme-color" content="#111110">',
      '<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">',
      '<meta property="og:site_name" content="Bar Scene Socials">',
      '<meta property="og:type" content="%s">' % cfg['ogtype'],
      '<meta property="og:locale" content="en_US">',
      '<meta property="og:url" content="%s">' % u,
      '<meta property="og:title" content="%s">' % esc(cfg['title']),
      '<meta property="og:description" content="%s">' % esc(cfg['desc']),
      '<meta property="og:image" content="%s">' % img,
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
      '<meta property="og:image:alt" content="%s">' % esc(cfg['title']),
      '<meta name="twitter:card" content="summary_large_image">',
      '<meta name="twitter:title" content="%s">' % esc(cfg['title']),
      '<meta name="twitter:description" content="%s">' % esc(cfg['desc']),
      '<meta name="twitter:image" content="%s">' % img,
      '<meta name="geo.region" content="US-WI">',
      '<meta name="geo.placename" content="Milwaukee">',
    ]
    for ld in cfg['ld']:
        L.append('<script type="application/ld+json">%s</script>'
                 % json.dumps(ld, ensure_ascii=False, separators=(',',':')))
    L.append(MARK_CLOSE)
    return '\n'.join(L)

if __name__ == '__main__':
    for f, cfg in PAGES.items():
        s = io.open(f, encoding='utf-8').read()
        # title + description are rewritten in place, not duplicated
        s = re.sub(r'<title>.*?</title>', '<title>%s</title>' % esc(cfg['title']), s, flags=re.S)
        s = re.sub(r'<meta name="description" content=".*?">',
                   '<meta name="description" content="%s">' % esc(cfg['desc']), s, flags=re.S)
        # replace an existing generated block, or insert before the stylesheets
        if MARK_OPEN in s:
            s = re.sub(re.escape(MARK_OPEN) + r'.*?' + re.escape(MARK_CLOSE), block(cfg), s, flags=re.S)
        else:
            anchor = '<link rel="stylesheet" href="css/fonts.css'
            i = s.index(anchor)
            s = s[:i] + block(cfg) + '\n' + s[i:]
        io.open(f, 'w', encoding='utf-8').write(s)
        print('%-24s title/desc + %d meta + %d json-ld' % (f, 22, len(cfg['ld'])))
