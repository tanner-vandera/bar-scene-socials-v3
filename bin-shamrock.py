#!/usr/bin/env python3
"""THE SHAMROCK — the one drawing behind every clover on the Shamrock skin
(the "o" in the lockup, the scattered clovers, the list bullets).

css/event-skin.css carries it as --sk-glyph, a data: URI used as a CSS mask.
Edit the drawing HERE, then run:

    /usr/bin/python3 bin-shamrock.py --write

which rewrites that one line in css/event-skin.css. Without --write it just
prints the URI. Then run ./bin-bump.sh as for any css change.

Three heart leaves that stop just short of each other, each with a hairline
crease cut out of it (fill-rule evenodd), a small knot where they meet and a
stem with a slight curl. The leaves are deliberately not quite equal, so the
mark reads drawn rather than stamped."""
import re, sys, urllib.parse, os

LEAF   = ("M0-5C-4-11-24-19-26-35C-27.5-47-18-55-9.5-52.5C-5-51-1.8-47.5 0-43.5"
          "C1.8-47.5 5-51 9.5-52.5C18-55 27.5-47 26-35C24-19 4-11 0-5Z")
CREASE = "M0-10C.9-20 .9-30 0-39C-.9-30-.9-20 0-10Z"
STEM   = ("M-2.8-1C-.6 15 2.4 30 8.6 45.5C10.6 50.4 13.4 54 16.6 55.6C18.7 56.6 19.8 54.5 18.3 52.9"
          "C15.2 49.6 12.9 45.6 11.2 41.2C6.7 29.3 4 15 2.8-1Z")
NODE   = "M-5.6 0a5.6 5.6 0 1 0 11.2 0a5.6 5.6 0 1 0-11.2 0Z"
LEAVES = ("rotate(-3)", "rotate(118) scale(.97)", "rotate(242)")

def svg():
    leaves = "".join("<path transform='%s' d='%s%s' fill-rule='evenodd'/>" % (t, LEAF, CREASE) for t in LEAVES)
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-58 -58 116 116'>%s<path d='%s%s'/></svg>" % (leaves, STEM, NODE)

def uri():
    return "data:image/svg+xml," + urllib.parse.quote(svg(), safe=" =:/'.,-()")

if __name__ == "__main__":
    if "--write" not in sys.argv:
        print(uri()); sys.exit(0)
    css = os.path.join(os.path.dirname(os.path.abspath(__file__)), "css", "event-skin.css")
    s = open(css).read()
    s2, n = re.subn(r'--sk-glyph: url\("[^"]*"\);', lambda m: '--sk-glyph: url("%s");' % uri(), s)
    if n != 1:
        sys.exit("expected exactly one --sk-glyph line in css/event-skin.css, found %d" % n)
    open(css, "w").write(s2)
    print("shamrock -> css/event-skin.css")
