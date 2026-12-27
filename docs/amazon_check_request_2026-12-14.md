# Amazon 商品ページの確認依頼（2026-12-14 定期点検）

2026-12-14 の定期点検で、自動取得の途中から Amazon がボット確認の画面を返すようになった。回避はせず、確認できなかった次の ASIN を運営者に Claude in Chrome で確認してもらう。

## Claude in Chrome への依頼文

```
Amazon.co.jp で、お届け先を日本（郵便番号 100-0001）にした状態で、下の表の ASIN の商品ページ（https://www.amazon.co.jp/dp/<ASIN>）を1件ずつ開き、次を表にまとめてください。
・ASIN
・ページの状態（表示できる／ページが見つからない／「現在お取り扱いできません」／在庫切れ／その他）
・商品名（タイトル全文）
・ブランド
・型番（「型番」「メーカー型番」「品番」欄。なければ空欄）
・販売元（出品者名）
価格は書かないでください。表の「記事での商品名」と商品名・型番が違う商品だと思ったら、備考にそう書いてください。
加えて、B09TSZ5V7P（長谷川工業 RS-15c）は詳細欄の型番の表記（RS-15b か RS-15c か）と商品説明の型番を、B0CQMSZBXZ（Anker Power Bank 10000mAh 22.5W・A1388）は販売元・出荷元が Anker（アンカー・ジャパン）かどうかを書いてください。
結果を Google ドライブのフォルダ『Amazonアソシエイト２』に、Google スプレッドシートで、ファイル名『調査_Amazon商品ページ確認_20261214』として保存してください。
```

## 確認してほしい ASIN（94件）

