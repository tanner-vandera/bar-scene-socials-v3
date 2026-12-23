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
   3. THE SWAY. Splits .sk-wave text into letters for the lockup's
      sway (the CSS animates them). The heading carries the real words
      as an aria-label, so a screen reader never hears it letter by
      letter.
   4. THE RIBBON'S PUSH. The orange ribbon (.sk-ribbon) runs on its own
      CSS animation; this lets the page's scroll lean on it — faster
      when you scroll down, backwards when you scroll up, then back to
      its own pace. It only runs while the ribbon is on screen, and not
      at all under reduced motion.

   The page works with this file blocked: the season in the markup
   stands, nothing is marked sold, the word simply stands still and the
   ribbon keeps its own pace.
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

  function ribbon() {
    var el = document.querySelector('.sk-ribbon');
    if (!el || !el.getAnimations || !window.IntersectionObserver) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var anims = el.getAnimations({ subtree: true });
    if (!anims.length) return;
    var lastY = window.scrollY, rate = 1, raf = 0, onScreen = false;
    function tick() {
      raf = 0;
      var y = window.scrollY, v = y - lastY;
      lastY = y;
      /* a fast flick is ~40-60px a frame; cap it so the ribbon never
         blurs, and ease toward the target so it never jerks */
      var target = 1 + Math.max(-28, Math.min(48, v)) * 0.11;
      rate += (target - rate) * 0.1;
      if (Math.abs(rate - 1) < 0.004 && v === 0) rate = 1;
      for (var i = 0; i < anims.length; i++) anims[i].playbackRate = rate;
      if (onScreen && (rate !== 1 || v !== 0)) raf = requestAnimationFrame(tick);
    }
    function kick() { if (onScreen && !raf) raf = requestAnimationFrame(tick); }
    new IntersectionObserver(function (entries) {
      onScreen = entries[0].isIntersecting;
      lastY = window.scrollY;
      kick();
    }).observe(el);
    window.addEventListener('scroll', kick, { passive: true });
  }

  function boot() {
    switcher();
    wave();
    ribbon();
    var markup = root.getAttribute('data-season');
    if (markup) apply((reviewing && params.get('season')) || markup);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
