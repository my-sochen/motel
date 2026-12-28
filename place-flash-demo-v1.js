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
  'v:factoryFence': 'הגדר',
  'v:childFence': 'הגדר',
  'v:pit': 'בור',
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

// Ink flourish behind the place name: a real brush artwork with the name
// composed into it. The art is anchored to the left edge of the screen and the
// name sits in the gap between its two strands, so the ink rises over the
// letters without crossing them. One mask sweeps the whole piece right to left,
// so the ink and the name arrive together, in reading order, and leave together.
const INK = { src: './place-flash-ink.png', aspect: 514 / 1200, band: 0.384, left: 6, textLeft: 104, minWidth: 150, margin: 117 };

function buildInk() {
  const img = document.createElement('img');
  img.src = INK.src;
  img.alt = '';
  img.setAttribute('aria-hidden', 'true');
  img.style.cssText = 'position:absolute;z-index:1;left:0;top:0;width:0;height:auto;opacity:.88;'
    + 'pointer-events:none;filter:drop-shadow(0 0 1px #000000b0)';
  return { img };
}

let shown = null;
function flash(text) {
  const host = document.body;
  if (!host) return;
  if (shown) { shown.remove(); shown = null; }
  if (!text) return;

  // The host holds the piece at the same place the old label sat, but with no
  // height of its own: the mask lives on the stage below, whose box is exactly
  // the artwork, so nothing gets clipped away.
  const label = document.createElement('div');
  label.className = 'motel-place-flash';
  label.dir = 'rtl';
  label.setAttribute('role', 'status');
  label.setAttribute('aria-live', 'polite');
  label.style.cssText = 'position:fixed;z-index:2147483000;left:0;right:0;top:10%;height:0;'
    + 'opacity:0;pointer-events:none;color:#efe7df;'
    + 'font:700 clamp(15px,3.6vw,19px)/1.2 "Motel Inventory Label",system-ui,sans-serif;letter-spacing:.02em';

  const stage = document.createElement('div');
  stage.style.cssText = 'position:absolute;left:' + INK.left + 'px;top:0;width:0;height:0;pointer-events:none';
  // Hide the whole stage from the very first paint. Without this the piece is
  // laid out unmasked for one frame before the sweep starts, which reads as the
  // name and ink popping in ahead of the animation.
  const HIDDEN = 'linear-gradient(to right,rgba(0,0,0,0) 0px,#000 0px)';
  stage.style.maskImage = HIDDEN;
  stage.style.webkitMaskImage = HIDDEN;

  const halo = document.createElement('span');
  halo.style.cssText = 'position:absolute;z-index:0;left:0;top:0;transform:translateY(-50%);'
    + 'width:120px;height:2.6em;border-radius:50%;'
    + 'background:radial-gradient(ellipse at center,#000000a8 0%,#00000066 45%,#00000000 78%);filter:blur(6px)';

  const ink = buildInk();
  const word = document.createElement('span');
  word.textContent = text;
  word.style.cssText = 'position:absolute;z-index:2;left:0;top:0;white-space:nowrap;visibility:hidden;'
    + 'text-shadow:0 0 2px #000,0 0 5px #000000c4,0 1px 2px #000';

  stage.append(halo, ink.img, word);
  label.append(stage);
  host.append(label);
  shown = label;

  const finish = () => { if (shown === label) { label.remove(); shown = null; } };
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  requestAnimationFrame(() => {
    const box = word.getBoundingClientRect();
    if (!box.width) { finish(); return; }
    const room = Math.max(0, window.innerWidth - INK.left - 4);
    // The art keeps the proportion of the approved preview: about three times
    // the name's width, never below a floor, never narrower than the name needs
    // and never wider than the screen.
    const want = Math.max(INK.minWidth, Math.round(box.width + INK.margin));
    const width = Math.min(want, room);
    const height = Math.round(width * INK.aspect);
    const wordH = box.height;
    const stageTop = Math.round(wordH / 2 - height * INK.band);

    stage.style.top = stageTop + 'px';
    stage.style.width = width + 'px';
    stage.style.height = height + 'px';
    ink.img.style.width = width + 'px';
    word.style.left = (INK.textLeft - INK.left) + 'px';
    word.style.top = Math.round(wordH / 2 - stageTop - wordH / 2) + 'px';
    halo.style.left = Math.round(INK.textLeft - INK.left - 34) + 'px';
    halo.style.top = Math.round(wordH / 2 - stageTop) + 'px';
    halo.style.width = Math.round(box.width + 68) + 'px';

    const travel = width + 90;
    const start = performance.now();
    const paint = (t) => {
      const k = Math.min(1, Math.max(0, (t - 260) / 1750));
      const eased = 1 - Math.pow(1 - k, 3);
      const front = width + 50 - eased * travel;
      const mask = 'linear-gradient(to right,rgba(0,0,0,0) ' + (front - 14) + 'px,#000 ' + (front + 14) + 'px)';
      stage.style.maskImage = mask;
      stage.style.webkitMaskImage = mask;
      label.style.opacity = t > 2080 ? String(Math.max(0, 1 - (t - 2080) / 480)) : '1';
    };
    // The opening mask goes on first, while the word is still hidden, so the
    // frame that first shows anything already shows it mid-sweep.
    paint(0);
    word.style.visibility = 'visible';

    if (reduce) {
      label.style.opacity = '.9';
      setTimeout(finish, 2000);
      return;
    }
    const tick = () => {
      if (shown !== label) return;
      const t = performance.now() - start;
      paint(t);
      if (t < 2600) requestAnimationFrame(tick); else finish();
    };
    requestAnimationFrame(tick);
  });
}

let last = '';
setInterval(() => {
  if (chapterLoading()) return;
  const place = currentPlace();
  // A frame mid-transition matches no scene; keep the last place rather than
  // clearing it, or the label would vanish the instant it appeared.
  if (!place) return;
  const key = place.key + '|' + place.body;
  if (key === last) return;
  last = key;
  flash(placeLabel(place.key, place.body));
}, 120);
