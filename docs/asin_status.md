# ASIN の設定状況

最終確認: 2026-10-19（2回目）。記事データ（`data/articles/*.json`）とキャリーケースのデータ（`data/luggage-products.json`）の `asin` 欄。

## 決め方

- Amazon.co.jp を**お届け先=日本**（郵便番号100-0001）に設定した状態で検索する。お届け先が海外だと国内専用の商品が検索結果から消える
- 商品ページで「ブランド」と「型番欄（型番・メーカー型番・品番）またはタイトル」の両方が一致したものだけ採用する
- 対応ケース・ケーブル・マウントなどのアクセサリー、まとめ買いセットは採用しない
- 色違いは代表の1色（検索で最初に一致したもの）。記事の仕様は型番単位なので、色で仕様は変わらない前提
- 検索結果に出るのが親の出品（色・サイズ違いをまとめたもの）のときは、バリエーションの子 ASIN を開き、子の「メーカー型番」で一致を確かめる（例：CSシャルマンの UE-88 / UE-87、エクスプローラーの EX-036D は子 ASIN で見つかった）
- 型番で見つからないときは、メーカー公式に載っている JAN コード（13桁）で検索する。量販店の出品はタイトルや型番欄に自社の管理番号を入れていることがあり、JAN でしか当たらない（例：KS-825 はコジマの出品で型番欄が B8115538）
- 最後に人の目でタイトル全文を確認する。型番が一致しても旧型・別バリエーションのことがある（例：バロウバッグ #5 の旧型）

## 未設定（25件）

バイク用ETC（3件）は記事ごと削除した（2026-10-19）。

| 記事 | 商品 | 理由 |
|---|---|---|
| pressure-cooker | ワンダーシェフ オースプラス 5.0L（BODB50） | 2026-10-21 の点検で、設定していた B01AUM4THC が「現在お取り扱いできません」。BODB50 の別の出品（JAN 4970840670076 / 670106）も見つからずリンクを外した |
| lcc-backpack | キャビンゼロ クラシック 44L | Amazon の44Lの出品は外寸が55×40×20cmと書かれており、公式の現行仕様（51×36×18cm）と一致しない |
| lcc-backpack | tomtoc Navigator-T66 40L（T66M1D1） | 単品の出品は軽量版（Liteway、T66M1D2）で、公式に外寸・重量の記載がない。T66M1D1 は2個セットの出品のみ |
| baby-gate | 日本育児 ベビーズゲイト | 検索で出るのは別製品（ベビーズゲイト ローステップtype）と専用拡張パネルのみ |
| luggage-scale | ナカバヤシ ラゲッジスケール グリップタイプ MBL-06BK | 型番・ブランドが一致する出品が検索結果に見つからない |
| luggage-scale | ナカバヤシ 超小型ラゲッジスケール MBL-08BK | 型番・ブランドが一致する出品が検索結果に見つからない |
| mobile-battery | エレコム DE-C76-10000WH（10000mAh/22.5W） | 型番・ブランドが一致する出品が検索結果に見つからない |
| mobile-battery | Anker Power Bank (10000mAh, 30W)（A1256） | 出たのは Zolo・Fusion・20000mAh など別型番 |
| monitor-arm | サンワサプライ CR-24（クランプ固定式） | ブランド一致の出品は多いが CR-24 がない |
| outdoor-chair | キャプテンスタッグ エクスギア ロースタイル リクライニングチェア（UC-1502） | 型番・ブランドが一致する出品が検索結果に見つからない |
| pressure-cooker | ワンダーシェフ カルーナ 3.0L（640758） | 型番・ブランドが一致する出品が検索結果に見つからない |
| pressure-cooker | ワンダーシェフ フルーム 片手圧力鍋 3.0L（YCSA30F） | 出たのは別シリーズ（エリユム YCSA30E） |
| pressure-cooker | ワンダーシェフ フルーム 片手圧力鍋 4.0L（YCSA40F） | 型番・ブランドが一致する出品が検索結果に見つからない |
| sleeping-bag | モンベル シームレス バロウバッグ #5 | 出たのは #0（1121423）と旧型 #5（非シームレス、1121274）。品番 1121427 では0件 |
| dust-mask | トーヨー No.1709-C／No.1709 | 品番で検索しても出品が見つからない（2026-10-24） |
| dust-mask | トーヨー No.1717／No.1717-A | 品番で検索しても出品が見つからない（2026-10-24） |
| dust-mask | トーヨー No.1795（N95） | 品番で検索しても出品が見つからない（2026-10-24） |
| dust-mask | トーヨー No.1550（塵埃用） | 品番で検索しても出品が見つからない（2026-10-24） |
| dust-mask | 山本光学 3200V-A | 品番で検索しても出品が見つからない（2026-10-24） |
| dust-mask | 山本光学 3700-A | 品番で検索しても出品が見つからない（2026-10-24） |
| baby-high-chair | 大和屋 マテルナ | 2026-12-01 の点検で、設定していた B0BZKYNXTR がページ消失（404）。別の出品は運営者の確認待ち（お届け先が日本の状態で検索する必要がある） |
| safety-glasses | 山本光学 SN-900 | 本体の出品が見つからない。出たのはスペアレンズ（B08WRQDFMT）だけ（2026-10-24） |
| work-helmet | 谷沢製作所 ST#1830-JZⅡ | 見つかった出品（B09QHRHV4F）はブランド欄が「ノーブランド品」で、谷沢製作所はメーカー名だけ。ブランドが一致しないため採用しない（2026-10-23） |
| adhesive | コニシ ボンド クイック30 | 見つかった出品（B000TGLXWE）のタイトルの品番が #16233 で、公式の #16223（15gセット）・#16231（80gセット）と一致しない（2026-10-25） |

## 2026-10-19 に追加した13件

| 記事 | 商品 | ASIN | 確認した点 |
|---|---|---|---|
| luggage | レジェンドウォーカー 5122-48 SS | B0B7M1YXQ6 | 子 ASIN（SS／バイオレット）。メーカー型番 5122-48 VL |
| baby-gate | 日本育児 スマートゲイトⅡ | B004EHLS3S | タイトル「スマートゲイトII」（プラスではない）。型番 001710 |
| baby-gate | 日本育児 シーズフリー ローステップゲイト | B09P4WD7RK | メーカー名 日本育児。幅69×高さ73.5cm・4.5kg が記事の仕様と一致 |
| cooler-box | キャプテンスタッグ シャルマン 25（UE-88） | B0BYS5LKQJ | 子 ASIN（ベージュ／25L）。メーカー型番 UE-88 |
| cooler-box | キャプテンスタッグ シャルマン 14（UE-87） | B0BYRLL1WP | 子 ASIN（ベージュ／14L）。メーカー型番 UE-87 |
| cooler-box | コールマン エクストリームクーラー/28QT | B09HBVWH68 | 子 ASIN（ホイール無し／28QT）。メーカー型番 2000037321（公式ページの商品コードと一致） |
| food-container | ジップロック コンテナー 長方形 480ml | B074H7H7PW | ブランド Ziploc の通常品（2個入＝店頭と同じ入数）。2026-10-19 時点で出品者なし |
| kitchen-scale | ドリテック KS-834 | B0C9SPQWTF | メーカー型番 KS-834WT |
| led-lantern | コールマン クアッドマルチパネルランタンplus | B0DMVCXD39 | 型番 2218364（公式ページの商品コードと一致） |
| led-lantern | ジェントス EX-036D | B07PC3NYSR | 子 ASIN。型番 EX-036D（単品。電池セットではない）。2026-10-19 時点で一時的に在庫切れ |
| outdoor-chair | コールマン ヒーリングチェアNX | B0BJKDHPZJ | 型番 2190857（公式ページの商品コードと一致。Amazon上の名称は「ヒーリングチェアネクスト」） |
| pressure-cooker | ワンダーシェフ オースプラス 3.5L | B01BXV6ZYO | 品番 670014＝公式の BODB35-BK |
| pressure-cooker | ワンダーシェフ オースプラス 5.0L | B01AUM4THC | JAN 4970840670076＝公式品番 670076（BODB50-BK） |

