import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

test('定期点検の順番に、すべての記事が1回ずつ入っている', () => {
  const doc = readFileSync(new URL('../docs/inspection_rotation.md', import.meta.url), 'utf8');
  const always = doc.split('## 毎回見る記事')[1].split('\n## ')[0].match(/^- [a-z0-9-]+$/gm).map((line) => line.slice(2));
  const groups = [...doc.matchAll(/^- [A-D]組：(.+)$/gm)].map((m) => m[1].split('、'));
  assert.equal(always.length, 5);
  assert.equal(groups.length, 4);
  const slugs = readdirSync(new URL('../data/articles/', import.meta.url))
    .map((file) => file.replace(/\.json$/, ''))
    .concat('lcc-carrycase');
  assert.deepEqual([...always, ...groups.flat()].sort(), slugs.sort());
});
