/* ============================================================
   EVENT SKINS — behaviour (pairs with css/event-skin.css)
   Loaded only by pages that wear a skin, after js/bss.js. It never
   touches the house's header, footer, tickets or reveal.

   THE SWAY. Splits .sk-wave text into letters for the lockup's one
   signature motion (the CSS animates them). The heading carries the
   real words as an aria-label, so a screen reader never hears it
   letter by letter.

   The page works with this file blocked: the word simply stands still.
   ============================================================ */
(function () {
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
    wave();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
