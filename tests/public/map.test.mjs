import test from 'node:test';
import assert from 'node:assert/strict';
import { places, order } from '../../site/data/places.js';
import { regions } from '../../site/data/regions.js';
import { ORDER, PLACES, REGIONS } from './originals.mjs';

// SPEC.md section 2. The numbers below are the spec's.
const BOX = { left: 1900, right: 2760, top: 220, bottom: 500 };
const TOWER = [2330, 395];
const REFERENCE_AREA = 83611.5; // the area inside HANS's own tracing of the island, in square units

// M5: the five outlines' form. M, then one or more C with six numbers, then Z; whole numbers, one space apart.
const N = '(?:0|[1-9]\\d*)';
const FORM = new RegExp(`^M(${N}) (${N})((?:C${N}(?: ${N}){5})+)Z$`);

/** The path's start and its curves ([x1, y1, x2, y2, x, y] each), or null when it is not in the form. */
function readPath(d) {
  const m = typeof d === 'string' ? FORM.exec(d) : null;
  if (!m) return null;
  const curves = [...m[3].matchAll(/C(\d+) (\d+) (\d+) (\d+) (\d+) (\d+)/g)].map((c) => c.slice(1).map(Number));
  return { start: [Number(m[1]), Number(m[2])], curves };
}

/** The outline as a polygon: each curve as 16 straight steps (the closing point not repeated). */
function polygon({ start, curves }) {
  const points = [start];
  let [x0, y0] = start;
  for (const [x1, y1, x2, y2, x3, y3] of curves) {
    for (let k = 1; k <= 16; k += 1) {
      const t = k / 16, u = 1 - t;
      const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, e = t * t * t;
      points.push([a * x0 + b * x1 + c * x2 + e * x3, a * y0 + b * y1 + c * y2 + e * y3]);
    }
    [x0, y0] = [x3, y3];
  }
  points.pop();
  return points;
}

function area(points) {
  let twice = 0;
  points.forEach(([x, y], i) => {
    const [nx, ny] = points[(i + 1) % points.length];
    twice += x * ny - nx * y;
  });
  return Math.abs(twice) / 2;
}

/** Whether (x, y) is inside the polygon (a ray to the right crosses its edges an odd number of times). */
function inside(points, x, y) {
  let odd = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i, i += 1) {
    const [xi, yi] = points[i], [xj, yj] = points[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) odd = !odd;
  }
  return odd;
}

const turn = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
const between = (a, b, c) => Math.min(a[0], b[0]) <= c[0] && c[0] <= Math.max(a[0], b[0])
  && Math.min(a[1], b[1]) <= c[1] && c[1] <= Math.max(a[1], b[1]);
/** Whether the segments a-b and c-d meet, touching included. */
function meet(a, b, c, d) {
  const t1 = turn(a, b, c), t2 = turn(a, b, d), t3 = turn(c, d, a), t4 = turn(c, d, b);
  if (t1 !== t2 && t3 !== t4) return true;
  return (t1 === 0 && between(a, b, c)) || (t2 === 0 && between(a, b, d))
    || (t3 === 0 && between(c, d, a)) || (t4 === 0 && between(c, d, b));
}

/** Two edges of the polygon that cross or touch (neighbours excepted), or null. */
function crossing(points) {
  const edges = points.map((p, i) => [p, points[(i + 1) % points.length]])
    .filter(([a, b]) => a[0] !== b[0] || a[1] !== b[1]);
  for (let i = 0; i < edges.length; i += 1) {
    for (let j = i + 2; j < edges.length; j += 1) {
      if (i === 0 && j === edges.length - 1) continue; // the first and last edges share the start
      if (meet(...edges[i], ...edges[j])) return [edges[i][0], edges[j][0]].map((p) => p.map(Math.round).join(' '));
    }
  }
  return null;
}