## 2026-10-19（2回目）に追加した3件

| 記事 | 商品 | ASIN | 確認した点 |
|---|---|---|---|
| food-container | ジップロック コンテナー 長方形 1,100ml | B01B61J7Y6 | 「長方形 1100ml 1個入」の単品。Amazon.co.jp 販売 |
| kitchen-scale | ドリテック ブロート KS-825 | B0CDWWH61V | 公式の JAN（KS-825WT：4536117038323）で検索して唯一ヒット。タイトル「ブロート 3kg」。型番欄は販売店（コジマ）の管理番号 B8115538 |
| pressure-cooker | ワンダーシェフ フルーム 両手 5.5L | B0H5JW7XLZ | 公式の JAN 4970840630667 で検索してヒット。品番 YCDA55F、幅36cm が公式（360mm）と一致。容量欄の「3.6L」は出品側の誤記とみられる（記事は公式の数値を使う） |

2回目は、残っていた17件をメーカー公式の JAN コードと別の検索語でも探した。上の3件以外は見つからなかった。

## 2026-10-23 安全靴・セーフティスニーカー（safety-sneaker）に設定した28件

運営者が Claude in Chrome で確認（お届け先＝日本）。全件の記録は `docs/sources/safety_shoes_amazon_2026-10-23.csv`。

- 採用した28件は、すべてカテゴリが「ファッション › メンズ › シューズ › 安全靴・作業靴」（紹介料率 8%）
- 同じ型番でも、カテゴリが「ファッション › … › スポーツ › ゴルフ」（アシックス CP306 BOA の B0BN62B8YY）や「アウトドア › ハイキング・トレッキングシューズ」（タルテックス AZ-51649 の B07QVNDZV8、AZ-51651 の B07R22BJCM）の子 ASIN がある。採用しない
- アシックスは同じ製品名で品番違いの出品がある（CP306 BOA：公式 1273A029 のほか 1273A087・MAGMA 1273A060、CP304 BOA：MARBLE 1273A053）。公式で仕様を確認した品番の出品を採用
- 静電タイプ（G4690 静電・8918 静電など）は別品番のため採用しない。タルテックス AZ-51622 は製品自体が「耐油・静電」
- シモン NS911・SC217T（厨房向け）は掲載しない（NS911 は出品なし）

| 記事 | 商品 | ASIN | 確認した点 |
|---|---|---|---|
| safety-sneaker | アシックス CP229 BOA | B0F6MXLPZP | 型番 1273A123 |
| safety-sneaker | アシックス CP306 BOA | B081JRB4LS | 型番 1273A029 |
| safety-sneaker | アシックス CP304 BOA | B0957NN86Y | 型番・メーカー型番 1271A030 |
| safety-sneaker | アシックス CP221 | B0DPWRXWPX | 型番 1273A118 |
| safety-sneaker | アシックス CP112 | B0957N8HC5 | 型番 1273A056 |
| safety-sneaker | アシックス CP120 | B0BN61LWCG | 型番・メーカー型番 1273A062 |
| safety-sneaker | ミズノ オールマイティ LSⅡ 11L | B08NPNNH7T | 型番 F1GA2100 |
| safety-sneaker | ミズノ オールマイティ LSⅢ 11L | B0G76XH8N7 | 型番 F1GA2600 |
| safety-sneaker | ミズノ オールマイティ LSⅢ 53L BOA | B0G772CSHM | 型番 F1GA2602 |
| safety-sneaker | ミズノ オールマイティ LC 11L | B0H65LJT8Y | 型番 f1ga261014。タイトルに「SOLVステッカー付」 |
| safety-sneaker | ミドリ安全 G3690 | B003XDWRFC | 型番・メーカー型番 G3690 |
| safety-sneaker | ミドリ安全 G4690 | B0DDK1DH31 | 型番 G4690 |
| safety-sneaker | ミドリ安全 G4695 | B0DDK138CW | 型番 G4695 |
| safety-sneaker | ミドリ安全 G4590 | B0DNM6L3KJ | 型番 G4590 |
| safety-sneaker | ミドリ安全 G4550 | B0DNM5RWXN | 型番 G4550 |
| safety-sneaker | ミドリ安全 PF-110 | B00CR4EHS8 | メーカー型番 PF-110-BK-27.0 |
| safety-sneaker | ミドリ安全 PF-117Boa | B07SVGXDBY | 型番 PF-117 Boa |
| safety-sneaker | シモン KN717 | B0D8PNV5TS | メーカー型番 KN717、型番欄 2313930（公式の製品コードと一致） |
| safety-sneaker | シモン KN117 | B0CGDGCRCW | 型番 KN117 ブラック |
| safety-sneaker | シモン KN111 | B0CGDCNRYW | 型番 KN111 ブラック |
| safety-sneaker | シモン KN118 | B0CGDBW62H | 型番 KN118 ブラック |
| safety-sneaker | シモン LA12 | B0G38HFZB3 | 型番欄 1190000（公式の製品コードと一致）、タイトルに LA12 |
| safety-sneaker | シモン 8911 | B096FLYJL4 | 型番 8911 |
| safety-sneaker | シモン 8918 | B096FLT2FP | 型番 8918 |
| safety-sneaker | シモン SL12RE | B0DZ5KLL76 | 型番欄 1709361（公式の製品コードと一致）、タイトルに SL12RE |
| safety-sneaker | タルテックス AZ-51622 | B004OCQI92 | 型番 AZ-51622 |
| safety-sneaker | タルテックス AZ-51649 | B073GZ7TS7 | 型番 AZ51649-010-24.5 |
| safety-sneaker | タルテックス AZ-51651 | B07873TBKL | 型番 51651 |

## 2026-10-23 ニューバランス5件（safety-sneaker）

運営者が Claude in Chrome で確認（お届け先＝日本）。記録は `docs/sources/safety_shoes_newbalance_amazon_2026-10-23.csv`。5件ともカテゴリは「ファッション › メンズ › シューズ › 安全靴・作業靴」（8%）。

- PO-221 以外は、型番欄が「PL-」「BS-」「NY-」「HB-」とシリーズ名だけで、色番号（331・118 など）はバリエーションの色名にだけ出る。ニューバランスの品番は「シリーズ＋色番号」で、カタログの仕様はシリーズ単位で共通のため、ブランド＋シリーズ名の一致と色名の色番号で採用した
- 開いた子 ASIN と、登録情報欄の ASIN 表記が違う（例：PL-331 は B0BZBRFD28 を開いて、登録情報は B0F3HVG1J6）。記事には開いた子 ASIN を使った
- 出品タイトルの「ハイカット」「面ファスナー」「ベルクロ」はカタログの仕様欄にないため、記事には書かない

| 記事 | 商品 | ASIN | 確認した点 |
|---|---|---|---|
| safety-sneaker | ニューバランス ポートランド PL-331 | B0BZBRFD28 | 子（26.0cm 3E・色 331）。型番欄「PL-」 |
| safety-sneaker | ニューバランス ボストン BS-118 | B0BZBLFWNZ | 子（26.0cm 3E・色 118）。型番欄「BS-」 |
| safety-sneaker | ニューバランス ニューヨーク NY-282 | B0BZBKSK2F | 子（26.0cm 3E・色 282）。型番欄「NY-」 |
| safety-sneaker | ニューバランス ポーツマス PO-221 | B0DHH1VFCW | 子（26.0cm 3E・色 221）。型番欄・メーカー型番 PO-221 で一致 |
| safety-sneaker | ニューバランス ハリスバーグ HB-114 | B0F73ZRK8B | 子（26.0cm 3E・色 114）。型番欄「HB-」 |

