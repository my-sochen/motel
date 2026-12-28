// Place names flash for a moment on a scene change, in every chapter.
// Reads the scene markers the chapters already expose and never touches gameplay:
//   #view[data-scene]      the abandoned factory (chapter 3), with data-body for the child state
//   .ms-scene.ms-on        the stairwell (chapter 1)
//   .scene.on              the forest (chapter 2)
const PLACES = {
  'ms:1': 'קומה 1',
  'ms:2': 'קומת כניסה',
  'ms:3': 'חדר גנרטור',
  'sc:interior': 'מבנה',
  'sc:forestShell': 'יער',
  'v:forest': 'יער',
  'v:factory': 'כניסה למפעל',
  'v:factoryUse': 'כניסה למפעל',
  'v:childFactory': 'כניסה למפעל',
  'v:side': 'שביל אחורי',
  'v:factoryFence': 'גדר מתכת',
  'v:childFence': 'גדר מתכת',
  'v:pit': 'בור הרוחות',
  'v:stoneClearing': 'שביל הרוח',
  'v:childCar': 'מעבר לגדר',
  'v:adultCar': 'מעבר לגדר',
  'v:crashInterior': 'פנים הרכב',
  'v:crashRearSeat': 'מושב אחורי',
  'v:crashExterior': 'פריצה במפעל',
  'v:waterworksAdult': 'מפעל המים',
  'v:waterworksChild': 'מפעל המים',
  'v:waterworksMachinery': 'חדר הצינורות',
  'v:waterworksFloodPipeInside': 'חדר מוצף',
  'v:waterworksFloodChamber': 'חדר מוצף',
};
// The child body renders in colour; where the place also exists in black and
// white the colour visit gets נוסטלגי. The rear seat exists only for the child.
const CHILD_ONLY = new Set(['v:crashRearSeat']);

function placeLabel(key, body) {
  const name = PLACES[key];
  if (!name) return '';
  return body === 'child' && !CHILD_ONLY.has(key) ? name + ' נוסטלגי' : name;
}

function findIn(root, selector) {
  if (!root || typeof root.querySelector !== 'function') return null;
  const direct = root.querySelector(selector);
  if (direct) return direct;
  for (const node of root.querySelectorAll('*')) {
    if (node.shadowRoot) {
      const found = findIn(node.shadowRoot, selector);
      if (found) return found;
    }
  }
  return null;
}

function collectRoots(node, roots, depth) {
  if (!node || depth > 6 || typeof node.querySelectorAll !== 'function') return;
  for (const el of node.querySelectorAll('*')) {
    if (el.shadowRoot) { roots.push(el.shadowRoot); collectRoots(el.shadowRoot, roots, depth + 1); }
    if (el.tagName === 'IFRAME') {
      try { if (el.contentDocument) { roots.push(el.contentDocument); collectRoots(el.contentDocument, roots, depth + 1); } } catch { /* cross-origin */ }
    }
  }
}

// A view counts as current only when it is actually on screen; the forest
// chapter keeps its other views in the same tree, hidden.
function onScreen(el) {
  if (!el || typeof el.getBoundingClientRect !== 'function') return false;
  const rect = el.getBoundingClientRect();
  if (rect.width < 2 || rect.height < 2) return false;
  const style = getComputedStyle(el);
  // A view that is laid out but still transparent is not on screen yet: the
  // forest chapter keeps its panorama at zero opacity behind the loading and
  // title cards, so the name must wait until the art is actually showing.
  return style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity) > 0.05;
}

function currentPlace() {
  const roots = [document];
  collectRoots(document, roots, 0);
  for (const root of roots) {
    const view = findIn(root, '#view[data-scene]');
    if (view) return { key: 'v:' + (view.dataset.scene || ''), body: view.dataset.body || '' };
    const stair = findIn(root, '.ms-scene.ms-on[data-scene]');
    if (stair) return { key: 'ms:' + (stair.dataset.scene || ''), body: '' };
    const scene = findIn(root, '.scene.on');
    if (scene && scene.id) return { key: 'sc:' + scene.id, body: '' };
    // The forest chapter (chapter 2) has no scene markers: it swaps whole
    // views instead, so read which of its views is the one on screen.
    const forest = findIn(root, '#forestFrame');
    if (onScreen(forest)) return { key: 'sc:forestShell', body: '' };
    const boards = findIn(root, '#boardsShell');
    if (onScreen(boards)) return { key: 'sc:boardsShell', body: '' };
    const pano = findIn(root, '#pv');
    if (onScreen(pano)) return { key: 'sc:interior', body: '' };
  }
  return null;
}