// M3: the orb's markup.
const ROOT = { viewBox: '0 0 24 24', 'aria-hidden': 'true', fill: 'none', stroke: 'currentColor' };
const STROKE = ['stroke-width', 'stroke-linecap', 'stroke-linejoin'];
const INNER = new Set(['g', 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon']);
const INNER_ATTRIBUTES = new Set(['d', 'x', 'y', 'width', 'height', 'rx', 'ry', 'cx', 'cy', 'r', 'x1', 'y1', 'x2', 'y2',
  'points', 'fill', 'stroke', ...STROKE]);

/** What is wrong with an orb, by M3: [] when nothing. */
function orbProblems(orb) {
  if (typeof orb !== 'string') return ['the orb is not a string'];
  const problems = [];
  if (orb.length > 600) problems.push(`${orb.length} characters; at most 600`);
  const tag = /<(\/?)([A-Za-z][\w-]*)((?: [A-Za-z][\w:-]*="[^"<>]*")*)(\/?)>/y;
  const open = [];
  let at = 0, roots = 0;
  while (at < orb.length) {
    tag.lastIndex = at;
    const m = tag.exec(orb);
    if (!m) { problems.push(`not a tag at character ${at}: ${JSON.stringify(orb.slice(at, at + 24))}`); break; }
    at = tag.lastIndex;
    const [, closing, name, attributeText, selfClosing] = m;
    if (closing) {
      if (attributeText || selfClosing || open.pop() !== name) problems.push(`</${name}> does not close the open element`);
      continue;
    }
    const isRoot = open.length === 0;
    if (isRoot) roots += 1;
    if (isRoot ? name !== 'svg' : !INNER.has(name)) problems.push(`<${name}> is not allowed ${isRoot ? 'as the orb' : 'inside it'}`);
    const attributes = new Map();
    for (const [, key, value] of attributeText.matchAll(/ ([A-Za-z][\w:-]*)="([^"]*)"/g)) {
      if (attributes.has(key)) problems.push(`<${name}> has ${key} twice`);
      attributes.set(key, value);
      const allowed = isRoot ? Object.hasOwn(ROOT, key) || STROKE.includes(key) : INNER_ATTRIBUTES.has(key);
      if (!allowed) problems.push(`<${name}> may not have ${key}`);
      else if (!/^[A-Za-z0-9 .,-]*$/.test(value)) problems.push(`${key}="${value}": only letters, digits, spaces and . , -`);
      else if ((key === 'fill' || key === 'stroke') && !['none', 'currentColor'].includes(value)) {
        problems.push(`${key}="${value}": none or currentColor`);
      }
    }
    if (isRoot) {
      for (const [key, value] of Object.entries(ROOT)) {
        if (attributes.get(key) !== value) problems.push(`the <svg> needs ${key}="${value}"`);
      }
    }
    if (!selfClosing) open.push(name);
  }
  if (open.length) problems.push(`not closed: ${open.join(', ')}`);
  if (roots !== 1) problems.push('the orb is exactly one <svg> element');
  return problems;
}

test('B3: the five live islands are as they were', () => {
  for (const id of ORDER) {
    assert.deepEqual(places[id], PLACES[id], `places.${id}`);
    assert.equal(regions[id], REGIONS[id], `regions.${id}`);
  }
  assert.deepEqual(order.filter((id) => id !== 'factory'), ORDER, 'the order of the five');
});

test('M1, M2: factory has a place: its label, and x and y on the island', () => {
  const place = places.factory;
  assert.ok(place, 'places.factory is missing');
  assert.deepEqual(Object.keys(place).sort(), ['label', 'orb', 'x', 'y']);
  assert.equal(place.label, 'Factory');
  for (const [key, low, high] of [['x', 0.585, 0.63], ['y', 0.13, 0.2]]) {
    const v = place[key];
    assert.equal(typeof v, 'number', key);
    assert.ok(v >= low && v <= high, `${key} is ${v}; from ${low} to ${high}`);
    assert.equal(Number(v.toFixed(4)), v, `${key}: at most four digits after the point`);
  }
});

test('M3: the orb is a small line glyph in the allowed markup', () => {
  assert.ok(places.factory, 'places.factory is missing');
  assert.deepEqual(orbProblems(places.factory.orb), []);
});

test('M4: in the dock, factory comes right after earn', () => {
  assert.deepEqual(order, ['earn', 'factory', 'swap', 'stake', 'vote', 'hub']);
});

test('M5: the outline is one closed path of M, C and Z, written as the five others are', () => {
  for (const id of ORDER) assert.ok(readPath(REGIONS[id]), `${id} is in the form (a check of this test)`);
  const path = readPath(regions.factory);
  assert.ok(path, 'regions.factory is missing or not in the form of M5');
  assert.deepEqual(path.curves.at(-1).slice(4), path.start, 'the last curve ends where the path starts');
});

test('M6, M7: the outline stays in the box, goes around the tower and does not cross itself', () => {
  const path = readPath(regions.factory);
  assert.ok(path, 'regions.factory is missing or not in the form of M5');
  const named = [path.start, ...path.curves.flatMap((c) => [c.slice(0, 2), c.slice(2, 4), c.slice(4)])];
  for (const [x, y] of named) {
    assert.ok(x >= BOX.left && x <= BOX.right && y >= BOX.top && y <= BOX.bottom, `the point ${x} ${y} is outside the box`);
  }
  assert.ok(inside(polygon(path), ...TOWER), `the point ${TOWER.join(' ')} (the tower) is not inside the outline`);
  const met = crossing(polygon(path));
  assert.equal(met, null, met && `the outline crosses or touches itself near ${met[0]} and ${met[1]}`);
});

test('M7: the outline is about the size of the island', () => {
  const path = readPath(regions.factory);
  assert.ok(path, 'regions.factory is missing or not in the form of M5');
  const a = area(polygon(path));
  assert.ok(a >= REFERENCE_AREA * 0.5 && a <= REFERENCE_AREA * 1.5,
    `the outline holds ${Math.round(a)} square units; from ${REFERENCE_AREA * 0.5} to ${REFERENCE_AREA * 1.5}`);
});

test('M2: the marker sits inside the box around the outline', () => {
  const path = readPath(regions.factory);
  assert.ok(path && places.factory, 'places.factory or regions.factory is missing');
  const points = polygon(path), xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
  const x = places.factory.x * 3840, y = places.factory.y * 2160;
  assert.ok(x >= Math.min(...xs) && x <= Math.max(...xs), `the marker's x (${x}) is beside the outline`);
  assert.ok(y >= Math.min(...ys) && y <= Math.max(...ys), `the marker's y (${y}) is above or below the outline`);
});
