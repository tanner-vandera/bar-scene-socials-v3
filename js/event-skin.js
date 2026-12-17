/* ============================================================
   EVENT SKINS — behaviour (pairs with css/event-skin.css)
   Loaded only by pages that wear a skin, after js/bss.js. It never
   touches the house's header, footer, tickets or reveal. Three small
   jobs, nothing else:

   1. SEASONS. The page's own <html data-season> is the live value (see
      css/event-skin.css, section 5). [data-sold-when="selling dayof"]
      on a district marks it sold in those seasons (.is-sold).
   2. THE REVIEW SWITCHER. A pill bar for flipping seasons, so the
      owners can see every state of the page without a deploy. Shown on
      localhost, or on a deployed page with ?review in the URL — and only
      then does ?season=<name> override the markup, so a shared link can
      never make the live page claim tickets are on sale. Review mode
      also shows the placeholder tags (.sk-ph).
   3. THE SWAY. Splits .sk-wave text into letters for the lockup's one
      signature motion (the CSS animates them). The heading carries the
      real words as an aria-label, so a screen reader never hears it
      letter by letter.

   The page works with this file blocked: the season in the markup
   stands, nothing is marked sold, the word simply stands still.
   ============================================================ */
(function () {
  var SEASONS = ['save', 'onsale', 'selling', 'dayof', 'recap'];
  var LABELS  = { save: 'Save the date', onsale: 'On sale', selling: 'Selling out', dayof: 'Day of', recap: 'Recap' };
  var root = document.documentElement;
  var params = new URLSearchParams(location.search);
  var reviewing = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || params.has('review');

  function apply(season) {
    if (SEASONS.indexOf(season) < 0) return;
    root.setAttribute('data-season', season);
    [].forEach.call(document.querySelectorAll('[data-sold-when]'), function (el) {
      var sold = (' ' + el.getAttribute('data-sold-when') + ' ').indexOf(' ' + season + ' ') > -1;
      el.classList.toggle('is-sold', sold);
    });
    [].forEach.call(document.querySelectorAll('.sk-review button'), function (b) {
      b.setAttribute('aria-pressed', String(b.value === season));
    });
  }

  function switcher() {
    if (!reviewing || !root.hasAttribute('data-season')) return;
    root.classList.add('sk-reviewing');
    var bar = document.createElement('div');
    bar.className = 'sk-review';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'Preview the page in each season');
    bar.innerHTML = '<span>Preview</span>' + SEASONS.map(function (s) {
      return '<button type="button" value="' + s + '">' + LABELS[s] + '</button>';
    }).join('');
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      apply(b.value);
      var p = new URLSearchParams(location.search);
      p.set('season', b.value);
      history.replaceState(null, '', location.pathname + '?' + p.toString() + location.hash);
    });
    document.body.appendChild(bar);
  }

  function wave() {
    [].forEach.call(document.querySelectorAll('.sk-wave'), function (el) {
      if (el.getAttribute('data-split')) return;
      el.setAttribute('data-split', '1');
      el.innerHTML = el.textContent.split('').map(function (ch, i) {
        return '<span style="--i:' + i + '">' + ch.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>';
      }).join('');
    });
  }

  function boot() {
    switcher();
    wave();
    var markup = root.getAttribute('data-season');
    if (markup) apply((reviewing && params.get('season')) || markup);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
