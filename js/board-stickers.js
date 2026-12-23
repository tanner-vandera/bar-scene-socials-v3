/* THE CALENDAR'S STICKERS (12/22/26)
   ---------------------------------------------------------------------
   Original art, drawn here as inline SVG so the lettering can use the
   site's own faces (Jomhuria, Space Grotesk, Yellowtail) — an SVG in an
   <img> cannot reach the page's fonts. FigJam-style die-cut stickers:
   flat colour, a thick white border cut round the shape, and a soft
   shadow (css/board.css, .stk).

   Two kinds of placement, both deliberate:
   · On a DATE — an event in js/board-events.js names one with
     `sticker: 'clover'`. It goes on that day's square and on the
     event's ticket in the day panel.
   · LOOSE — a few fixed stickers stuck on the cork or tucked under the
     edge of the calendar (DECOR in js/board.js). Never over anything
     you need to read or tap.

   To add one: a new key here, drawn on a 100x100 canvas. `cut` is the
   silhouette the white border follows; `art` is drawn over it. */
(function () {
  var INK = '#141412';
  var D = "font-family:'Jomhuria','Arial Narrow',sans-serif";
  var G = "font-family:'Space Grotesk',system-ui,sans-serif;font-weight:700";
  var Y = "font-family:'Yellowtail',cursive";

  function heart(cx, cy, s) {
    return 'M' + cx + ' ' + (cy + 30 * s) +
      'C' + (cx - 40 * s) + ' ' + (cy + 4 * s) + ',' + (cx - 30 * s) + ' ' + (cy - 30 * s) + ',' + cx + ' ' + (cy - 14 * s) +
      'C' + (cx + 30 * s) + ' ' + (cy - 30 * s) + ',' + (cx + 40 * s) + ' ' + (cy + 4 * s) + ',' + cx + ' ' + (cy + 30 * s) + 'Z';
  }
  function star(cx, cy, n, ro, ri, rot) {
    var p = [];
    for (var i = 0; i < n * 2; i++) {
      var a = (rot || -90) * Math.PI / 180 + i * Math.PI / n, r = i % 2 ? ri : ro;
      p.push((cx + Math.cos(a) * r).toFixed(1) + ' ' + (cy + Math.sin(a) * r).toFixed(1));
    }
    return 'M' + p.join('L') + 'Z';
  }
  /* a ticket with a notch out of each side */
  var TICKET = 'M14 26h72a6 6 0 0 1 6 6v10a8 8 0 0 0 0 16v10a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6V58a8 8 0 0 0 0-16V32a6 6 0 0 1 6-6Z';
  var LEAF = 'M50 50C33 40 27 18 39 12c6-3 10 1 11 6 1-5 5-9 11-6 12 6 6 28-11 38Z';
  var CLOVER = '<g>' + [0, 120, 240].map(function (r) { return '<path d="' + LEAF + '" transform="rotate(' + r + ' 50 50)"/>'; }).join('') + '</g>';
  var gloss = function (d) { return '<path d="' + d + '" fill="#fff" opacity=".28"/>'; };

  var S = {
    clover: {
      cut: CLOVER + '<path d="M50 52c2 14 6 26 16 36" fill="none" stroke-width="19"/>',
      art: '<g fill="#3FAE52">' + CLOVER + '</g>' +
           '<path d="M50 52c2 14 6 26 16 36" fill="none" stroke="#2C8A3E" stroke-width="7" stroke-linecap="round"/>' +
           '<g fill="none" stroke="#2C8A3E" stroke-width="2" stroke-linecap="round" opacity=".7"><path d="M50 48 44 26M50 50l20 12M50 50 30 62"/></g>' +
           gloss('M38 16c4-2 7 0 8 4-4-1-7 0-9 3-1-3-1-5 1-7Z')
    },
    drop: {
      cut: '<path d="' + TICKET + '"/>',
      art: '<path d="' + TICKET + '" fill="#FF7A33"/>' +
           '<path d="M30 30v40" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="3 3" opacity=".5"/>' +
           '<text x="19" y="54" style="' + G + ';font-size:9px;letter-spacing:.06em" fill="' + INK + '" transform="rotate(-90 19 50)" text-anchor="middle">TIX</text>' +
           '<text x="60" y="66" style="' + D + ';font-size:50px" fill="' + INK + '" text-anchor="middle">DROP!</text>'
    },
    nye: {
      cut: '<path d="' + star(50, 50, 12, 46, 36) + '"/>',
      art: '<path d="' + star(50, 50, 12, 46, 36) + '" fill="#FFD43B"/>' +
           '<text x="50" y="62" style="' + D + ';font-size:52px" fill="' + INK + '" text-anchor="middle">NYE</text>' +
           '<text x="50" y="74" style="' + G + ';font-size:8.5px;letter-spacing:.14em" fill="' + INK + '" text-anchor="middle">2027</text>'
    },
    heart: {
      cut: '<path d="' + heart(50, 50, 1.25) + '"/>',
      art: '<path d="' + heart(50, 50, 1.25) + '" fill="#FF5C8A"/>' +
           gloss('M24 34c2-8 10-12 16-9-7 1-11 5-13 12-2 0-3-1-3-3Z') +
           '<text x="51" y="62" style="' + Y + ';font-size:30px" fill="#fff" text-anchor="middle">xo</text>'
    },
    hoops: {
      cut: '<circle cx="50" cy="50" r="42"/>',
      art: '<circle cx="50" cy="50" r="42" fill="#F08A2C"/>' +
           '<g fill="none" stroke="#3A1E0A" stroke-width="3" stroke-linecap="round">' +
             '<path d="M50 8v84M8 50h84"/><path d="M22 20c12 10 14 50 0 60"/><path d="M78 20c-12 10-14 50 0 60"/></g>' +
           gloss('M24 26c8-10 20-14 30-13-10 3-20 9-26 18-3-1-4-3-4-5Z')
    },
    pint: {
      cut: '<path d="M22 22h46v56a8 8 0 0 1-8 8H30a8 8 0 0 1-8-8Z"/><path d="M68 34h8a10 10 0 0 1 10 10v12a10 10 0 0 1-10 10h-8" fill="none" stroke-width="20"/><circle cx="30" cy="22" r="11"/><circle cx="46" cy="18" r="12"/><circle cx="61" cy="22" r="10"/>',
      art: '<path d="M68 34h8a10 10 0 0 1 10 10v12a10 10 0 0 1-10 10h-8" fill="none" stroke="#D9EEF0" stroke-width="7"/>' +
           '<path d="M22 26h46v52a8 8 0 0 1-8 8H30a8 8 0 0 1-8-8Z" fill="#7DC243"/>' +
           '<path d="M22 26h46v6H22Z" fill="#5FA82E"/>' +
           '<g fill="#F4FFE9" stroke="#E2EED6" stroke-width="1"><circle cx="30" cy="24" r="9"/><circle cx="46" cy="20" r="10"/><circle cx="60" cy="24" r="8.5"/><rect x="22" y="22" width="46" height="9" rx="4" stroke="none"/></g>' +
           '<g fill="#fff" opacity=".55"><circle cx="34" cy="60" r="2.4"/><circle cx="42" cy="70" r="1.8"/><circle cx="55" cy="52" r="2"/><circle cx="50" cy="76" r="1.5"/></g>' +
           gloss('M28 36h5v40h-1a4 4 0 0 1-4-4Z')
    },
    sun: {
      cut: '<path d="' + star(50, 50, 14, 47, 33, -90) + '"/>',
      art: '<path d="' + star(50, 50, 14, 47, 33, -90) + '" fill="#FFB020"/>' +
           '<circle cx="50" cy="50" r="31" fill="#FFD43B"/>' +
           '<text x="50" y="58" style="' + D + ';font-size:36px" fill="#8A3B00" text-anchor="middle">BREAK!</text>'
    },
    bolt: {
      cut: '<path d="M58 6 20 56h26l-8 38 42-54H54Z"/>',
      art: '<path d="M58 6 20 56h26l-8 38 42-54H54Z" fill="#FFE14D" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
           gloss('M54 14 30 50h8Z')
    },
    star: {
      cut: '<path d="' + star(50, 52, 5, 46, 20) + '"/>',
      art: '<path d="' + star(50, 52, 5, 46, 20) + '" fill="#FFD43B"/>' +
           '<g fill="' + INK + '"><ellipse cx="42" cy="52" rx="3" ry="4.4"/><ellipse cx="58" cy="52" rx="3" ry="4.4"/></g>' +
           '<path d="M43 62q7 6 14 0" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>'
    },
    vinyl: {
      cut: '<circle cx="50" cy="50" r="43"/>',
      art: '<circle cx="50" cy="50" r="43" fill="' + INK + '"/>' +
           '<g fill="none" stroke="#3A3A36" stroke-width="1.2"><circle cx="50" cy="50" r="36"/><circle cx="50" cy="50" r="30"/><circle cx="50" cy="50" r="24"/></g>' +
           '<path d="M22 30a36 36 0 0 1 22-15" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".35"/>' +
           '<circle cx="50" cy="50" r="15" fill="#A63BEA"/><circle cx="50" cy="50" r="2.6" fill="#F4EFE6"/>'
    },
    smiley: {
      cut: '<circle cx="50" cy="50" r="42"/>',
      art: '<circle cx="50" cy="50" r="42" fill="#FFD43B"/>' +
           '<g fill="' + INK + '"><ellipse cx="37" cy="42" rx="4.6" ry="7"/><ellipse cx="63" cy="42" rx="4.6" ry="7"/></g>' +
           '<path d="M28 58q22 22 44 0" fill="none" stroke="' + INK + '" stroke-width="4.5" stroke-linecap="round"/>' +
           gloss('M22 36c4-12 14-20 26-22-10 5-18 13-22 24-2 0-4-1-4-2Z')
    },
    twentyone: {
      cut: '<circle cx="50" cy="50" r="40"/>',
      art: '<circle cx="50" cy="50" r="40" fill="#E8452C"/>' +
           '<circle cx="50" cy="50" r="34" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="2.5 3.5" opacity=".7"/>' +
           '<text x="50" y="68" style="' + D + ';font-size:64px" fill="#fff" text-anchor="middle">21+</text>'
    },
    mke: {
      cut: '<rect x="8" y="24" width="84" height="52" rx="12"/>',
      art: '<rect x="8" y="24" width="84" height="52" rx="12" fill="#2F6FE4"/>' +
           '<text x="50" y="68" style="' + D + ';font-size:64px;letter-spacing:.02em" fill="#fff" text-anchor="middle">MKE</text>' +
           '<path d="' + heart(84, 30, .32) + '" fill="#FF5C8A" stroke="#fff" stroke-width="2.4"/>'
    },
    snowflake: (function () {
      var arm = 'M50 50V10M50 22l-9-8M50 22l9-8M50 34l-8-7M50 34l8-7';
      var arms = [0, 60, 120, 180, 240, 300].map(function (r) { return '<path d="' + arm + '" transform="rotate(' + r + ' 50 50)"/>'; }).join('');
      return {
        cut: '<g fill="none" stroke-width="21">' + arms + '</g><circle cx="50" cy="50" r="12"/>',
        art: '<g fill="none" stroke="#5BB8F5" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">' + arms + '</g>' +
             '<circle cx="50" cy="50" r="8" fill="#5BB8F5"/><circle cx="50" cy="50" r="3" fill="#E6F5FF"/>'
      };
    })(),
    logo: {
      cut: '<circle cx="50" cy="50" r="44"/>',
      art: '<circle cx="50" cy="50" r="44" fill="' + INK + '"/>' +
           '<image href="/images/bss-logo.png" x="14" y="38.3" width="72" height="23.4"/>' +
           '<text x="50" y="76" style="' + G + ';font-size:7px;letter-spacing:.24em" fill="#FF9152" text-anchor="middle">EST. 2010</text>'
    }
  };

  window.BSS_STICKERS = {
    names: Object.keys(S),
    /* the sticker as markup: <span class="stk"> holding the SVG */
    svg: function (name) {
      var s = S[name]; if (!s) return '';
      return '<svg viewBox="-8 -8 116 116" aria-hidden="true" focusable="false">' +
        '<g class="stk__cut" fill="#fff" stroke="#fff" stroke-width="12" stroke-linejoin="round" stroke-linecap="round">' + s.cut + '</g>' +
        s.art + '</svg>';
    }
  };
})();
