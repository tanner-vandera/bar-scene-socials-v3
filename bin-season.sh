#!/bin/sh
# Move the WHOLE site to another Shamrock season in one go:
#   ./bin-season.sh onsale      (onsale | selling | dayof | recap)
# Sets <html data-season> on every page and SEASON in bin-seo.py, then
# regenerates the search/share text and bumps the cache token. It changes
# files only; nothing is published until the change is merged to main.
cd "$(dirname "$0")" || exit 1
case "$1" in onsale|selling|dayof|recap) ;; *) echo "usage: ./bin-season.sh onsale|selling|dayof|recap"; exit 1;; esac
sed -i '' -E "s/(<html lang=\"en\" data-season=\")[a-z]+/\1$1/" *.html 12barsofchristmas/*.html
sed -i '' -E "s/^SEASON = '[a-z]+'/SEASON = '$1'/" bin-seo.py
./bin-bump.sh && /usr/bin/python3 bin-seo.py && echo "season -> $1"