## 2026-10-23 作業用ヘルメット（work-helmet）に設定した16件

運営者が Claude in Chrome で確認（お届け先＝日本）。記録は `docs/sources/helmet_amazon_2026-10-23.csv`。

- 15件はカテゴリが「産業・研究開発用品 › 安全・保護用品 › ヘルメット」（紹介料率 4.00%。Amazon アソシエイトの紹介料率表で確認）
- トーヨー No.80（ケーボー）は「ドラッグストア › シニアサポート・介護 › … › 頭部ヘッドカバー」の出品（5.00%）と「産業・研究開発用品」の出品がある。型番欄が NO.80 と一致する B0HJWNXWCQ（ドラッグストア）を採用。産業・研究開発用品の B01CZJ4E64 は型番欄が「md1493_01」で一致しない
- ブランド欄が販売店名（「まもる君」「国光社」）の出品があり、採用しない。谷沢 ST#144-EPA の「まもる君」出品は「耳あご紐セット」
- 型番欄の末尾に色コードが付く出品が多い（谷沢「-W1-J」「-B1-J」、トーヨー「シロ」、No.390F-OT の「-SS」は公式の品番一覧の No.390F-OTSS と同じ色の組み合わせ）
- ミドリ安全 SC-11BV は型番欄が「SC11BV」だけで、RA・KP の違いはタイトル（「KPなし」「KP付」）で判断した。色違いの子に「(× 4)」「(× 5)」の複数個入りがあるため、1個の子 ASIN を採用
- 谷沢 ST#103B-JPZ は白の子が見当たらず、ブルーの子を採用

| 記事 | 商品 | ASIN | 確認した点 |
|---|---|---|---|
| work-helmet | トーヨー No.170 | B001QU387K | 型番 NO.170（白） |
| work-helmet | トーヨー No.170F-OT | B004ATOU3U | 型番 NO.170F-OT（白） |
| work-helmet | トーヨー No.110F | B002WYK31I | 型番 NO.110F（白） |
| work-helmet | トーヨー No.170LF-OT | B00E195S5I | 型番 NO.170LF-OT シロ |
| work-helmet | トーヨー No.170SF-OT | B00E195QUU | 型番 NO.170SF-OT シロ |
| work-helmet | トーヨー No.390F-OT | B003JKRJ4S | 型番 NO.390F-OT-SS（白／スモーク） |
| work-helmet | トーヨー No.260F | B004ATOUHG | 部品番号 NO.260F（白）。ブランド欄なし、メーカー欄がトーヨー |
| work-helmet | トーヨー No.80（ケーボー） | B0HJWNXWCQ | 型番 NO.80（白）。ドラッグストアのカテゴリ |
| work-helmet | 谷沢 ST#0169-EZ | B009O53J1E | メーカー型番 st0169ez、タイトルに ST#0169-EZ |
| work-helmet | 谷沢 ST#0123-JZ | B09PZRJ53S | メーカー型番 ST#0123-JZ(EPA) |
| work-helmet | 谷沢 ST#01230-JZ | B0BQ264B3K | 型番 01230-JZ W-1 |
| work-helmet | 谷沢 ST#103B-JPZ | B0BHYT2G6R | 型番 103B-JPZ-B1-J（ブルー） |
| work-helmet | 谷沢 ST#0169L-FZ | B00GH1L5EG | 型番 ST#0169L-FZ。タイトルに「※廃番予定」（公式ページには記載なし） |
| work-helmet | 谷沢 ST#144-EPA | B009L2Z2YC | 型番 144-EPA |
| work-helmet | ミドリ安全 SC-11BV RA | B002SOLK64 | 型番 SC11BV、タイトル「SC11BV RA KPなし」 |
| work-helmet | ミドリ安全 SC-11BV RA KP | B002SOP8NK | 型番 SC11BV、タイトル「SC11BV RA KP付」 |

## 2026-10-24 保護メガネ（safety-glasses）に設定した16件

運営者が Claude in Chrome で確認（お届け先＝日本）。記録は `docs/sources/safety_glasses_amazon_2026-10-24.csv`。

- 15件はカテゴリが「産業・研究開発用品 › 安全・保護用品 › 保護メガネ・防災面 › 保護メガネ」（4.00%）。山本光学 SN-711（B000UYPVKK）だけ「ホーム＆キッチン › 生活雑貨」（3.00%）
- 山本光学は、同じ品番でレンズのコート違い（PET／PET-AF）や色違いが同じ親の出品にまとまっている。型番欄にコートの種類が入らないことが多く、PET-AF・PAF はタイトルかバリエーション名で確認した
- ブランド欄が販売店（アズワン）や GENERIC の出品、「(× 3)」「(× 5)」などの複数個入り、スペアレンズは採用しない
- 山本光学 YS-210（B0874LJCMY）とトーヨー No.1340-S（B0047MFJHQ）は「すべての出品を見るのみ」

| 記事 | 商品 | ASIN | 確認した点 |
|---|---|---|---|
| safety-glasses | 山本光学 LF-101 | B007628JA8 | メーカー型番 LF-101 |
| safety-glasses | 山本光学 LF-103 | B007628JOO | メーカー型番 LF-103 |
| safety-glasses | 山本光学 SN-610 PAF | B0D5YGFY1J | メーカー型番 SN-610、タイトルに【PAF(パフ)】 |
| safety-glasses | 山本光学 SN-610 SMK PAF | B0GSZ4DKMP | メーカー型番 SN-610 SMK |
| safety-glasses | 山本光学 SN-711 | B000UYPVKK | メーカー型番 SN711。カテゴリはホーム＆キッチン（3%） |
| safety-glasses | 山本光学 SN-730 | B002P98IHQ | 型番 SN-730（クリア） |
| safety-glasses | 山本光学 YS-210 | B0874LJCMY | メーカー型番 YS-210 |
| safety-glasses | 山本光学 YS-390 | B00Q4T7YSC | メーカー型番 YS390PETAFBLK |
| safety-glasses | 山本光学 YS-390G | B09SZ9V4HX | メーカー型番 YS-390G |
| safety-glasses | 山本光学 NO.337 PET-AF | B00IK8EOV0 | 型番 NO.337、バリエーション名に PET-AF |
| safety-glasses | 山本光学 NO.338（ノンコート） | B000TGFHQM | 型番欄なし、タイトルに「NO.338 … クリア ノンコート」 |
| safety-glasses | 山本光学 NO.340 PET-AF | B005GDX9FE | 型番 NO.340、タイトルに PET-AF |
| safety-glasses | 山本光学 NO.360 PET-AF | B00IK8ESDO | 型番 NO.360、タイトルに PET-AF |
| safety-glasses | 山本光学 SN-737 | B00IK8ESDY | 型番 SN-737 |
| safety-glasses | トーヨー No.1340-C | B0016V69MA | メーカー型番 NO.1340-C |
| safety-glasses | トーヨー No.1340-S | B0047MFJHQ | メーカー型番 NO.1340-S |

## 2026-10-24 防じんマスク（dust-mask）に設定した7件

運営者が Claude in Chrome で確認（お届け先＝日本）。記録は `docs/sources/dust_mask_amazon_2026-10-24.csv`。6件ともカテゴリは「産業・研究開発用品 › 安全・保護用品 › 産業用マスク › …」（4.00%）。末尾の階層は「使い捨てカップ型防塵マスク」「フィルター式防塵・防毒マスク」など出品ごとに違う。

- トーヨーは入数違いが別品番（No.1700 は5枚入り、No.1700-A は20枚入り）。仕様は同じなので、購入可能な20枚入りの「-A」を採用
- 13品番のうち6品番は Amazon に出品がない（上の未設定の表）。山本光学 3200-A は出品がなく、同じシリーズの 3200-CF に差し替えた

