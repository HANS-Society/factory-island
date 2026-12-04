import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { cards } from '../../site/data/cards.js';

const source = /src="([^"]+)"/.exec(cards.factory.art)[1];
const art = readFileSync(new URL('../../site/' + source, import.meta.url), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
const css = [...art.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)].map(match => match[1]).join('\n')
  .replace(/\/\*[\s\S]*?\*\//g, '').replace(/<!\[CDATA\[|\]\]>/g, '');

function rules(text) {
  return [...text.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selectors, body]) => ({
    selectors: selectors.split(',').map(selector => selector.trim()),
    declarations: new Map([...body.matchAll(/([\w-]+)\s*:\s*([^;{}]+)/g)]
      .map(([, key, value]) => [key, value.trim().replace(/\s*!important$/, '')])),
  }));
}

function reducedMotionBlock() {
  const media = /@media\s*\([^)]*prefers-reduced-motion\s*:\s*reduce[^)]*\)\s*\{/.exec(css);
  assert.ok(media, 'missing reduced-motion rule');
  const start = media.index + media[0].length;
  let depth = 1;
  for (let i = start; i < css.length; i += 1) {
    if (css[i] === '{') depth += 1;
    if (css[i] === '}') depth -= 1;
    if (depth === 0) {
      return { reduced: css.slice(start, i), normal: css.slice(0, media.index) + css.slice(i + 1) };
    }
  }
  assert.fail('unclosed reduced-motion rule');
}

test('each ID in the card artwork identifies exactly one element', () => {
  const ids = [...art.matchAll(/\sid\s*=\s*(["'])(.*?)\1/g)].map(match => match[2]);
  assert.ok(ids.length > 0);
  assert.equal(new Set(ids).size, ids.length);
});

test('every conveyor animation shares a repeating cycle between three and six seconds', () => {
  const durations = new Set();
  for (const { declarations } of rules(reducedMotionBlock().normal)) {
    const animation = declarations.get('animation') ?? declarations.get('animation-name');
    if (!animation || animation === 'none') continue;
    const duration = declarations.get('animation-duration') ?? animation;
    const time = /(?:^|\s)(\d*\.?\d+)(ms|s)\b/.exec(duration);
    assert.ok(time, 'missing duration in ' + animation);
    const seconds = Number(time[1]) / (time[2] === 'ms' ? 1000 : 1);
    assert.ok(seconds >= 3 && seconds <= 6, 'duration outside range in ' + animation);
    durations.add(seconds);
    assert.match(declarations.get('animation-iteration-count') ?? animation, /\binfinite\b/);
  }
  assert.equal(durations.size, 1);
});

test('reduced motion stops every animated selector', () => {
  const { normal, reduced } = reducedMotionBlock();
  const stopped = new Set(rules(reduced).filter(rule => rule.declarations.get('animation') === 'none')
    .flatMap(rule => rule.selectors));
  const moving = rules(normal).filter(rule => rule.declarations.has('animation')
    || rule.declarations.has('animation-name')).flatMap(rule => rule.selectors);
  assert.ok(moving.length > 0);
  for (const selector of moving) assert.ok(stopped.has('*') || stopped.has(selector), selector);
});
