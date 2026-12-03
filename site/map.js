// The Explore map, built from the three files in data/: each island's outline and the light that runs along it, its
// marker, its place in the dock and its card. It is the map part of the HANS app's Explore page
// (assets/explore/explore.js) and nothing else: no wallet, no sign-in, no profile. No task changes this file.
import { places, order } from './data/places.js';
import { regions } from './data/regions.js';
import { cards } from './data/cards.js';

const $ = (selector) => document.querySelector(selector);
const percent = (fraction) => `${Number((fraction * 100).toFixed(2))}%`;
const linkTo = (id) => (cards[id] ? ` href="${cards[id].url}"` : '');

// The islands, in the dock's order. A part whose data is missing is left out: an island with no outline has nothing
// to light, and one with no card shows none.
const ids = order.filter((id) => places[id]);
const outlined = ids.filter((id) => regions[id]);

// The outlines (what the pointer finds) and the traces (the light), in the picture's own units, over the picture.
const world = $('#world');
world.insertAdjacentHTML('beforeend', '<svg class="ex-regions" viewBox="0 0 3840 2160" '
  + 'preserveAspectRatio="xMidYMid slice" aria-hidden="true">'
  + outlined.map((id) => `<a${linkTo(id)} tabindex="-1"><path data-region="${id}" d="${regions[id]}"/></a>`).join('')
  + outlined.map((id) => `<path class="ex-trace" data-trace="${id}" pathLength="100" d="${regions[id]}"/>`).join('')
  + '</svg>');

// The markers, placed by --x and --y (percent of the picture).
for (const id of ids) {
  const place = places[id];
  world.insertAdjacentHTML('beforeend', `<a${linkTo(id)} class="ex-marker${id === 'hub' ? ' ex-marker-hub' : ''}" `
    + `data-island="${id}" style="--x:${percent(place.x)};--y:${percent(place.y)}" aria-expanded="false" `
    + `aria-controls="islandCard"><span class="ex-marker-orb">${place.orb}</span>`
    + `<span class="ex-marker-label">${place.label} <span>↗</span></span></a>`);
}

// The dock: each island's orb and label. An orb that is a character (not markup) is hidden from screen readers.
const dockNav = $('.ex-dock');
dockNav.innerHTML = '<i class="hv-lens" aria-hidden="true"></i>' + ids.map((id) => {
  const { orb, label } = places[id];
  const icon = orb.startsWith('<') ? orb : `<span aria-hidden="true">${orb}</span>`;
  return `<a data-select="${id}"${linkTo(id)}>${icon}${label}</a>`;
}).join('');

const map = $('#map');
const card = $('#islandCard');
const markers = [...document.querySelectorAll('[data-island]')];
const outlines = [...document.querySelectorAll('[data-region]')];
const traces = [...document.querySelectorAll('[data-trace]')];
const dock = [...document.querySelectorAll('[data-select]')];
const lens = dockNav.querySelector('.hv-lens');
let width, height, x = 0, y = 0, selected = null, pinned = false, hideTimer, drag = null, dragged = false;
let initialized = false;
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const dockHeight = () => $('.ex-dock-wrap').getBoundingClientRect().height;

// The dock's lens rests on the link whose card is open (the brand kit's sliding lens, kept small).
function putLens(link = dock.find((l) => l.getAttribute('aria-current') === 'true')) {
  if (!link) { lens.style.opacity = '0'; return; }
  lens.style.left = `${link.offsetLeft}px`;
  lens.style.width = `${link.offsetWidth}px`;
  lens.style.opacity = '1';
}

// The card sits above its marker (below it when there is no room), its tail pointing at the marker.
function placeCard() {
  if (!selected || card.hidden) return;
  const place = places[selected], cw = card.offsetWidth, ch = card.offsetHeight;
  const px = x + place.x * width, py = y + place.y * height;
  const bottom = innerHeight - dockHeight() - 45;
  let left = px - cw / 2, top = py - ch - 65;
  if (top < 95) top = py + 45;
  left = clamp(left, 16, innerWidth - cw - 16);
  top = clamp(top, 92, Math.max(92, bottom - ch));
  card.style.left = `${left}px`;
  card.style.top = `${top}px`;
  card.style.setProperty('--tail', `${clamp(px - left, 30, cw - 30)}px`);
  card.dataset.side = top > py ? 'below' : 'above';
}

function position() {
  x = clamp(x, innerWidth - width, 0);
  y = clamp(y, innerHeight - height, 0);
  world.style.transform = `translate3d(${x}px,${y}px,0)`;
  placeCard();
}

// The picture always covers the window at 16:9; a resize keeps the same point in the middle.
function resize() {
  const centerX = initialized ? (innerWidth / 2 - x) / width : 0.5;
  const centerY = initialized ? (innerHeight / 2 - y) / height : 0.5;
  width = Math.max(innerWidth, (innerHeight * 16) / 9);
  height = (width * 9) / 16;
  world.style.width = `${width}px`;
  world.style.height = `${height}px`;
  x = innerWidth / 2 - centerX * width;
  y = innerHeight / 2 - centerY * height;
  initialized = true;
  position();
  putLens();
}

