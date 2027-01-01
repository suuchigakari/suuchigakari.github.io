import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { quickPicks } from '../src/quickpicks.js';

const products = [
  { name: 'A', specs: { loadKg: 5, weightG: 300, type: 'ジャッキ', ok: true } },
  { name: 'B', specs: { loadKg: 7, weightG: 500, type: 'ジャッキスタンド', ok: false } },
  { name: 'C', specs: { loadKg: 7, weightG: null, type: 'ジャッキ', ok: true } },
  { name: 'D', specs: { loadKg: 7, weightG: 300, type: 'ジャッキ', ok: true } },
];

test('一番の製品を選び、同じ値は2つまで名前を出して残りは件数', () => {
  const [pick] = quickPicks({ quickPicks: [{ title: '耐荷重が最も大きい', key: 'loadKg', order: 'desc', unit: 'kg' }] }, products);
  assert.equal(pick.valueText, '7kg');
  assert.deepEqual(pick.products.map((p) => p.name), ['B', 'C']);
  assert.equal(pick.others, 1);
});

test('where で対象を絞る（一致・含む・含まない）', () => {
  const a = { quickPicks: [
    { title: 't1', key: 'loadKg', order: 'desc', where: { type: { excludes: 'スタンド' } } },
    { title: 't2', key: 'weightG', order: 'asc', where: { ok: true } },
    { title: 't3', key: 'loadKg', order: 'asc', where: { type: { includes: 'スタンド' } } },
  ] };
  const picks = quickPicks(a, products);
  assert.deepEqual(picks[0].products.map((p) => p.name), ['C', 'D']);
  assert.deepEqual(picks[1].products.map((p) => p.name), ['A', 'D']);
  assert.equal(picks.length, 2, '対象が1つ以下の項目は出さない');
});

test('quickPicks を書いていない記事は出さない', () => {
  assert.equal(quickPicks({}, products).length, 0);
});

test('各記事の quickPicks の key は、その記事の製品の仕様にある', () => {
  const dir = new URL('../data/articles/', import.meta.url);
  for (const file of readdirSync(dir)) {
    const article = JSON.parse(readFileSync(new URL(file, dir), 'utf8'));
    for (const pick of article.quickPicks ?? []) {
      assert.ok(pick.title && pick.key && ['asc', 'desc'].includes(pick.order), `${article.slug}: title・key・order が必要`);
      assert.ok(!/おすすめ|人気|No\.1/.test(pick.title), `${article.slug}: 早見表の見出しに書いてはいけない表現`);
    }
  }
});

test('同じ製品・同じ値になった項目は重ねて出さない', () => {
  const a = { quickPicks: [
    { title: 'a', key: 'weightG', order: 'asc' },
    { title: 'b', key: 'weightG', order: 'asc', where: { ok: true } },
  ] };
  assert.equal(quickPicks(a, products).length, 1);
});

test('textKey を指定した項目は、早見表に出典の表記（概数など）を出す', async () => {
  const { quickPicks } = await import('../src/quickpicks.js');
  const article = { quickPicks: [{ title: '重さが最も軽い', key: 'weightKg', order: 'asc', unit: 'kg', textKey: 'weightText' }] };
  const products = [
    { name: 'A', specs: { weightKg: 0.5, weightText: '約0.5kg（0.1kg単位の表示）' } },
    { name: 'B', specs: { weightKg: 0.6 } },
  ];
  assert.equal(quickPicks(article, products)[0].valueText, '約0.5kg（0.1kg単位の表示）');
  assert.equal(quickPicks(article, [{ name: 'C', specs: { weightKg: 0.7 } }, { name: 'D', specs: { weightKg: 0.8 } }])[0].valueText, '0.7kg');
});

test('比べられる数値がない製品は、対象の中で除いた数を返す', () => {
  const article = { quickPicks: [
    { title: '重さが最も軽い', key: 'weightG', order: 'asc', unit: 'g' },
    { title: 'IH対応で重さが最も軽い', key: 'weightG', order: 'asc', unit: 'g', where: { ih: true } },
  ] };
  const items = [
    { name: 'A', specs: { weightG: 500, ih: false } },
    { name: 'B', specs: { weightG: 700, ih: true } },
    { name: 'C', specs: { weightG: 800, ih: true } },
    { name: 'D', specs: { weightG: null, ih: false } },
    { name: 'E', specs: { weightG: '公式に明記なし', ih: true } },
  ];
  assert.deepEqual(quickPicks(article, items).map((pick) => pick.missing), [2, 1]);
});

test('生産終了の製品は早見表の対象から外し、外した数を返す', () => {
  const article = { quickPicks: [{ title: '最大トルクが最も大きい', key: 'maxNm', order: 'desc', unit: 'N·m' }] };
  const items = [
    { name: 'A', discontinued: '2026-12-01', specs: { maxNm: 300 } },
    { name: 'B', specs: { maxNm: 200 } },
    { name: 'C', specs: { maxNm: 100 } },
    { name: 'D', discontinued: '2026-12-01', specs: { maxNm: null } },
    { name: 'E', specs: { maxNm: null } },
  ];
  const [pick] = quickPicks(article, items);
  assert.deepEqual(pick.products.map((p) => p.name), ['B']);
  assert.equal(pick.discontinued, 2);
  assert.equal(pick.missing, 1, '生産終了の製品を missing に二重に数えない');
  assert.equal(quickPicks(article, items.slice(0, 2)).length, 0, '残りが1製品なら出さない');
});

test('生産終了の印は確認日で書き、ページでは比較表に印付きで残って早見表には出ない', () => {
  const dir = new URL('../data/articles/', import.meta.url);
  let count = 0;
  for (const file of readdirSync(dir)) {
    const article = JSON.parse(readFileSync(new URL(file, dir), 'utf8'));
    const ended = article.products.filter((p) => p.discontinued !== undefined);
    if (ended.length === 0) continue;
    const html = readFileSync(new URL(`../articles/${article.slug}.html`, import.meta.url), 'utf8');
    const picks = html.match(/<section id="quick-picks"[\s\S]*?<\/section>/)?.[0] ?? '';
    for (const product of ended) {
      count += 1;
      assert.match(product.discontinued, /^\d{4}-\d{2}-\d{2}$/, product.name);
      const row = html.match(new RegExp(`<tr data-product="${product.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[\\s\\S]*?</tr>`))?.[0] ?? '';
      assert.ok(row.includes(`生産終了（${product.discontinued} 確認）`), `${product.name}: 比較表の印`);
      assert.ok(!picks.includes(product.name), `${product.name}: 早見表に出ている`);
    }
  }
  assert.ok(count > 0);
});