| 記事 | 商品 | ASIN | 確認した点 |
|---|---|---|---|
| dust-mask | トーヨー No.1700（リンク先は No.1700-A） | B001RS4USW | 型番 NO.1700-A 20PC |
| dust-mask | トーヨー No.1702（リンク先は No.1702-A） | B000W9FTO6 | 型番 NO.1702-A20PCS |
| dust-mask | トーヨー No.1732（リンク先は No.1732-A） | B001SX84GU | 型番 NO.1732-A20PCS |
| dust-mask | トーヨー No.1733（リンク先は No.1733-A） | B001SXANF0 | 型番 NO.1733-A20PCS |
| dust-mask | トーヨー No.1520 | B09GV2RGHX | 型番 No.1520（ミディアムグレー） |
| dust-mask | 山本光学 7700 | B077SCCQC5 | 型番 7700（20枚入り、排気弁なし） |
| dust-mask | 山本光学 3200-CF | B0BHKD8MN1 | 型番・メーカー型番 3200-CF、20枚入り。出品がない 3200-A の代わりに掲載（2026-10-24 追加確認、`docs/sources/dust_mask_amazon_3200-CF_2026-10-24.csv`） |

## 2026-10-24 脚立（stepladder）に設定した20件

運営者が Claude in Chrome で確認（お届け先＝日本）。記録は `docs/sources/stepladder_amazon_2026-10-24.csv`。16件ともカテゴリは「産業・研究開発用品 › 物流・保管用品 › はしご・脚立 › …」（4.00%）。末尾は「脚立」「はしご兼用脚立」「踏み台」と出品ごとに違う。

- 同じ型式の「（法人限定）」出品は、ブランド欄が「ノーブランド品」なので採用しない
- アルインコの MR-W・MSS-FX・KUR はカインズでも売られているが、アルインコ公式に載っていることを確認した（ホームセンター限定の型番ではない）

| 記事 | 商品 | ASIN | 確認した点 |
|---|---|---|---|
| stepladder | 長谷川工業 RM-50a | B0DZN3DJBZ | メーカー型番 RM-50a |
| stepladder | 長谷川工業 RM-75a | B0DZNH4B9F | メーカー型番 RM-75a |
| stepladder | 長谷川工業 RZ-06c | B085J1WJR6 | 型番 RZ-06c（カテゴリ「脚立」の出品。「踏み台」の B07Z5SPXQZ は採用しない） |
| stepladder | 長谷川工業 RZ-09c | B085J2GLDP | 型番 RZ-09c |
| stepladder | 長谷川工業 RZ-12c | B085J2LY8S | 型番 RZ-12c |
| stepladder | 長谷川工業 RS-09c | B09TSZGBCK | 型番 RS-09c |
| stepladder | 長谷川工業 RS-12c | B09TSZ8ZDB | 型番 RS-12c |
| stepladder | 長谷川工業 RD-09c | B09Q5MX279 | 型番 RD-09c |
| stepladder | 長谷川工業 RD-12c | B09Q5W7GV8 | 型番 RD-12c |
| stepladder | アルインコ MR60W | B07DRDMM1S | メーカー型番 MR-60W（公式は MR60W、ハイフンの有無だけ違う） |
| stepladder | アルインコ MR90W | B00ME6MIQC | 型番 MR90W |
| stepladder | アルインコ MR120W | B00ME6PT9K | 型番 MR120W |
| stepladder | アルインコ MSS90FX | B014K5FNY8 | 型番 MSS90FX |
| stepladder | アルインコ MSS120FX | B014K5FN02 | 型番 MSS120FX。確認時「すべての出品を見るのみ」 |
| stepladder | アルインコ KUR90 | B0CHM7QWPS | メーカー型番 KUR90 |
| stepladder | アルインコ KUR120 | B0CHMC56TJ | 型番 KUR120 |
| stepladder | アルインコ BS90FX | B01N3TGRIZ | 型番 BS90FX（「BS-90FX」表記でブランド欄「CS(シーエス)」の出品は採用しない） |
| stepladder | アルインコ BS120FX | B01N3L6FUH | 型番 BS120FX。確認時「すべての出品を見るのみ」 |
| stepladder | アルインコ MXA-90W | B01IUS5QLQ | 型番 MXA90W（公式は MXA-90W、ハイフンの有無だけ違う） |
| stepladder | アルインコ MXA-120W | B01IUS5T2C | 型番 MXA120W（同上） |

## 点検の記録

| 日付 | 内容 |
|---|---|
| 2026-12-01 | 全498件の Amazon 商品ページを自動で取得（お届け先を日本に変える操作は権限で止められたため、在庫・「現在お取り扱いできません」の判定はできず、ページの有無と商品名の照合だけ）。497件は表示でき、商品名の差し替わりなし。B0BZKYNXTR（大和屋 マテルナ）はページ消失（404）でリンクを外した。無印良品・LOWYA の名前で照合した11件は、Amazon の寸法・重量欄が公式と一致（読めた範囲）。出典の公式ページ642件：DCM（メンテナンス中で一時的に表示できず）と従来から自動アクセスを断るサイト（無印良品・ベルメゾン・アシックス・エレコム・イスカなど）以外は表示できた。京セラ CFF-G26A-BBR は新ドメイン kyocera-kitchen.com へ移転（仕様は一致、出典を更新）、サーモス KFI-026 の個別ページはシリーズページへ転送（仕様は一致）、モンベルの温度表示の説明ページは消失（製品ページの説明に差し替え）。KTC CMPC0253・0503・0504・2004・3004 は公式の一覧で生産終了の打ち消し線（記事に注記、掲載を続けるかは運営者に確認中）。ミズノ オールマイティ LSⅡ 11L は限定色だけが生産・販売終了で通常品は継続。PR 枠：Audible の Amazon ページは期間限定キャンペーンの案内に変わっていたため、Audible 公式サイトのよくある質問（30日間の無料体験・自動更新・ダウンロード）に合わせて文面を直した。Kindle+ は記載どおり |
| 2026-10-21 | 全123件の Amazon 商品ページを確認。122件は表示・出品あり（カート表示がなくても「すべての出品を見る」から買える状態を含む）。B01AUM4THC（オースプラス5.0L）のみ取り扱い終了でリンクを外した。出典の公式ページ124件はすべて表示できた（curl で 403/429/503 になるサイトはブラウザで確認） |

## 2026-10-24 店の自社企画品を追加（無印良品・LOWYA・ケユカ・スタンダードプロダクツ・3COINS）

運営者が Claude in Chrome で各社の公式通販の仕様欄と Amazon の出品を確認して転記した（`docs/sources/lifestyle_brands_2026-10-24.csv`）。ルールは CLAUDE.md の「自社ブランド品」の項目。

- 一次情報：無印良品 公式ネットストア、LOWYA 公式通販、ケユカ 公式オンラインショップ、Standard Products ネットストア（ダイソーネットストア内）、3COINS 公式通販（PAL CLOSET）
- 追加：保存容器12、まな板9、キッチンスケール4、姿見5、LEDランタン1、モバイルバッテリー6、子ども用収納3、キャリーケース3（`dimensionsVerified: false`、計43）
- 重量が「梱包材含む」としか書かれていない無印良品の製品は、重量を空欄にした。無印良品 木製ミラーの重量欄は「10.5」で単位がないため空欄
- 載せなかったもの：スタンダードプロダクツの LED残量表示機能付きモバイルバッテリー（JAN の事業者コード 4984279 がほかの商品の 4550480 と違い、自社企画品か確かめられない）、スタンダードプロダクツのソーラーライト（飾り用で明るさの記載なし）、3COINS の 2WAYライト（明るさ・点灯時間の記載なし）、無印良品 アルミハードキャリーケース 34L（外寸の記載なし）、LOWYA スクーディ 学習椅子（イス単体で座面の高さの記載なし）
- 見つからなかったもの：無印良品の LEDランタン本体・ラゲッジスケール・アウトドア用チェア／テーブル、ケユカと 3COINS の姿見（卓上ミラーのみ）、3COINS の子ども用収納・ラゲッジスケール、スタンダードプロダクツのキャリーケース、LOWYA のモニターアーム

