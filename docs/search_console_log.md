# Search Console の記録

定期点検（毎月1日・15日）で、運営者にサイトマップと「ページ」（インデックス登録）のスクショをもらい、ここに残す。

## 2026-11-26（過去28日の書き出し）

- 登録済み 8 ページ／sitemap.xml の 41 URL（2026-11-16 時点）。「クロール済み - インデックス未登録」1。
- 表示 293 回・クリック 3 回。表示があったのは mobile-battery（27）・stepladder（13）・lcc-backpack（4）だけ。
- 主な検索語：「無印良品 モバイルバッテリー 機内持ち込み」（15回・7.8位）、「アルインコ 長谷川工業 比較」（11回・7.4位）。→ PR #24 でタイトルを検索語に合わせた。
- サイトマップ欄に記事 URL が個別に送られていた（すべて「取得できませんでした」）ので削除。sitemap.xml（2026-11-05 送信）も「取得できませんでした」で、こちらで確かめたところファイルは正常（HTTP 200・application/xml・41 URL）。2026-11-26 に送り直した。

## 2026-11-29（スクショ）

- サイトマップ：sitemap.xml（2026-11-26 送り直し）は「取得できませんでした」、最終読み込み日時は空欄のまま。
- ページ：登録済み 8・未登録 0（「すべての既知のページ」、レポートの最終更新 2026-11-23 なので 11-26 以降のリクエストはまだ反映されていない）。Google が知っているのは 9 ページだけで、残りの URL はまだ見つけられていない。トップページからは全 38 記事へリンクしている。
- sitemap.xml を URL 検査のライブテストにかけた結果は「URL は Google に登録できます」（2026-11-29 23:11）。Googlebot は取得できるので、サイトマップ欄の赤字は Google 側の読み込み待ちと判断。

## 2026-12-01（スクショ）

- ページ：**登録済み 16**（11-29 の 8 から倍増、グラフでは 11 月末に増加）・未登録 0・「クロール済み - インデックス未登録」1。リクエストした記事が反映され始めた。
- サイトマップ：sitemap.xml（2026-11-26 送信）は「取得できませんでした」・最終読み込み日時は空欄のまま。ライブテストは合格済みなので引き続き待つ。

## インデックス登録のリクエスト（URL 検査）

| 日付 | URL |
|---|---|
| 2026-11-26 | lcc-carrycase / frying-pan / cooler-box / sleeping-bag / baby-high-chair |
| 2026-11-27〜29 | packing-cube / travel-bottle / luggage-scale / baby-gate / outdoor-chair |
| 2026-11-29〜30 | led-lantern / water-jug / outdoor-table / kids-table-chair / kids-storage |
| 2026-12-01 | cutting-board / dish-rack / food-container / rice-bin / pressure-cooker |
| 2026-12-01〜 | bath-magnet-rack / full-length-mirror / kitchen-scale / tension-shelf / monitor-arm |
| 2026-12-01 | safety-sneaker / work-helmet / full-harness / safety-glasses / dust-mask（運営者の報告） |
| 2026-12-01 | carry-on-boston-bag（新しい記事） |
| 2026-12-03 | laser-level / adhesive / caulking / jack-stand / torque-wrench |

全記事のリクエストが一巡（2026-12-03）。以後は新しい記事を公開したときと、大きく書き換えたときにリクエストする。