// While the demo is still fetching a chapter it shows its own card. Nothing
// should flash over that card, so hold the label until the card is gone.
function chapterLoading() {
  const text = document.body && document.body.innerText;
  if (!text) return false;
  return /\u05d8\u05d5\u05e2\u05e0\u05d9\u05dd \u05d0\u05ea \u05d4\u05e4\u05e8\u05e7|\u05d4\u05d8\u05e2\u05d9\u05e0\u05d4 \u05e0\u05de\u05e9\u05db\u05ea|\u05dc\u05d0 \u05d4\u05e6\u05dc\u05d7\u05e0\u05d5 \u05dc\u05d8\u05e2\u05d5\u05df/.test(text);
}

// The label borrows the inventory item label's own typeface, the one the demo
// already loads for item names, so it reads as part of the same language.
try {
  if (typeof FontFace === 'function' && document.fonts) {
    const face = new FontFace('Motel Inventory Label', 'url("./motel-inventory-roots.ttf")');
    document.fonts.add(face);
    face.load().catch(() => {});
  }
} catch { /* the fallback stack still reads fine */ }

// Text-only place name. It enters from the top-left corner over a soft dark
// dimmed patch behind the letters (no border, no frame), holds, and fades out.
const NAME = {
  left: 14,           // the name sits at the left edge
  top: 9,             // percent of the viewport height, same line as before
  padX: 52,           // how far the dimmed patch reaches past the letters
  padY: 24,
  fromX: -26,         // entrance offset, from the top-left
  fromY: -24,
  inMs: 600,
  holdUntil: 2080,
  fadeMs: 480,
  endMs: 2600,
};

let shown = null;
function flash(text) {
  const host = document.body;
  if (!host) return;
  if (shown) { shown.remove(); shown = null; }
  if (!text) return;

  const label = document.createElement('div');
  label.className = 'motel-place-flash';
  label.dir = 'rtl';
  label.setAttribute('role', 'status');
  label.setAttribute('aria-live', 'polite');
  label.style.cssText = 'position:fixed;z-index:2147483000;left:' + NAME.left + 'px;top:' + NAME.top + '%;height:0;'
    + 'pointer-events:none;color:#efe7df;opacity:0;'
    + 'font:700 clamp(15px,3.6vw,19px)/1.2 "Motel Inventory Label",system-ui,sans-serif;letter-spacing:.02em';

  const word = document.createElement('span');
  word.textContent = text;
  word.style.cssText = 'position:relative;z-index:2;display:inline-block;white-space:nowrap;'
    + 'text-shadow:0 0 2px #000,0 1px 3px #000000c4';

  // A soft dimmed patch behind the letters: a wide ellipse that fades to
  // nothing at its edge, so it reads as shadow rather than a plate.
  const dim = document.createElement('span');
  dim.style.cssText = 'position:absolute;z-index:1;pointer-events:none;'
    + 'background:radial-gradient(ellipse at center,rgba(0,0,0,.97) 0%,rgba(0,0,0,.9) 34%,rgba(0,0,0,.62) 58%,rgba(0,0,0,.18) 74%,rgba(0,0,0,0) 88%);'
    + 'filter:blur(8px)';

  label.append(dim, word);
  host.append(label);
  shown = label;

  const finish = () => { if (shown === label) { label.remove(); shown = null; } };
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  requestAnimationFrame(() => {
    const box = word.getBoundingClientRect();
    if (!box.width) { finish(); return; }
    const w = box.width, h = box.height;
    // Keep the patch on screen: it starts just inside the left edge rather than
    // running off it, so the dim reads as a patch around the letters.
    dim.style.left = (4 - NAME.left) + 'px';
    dim.style.top = Math.round(h / 2 - (h + NAME.padY * 2) / 2) + 'px';
    dim.style.width = Math.round(w + NAME.padX * 2) + 'px';
    dim.style.height = Math.round(h + NAME.padY * 2) + 'px';

    const start = performance.now();
    const easeOut = (k) => 1 - Math.pow(1 - k, 3);
    const paint = (t) => {
      const k = Math.min(1, Math.max(0, t / NAME.inMs));
      const e = reduce ? 1 : easeOut(k);
      const x = NAME.fromX * (1 - e);
      const y = NAME.fromY * (1 - e);
      label.style.transform = 'translate(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px)';
      label.style.opacity = String(t > NAME.holdUntil ? Math.max(0, 1 - (t - NAME.holdUntil) / NAME.fadeMs) : Math.min(1, k * 1.6));
    };
    paint(0);
    const tick = () => {
      if (shown !== label) return;
      const t = performance.now() - start;
      paint(t);
      if (t < NAME.endMs) requestAnimationFrame(tick); else finish();
    };
    requestAnimationFrame(tick);
  });
}

let last = '';
setInterval(() => {
  if (chapterLoading()) return;
  const place = currentPlace();
  if (!place) return;
  const key = place.key + '|' + place.body;
  if (key === last) return;
  last = key;
  flash(placeLabel(place.key, place.body));
}, 120);
