# レポート用システムの設計

## 開発するシステム

一覧表示をベースとした，飲食チェーンの商品管理メニューを3つ開発する．
あわせて，授業で示された京葉線データベースアプリ（keiyo2）も同じ形式で実装する．

システム名 | 対象 | 変数名
-|-|-
丸亀製麺商品管理メニュー | 丸亀製麺のうどん・天ぷら・おむすび等 | marugame
スタバ商品管理メニュー | スターバックスのドリンク・フード | starbucks
サーティーワン商品管理メニュー | サーティワンアイスクリームのフレーバー | thirtyone

※ データは変数内に記録する（サーバを再起動すると追加・変更・削除した内容は消える）．
※ 価格などのデータは動作確認用のサンプルであり，実際の価格とは異なる場合がある．

## 統一したリソース名（CRUD）

すべてのシステムで，`○○` を変数名に置き換えた同じリソース名を使う．
`:number` は配列の何番目か（0から数える）を表す．

機能 | 表示・フォーム（method / リソース名） | 実際の処理（method / リソース名）
-|-|-
一覧表示（Read） | GET /○○ | -
新規登録（Create） | GET /○○/create → /public/○○_new.html | POST /○○
詳細表示（Read） | GET /○○/:number | -
編集・更新（Update） | GET /○○/edit/:number | POST /○○/update/:number
削除（Delete） | 詳細ページの「削除」リンク | GET /○○/delete/:number

## 統一したページ遷移

- 一覧ページ下部の「追加」から新規登録フォームを開く
- 一覧ページで名前をクリックすると詳細ページを開く
- 詳細ページに「編集」「削除」「一覧に戻る」を置く
- 削除は詳細ページから行う（3システムは確認ダイアログを表示する）

### keiyo2との違い（3システム）
- 新規登録後は一覧ページにリダイレクトする（keiyo2は一覧をそのまま表示する）．ブラウザで再読み込みしたときに同じデータが二重に登録されるのを防ぐため
- 更新後は，更新した項目の詳細ページにリダイレクトする．変更結果をすぐ確認できるようにするため
- 追加時のIDは「最後のデータのID+1」とする（keiyo2は「データ数+1」）．削除後に追加してもIDが重複しないようにするため

---

## 京葉線データベースアプリ（keiyo2）

### スキーマ（変数名：keiyo2）

項目名 | 型 | 内容 | 例
-|-|-|-
id | 数値 | ID（追加時に自動で付与） | 1
code | 文字列 | 駅コード | JE01
name | 文字列 | 駅名 | 東京駅
change | 文字列 | 乗り換え線 | 総武本線，中央線，etc
passengers | 数値 | 乗降客数 | 403831
distance | 数値 | 東京駅からの距離（km） | 0

### ページ遷移図

```mermaid
stateDiagram-v2
state "/keiyo2/:number" as keiyo2_detail
state "/keiyo2/edit/:number" as keiyo2_edit
state "post /keiyo2/update/:number" as keiyo2_update
state "/keiyo2/delete/:number" as keiyo2_delete
state "post /keiyo2" as post_keiyo2
[*] --> /keiyo2
/keiyo2 --> keiyo2_detail:駅名をクリック
keiyo2_detail --> /keiyo2:一覧に戻る
/keiyo2 --> /keiyo2/create:追加
/keiyo2/create --> /public/keiyo2_new.html:リダイレクト
/public/keiyo2_new.html --> post_keiyo2:登録
post_keiyo2 --> /keiyo2:一覧を表示
keiyo2_detail --> keiyo2_edit:編集
keiyo2_edit --> keiyo2_update:登録
keiyo2_update --> /keiyo2:リダイレクト
keiyo2_detail --> keiyo2_delete:削除
keiyo2_delete --> /keiyo2:リダイレクト
```

### 新規登録・更新で送るパラメータ（リクエストボディ）

パラメータ名 | 内容
-|-
code | 駅コード
name | 駅名
change | 乗り換え線
passengers | 乗降客数
distance | 東京駅からの距離（km）

---

## 丸亀製麺商品管理メニュー

### スキーマ（変数名：marugame）

項目名 | 型 | 内容 | 例
-|-|-|-
id | 数値 | 商品ID（追加時に自動で付与） | 1
name | 文字列 | 商品名 | 釜揚げうどん
category | 文字列 | 分類（うどん/天ぷら/おむすび/その他） | うどん
size | 文字列 | サイズ（並/大/得，なければ空） | 並
price | 数値 | 価格（円，税込） | 390
description | 文字列 | 商品の説明 | 茹でたてのうどんをそのまま味わう看板商品

### ページ遷移図