### Amazon の ASIN を設定した11件

決め方は上の「決め方」と同じ（ブランド欄とタイトルの一致）。無印良品の出品はタイトルに公式の JAN・商品番号がないため、商品名とサイズ（または型番）で照合した。記事の備考にも照合の方法を書いた。

| 記事 | 商品 | ASIN | 確認した点 |
|---|---|---|---|
| food-container | 無印良品 粉もの保存容器 1.5L | B08N6JZSDG | 商品名・容量（タイトルの型番 MDB69A8A と公式 JAN の対応は未確認）。ホーム＆キッチン |
| cutting-board | 無印良品 やわらかいまな板 小 | B0C2YCYN1Y | 商品名・サイズ。ホーム＆キッチン |
| cutting-board | 無印良品 軽いまな板 小 | B0C2YCPQM8 | 商品名・サイズ。ホーム＆キッチン |
| cutting-board | 無印良品 ひのき調理板・薄型・大 | B01KM451AW | 商品名・サイズ。ホーム＆キッチン |
| kitchen-scale | 無印良品 ソーラークッキングスケール SD-005 | B00ZRNBQDA | 型番 SD-005。ホーム＆キッチン |
| full-length-mirror | 無印良品 木製ミラー ラバーウッド材 | B0D21ZWNR5 | 商品名・サイズ。ホーム＆キッチン |
| full-length-mirror | 無印良品 パイン材ミラー | B0C2YCS8NG | 商品名・サイズ。ホーム＆キッチン |
| full-length-mirror | LOWYA ミラロール（幅30） | B083TG5PYR | 商品名・幅（Amazon に商品番号の表記なし。販売元 LOWYA）。ホーム＆キッチン |
| mobile-battery | 無印良品 MJ-PSMB100 | B0D5CW31WL | 型番。家電＆カメラ（2%） |
| mobile-battery | 無印良品 MJ-PSMB50 | B0D5CW7XLN | 型番。家電＆カメラ（2%） |
| kids-storage | LOWYA ペティララ（幅68） | B09P32SLXM | 商品名・幅（Amazon に商品番号の表記なし。販売元 LOWYA）。ホーム＆キッチン |

- キャリーケースの無印良品 36L（B0GHYDM1P7、ファッション）は `asin` に入れたが、`dimensionsVerified: false` のため比較表に出ない。Amazon 側が2026年仕様と同じかは未確認
- LOWYA インシア（幅64）は似た名前の出品（B0BQY6YX1W）があるが、同じ製品か判断できないためリンクしていない
- 次の点検で、名前で照合した出品（無印良品・LOWYA）は商品ページの仕様と公式の仕様が合っているかを見る

## 2026-10-25 コーキング（caulking）・接着剤（adhesive）に設定した47件

運営者が Claude in Chrome で確認（お届け先＝日本）。記録は `docs/sources/caulk_adhesive_amazon_2026-10-25.csv`。

- カテゴリは48件中43件が「産業・研究開発用品 › 接着・補修 › …」（4.00%、2026-10-23 に紹介料率表で確認済みのカテゴリ）。記事の料率は 4.00% のまま
- ほかのカテゴリ：すきまキレイ＝ドラッグストア（5.00%）、EP001N・スーパーX2＝DIY・工具・ガーデン、スーパーXデュオ＝スポーツ＆アウトドア、PPXセット＝文房具・オフィス用品。この3カテゴリの料率は紹介料率表（ログインが必要）で未確認
- 目地シールは公式の HJ-136（100g／箱）の出品がなく、同じ製品のブリスター包装 HJ-137（公式ページに記載あり）を採用
- 色違いは代表の1色（8060プロ＝クリア、POSシール＝グレー、POSシールLM・S700NB＝アイボリー）。スーパーXデュオ・SU プレミアムクイックはタイトルに品番がなく、JAN で検索して一致した出品
- 運営者のメモ「木部シールは公式で未検出」は古い情報（公式ページ productcd 20059 で確認済み）

| 記事 | 商品 | ASIN | カテゴリ |
|---|---|---|---|
| caulking | セメダイン バスコークN | B0036X15PC | 産業・研究開発用品 |
| caulking | セメダイン スーパーシール | B00476SIAC | 産業・研究開発用品 |
| caulking | セメダイン 目地シール | B000TGHQUW | 産業・研究開発用品 |
| caulking | セメダイン すきまキレイ | B0CMZS4HH2 | ドラッグストア |
| caulking | セメダイン 8060プロ | B001D7H3EA | 産業・研究開発用品 |
| caulking | セメダイン 8070プロ | B000TGHQU2 | 産業・研究開発用品 |
| caulking | セメダイン POSシール | B000TGHEJU | 産業・研究開発用品 |
| caulking | セメダイン POSシールマルチ | B003B3JA2M | 産業・研究開発用品 |
| caulking | セメダイン POSシールクリア | B0CNJP9SQ3 | 産業・研究開発用品 |
| caulking | セメダイン POSシールLM | B00HH1PLW2 | 産業・研究開発用品 |
| caulking | セメダイン POSシールスピード | B003B3F8ZK | 産業・研究開発用品 |
| caulking | セメダイン S700NB | B00BPGPJNG | 産業・研究開発用品 |
| caulking | コニシ ボンド バスボンドQ | B002YMQHI6 | 産業・研究開発用品 |
| caulking | コニシ ボンド シリコンコーク | B002P8YUK6 | 産業・研究開発用品 |
| caulking | コニシ ボンド シリコンコーク 防カビ剤入り | B001HPKSNG | 産業・研究開発用品 |
| caulking | コニシ ボンド シリコンシーラント | B000TGCY4K | 産業・研究開発用品 |
| caulking | コニシ ボンド 変成シリコンコーク | B00HCF1FU0 | 産業・研究開発用品 |
| caulking | コニシ ボンド 変成シリコンコークQ | B003QN3Q36 | 産業・研究開発用品 |
| caulking | コニシ ボンド 変成シリコンコークNBクイック | B015QY361O | 産業・研究開発用品 |
| caulking | コニシ ボンド 変成シリコンコーク クリヤー | B09JZ4RBJD | 産業・研究開発用品 |
| caulking | コニシ ボンド 変成シリコンコーク ノンブリードLM | B07Y1LRK68 | 産業・研究開発用品 |
| caulking | コニシ ボンド 変成シリコンシーラント | B0058MIFIY | 産業・研究開発用品 |
| caulking | コニシ ボンド ウレタンコーク | B000TGAQY0 | 産業・研究開発用品 |
| caulking | コニシ ボンド 多用途シール | B0050H6A84 | 産業・研究開発用品 |
| caulking | コニシ ボンド 木部シール | B002YMJJ6S | 産業・研究開発用品 |
| adhesive | セメダイン ハイスーパー5 | B003SJVNQ0 | 産業・研究開発用品 |
| adhesive | セメダイン ハイスーパー30 | B003SLFYWM | 産業・研究開発用品 |
| adhesive | セメダイン エクセルエポ | B00476N2F8 | 産業・研究開発用品 |
| adhesive | セメダイン ハイクイック | B000W9KX56 | 産業・研究開発用品 |
| adhesive | セメダイン スーパー（エポキシ） | B0036WG31O | 産業・研究開発用品 |
| adhesive | セメダイン EP001N | B000TGCWMY | DIY・工具・ガーデン |
| adhesive | セメダイン ハイスーパータフ | B0BDZ689XR | 産業・研究開発用品 |
| adhesive | セメダイン スーパーX | B000TGFFI2 | 産業・研究開発用品 |
| adhesive | セメダイン スーパーX2 | B000TGNY26 | DIY・工具・ガーデン |
| adhesive | セメダイン スーパーXゴールド | B000W9HCTG | 産業・研究開発用品 |
| adhesive | セメダイン スーパーXハイパーワイド | B00DUSOJE2 | 産業・研究開発用品 |
| adhesive | セメダイン スーパーXデュオ | B08VN5Z44J | スポーツ＆アウトドア |
| adhesive | セメダイン PPXセット | B007E3TG0G | 文房具・オフィス用品 |
| adhesive | コニシ ボンド ハイスピードエポ | B002YL01DO | 産業・研究開発用品 |
| adhesive | コニシ ボンド クイック5 | B000TGCWEM | 産業・研究開発用品 |
| adhesive | コニシ ボンド Eセット | B003OKSWDA | 産業・研究開発用品 |
| adhesive | コニシ ボンド クイックメンダー | B000W9HCNW | 産業・研究開発用品 |
| adhesive | コニシ ボンド MOS8 | B0044C65DQ | 産業・研究開発用品 |
| adhesive | コニシ ボンド ウルトラ多用途SU | B000W9HGAQ | 産業・研究開発用品 |
| adhesive | コニシ ボンド ウルトラ多用途SU プレミアムクイック | B08RCYKYL6 | 産業・研究開発用品 |
| adhesive | コニシ ボンド ウルトラ多用途SU プレミアムソフト | B005SNFU68 | 産業・研究開発用品 |
| adhesive | コニシ ボンド ウルトラ多用途SU プレミアムハード | B005SO23SK | 産業・研究開発用品 |

