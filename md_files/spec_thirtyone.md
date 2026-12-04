# 開発者向け仕様書（サーティーワン商品管理メニュー）

共通の設計（リソース名・ページ遷移の方法）は [spec.md](spec.md) を参照．

## データ構造（変数名：thirtyone）

項目名 | 型 | 内容 | 例
-|-|-|-
id | 数値 | フレーバーごとの番号（重複しない） | `1`
name | 文字列 | フレーバー名 | `ポッピングシャワー`
type | 文字列 | 種類（レギュラー・季節限定） | `レギュラー`
taste | 文字列 | 味の系統（チョコ・フルーツ・ミントなど） | `ミント`
price | 数値 | シングル・レギュラーの税込価格（円） | `390`
description | 文字列 | フレーバーの説明 | `ミントとチェリーにパチパチキャンディ入り`

## ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示: フレーバー名からリンク
    一覧表示 --> 新規登録フォーム: 追加リンク
    新規登録フォーム --> 一覧表示: 登録ボタン
    詳細表示 --> 編集フォーム: 編集リンク
    編集フォーム --> 詳細表示: 登録ボタン
    編集フォーム --> 詳細表示: 変更せずに戻るリンク
    詳細表示 --> 一覧表示: 削除リンク（確認ダイアログでOK）
```

## リソースごとの機能の詳細

### GET /thirtyone

- 処理内容：配列 `thirtyone` の全要素をテンプレートに渡す
- 表示するページ：一覧（ID・フレーバー名・種類・主な味・価格）．フレーバー名は `/thirtyone/番号` へのリンク

### GET /thirtyone/create

- 処理内容：`/public/thirtyone_new.html` へリダイレクトする
- 表示するページ：新規登録フォーム（`name` `type` `taste` `price` `description`）．送信先は `POST /thirtyone`

### POST /thirtyone

- 受け取るパラメータ（`req.body`）：`name` `type` `taste` `price` `description`（必須：`name` `type` `price`，任意：`taste` `description`）
- 処理内容：`id` を「配列の最後の要素の `id` ＋1」（配列が空のときは1）として `thirtyone` の末尾に追加する．各項目は受け取った値（文字列）のまま保存する
- 処理後に表示するページ：`/thirtyone` へリダイレクト

### GET /thirtyone/:number

- 受け取るパラメータ：`number`
- 処理内容：`thirtyone[number]` をテンプレートに渡す
- 表示するページ：詳細（全項目）と「編集」「削除」「フレーバー一覧に戻る」のリンク

### GET /thirtyone/edit/:number

- 受け取るパラメータ：`number`
- 処理内容：`thirtyone[number]` をテンプレートに渡す
- 表示するページ：現在の値が入った編集フォーム．送信先は `POST /thirtyone/update/:number`．「変更せずに戻る」「フレーバー一覧に戻る」のリンクもある

### POST /thirtyone/update/:number

- 受け取るパラメータ：`number`（`req.params`），各項目（`req.body`）
- 処理内容：`thirtyone[number]` の各項目を上書きする（`id` は変えない）
- 処理後に表示するページ：`/thirtyone/:number`（更新した商品の詳細表示）へリダイレクト

### GET /thirtyone/delete/:number

- 受け取るパラメータ：`number`
- 処理内容：`thirtyone.splice(number, 1)` で1件削除する．詳細ページの削除リンクで確認ダイアログを表示し，OKを押したときだけこのリソースにアクセスする
- 処理後に表示するページ：`/thirtyone` へリダイレクト