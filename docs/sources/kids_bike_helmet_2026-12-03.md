# 子ども用自転車ヘルメットの公式仕様の控え（2026-12-03）

記事 `kids-bike-helmet` の数値の控え。すべてメーカー公式の製品ページを curl で取得し、仕様欄をそのまま転記した（価格は控えに残さない）。

- OGKカブト：child.ogkkabuto.co.jp/products/<製品>/ の「製品仕様」（サイズ・規格・参考重量・年齢のめやす）。シェルタイプとサイズ表記（XXS〜L）は商品一覧 child.ogkkabuto.co.jp/products/ のアイコン
- ブリヂストンサイクル：bscycle.co.jp/products/option/helmet/<品番>/index.html の「製品情報」「選び方のポイント」（シェルタイプ・サイズ・重量・SG規格認証）。年齢のめやすの記載なし
- OGKカブトのサイズ表記（公式「サイズ表記について」）：XXS 45〜47cm／XS 47〜51cm（旧ベビー）／S 49〜54cm（旧キッズS）／M 54〜56cm（旧キッズM）／L 55〜58cm（旧キッズL）

| 製品 | 頭囲（公式表記） | 重さ | シェルタイプ | 規格 | 年齢のめやす | 出典 |
|---|---|---|---|---|---|---|
| OGKカブト PICOT ピコット | 45〜47cm | 220g | ソフトシェル（インモールド） | SG基準 | 12か月〜2歳くらい | https://child.ogkkabuto.co.jp/products/picot-soft-shell-helmet/ |
| OGKカブト JOLY ジョリー（ハットタイプ） | 47〜51cm | 300g | ハードシェル | SG基準 | 1〜3歳くらい | https://child.ogkkabuto.co.jp/products/joly-helmet/ |
| OGKカブト JOLY ジョリー（キャップタイプ） | 47〜51cm | 280g | ハードシェル | SG基準 | 1〜3歳くらい | https://child.ogkkabuto.co.jp/products/joly-helmet/ |
| OGKカブト ARCA アルカ（47〜50cm） | 47〜50cm未満 | 230g | ハードシェル | SG基準 | 1〜3歳くらい | https://child.ogkkabuto.co.jp/products/arca47-50-helmet/ |
| OGKカブト FOOMY フーミー（47〜50cm） | 47〜50cm未満 | 195g | ハードシェル | SG基準 | 1〜3歳くらい | https://child.ogkkabuto.co.jp/products/foomy47-50-helmet/ |
| OGKカブト ARCA アルカ（50〜54cm） | 50〜54cm未満 | 235g | ハードシェル | SG基準 | 4〜6歳くらい | https://child.ogkkabuto.co.jp/products/arca-helmet/ |
| OGKカブト BUNNY-HOP バニー・ホップ（50〜54cm） | 50〜54cm未満 | 350g | ハードシェル | SG基準 | 4〜6歳くらい | https://child.ogkkabuto.co.jp/products/bunnyhop-helmet/ |
| OGKカブト FOOMY フーミー（50〜54cm） | 50〜54cm未満 | 220g | ハードシェル | SG基準 | 4〜6歳くらい | https://child.ogkkabuto.co.jp/products/foomy50-54-helmet/ |
| OGKカブト BUNNY-HOP バニー・ホップ（54〜56cm） | 54〜56cm | 420g | ハードシェル | SG基準 | 7〜9歳くらい | https://child.ogkkabuto.co.jp/products/bunnyhop54-56-helmet/ |
| OGKカブト STARRY スターリー | 54〜56cm | 280g | ソフトシェル | SG基準 | 7〜9歳くらい | https://child.ogkkabuto.co.jp/products/starry-soft-shell-helmet/ |
| OGKカブト AILE エール（54〜56cm） | 54〜56cm | 250g | ソフトシェル（インモールド） | SG基準 | 7〜9歳くらい | https://child.ogkkabuto.co.jp/products/aile54-56-soft-shell-helmet/ |
| OGKカブト WR-X ダブルアール・エックス | 54〜56cm | 260g | ソフトシェル | SG基準 | 7〜9歳くらい | https://child.ogkkabuto.co.jp/products/wrx-helmet/ |
| OGKカブト AILE エール（56〜58cm） | 56〜58cm | 260g | ソフトシェル（インモールド） | SG基準 | 10歳くらい〜 | https://child.ogkkabuto.co.jp/products/aile56-58-soft-shell-helmet/ |
| OGKカブト TESTA テスタ | 56〜58cm | 250g | ハードシェル | SG基準 | 10歳くらい〜 | https://child.ogkkabuto.co.jp/products/testa-helmet/ |
| ブリヂストン コロン（CHCH4652） | 46〜52cm | 370g | ハードシェル | SG規格認証 | 記載なし | https://www.bscycle.co.jp/products/option/helmet/CHCH4652/index.html |
| ブリヂストン グランドメット（CHG4653） | 46〜53cm | 330g | ハードシェル | SG規格認証 | 記載なし | https://www.bscycle.co.jp/products/option/helmet/CHG4653/index.html |
| ブリヂストン Beak ビーク（CHB5157） | 51〜57cm未満 | 310g | ハードシェル | SG規格認証 | 記載なし | https://www.bscycle.co.jp/products/option/helmet/CHB5157/index.html |
| ブリヂストン カムル（Mサイズ）（CH-KMRM） | 54〜58cm | 270g | ソフトシェル | SG規格認証 | 記載なし | https://www.bscycle.co.jp/products/option/helmet/CH-KMRM/index.html |

- JOLY は1ページに「ハットタイプ：300ｇ/ キャップタイプ：280ｇ」とあるため、2件に分けた
- ブリヂストン カムルの Lサイズ（CH-KMRL）は公式の分類が「大人用ヘルメット」のため載せていない