## 2026-11-03 突っ張り棚（tension-shelf）に設定した45件

運営者が Claude in Chrome で確認（`docs/sources/tension_shelf_amazon_2026-11-03.csv`）。

- 平安伸銅工業の突っ張り棚31件は、すべてブランド欄「平安伸銅工業」・タイトルの型番が公式と一致。カテゴリは30件が「ホーム＆キッチン › 収納用品 › つっぱり棒・つっぱり棚」、TNS-M だけ「ホーム＆キッチン › 家具 › 収納家具 › オープンシェルフ・ラック」。記事の料率は 3.00%（ホーム＆キッチン）
- ラブリコ8件（本文の表）は Amazon の型番が色ごとの公式型番（BXO-81・IXK-21 など）。カテゴリは「DIY・工具・ガーデン」5件・「ホーム＆キッチン」2件・「DIY・工具・ガーデン › 建築金物」1件（STAPLER FIX）。DIY・工具・ガーデンの料率は未確認
- STAPLER FIX は確認表の JAN が通常版のものだった（2026-11-03 に修正済み）。Amazon の出品は DXW-1（B07CVBYX18）で、公式の STAPLER FIX の型番と一致
- LOWYA 6件（本文の表）は Amazon に LOWYA の商品番号の表記がなく、出品者 LOWYA・名称・幅（ドアーツは高さも）で照合。Amazon の「商品コード」は公式サイトの商品番号と別の体系

| 記事 | 商品 | ASIN | カテゴリ |
|---|---|---|---|
| tension-shelf | 平安伸銅工業 突っ張り棚 隙間収納（SMR-23） | B00C1STJ1U | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 隙間収納（SMR-13） | B00C1STJE2 | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 隙間収納（SMR-24） | B00C1STM5S | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 隙間収納（SMR-14） | B00C1STJBU | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚（TS-35） | B00DILSEV0 | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 メッシュ（TNR-S） | B0C42P6YJC | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 スリムメッシュ（TNS-S） | B0C42NYM5H | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚（TS-45） | B002NHYOVE | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 強力 ミニ（TAI-8） | B002WQJLIC | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 強力（TAI-5） | B000MU9OVY | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 伸縮突っ張り棚 強力（KB-63） | B005EP348Q | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚（TS-65） | B002NIY10C | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 強力 ワイドメッシュ（TDW-M） | B0C42FC2YC | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 強力 メッシュ（TDR-M） | B0C42JYTJL | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚（TPR-M） | B0C428GNVZ | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 メッシュ（TNR-M） | B0C42CB7GN | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 スリムメッシュ（TNS-M） | B0C4296399 | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 強力 メッシュ（TAI-7） | B000MU9Q0I | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 強力（TAI-20） | B00I0N3Z3I | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 強力（TAI-2） | B000MU9OYQ | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 強力（TAI-1B） | B07WRLBJXG | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 強力 ワイド メッシュ（TAI-17） | B002WQOWK4 | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 超強力 ワイド メッシュ（RB-11） | B00392BWVW | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 超強力 ワイド（RA-11） | B00392DP7G | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 伸縮突っ張り棚 強力（KB-75） | B005MUEURC | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 メッシュ（TNR-LWH） | B0DYN9HK7V | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 強力 ワイドメッシュ（TDW-LWH） | B0DYNXQXT7 | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 強力 メッシュ（TDR-LWH） | B0DYMLGQBF | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 強力（TAI-3） | B000MU9P1I | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 超強力 ワイド メッシュ（RB-12） | B0057KKR2E | ホーム＆キッチン |
| tension-shelf | 平安伸銅工業 突っ張り棚 超強力 ワイド（RA-12） | B001CNIAE2 | ホーム＆キッチン |
| tension-shelf | ラブリコ 2×6アジャスター ライト（BX-81） | B09TR93391 | ホーム＆キッチン |
| tension-shelf | ラブリコ 2×4アジャスター ライト（BX-1） | B09TR98T15 | ホーム＆キッチン |
| tension-shelf | ラブリコ 1×4アジャスター アイアン（IX-21） | B07B4YXXBM | DIY・工具・ガーデン |
| tension-shelf | ラブリコ 2×4アジャスター アイアン（IX-1） | B07B4W2HTJ | DIY・工具・ガーデン |
| tension-shelf | ラブリコ 強力タイプ 2×4アジャスター (使用荷重40kg)（EX-1） | B083WKG6JH | DIY・工具・ガーデン |
| tension-shelf | ラブリコ 2×4アジャスター STAPLER FIX（DXW-1） | B07CVBYX18 | DIY・工具・ガーデン |
| tension-shelf | ラブリコ 1×4アジャスター（DX-21） | B071HDY6Q4 | DIY・工具・ガーデン |
| tension-shelf | ラブリコ 2×4アジャスター（DX-1） | B01HTRVZ0A | DIY・工具・ガーデン |
| tension-shelf | LOWYA ポストン 突っ張り収納 幅45 | B0976T2MMY | ホーム＆キッチン |
| tension-shelf | LOWYA ドアーツ 突っ張り本棚 幅60 | B0DVKY3TWT | ホーム＆キッチン |
| tension-shelf | LOWYA ラピスト 突っ張り収納 幅80 | B09RK1KVNP | ホーム＆キッチン |
| tension-shelf | LOWYA アーチメオリック 突っ張り収納 幅80 | B0H354Z7S8 | ホーム＆キッチン |
| tension-shelf | LOWYA メオリック 突っ張り収納 幅80 | B08HN2XJNR | ホーム＆キッチン |
| tension-shelf | LOWYA アプレント ミラー付き突っ張り棚 幅80 | B09HRKX52R | ホーム＆キッチン |

### 2026-11-03 追加：ニトリ（突っ張り棚）

運営者の転記（`docs/sources/tension_shelf_nitori_2026-11-03.csv`）。ブランド欄はいずれも「ニトリ(NITORI)」。

