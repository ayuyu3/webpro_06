# 開発者向け仕様書（丸亀製麺商品管理メニュー）

共通の設計（リソース名・ページ遷移の方法）は [spec.md](spec.md) を参照．

## データ構造（変数名：marugame）

項目名 | 型 | 内容 | 例
-|-|-|-
id | 数値 | 商品ごとの番号（重複しない） | `1`
name | 文字列 | 商品名 | `釜揚げうどん`
category | 文字列 | 分類（うどん・天ぷら・おむすびなど） | `うどん`
size | 文字列 | サイズ（並・大・得）．サイズがない商品は空 | `並`
price | 数値 | 税込価格（円） | `390`
description | 文字列 | 商品の説明 | `茹でたてのうどんをそのまま味わう看板商品`

```javascript
let marugame = [
  { id:1, name:"釜揚げうどん", category:"うどん", size:"並", price:390, description:"茹でたてのうどんをそのまま味わう看板商品" },
];
```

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

### GET /marugame

- 処理内容：配列 `marugame` の全要素をテンプレートに渡す
- 表示するページ：一覧（ID・商品名・分類・価格）．商品名は `/marugame/番号` へのリンク

### GET /marugame/create

- 処理内容：`/public/marugame_new.html` へリダイレクトする
- 表示するページ：新規登録フォーム（`name` `category` `size` `price` `description` を入力）．送信先は `POST /marugame`

### POST /marugame

- 受け取るパラメータ（`req.body`）：`name` `category` `size` `price` `description`（必須：`name` `category` `price`，任意：`size` `description`）
- 処理内容：`id` を「配列の最後の要素の `id` ＋1」（配列が空のときは1）として新しいオブジェクトを作り，`marugame` の末尾に `push` する．各項目は受け取った値（文字列）のまま保存する
- 処理後に表示するページ：`/marugame` へリダイレクト

### GET /marugame/:number

- 受け取るパラメータ（`req.params`）：`number`（配列の何番目か）
- 処理内容：`marugame[number]` を取り出してテンプレートに渡す
- 表示するページ：詳細（全項目）と「編集」「削除」「商品一覧に戻る」のリンク

### GET /marugame/edit/:number

- 受け取るパラメータ：`number`
- 処理内容：`marugame[number]` を取り出してテンプレートに渡す
- 表示するページ：現在の値が入った編集フォーム．送信先は `POST /marugame/update/:number`．「変更せずに戻る」「商品一覧に戻る」のリンクもある

### POST /marugame/update/:number

- 受け取るパラメータ：`number`（`req.params`），`name` `category` `size` `price` `description`（`req.body`）
- 処理内容：`marugame[number]` の各項目を受け取った値で上書きする（`id` は変えない）
- 処理後に表示するページ：`/marugame/:number`（更新した商品の詳細表示）へリダイレクト

### GET /marugame/delete/:number

- 受け取るパラメータ：`number`
- 処理内容：`marugame.splice(number, 1)` で1件削除する．詳細ページの削除リンクで確認ダイアログを表示し，OKを押したときだけこのリソースにアクセスする
- 処理後に表示するページ：`/marugame` へリダイレクト