| 記事 | ASIN | 記事での商品名 |
|---|---|---|
| mobile-battery | B0B7J7362D | エレコム DE-C38-10000WH（10000mAh/15W） |
| stepladder | B0DZN3DJBZ | 長谷川工業 RM-50a（強力ミニ脚立） |
| stepladder | B01N3PEB5Y | アルインコ BS150FX（シエロブラック） |
| tension-shelf | B07B4W2HTJ | ラブリコ 2×4アジャスター アイアン（IXO-1［ホワイト］・IXK-1）（本文の表） |
| tension-shelf | B0D984KRM1 | ニトリ つっぱりトイレ収納ラック 幅57〜90cm（SR02）（8500967）（本文の表） |
| tension-shelf | B0CHMWZWR5 | ニトリ つっぱりラック ヒルデ（8791418）（本文の表） |
| tension-shelf | B00C1STJE2 | 平安伸銅工業 突っ張り棚 隙間収納（SMR-13） |
| tension-shelf | B00C1STJBU | 平安伸銅工業 突っ張り棚 隙間収納（SMR-14） |
| tension-shelf | B00DILSEV0 | 平安伸銅工業 突っ張り棚（TS-35） |
| tension-shelf | B0C42P6YJC | 平安伸銅工業 突っ張り棚 メッシュ（TNR-S） |
| tension-shelf | B0DHGBW9Z8 | ニトリ ポールスライド棚 Sサイズ（8540161） |
| tension-shelf | B002NHYOVE | 平安伸銅工業 突っ張り棚（TS-45） |
| tension-shelf | B002WQJLIC | 平安伸銅工業 突っ張り棚 強力 ミニ（TAI-8） |
| tension-shelf | B000MU9OVY | 平安伸銅工業 突っ張り棚 強力（TAI-5） |
| tension-shelf | B005EP348Q | 平安伸銅工業 伸縮突っ張り棚 強力（KB-63） |
| tension-shelf | B002NIY10C | 平安伸銅工業 突っ張り棚（TS-65） |
| tension-shelf | B0C42FC2YC | 平安伸銅工業 突っ張り棚 強力 ワイドメッシュ（TDW-M） |
| tension-shelf | B0C42JYTJL | 平安伸銅工業 突っ張り棚 強力 メッシュ（TDR-M） |
| tension-shelf | B0C428GNVZ | 平安伸銅工業 突っ張り棚（TPR-M） |
| tension-shelf | B0C42CB7GN | 平安伸銅工業 突っ張り棚 メッシュ（TNR-M） |
| tension-shelf | B0C4296399 | 平安伸銅工業 突っ張り棚 スリムメッシュ（TNS-M） |
| tension-shelf | B0DHGBJVNL | ニトリ メッシュつっぱり棚 奥行24cm（8540163） |
| tension-shelf | B000MU9Q0I | 平安伸銅工業 突っ張り棚 強力 メッシュ（TAI-7） |
| tension-shelf | B00I0N3Z3I | 平安伸銅工業 突っ張り棚 強力（TAI-20） |
| tension-shelf | B000MU9OYQ | 平安伸銅工業 突っ張り棚 強力（TAI-2） |
| tension-shelf | B07WRLBJXG | 平安伸銅工業 突っ張り棚 強力（TAI-1B） |
| tension-shelf | B002WQOWK4 | 平安伸銅工業 突っ張り棚 強力 ワイド メッシュ（TAI-17） |
| tension-shelf | B00392BWVW | 平安伸銅工業 突っ張り棚 超強力 ワイド メッシュ（RB-11） |
| tension-shelf | B00392DP7G | 平安伸銅工業 突っ張り棚 超強力 ワイド（RA-11） |
| tension-shelf | B005MUEURC | 平安伸銅工業 伸縮突っ張り棚 強力（KB-75） |
| tension-shelf | B0DYN9HK7V | 平安伸銅工業 突っ張り棚 メッシュ（TNR-LWH） |
| tension-shelf | B0DYNXQXT7 | 平安伸銅工業 突っ張り棚 強力 ワイドメッシュ（TDW-LWH） |
| tension-shelf | B0DYMLGQBF | 平安伸銅工業 突っ張り棚 強力 メッシュ（TDR-LWH） |
| tension-shelf | B000MU9P1I | 平安伸銅工業 突っ張り棚 強力（TAI-3） |
| tension-shelf | B0057KKR2E | 平安伸銅工業 突っ張り棚 超強力 ワイド メッシュ（RB-12） |
| tension-shelf | B001CNIAE2 | 平安伸銅工業 突っ張り棚 超強力 ワイド（RA-12） |
| tension-shelf | B0DDPH1BPY | ニトリ つっぱりポールスライド棚 幅118-190cm（8542078） |
| torque-wrench | B000SRVH6G | BAL No.2059 トルクレンチ6pcセット |
| torque-wrench | B0CF568KLK | BAL No.2069 トルクレンチ ブラック 6pcセット |
| torque-wrench | B07NL8QPG9 | BAL No.2068 クロストルクレンチ 5pcセット |
| torque-wrench | B082FTSJZZ | KTC CMPC0253（9.5sq.プレセット型） |
| torque-wrench | B082FRMZLR | KTC CMPC1003（9.5sq.プレセット型） |
| torque-wrench | B08CZCV4Q3 | KTC CMPC0504（12.7sq.プレセット型） |
| torque-wrench | B082FW3WKK | KTC CMPC1004（12.7sq.プレセット型） |
| torque-wrench | B08CZH1FQ5 | KTC CMPC2004（12.7sq.プレセット型） |
| torque-wrench | B0HNJR23W6 | KTC CMPD0504（12.7sq.プレセット型） |
| torque-wrench | B0HNK2C1DP | KTC CMPD1004（12.7sq.プレセット型） |
| torque-wrench | B0GWP762V4 | KTC CMPD2004（12.7sq.プレセット型） |
| torque-wrench | B0H4LSPH1B | KTC CMPD3004（12.7sq.プレセット型） |
| travel-bottle | B00C6QF03S | モンベル ミニクリアボトル 50mL（#1124426） |
| travel-bottle | B0793FBPQ2 | humangear GoToob+ Small（HG3101 ほか色違い） |
| travel-bottle | B0793HNCKR | humangear GoToob+ Medium（HG3104 ほか色違い） |
| travel-bottle | B0793DZR8L | humangear GoToob+ Large（HG3107 ほか色違い） |
| water-jug | B07MGZD4ZP | YETI ランブラー ハーフガロン（1.8L）ジャグ |
| water-jug | B0GL4VT9RW | サーモス 真空断熱スポーツジャグ 2.0L（FJQ-2001） |
| water-jug | B0GL5T4MFG | サーモス 真空断熱スポーツジャグ 2.5L（FJQ-2501） |
| water-jug | B00B43CRTE | キャプテンスタッグ クールヒッツ ウォータージャグ3L（M-5085） |
| water-jug | B0GL53J23J | サーモス 真空断熱スポーツジャグ 3.0L（FJQ-3001） |
| water-jug | B0F3HT3VDW | キャプテンスタッグ 最後まで注げる！ウォータージャグ3（UE-2053） |
| water-jug | B07M62GNMG | YETI ランブラー ガロン（3.7L）ジャグ |
| water-jug | B0F4XH173M | キャプテンスタッグ 抗菌ボルディウォータータンク5L（UE-2052） |
| water-jug | B0FC2HNDZG | キャプテンスタッグ 最後まで注げる！ウォータージャグ6（UE-2054） |
| water-jug | B09GK7J77R | DOD ジミニータンク 10L（WT3-863-BG） |
| water-jug | B01N59XSAS | キャプテンスタッグ リガード ウォータージャグ&クーラー13L（UE-2019） |
| water-jug | B01N7CSNNQ | キャプテンスタッグ リガード ウォータージャグ&クーラー18L（UE-2020） |
| water-jug | B0F8VJVK5C | キャプテンスタッグ NEWボルディウォータータンク20L（UE-2051） |
| work-helmet | B001QU387K | トーヨーセーフティー No.170 |
| work-helmet | B004ATOU3U | トーヨーセーフティー No.170F-OT |
| work-helmet | B002WYK31I | トーヨーセーフティー No.110F |
| work-helmet | B00E195S5I | トーヨーセーフティー No.170LF-OT |
| work-helmet | B00E195QUU | トーヨーセーフティー No.170SF-OT |
| work-helmet | B003JKRJ4S | トーヨーセーフティー No.390F-OT |
| work-helmet | B004ATOUHG | トーヨーセーフティー No.260F |
| work-helmet | B0HJWNXWCQ | トーヨーセーフティー No.80（ケーボー） |
| work-helmet | B009O53J1E | 谷沢製作所 ST#0169-EZ |
| work-helmet | B09PZRJ53S | 谷沢製作所 ST#0123-JZ（エアライトS） |
| work-helmet | B0BQ264B3K | 谷沢製作所 ST#01230-JZ（エアライトS・通気孔付き） |
| work-helmet | B0BHYT2G6R | 谷沢製作所 ST#103B-JPZ（エアライトS） |
| work-helmet | B00GH1L5EG | 谷沢製作所 ST#0169L-FZ |
| work-helmet | B009L2Z2YC | 谷沢製作所 ST#144-EPA（軽作業帽） |
| work-helmet | B002SOLK64 | ミドリ安全 SC-11BV RA |
| work-helmet | B002SOP8NK | ミドリ安全 SC-11BV RA KP |
| luggage-products | B0DNTCL1XG | レジェンドウォーカー 4053-42 HARMONY |
| luggage-products | B01KLY1YZ4 | レジェンドウォーカー 4043-39 SS ソフトケース |
| luggage-products | B01KLY2A1Q | レジェンドウォーカー 4043-49 S ソフトケース |
| luggage-products | B0BGDNRDN1 | レジェンドウォーカー 6031-47 FIT |
| luggage-products | B0FN3KB25L | レジェンドウォーカー 4051-46 S ソフトケース |
| luggage-products | B0B7M1YXQ6 | レジェンドウォーカー 5122-48 SS ハードケース |
| luggage-products | B084DLGVQL | レジェンドウォーカー 5109-46 SPATHA |
| luggage-products | B0G63JMQYJ | シフレ ZERO GRA ZER2088-46 |
| luggage-products | B014PBYG7M | シフレ GREEN WORKS B5891T-39 |
| luggage-products | B0GHYDM1P7 | 無印良品 バーを自由に調節できる ハードキャリーケース 36L（2026年仕様） |
| stepladder | B09TSZ5V7P | 長谷川工業 RS-15c（型番表記の確認） |
| mobile-battery | B0CQMSZBXZ | Anker Power Bank (10000mAh, 22.5W)（A1388、販売元の確認） |