function hide() {
  clearTimeout(hideTimer);
  selected = null;
  pinned = false;
  card.hidden = true;
  markers.forEach((m) => m.setAttribute('aria-expanded', 'false'));
  outlines.forEach((r) => r.classList.remove('active'));
  traces.forEach((t) => t.classList.remove('active'));
  dock.forEach((l) => l.setAttribute('aria-current', 'false'));
  putLens();
}

function scheduleHide() {
  clearTimeout(hideTimer);
  if (!pinned) hideTimer = setTimeout(() => { if (!card.matches(':hover') && !card.contains(document.activeElement)) hide(); }, 180);
}

// Show an island: light its outline and trace, mark its marker and dock link, and open its card.
function reveal(id, { pin = false, pan = false } = {}) {
  clearTimeout(hideTimer);
  if (dragged || !places[id]) return;
  const place = places[id], info = cards[id];
  const changed = selected !== id;
  selected = id;
  pinned = pin;
  if (pan) {
    x = innerWidth / 2 - place.x * width;
    y = innerHeight * 0.58 - place.y * height;
    position();
  }
  const shown = !card.hidden;
  if (changed && info) {
    card.href = info.url;
    card.innerHTML = `<div class="ex-card-top"><div class="ex-card-art ${id}" aria-hidden="true">${info.art}</div>`
      + `<div><span class="ex-eyebrow">${info.tag}</span><h2>${info.title}</h2></div></div><p>${info.copy}</p>`
      + `<div class="ex-card-link"><span>${info.action}</span><span aria-hidden="true">↗</span></div>`;
    card.setAttribute('aria-label', `${info.action}: ${info.copy}`);
    if (shown) {
      card.classList.remove('ex-swap-in');
      void card.offsetWidth;
      card.classList.add('ex-swap-in');
    }
  }
  card.hidden = !info;
  markers.forEach((m) => m.setAttribute('aria-expanded', String(m.dataset.island === id)));
  outlines.forEach((r) => r.classList.toggle('active', r.dataset.region === id));
  traces.forEach((t) => t.classList.toggle('active', t.dataset.trace === id));
  dock.forEach((l) => l.setAttribute('aria-current', String(l.dataset.select === id)));
  putLens();
  placeCard();
}

// Whether an island's marker is in view (not under the header's band or the dock).
function onScreen(id) {
  const place = places[id], px = x + place.x * width, py = y + place.y * height;
  return px >= 24 && px <= innerWidth - 24 && py >= 92 && py <= innerHeight - dockHeight() - 24;
}

// Markers and outlines: a mouse pointing at one shows its card; keyboard focus pins the card and brings the island
// into view. A click that ends a drag follows no link.
for (const marker of markers) {
  const id = marker.dataset.island;
  marker.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && !drag) reveal(id); });
  marker.addEventListener('pointerleave', scheduleHide);
  marker.addEventListener('focus', () => reveal(id, { pin: true, pan: true }));
  marker.addEventListener('click', (e) => { if (dragged) e.preventDefault(); });
  marker.addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); marker.click(); } });
}
for (const outline of outlines) {
  outline.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && !drag) reveal(outline.dataset.region); });
  outline.addEventListener('pointerleave', scheduleHide);
  outline.closest('a').addEventListener('click', (e) => { if (dragged) e.preventDefault(); });
}

// The dock's links go to their pages. Pointing at one previews its island's card (the map pans only if the island is
// off screen); keyboard focus pins the card and brings the island into view, Escape hides it and Enter follows the
// link. A focus that comes with a press (the pointer is on the link) adds nothing: the page is coming.
for (const link of dock) {
  const id = link.dataset.select;
  link.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && !drag) reveal(id, { pan: !onScreen(id) }); });
  link.addEventListener('pointerleave', scheduleHide);
  link.addEventListener('focus', () => { if (!link.matches(':hover')) reveal(id, { pin: true, pan: true }); });
  link.addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); link.click(); } });
}
card.addEventListener('pointerenter', () => clearTimeout(hideTimer));
card.addEventListener('pointerleave', scheduleHide);
card.addEventListener('focusout', () => { pinned = false; scheduleHide(); });

// Drag to pan: past 6 pixels a press becomes a drag, which hides the card.
map.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  drag = { id: e.pointerId, startX: e.clientX, startY: e.clientY, x, y };
  dragged = false;
});
map.addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.startX, dy = e.clientY - drag.startY;
  if (!dragged && Math.hypot(dx, dy) > 6) {
    dragged = true;
    hide();
    map.classList.add('dragging');
    map.setPointerCapture(e.pointerId);
  }
  if (dragged) {
    x = drag.x + dx;
    y = drag.y + dy;
    position();
  }
});
function endDrag(e) {
  if (!drag) return;
  if (map.hasPointerCapture(e.pointerId)) map.releasePointerCapture(e.pointerId);
  drag = null;
  map.classList.remove('dragging');
  setTimeout(() => { dragged = false; }, 0);
}
map.addEventListener('pointerup', endDrag);
map.addEventListener('pointercancel', endDrag);
map.addEventListener('click', (e) => { if (!e.target.closest('[data-island],[data-region]') && !dragged) hide(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
window.addEventListener('resize', resize);
resize();
if (matchMedia('(pointer:coarse)').matches) $('.ex-hint').textContent = 'Tap to enter · Drag to explore';
