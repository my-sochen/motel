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

// Roots in the item-name bubble's own palette: thin, uneven, twisting lines that
// come out from behind the word and pull back into it. No symmetry, no arrowheads.
const ROOT_PATHS = [
  ['M56 28 C 44 22, 30 19, 16 12 C 10 9, 6 10, 2 6', 1.7],
  ['M58 37 C 46 44, 34 49, 20 56 C 14 59, 10 58, 4 62', 1.45],
  ['M84 26 C 80 18, 74 12, 66 6 C 62 3, 58 3, 53 0', 1.2],
  ['M112 25 C 110 16, 106 10, 100 4 C 97 1, 94 2, 89 0', 1.0],
  ['M140 26 C 144 17, 150 12, 158 6 C 162 3, 166 4, 171 0', 0.85],
  ['M120 39 C 122 47, 126 52, 132 58 C 135 61, 139 60, 143 63', 1.3],
  ['M150 38 C 156 46, 164 50, 172 56 C 176 59, 180 58, 187 62', 0.9],
  ['M186 30 C 192 27, 196 29, 200 24', 1.05],
  ['M188 35 C 194 39, 197 43, 200 48', 0.75],
  ['M100 23 C 104 17, 109 15, 114 10', 0.6],
  ['M131 39 C 129 45, 126 49, 121 53', 0.6],
  ['M170 33 C 176 32, 181 34, 186 31', 0.55],
];function buildRoots() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 200 64');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.cssText = 'position:absolute;z-index:-1;left:10px;top:50%;width:calc(100% - 20px);height:3em;'
    + 'transform:translateY(-50%);overflow:visible;pointer-events:none';
  const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  group.setAttribute('fill', 'none');
  group.setAttribute('stroke', '#cbb9ae');
  group.setAttribute('stroke-linecap', 'round');
  group.setAttribute('stroke-linejoin', 'round');
  const paths = [];
  for (const [d, width] of ROOT_PATHS) {
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    path.setAttribute('stroke-width', String(width));
    path.setAttribute('pathLength', '1');
    path.style.strokeDasharray = '1';
    path.style.strokeDashoffset = '1';
    group.append(path);
    paths.push(path);
  }
  svg.append(group);
  return { svg, paths };
}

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
  label.style.cssText = 'position:fixed;z-index:2147483000;left:0;right:auto;top:10%;display:block;pointer-events:none;'
    + 'color:#e9e0d9;font:700 clamp(15px,3.6vw,19px)/1.2 "Motel Inventory Label",system-ui,sans-serif;'
    + 'letter-spacing:.02em;text-align:left;padding-left:104px;max-width:calc(100% - 20px);'
    + 'text-shadow:0 0 3px #000,0 0 7px #000000a8,0 1px 1px #000';
  const halo = document.createElement('span');
  halo.style.cssText = 'position:absolute;z-index:-1;left:70px;top:50%;transform:translateY(-50%);'
    + 'width:min(58vw,200px);height:2.2em;border-radius:50%;'
    + 'background:radial-gradient(ellipse at center,#000000a8 0%,#00000070 45%,#00000000 76%);filter:blur(4px)';
  const roots = buildRoots();
  label.append(halo, roots.svg);
  label.append(document.createTextNode(text));
  host.append(label);
  shown = label;

  const timing = { duration: 2600, fill: 'both' };
  const growth = [
    { transform: 'translateX(-8px)', opacity: 0, offset: 0 },
    { transform: 'translateX(0)', opacity: 1, offset: .18, easing: 'cubic-bezier(.16,.84,.3,1)' },
    { transform: 'translateX(0)', opacity: 1, offset: .72 },
    { transform: 'translateX(0)', opacity: 0, offset: 1 },
  ];
  const rootGrowth = [
    { strokeDashoffset: 1, opacity: 0, offset: 0 },
    { strokeDashoffset: 0, opacity: .9, offset: .3, easing: 'cubic-bezier(.3,.1,.4,1)' },
    { strokeDashoffset: 0, opacity: .9, offset: .72 },
    { strokeDashoffset: 1, opacity: 0, offset: 1 },
  ];

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (const path of roots.paths) path.style.strokeDashoffset = '0';
    setTimeout(() => { if (shown === label) { label.remove(); shown = null; } }, 2000);
    return;
  }
  const animation = label.animate(growth, timing);
  for (const path of roots.paths) path.animate(rootGrowth, timing);
  animation.finished.then(() => { if (shown === label) { label.remove(); shown = null; } }, () => { if (shown === label) { label.remove(); shown = null; } });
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
