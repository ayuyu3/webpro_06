# 開発者向け仕様書（スタバ商品管理メニュー）

共通の設計（リソース名・ページ遷移の方法）は [spec.md](spec.md) を参照．

## データ構造（変数名：starbucks）

項目名 | 型 | 内容 | 例
-|-|-|-
id | 数値 | 商品ごとの番号（重複しない） | `1`
name | 文字列 | 商品名 | `スターバックス ラテ`
category | 文字列 | 分類（ドリンク・フード） | `ドリンク`
temperature | 文字列 | ホット／アイス．フードは空 | `ホット/アイス`
size | 文字列 | 価格の基準サイズ（Short・Tall・Grande・Venti）．フードは空 | `Tall`
price | 数値 | 基準サイズの税込価格（円） | `495`
description | 文字列 | 商品の説明 | `エスプレッソとミルクの定番ドリンク`

## ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示: 商品名からリンク
    一覧表示 --> 新規登録フォーム: 追加リンク
    新規登録フォーム --> 一覧表示: 登録ボタン
    詳細表示 --> 編集フォーム: 編集リンク
    編集フォーム --> 詳細表示: 登録ボタン
    編集フォーム --> 詳細表示: 変更せずに戻るリンク
    詳細表示 --> 一覧表示: 削除リンク（確認ダイアログでOK）
```

## リソースごとの機能の詳細

### GET /starbucks

- 処理内容：配列 `starbucks` の全要素をテンプレートに渡す
- 表示するページ：一覧（ID・商品名・分類・基準サイズ・価格）．商品名は `/starbucks/番号` へのリンク

### GET /starbucks/create

- 処理内容：`/public/starbucks_new.html` へリダイレクトする
- 表示するページ：新規登録フォーム（`name` `category` `temperature` `size` `price` `description`）．送信先は `POST /starbucks`

### POST /starbucks

- 受け取るパラメータ（`req.body`）：`name` `category` `temperature` `size` `price` `description`（必須：`name` `category` `price`，任意：`temperature` `size` `description`）
- 処理内容：`id` を「配列の最後の要素の `id` ＋1」（配列が空のときは1）として `starbucks` の末尾に追加する．各項目は受け取った値（文字列）のまま保存する
- 処理後に表示するページ：`/starbucks` へリダイレクト

### GET /starbucks/:number

- 受け取るパラメータ：`number`
- 処理内容：`starbucks[number]` をテンプレートに渡す
- 表示するページ：詳細（全項目）と「編集」「削除」「商品一覧に戻る」のリンク

### GET /starbucks/edit/:number

- 受け取るパラメータ：`number`
- 処理内容：`starbucks[number]` をテンプレートに渡す
- 表示するページ：現在の値が入った編集フォーム．送信先は `POST /starbucks/update/:number`．「変更せずに戻る」「商品一覧に戻る」のリンクもある

### POST /starbucks/update/:number

- 受け取るパラメータ：`number`（`req.params`），各項目（`req.body`）
- 処理内容：`starbucks[number]` の各項目を上書きする（`id` は変えない）
- 処理後に表示するページ：`/starbucks/:number`（更新した商品の詳細表示）へリダイレクト

### GET /starbucks/delete/:number

- 受け取るパラメータ：`number`
- 処理内容：`starbucks.splice(number, 1)` で1件削除する．詳細ページの削除リンクで確認ダイアログを表示し，OKを押したときだけこのリソースにアクセスする
- 処理後に表示するページ：`/starbucks` へリダイレクト