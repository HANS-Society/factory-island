import assert from 'node:assert/strict';
import test from 'node:test';
import { order, places } from '../../site/data/places.js';
import { regions } from '../../site/data/regions.js';

test('every dock entry has one marker and one hover region', () => {
  const ids = [...order].sort();
  assert.deepEqual(Object.keys(places).sort(), ids);
  assert.deepEqual(Object.keys(regions).sort(), ids);
  assert.equal(order[order.indexOf('earn') + 1], 'factory');
});

test('the Factory orb contains a drawable SVG element', () => {
  assert.match(places.factory.orb, /<(?:path|rect|circle|ellipse|line|polyline|polygon)\b/);
});

function cubic(start, first, second, end, t) {
  const u = 1 - t;
  return u ** 3 * start + 3 * u ** 2 * t * first + 3 * u * t ** 2 * second + t ** 3 * end;
}

test('the marker centre is inside the Factory hover region', () => {
  const markerX = places.factory.x * 3840;
  const markerY = places.factory.y * 2160;
  const [move, ...curves] = regions.factory.slice(1, -1).split('C');
  let [startX, startY] = move.split(' ').map(Number);
  let crossings = 0;
  for (const curve of curves) {
    const [x1, y1, x2, y2, endX, endY] = curve.split(' ').map(Number);
    let previousX = startX;
    let previousY = startY;
    for (let step = 1; step <= 16; step += 1) {
      const x = cubic(startX, x1, x2, endX, step / 16);
      const y = cubic(startY, y1, y2, endY, step / 16);
      if ((previousY > markerY) !== (y > markerY)) {
        const hitX = previousX + (x - previousX) * (markerY - previousY) / (y - previousY);
        if (hitX > markerX) crossings += 1;
      }
      previousX = x;
      previousY = y;
    }
    startX = endX;
    startY = endY;
  }
  assert.equal(crossings % 2, 1, 'the marker should activate the same island beneath it');
});
