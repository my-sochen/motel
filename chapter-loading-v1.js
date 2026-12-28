/* Chapter cards: keep the card image hidden behind a loading screen until it has loaded.
   DEMO ONLY: this copy also holds the loading screen on screen for DEMO_MIN_MS the first time a
   card image is revealed in a page session, so the state is actually visible on a fast
   connection. Never ship this file to the beta. */
var DEMO_MIN_MS = 1400;
(function () {
  'use strict';
  var STYLE_ID = 'chapter-loading-style';
  var CSS = [
    '.chapter-card.card-loading img{visibility:hidden}',
    '.chapter-loading{position:absolute;inset:0;z-index:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;pointer-events:none;',
    'background:radial-gradient(125% 125% at 50% 38%,#241d19 0%,#171211 62%,#120e0d 100%);color:#c9b7ab;}',
    '.chapter-loading-spinner{display:block;flex:0 0 auto;box-sizing:border-box;width:26px;height:26px;border-radius:50%;border:2.5px solid rgba(201,183,171,.32);border-top-color:#e8bda6;border-right-color:#e8bda6;animation:chapter-loading-spin 1s linear infinite}',
    '.chapter-loading-text{display:block;font-size:.78rem;letter-spacing:.02em;line-height:1}',
    '@keyframes chapter-loading-spin{to{transform:rotate(360deg)}}',
    '.chapter-card.card-loaded img{animation:chapter-img-in .28s ease both}',
    '@keyframes chapter-img-in{from{opacity:0}to{opacity:1}}',
    '@media (prefers-reduced-motion: reduce){.chapter-card.card-loaded img{animation:none}}',
    '@media (prefers-reduced-motion: reduce){.chapter-loading-spinner{animation:none;border-top-color:rgba(201,183,171,.45)}}'
  ].join('');

  function addStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = STYLE_ID;
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  function clear(card, img, ok) {
    card.classList.remove('card-loading');
    card.removeAttribute('aria-busy');
    var ov = card.querySelector('.chapter-loading');
    if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
    if (ok) { img.style.visibility = ''; card.classList.add('card-loaded'); }
  }

  var revealed = {};

  function watch(tile) {
    if (!tile || tile.dataset.cardLoad) return;
    var card = tile.querySelector('.chapter-card');
    if (!card) return;
    var img = card.querySelector('img');
    if (!img) return;
    tile.dataset.cardLoad = 'watching';

    var key = img.getAttribute('src') || '';
    var settled = false;
    var started = 0;

    function finish(ok) {
      if (settled) return;
      settled = true;
      tile.dataset.cardLoad = ok ? 'done' : 'failed';
      if (ok) revealed[key] = true;
      clear(card, img, ok);
    }
    function reveal(ok) {
      var wait = Math.max(0, DEMO_MIN_MS - (Date.now() - started));
      if (wait > 0) window.setTimeout(function () { finish(ok); }, wait);
      else finish(ok);
    }

    if (revealed[key] && img.complete && img.naturalWidth > 0) { finish(true); return; }

    started = Date.now();
    img.addEventListener('load', function () { reveal(true); });
    img.addEventListener('error', function () { reveal(false); });

    card.classList.add('card-loading');
    card.setAttribute('aria-busy', 'true');
    if (!card.querySelector('.chapter-loading')) {
      var ov = document.createElement('div');
      ov.className = 'chapter-loading';
      ov.setAttribute('aria-hidden', 'true');
      var sp = document.createElement('span');
      sp.className = 'chapter-loading-spinner';
      var tx = document.createElement('span');
      tx.className = 'chapter-loading-text';
      tx.textContent = 'טוען…';
      ov.appendChild(sp);
      ov.appendChild(tx);
      card.insertBefore(ov, card.firstChild);
    }

    if (img.complete) {
      if (img.naturalWidth > 0) reveal(true);
      else reveal(false);
    }
    window.setTimeout(function () { finish(img.naturalWidth > 0); }, 30000);
  }

  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    var tiles = root.querySelectorAll('.chapter-tile');
    for (var i = 0; i < tiles.length; i++) watch(tiles[i]);
  }

  function start() {
    addStyle();
    scan(document);
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var added = muts[i].addedNodes;
        if (!added) continue;
        for (var j = 0; j < added.length; j++) {
          var n = added[j];
          if (n.nodeType !== 1) continue;
          if (n.classList && n.classList.contains('chapter-tile')) watch(n);
          else scan(n);
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
