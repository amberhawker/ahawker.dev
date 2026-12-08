import assert from 'node:assert/strict';
import test from 'node:test';
import { readGarden, addFlower, flowerSVG, MAX_FLOWERS } from '../src/lib/garden.ts';

test('missing, malformed and unexpected storage never break the page', () => {
  for (const raw of [null, '', '{', 'null', '42', '"hello"', '[]', '{"flowers":42}']) {
    assert.deepEqual(readGarden(raw), { flowers: [], night: false });
  }
});

test('only bounded numeric flower data can reach SVG rendering', () => {
  const valid = { x: 100, y: 250, color: 2, size: .8 };
  const invalid = [null, {}, { ...valid, x: '<script>' }, { ...valid, y: 0 },
    { ...valid, size: 9 }, { ...valid, color: -1 }, { ...valid, color: 1.5 }];
  const garden = readGarden(JSON.stringify({ flowers: [valid, ...invalid], night: true }));
  assert.deepEqual(garden, { flowers: [valid], night: true });
  assert.match(flowerSVG(garden.flowers[0]), /translate\(100 250\)/);
});

test('new flowers clamp to the garden and preserve night mode', () => {
  const garden = addFlower({ flowers: [], night: true }, -100, 900, () => .5);
  assert.equal(garden.night, true);
  assert.deepEqual(garden.flowers, [{ x: 30, y: 465, color: 2, size: .8 }]);
  assert.deepEqual(readGarden(JSON.stringify(garden)), garden);
});

test('a full garden discards the oldest flower, not the new one', () => {
  let garden = { flowers: [], night: false };
  for (let i = 0; i < MAX_FLOWERS + 5; i++) garden = addFlower(garden, 40 + i, 300, () => .5);
  assert.equal(garden.flowers.length, MAX_FLOWERS);
  assert.equal(garden.flowers[0].x, 45);
  assert.equal(garden.flowers.at(-1).x, 40 + MAX_FLOWERS + 4);
  assert.equal(readGarden(JSON.stringify({ ...garden, flowers: [...garden.flowers, ...garden.flowers] })).flowers.length, MAX_FLOWERS);
});