| 記事 | 商品 | ASIN | カテゴリ |
|---|---|---|---|
| tension-shelf | ニトリ メッシュつっぱり棚 奥行24cm（8540163） | B0DHGBJVNL | ホーム＆キッチン |
| tension-shelf | ニトリ ポールスライド棚 Sサイズ（8540161） | B0DHGBW9Z8 | ホーム＆キッチン |
| tension-shelf | ニトリ つっぱりポールスライド棚 幅118-190cm（8542078） | B0DDPH1BPY | ホーム＆キッチン（出品名「強力つっぱり棚 L PW118-190 N」、名称・幅で照合） |
| tension-shelf | ニトリ つっぱりトイレ収納ラック（8500967）※本文の表 | B0D984KRM1 | ホーム＆キッチン |
| tension-shelf | ニトリ つっぱりラック ヒルデ（8791418）※本文の表 | B0CHMWZWR5 | ホーム＆キッチン |
| tension-shelf | ニトリ 突っ張り壁面収納パンチングボード Nポルダ（8791575）※本文の表 | B0CHM7J96Z | ホーム＆キッチン（Amazon はミドルブラウン 8791571） |

- ポールスライド棚 幅63-93cm・ポールつっぱり棚 幅73-112cm と、本文の表のほかの13行は Amazon で見つからず、リンクなし

### 2026-11-12 追加：脚立10台・Anker 8製品（ASIN 未設定）

メーカー公式で仕様を確認して追加。ASIN は未設定（転記テンプレート `docs/sources/stepladder_battery_amazon_template_2026-11-12.csv`）。A1256 も未設定のまま。

| 記事 | 商品 |
|---|---|
| stepladder | RS-15c |
| stepladder | RD-15c |
| stepladder | RAX-09d |
| stepladder | RAX-12d |
| stepladder | RAX-15d |
| stepladder | MR150W |
| stepladder | KUR150（ブラック） |
| stepladder | MSS150FX（シエロ） |
| stepladder | BS150FX（シエロブラック） |
| stepladder | MXA-150W（ワイドステップ） |
| mobile-battery | Anker Power Bank (10000mAh, 30W)（A1256） |
| mobile-battery | Anker Power Bank (10000mAh, 22.5W, 2 Ports)（A1388） |
| mobile-battery | Anker Zolo Power Bank (10000mAh, 30W, Built-In USB-Cケーブル)（A1688） |
| mobile-battery | Anker Nano Power Bank (10000mAh, 45W, 巻取り式 USB-Cケーブル)（A1638） |
| mobile-battery | Anker Power Bank (10000mAh, Fusion, Built-In USB-C ケーブル)（A1637） |
| mobile-battery | Anker MagGo Power Bank (10000mAh, Slim)（A1664） |
| mobile-battery | Anker Nano Power Bank (5000mAh, MagGo, Slim)（A1665） |
| mobile-battery | Anker Power Bank (20000mAh, 22.5W, Built-In USB-C ケーブル)（A1647） |
| mobile-battery | Anker Power Bank (20000mAh, 30W)（A1384） |

#### 2026-11-12 ASIN 設定（運営者が Claude in Chrome で転記、Google ドライブ「Amazon ASIN一覧（19製品）」）

- 19製品すべてに ASIN を設定。商品名の型番で照合
- カテゴリ：脚立10台は「産業・研究開発用品」、Anker 9製品は「家電＆カメラ」
- 長谷川工業 RS-15c（B09TSZ5V7P）：商品名は RS-15c だが、詳細欄のメーカー型番が「RS-15b」表記。定期点検で確認する
- アルインコ MXA-150W（B01IUS5V2U）：Amazon の表記はハイフンなしの「MXA150W」
- Anker A1388（B0CQMSZBXZ）：販売元が Anker 以外（AnkerDirect の出品は見当たらず）

### 2026-11-13 追加：米びつ16・水切りラック10・浴室マグネット収納15（ASIN 未設定）

メーカー公式（アスベル・山崎実業）で仕様を確認して追加。ASIN は未設定。転記テンプレート `docs/sources/kitchen_bath_amazon_template_2026-11-13.csv`（アスベルは JAN で検索できる）。

### 2026-11-13 追加：ジャッキ21・トルクレンチ15（ASIN 未設定）

メーカー公式（大橋産業・KTC）で仕様を確認して追加。ASIN は未設定。転記テンプレート `docs/sources/car_tools_amazon_template_2026-11-13.csv`（BAL は JAN で検索できる）。

#### 2026-11-13 ASIN 設定（運営者が Claude in Chrome で転記）

- キッチン・浴室の41製品すべてに設定（`docs/sources/kitchen_bath_asin_2026-11-13.csv`）。カテゴリはすべて「ホーム＆キッチン」
  - アスベル A7514（B0G1CGXWWS）は商品名に10kg・12kgが混在、JAN は一致
  - 山崎実業の一部は黒の出品（白はアウトレット・セット商品のみのため）
- ジャッキ・トルクレンチは36製品中30製品に設定（`docs/sources/car_tools_asin_2026-11-13.csv`）。BAL No.1351・1352・1365・2060、KTC CMPC0503・CMPC3004 は Amazon に該当なし
  - カテゴリ：BAL のジャッキ・スタンドと No.2059・2069 は「車＆バイク」（2%）、No.2068 と KTC は「DIY・工具・ガーデン」（4%）
  - BAL No.7503 は Amazon の商品名の最低位（80mm）が公式（85mm）と違う。表は公式の値
- 販売元がメーカー・Amazon 以外の出品が多い（転記表の「販売元」欄）。定期点検で差し替えを確認する

#### 2026-11-14 ASIN 設定：フルハーネス・レーザー墨出し器・圧縮袋・トラベルボトル（運営者が Claude in Chrome で転記）

- 72製品中62製品で ASIN が見つかり、うち61製品に設定（`docs/sources/harness_laser_travel_asin_2026-11-14.csv`）
- 設定しなかったもの：マキタ SK40GD（出品者の三脚付き「オリジナルセット」しかないため）
- Amazon に該当なし：タジマ A4SFASS・AHASS、ツヨロン TH-521OT-OT、マイゾックス G-440SR、モンベルのバキュームパック・コンプレッションスタッフバッグ S/M/L、GoToob Mini 3-Pack（HG2180）・GoToob+ XL
- カテゴリ：ハーネスは「産業・研究開発用品」（ツヨロン 小町ハーネスだけ「ペット用品」）、墨出し器は「DIY・工具・ガーデン」、MILESTO は「ファッション」、モンベル・GoToob は「スポーツ＆アウトドア」
- ツヨロンの Amazon 商品名には「130kgまで対応」とあるが、メーカー公式の製品ページに記載がないため、表は「公式に明記なし」のまま
- GoToob+ の Amazon 商品名の寸法・容量は公式と違う（表は公式の値）

#### 2026-11-23 出典の再確認（最終確認日が 2026-09-07 の9記事）

- 自動で取得できる出典（74製品）を開き、記事の数値が公式ページに載っているかを照合。67製品は一致（単位の違い mm/cm・g/kg を含む）。仕様の変更・廃番は見つからず
- ベビーゲート・圧力鍋は全製品を確認できたため、記事の最終確認日を 2026-11-23 に更新
- 確認できなかったもの：アイリスオーヤマ（irisplaza）・エレコム・イスカ（403）、タニタ KJ-303・KJ-216 の本体重量（公式ページの静的な HTML に数値がない）
- まな板・保存容器・姿見・キッチンスケール・アウトドアチェア・寝袋には、運営者がブラウザで転記した自社ブランド品があり、これは自動で確認できないため、記事の最終確認日は据え置き

## 2026-11-24 フライパン（frying-pan）の ASIN を設定

運営者が Claude in Chrome で確認した結果（`docs/sources/frying_pan_asin_2026-11-24.csv`）から11件すべて設定。カテゴリはすべて「ホーム＆キッチン」で料率 3.00%。

- 京セラ CFF-G26A-BBR：Amazon.co.jp 販売の出品はなく、型番が一致する2ページのうち、商品名に「販売終了」と書かれていない B0GWCX9X57（販売元 SUNNET）を採用。定期点検で出品が続いているか確かめる
- リバーライト 極JAPAN 26cm：商品ページの型番は「8130-000216」でメーカー品番の表記はないが、商品名「極 ジャパン 26cm」のフライパンで一致と判断（深型・厚板・蓋付きセット・旧「極」は除外）
- セット品・まとめ買いのページは除外

