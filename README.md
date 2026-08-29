# go-on-research

このリポジトリが配信していた「語音研究所 / Goon Research Institute」サイトは、
**語音研究所（旧・合同会社語音）の公式サイトへ統合しました**。

- 統合先: https://labphonlab.github.io/go-on-llc/ （リポジトリ: [labphonlab/go-on-llc](https://github.com/labphonlab/go-on-llc)）
- 独自ドメイン `goonresearch.jp` の開通後は、そちらへ自動で転送されます。

現在このリポジトリが配信するのは `index.html` と `404.html` の2枚だけで、
どちらも統合先へリダイレクトします。旧URL（`/jp/` `/en/` `/ko/` `/zh/` `/speechlab/`
とその下位ページ）は GitHub Pages が `404.html` を返すため、まとめて転送されます。

## なぜ統合したか

旧サイトはテンプレート生成時のサンプル内容が実データに差し替わらないまま公開されていました。

- **業績欄に、掲載されていない論文が4件**（Interspeech 2026 / Journal of Phonetics 2025 /
  Phonetica 2025 / Phonetica 2024）掲載誌名と年つきで並んでいた。いずれも実際は投稿中・
  査読中か、対応する研究が存在しないもの
- **著者名が「石原武」**（正しくは石原健）
- **SpeechLab の「App Store で入手」がプレースホルダー**（`id0000000000`）。アプリは未公開
- トップに並ぶ「コーパス製品」5点のリンク先は、いずれも「準備中です」

公開サイトに存在しない業績が載っている状態を解消するのが第一の目的です。あわせて、
公式サイトと役割が重複していた問題も解消しました。

## 旧サイトの内容を取り出す

削除ではなく履歴に残してあります。統合直前の状態はコミット `22ccec5` です。

```bash
git show 22ccec5:jp/index.html          # 日本語トップ
git show 22ccec5:speechlab/index.html   # SpeechLab サポートページ
git checkout 22ccec5 -- jp/             # 作業ツリーへ復元する場合
```

SpeechLab のサポート内容（v1.0 の機能一覧・FAQ・オンデバイス処理の説明）は具体的で、
App Store 提出時にそのまま使えます。公開時は公式サイトの
[`src/data/catalog.ts`](https://github.com/labphonlab/go-on-llc/blob/main/src/data/catalog.ts)
へ移し、`status` を `released` にすると `/support` に反映されます。
