import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { absoluteUrl, articleSeo, homeSeo, isoDate, lastCheckedFact, modifiedDate, updatedFact } from '../src/seo.js';

const config = { siteName: 'テスト', tagline: '説明', siteUrl: 'https://example.github.io/' };

test('絶対URLを作る', () => {
  assert.equal(absoluteUrl('https://example.github.io', 'articles/a.html'), 'https://example.github.io/articles/a.html');
});

test('記事の head に正規URL・OGP・構造化データが入る', () => {
  const html = articleSeo({ title: 'A<B', description: '説明"', slug: 'a', asOf: '2026-11-12', config });
  assert.match(html, /rel="canonical" href="https:\/\/example.github.io\/articles\/a.html"/);
  assert.match(html, /og:title" content="A&lt;B"/);
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  assert.equal(blocks[0]['@type'], 'Article');
  assert.equal(blocks[0].dateModified, '2026-11-12');
  assert.equal(blocks[0].headline, 'A<B');
  assert.equal(blocks[1]['@type'], 'BreadcrumbList');
  assert.ok(!/<\/script>.*<B/.test(html), '< は JSON 内でエスケープする');
});

test('月だけの日付は dateModified に使わない', () => {
  assert.equal(isoDate('2026-08'), null);
  const html = articleSeo({ title: 'A', description: 'B', slug: 'a', asOf: '2026-08', config });
  assert.ok(!html.includes('dateModified'));
});

test('トップページは WebSite', () => {
  assert.match(homeSeo(config), /"@type":"WebSite"/);
});

test('最終確認日は time 要素で出す', () => {
  assert.match(lastCheckedFact('2026-11-12'), /<time datetime="2026-11-12">/);
});

test('updatedOn があれば dateModified と lastmod に使い、なければ asOf を使う', () => {
  assert.equal(modifiedDate({ asOf: '2026-11-12', updatedOn: '2027-01-01' }), '2027-01-01');
  assert.equal(modifiedDate({ asOf: '2026-11-12' }), '2026-11-12');
  assert.equal(modifiedDate({ asOf: '2026-08' }), null);
  assert.throws(() => modifiedDate({ asOf: '2026-11-12', updatedOn: '2027-01' }), /YYYY-MM-DD/);
  const html = articleSeo({ title: 'A', description: 'B', slug: 'a', asOf: '2026-11-12', updatedOn: '2027-01-01', config });
  assert.match(html, /"dateModified":"2027-01-01"/);
});

test('更新日は updatedOn がある記事だけに出す', () => {
  assert.match(updatedFact('2027-01-01'), /更新日.*<time datetime="2027-01-01">/);
  assert.equal(updatedFact(undefined), '');
});

test('updatedOn のある記事は、画面の最終確認は asOf のまま、更新日・dateModified・lastmod は updatedOn になる', () => {
  const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
  const sitemap = read('sitemap.xml');
  const updated = readdirSync(new URL('../data/articles/', import.meta.url))
    .map((file) => JSON.parse(read(`data/articles/${file}`)))
    .filter((article) => article.updatedOn);
  assert.ok(updated.length > 0);
  for (const { slug, asOf, updatedOn } of updated) {
    assert.ok(updatedOn >= asOf, `${slug}: 更新日が最終確認より古い`);
    const html = read(`articles/${slug}.html`);
    assert.ok(html.includes(lastCheckedFact(asOf)), `${slug}: 最終確認`);
    assert.ok(html.includes(updatedFact(updatedOn)), `${slug}: 更新日`);
    assert.ok(html.includes(`"dateModified":"${updatedOn}"`), `${slug}: dateModified`);
    assert.ok(sitemap.includes(`articles/${slug}.html</loc>\n    <lastmod>${updatedOn}</lastmod>`), `${slug}: lastmod`);
  }
});