## 2026-11-24 フライパン（frying-pan）追加分の ASIN

運営者の確認（`docs/sources/frying_pan_asin_2026-11-24_2.csv`）から、ツヴィリング ヴァイタリティ（B07SWHLK4Z）・プロ（B08T5YGJ9C）・バッラリーニ ヴィンチ（B0D9J1F8K7）を設定。いずれもホーム＆キッチン（3.00%）。
コレール 26cm（CSFP26SV、B0DHWQ7PNV）は、ドウシシャ公式の仕様をまだ確認できていないため比較表に入れておらず、ASIN は控えだけ。

## 2026-11-24 モバイルバッテリー：販売終了の2製品を外した

Anker 公式ページに「販売終了しました」と表示されていた A1256（10000mAh, 30W。後継は A1638）と A1647（20000mAh, 22.5W, Built-In USB-C ケーブル。後継は Anker Zolo Power Bank (20000mAh, 22.5W, Built-In USB-Cケーブル)）を、運営者の了承を得て比較表・本文の表から外した（20→18製品）。PR #16 の Codex の指摘がきっかけ。

## 2026-11-25 アウトドアチェア：生産終了の UC-1502 を外した

キャプテンスタッグ公式ページに「生産終了」と表示されていたエクスギア ロースタイル リクライニングチェア（UC-1502）を、運営者の了承を得て比較表から外した（21→20製品）。UC-1502 を基準にしていた説明・リード・結論・見出しの数値（座面高18.5cm、収納58×63×厚8cm）を残りの製品で書き直した。あわせて、既存の文の「耐荷重は70〜100kg」（コーナンのディレクターチェア120kgと食い違い）と「このページの製品は2〜4kg台」（0.34kg の製品と食い違い）も直した。

## 2026-11-25 ベビーチェア：大和屋・日本育児の記載を現在の公式に合わせた

大和屋の旧仕様ページ（yamatoya-jp.com/taberu/*/spec）が製品一覧へ転送されるようになったため、公式通販（shopyamatoya-jp.com）の製品詳細で確認し直した。
- すくすくチェアGL・スリム-J：テーブル（耐荷重約5kg）とガード・股ベルトが付いた形で説明されている。注記の「テーブルやガードは公式では別売のオプション」を直した（セーフティチェアベルト YC-05 は別売のまま）
- マテルナ：公式通販の商品は「マテルナ テーブル＆ガード」で約幅50×奥行58.5×高さ81cm・約9kg（旧 45.4cm・7kg）。幅の最小は ストッケ 46cm になったため、結論と本文の「45.4cm」を直した
- アッフル：仕様は変わらず、出典 URL のみ更新
- 日本育児 トラヴィスコンパクト：安全ベルトを「公式に明記なし」から「5点式ハーネスベルト（公式の製品説明）」に

## 2026-11-26 機内持ち込みボストンバッグ（carry-on-boston-bag）：12件すべて未設定

新しい記事のため、12件とも ASIN 未設定（リンクなしで掲載）。運営者に SiteStripe で確認してもらう転記テンプレートは `docs/sources/carry_on_boston_bag_amazon_template.csv`（JAN は公式ページに記載なし。検索リンクはブランド＋品番）。カテゴリ（バッグ・スーツケース 8% か、スポーツ＆アウトドア 4% か）も商品ページで確かめる。

**2026-12-01 設定済み**：運営者が Claude in Chrome で Amazon.co.jp を検索（Google ドライブ『調査_ボストンバッグASIN_20261201』、控え `docs/sources/boston_bag_asin_2026-12-01.md`）。12件とも品番一致の出品があり、カテゴリは12件とも「ファッション」。anello の GTM0178・AT-C2611・GT-C3341 は末尾に Z が付く別品番（Amazon.co.jp 販売）もあるが、品番が完全一致する出品を採用した。同時に baby-high-chair の日本育児 たためる木製スマートハイチェアⅢ を B00KKB4ZWS（ブラウン、メーカー直営 eBaby-Select by nihonikuji）で設定。


## 2026-12-03 子ども用自転車ヘルメット（kids-bike-helmet）：18件すべて未設定

新しい記事のため、18件とも ASIN 未設定（リンクなしで掲載）。運営者に SiteStripe で確認してもらう転記テンプレートは `docs/sources/kids_bike_helmet_amazon_template.csv`（JAN は公式ページに記載なし。検索リンクはブランド＋商品名、ブリヂストンは品番）。OGKカブトは同じ商品名でサイズ違い（FOOMY・ARCA・BUNNY-HOP・AILE）があるため、頭囲（例：47〜50cm）が一致する出品を選ぶ。JOLY はハットタイプとキャップタイプを別に確かめる。カテゴリ（スポーツ＆アウトドア＞自転車 か、ベビー＆マタニティ か）も商品ページで確かめる。

## 2026-12-07 ゴミ袋45L（garbage-bag-45l）・食品用ラップ（food-wrap）：ASIN 未設定

新しい記事のため、すべて ASIN 未設定（リンクなしで掲載）。Claude in Chrome への依頼文は `docs/chrome_requests_2026-12-07_garbage_wrap_asin.md`（ゴミ袋22件・ラップ26件。カインズ・トップバリュのゴミ袋・セブン・ザ・プライスは Amazon での取り扱いを確かめていないため対象外）。カテゴリと料率も商品ページで確かめる。

- ダイソーの品（ゴミ袋2件・ラップ6件）は、JAN（4550480…）の事業者コードが大創産業のものか確かめられていないため `verified: false`（表に出さない）。同じ依頼で GS1 Japan の検索を頼んでいる
- **2026-12-07 設定**：Claude in Chrome が amazon.co.jp を開けなくなったため（拡張機能側のブロック）、運営者が手で JAN 4902393599139 を検索。1件目の商品ページ（商品名「SANIPAK 省資源ゴミ袋 45L×200枚 0.012mm」）でサニパック SA10 を B0G7F69CQR に設定。カテゴリ・料率は未確認
- **2026-12-07 設定**：同じく運営者が JAN 4902393599160 を検索。1件目（商品名「SANIPAK 厚手で破れにくい 45L×100枚 中身がよく見える」。厚みは商品名にないが、JAN 検索の1件目で枚数が一致）でサニパック SA13 を B0G7FJG337 に設定。カテゴリ・料率は未確認
- **2026-12-07 設定**：運営者が JAN 4902393580069 を検索。2件目（商品名「Nocoo 100枚 0.015mm」。枚数・厚みが一致）でサニパック CA41 を B09FX5YL1G に設定。カテゴリ・料率は未確認
- **2026-12-07 設定**：運営者が JAN 4902393580076 を検索。1件目（商品名「nocoo 環境に優しい 45L×100枚 0.020mm」。枚数・厚みが一致）でサニパック CA51 を B09FWSGTM2 に設定。カテゴリ・料率は未確認
- **2026-12-07 設定**：運営者が JAN 4902393599306 を検索。1件目（商品名「SANIPAK とって付き ビニール袋 0.017mm」。厚みが一致、枚数は商品名にない）でサニパック SA49 を B0GY4XDNYS に設定。これで公式に「Amazon限定」とある5品（SA10・SA13・SA49・CA41・CA51）はすべて設定済み。カテゴリ・料率は未確認
- SA49 の商品ページ（運営者の確認、2026-12-07）：商品名に「50枚 × 4個 計 200枚」「0.017mm」、商品画像の箱に「SA49」。販売元はサニパックショップ（出荷は Amazon）。パンくずリストは「ドラッグストア › 日用品 › ごみ袋」、アソシエイト・ツールバーの表示はカテゴリー「インテリア/家具/寝具」・料率 3.00%
