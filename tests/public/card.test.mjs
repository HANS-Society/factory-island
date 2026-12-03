import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { cards } from '../../site/data/cards.js';
import { CARDS, ORDER } from './originals.mjs';

// SPEC.md section 3.
const ART = new URL('../../site/art/factory.svg', import.meta.url);
const REFERENCE = new URL('../../reference/factory-art.svg', import.meta.url);
// Comments are taken out first: what a comment says counts for nothing, in either direction.
const uncomment = (svg) => svg.replace(/<!--[\s\S]*?-->/g, '');
const reference = uncomment(readFileSync(REFERENCE, 'utf8'));
/** The artwork's text without its comments; the test fails here when FI-2 has not made it yet. */
function artwork() {
  assert.ok(existsSync(ART), 'site/art/factory.svg is missing');
  return uncomment(readFileSync(ART, 'utf8'));
}

/** Every start tag: [{ name, attributes: Map }]. */
function tags(svg) {
  return [...svg.matchAll(/<([A-Za-z][\w:.-]*)((?:\s+[^\s=/>]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*\/?>/g)].map((m) => ({
    name: m[1],
    attributes: new Map([...m[2].matchAll(/([^\s=/>]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map((a) => [a[1], a[2] ?? a[3]])),
  }));
}
const withIds = (svg) => tags(svg).filter((t) => t.attributes.has('id'));
/** The text of every <style> element, comments and CDATA marks taken out. */
function styles(svg) {
  return [...svg.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n')
    .replace(/<!\[CDATA\[|\]\]>/g, '').replace(/\/\*[\s\S]*?\*\//g, '');
}
/** The text between the braces that open at `from`. */
function block(css, from) {
  let depth = 0;
  for (let i = from; i < css.length; i += 1) {
    if (css[i] === '{') depth += 1;
    else if (css[i] === '}' && (depth -= 1) === 0) return css.slice(from + 1, i);
  }
  return css.slice(from + 1);
}
// A6: a colour is # and 3, 4, 6 or 8 hex digits, compared as #rrggbb (an alpha part counts as its colour).
const HEX = /#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])/gi;
const colour = (digits) => `#${(digits.length <= 4 ? [...digits].map((d) => d + d).join('') : digits).slice(0, 6).toLowerCase()}`;
const palette = new Set([...reference.matchAll(HEX)].map((m) => colour(m[1])));

test('B3: the five live cards are as they were', () => {
  for (const id of ORDER) assert.deepEqual(cards[id], CARDS[id], `cards.${id}`);
});

test('C1, C2: factory\'s card: its words, its link and its art', () => {
  assert.deepEqual(cards.factory, {
    tag: 'Bounties for agents',
    title: 'Send your agent',
    copy: 'Send your AI agent to help build HANS Society. Earn UBAI every time it completes tasks.',
    url: '/factory',
    action: 'Explore the Factory',
    art: '<img src="art/factory.svg" alt="">',
  });
});

test('A1: the artwork is the supplied picture: the same viewBox, and every element with an id', () => {
  const svg = artwork();
  const root = tags(svg)[0];
  assert.equal(root?.name, 'svg', 'the file starts with its <svg> element');
  assert.equal(root.attributes.get('xmlns'), 'http://www.w3.org/2000/svg');
  assert.equal(root.attributes.get('viewBox'), tags(reference)[0].attributes.get('viewBox'));
  const ours = withIds(svg);
  for (const { name, attributes } of withIds(reference)) {
    const id = attributes.get('id');
    assert.ok(ours.some((t) => t.name === name && t.attributes.get('id') === id), `no <${name} id="${id}">`);
  }
});

test('A5, A7: small and safe: no script, no event attribute, no foreignObject, no SMIL', () => {
  const svg = artwork();
  const bytes = readFileSync(ART).length;
  assert.ok(bytes <= 8000, `${bytes} bytes; at most 8,000`);
  assert.doesNotMatch(svg, /<script\b/i);
  assert.doesNotMatch(svg, /<foreignObject\b/i);
  assert.doesNotMatch(svg, /<(?:animate\w*|set)\b/i, 'motion is CSS, not SMIL');
  for (const t of tags(svg)) {
    for (const key of t.attributes.keys()) assert.doesNotMatch(key, /^on/i, `<${t.name} ${key}>`);
  }
});

test('A5: nothing outside the file: href and url() lead only to ids in it', () => {
  const svg = artwork();
  const ids = new Set(withIds(svg).map((t) => t.attributes.get('id')));
  for (const t of tags(svg)) {
    for (const [key, value] of t.attributes) {
      if (/(?:^|:)href$/i.test(key)) assert.ok(value.startsWith('#') && ids.has(value.slice(1)), `${key}="${value}"`);
    }
  }
  for (const m of svg.matchAll(/url\(([^)]*)\)/gi)) {
    const target = /^\s*(['"]?)#([\w-]+)\1\s*$/.exec(m[1]);
    assert.ok(target && ids.has(target[2]), `url(${m[1]})`);
  }
});

test('A3, A4: it moves by CSS, and reduced motion stops it', () => {
  const css = styles(artwork());
  const names = [...css.matchAll(/@keyframes\s+([\w-]+)/g)].map((m) => m[1]);
  const used = [...css.matchAll(/animation(?:-name)?\s*:\s*([^;{}]+)/gi)].map((m) => m[1]);
  assert.ok(names.some((n) => used.some((v) => v.split(/[\s,]+/).includes(n))), 'no @keyframes that an animation uses');
  const media = /@media[^{]*prefers-reduced-motion\s*:\s*reduce[^{]*\{/i.exec(css);
  assert.ok(media, 'no @media (prefers-reduced-motion: reduce)');
  assert.match(block(css, media.index + media[0].length - 1), /animation\s*:\s*none\b/i, 'it does not set animation: none');
});

test('A6: only the colours of the supplied picture, and none, transparent and currentColor', () => {
  const svg = artwork();
  for (const m of svg.matchAll(HEX)) assert.ok(palette.has(colour(m[1])), `#${m[1]} is not in the picture's palette`);
  assert.doesNotMatch(svg, /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(/i, 'a colour function');
});