```mermaid
stateDiagram-v2
state "/marugame/:number" as marugame_detail
state "/marugame/edit/:number" as marugame_edit
state "post /marugame/update/:number" as marugame_update
state "/marugame/delete/:number" as marugame_delete
state "post /marugame" as post_marugame
[*] --> /marugame
/marugame --> marugame_detail:商品名をクリック
marugame_detail --> /marugame:一覧に戻る
/marugame --> /marugame/create:追加
/marugame/create --> /public/marugame_new.html:リダイレクト
/public/marugame_new.html --> post_marugame:登録
post_marugame --> /marugame:リダイレクト
marugame_detail --> marugame_edit:編集
marugame_edit --> marugame_update:登録
marugame_update --> marugame_detail:リダイレクト
marugame_detail --> marugame_delete:削除
marugame_delete --> /marugame:リダイレクト
```

### 新規登録・更新で送るパラメータ（リクエストボディ）

パラメータ名 | 内容
-|-
name | 商品名
category | 分類（うどん/天ぷら/おむすび/その他）
size | サイズ（並/大/得，なければ空）
price | 価格（円，税込）
description | 商品の説明

---

## スタバ商品管理メニュー

### スキーマ（変数名：starbucks）

項目名 | 型 | 内容 | 例
-|-|-|-
id | 数値 | 商品ID（追加時に自動で付与） | 1
name | 文字列 | 商品名 | スターバックス ラテ
category | 文字列 | 分類（ドリンク/フード） | ドリンク
temperature | 文字列 | ホット/アイス（フードは空） | ホット/アイス
size | 文字列 | 価格の基準サイズ（Short/Tall/Grande/Venti） | Tall
price | 数値 | 価格（円，税込，基準サイズ） | 495
description | 文字列 | 商品の説明 | エスプレッソとミルクの定番ドリンク

### ページ遷移図

```mermaid
stateDiagram-v2
state "/starbucks/:number" as starbucks_detail
state "/starbucks/edit/:number" as starbucks_edit
state "post /starbucks/update/:number" as starbucks_update
state "/starbucks/delete/:number" as starbucks_delete
state "post /starbucks" as post_starbucks
[*] --> /starbucks
/starbucks --> starbucks_detail:商品名をクリック
starbucks_detail --> /starbucks:一覧に戻る
/starbucks --> /starbucks/create:追加
/starbucks/create --> /public/starbucks_new.html:リダイレクト
/public/starbucks_new.html --> post_starbucks:登録
post_starbucks --> /starbucks:リダイレクト
starbucks_detail --> starbucks_edit:編集
starbucks_edit --> starbucks_update:登録
starbucks_update --> starbucks_detail:リダイレクト
starbucks_detail --> starbucks_delete:削除
starbucks_delete --> /starbucks:リダイレクト
```

### 新規登録・更新で送るパラメータ（リクエストボディ）

パラメータ名 | 内容
-|-
name | 商品名
category | 分類（ドリンク/フード）
temperature | ホット/アイス（フードは空）
size | 価格の基準サイズ（Short/Tall/Grande/Venti）
price | 価格（円，税込，基準サイズ）
description | 商品の説明

---

## サーティーワン商品管理メニュー

### スキーマ（変数名：thirtyone）

項目名 | 型 | 内容 | 例
-|-|-|-
id | 数値 | ID（追加時に自動で付与） | 1
name | 文字列 | フレーバー名 | ポッピングシャワー
type | 文字列 | 種類（レギュラー/季節限定） | レギュラー
taste | 文字列 | 主な味 | ミント
price | 数値 | 価格（円，税込，シングル・レギュラー） | 390
description | 文字列 | フレーバーの説明 | ミントとチェリーにパチパチキャンディ入り

### ページ遷移図

```mermaid
stateDiagram-v2
state "/thirtyone/:number" as thirtyone_detail
state "/thirtyone/edit/:number" as thirtyone_edit
state "post /thirtyone/update/:number" as thirtyone_update
state "/thirtyone/delete/:number" as thirtyone_delete
state "post /thirtyone" as post_thirtyone
[*] --> /thirtyone
/thirtyone --> thirtyone_detail:フレーバー名をクリック
thirtyone_detail --> /thirtyone:一覧に戻る
/thirtyone --> /thirtyone/create:追加
/thirtyone/create --> /public/thirtyone_new.html:リダイレクト
/public/thirtyone_new.html --> post_thirtyone:登録
post_thirtyone --> /thirtyone:リダイレクト
thirtyone_detail --> thirtyone_edit:編集
thirtyone_edit --> thirtyone_update:登録
thirtyone_update --> thirtyone_detail:リダイレクト
thirtyone_detail --> thirtyone_delete:削除
thirtyone_delete --> /thirtyone:リダイレクト
```

### 新規登録・更新で送るパラメータ（リクエストボディ）

パラメータ名 | 内容
-|-
name | フレーバー名
type | 種類（レギュラー/季節限定）
taste | 主な味
price | 価格（円，税込，シングル・レギュラー）
description | フレーバーの説明
