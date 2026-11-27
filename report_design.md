# レポート用システムの設計

## 開発するシステム

一覧表示をベースとした，飲食チェーンの商品管理メニューを3つ開発する．

システム名 | 対象 | 主な利用者
-|-|-
丸亀製麺商品管理メニュー | 丸亀製麺のうどん・天ぷら・おむすび等 | 店舗スタッフ・利用者
スタバ商品管理メニュー | スターバックスのドリンク・フード | 店舗スタッフ・利用者
サーティーワン商品管理メニュー | サーティワンアイスクリームのフレーバー | 店舗スタッフ・利用者

### 共通の機能

機能 | 内容 | 状態
-|-|-
一覧表示 | 商品の一覧を表形式で表示する | 実装
詳細表示 | 一覧の商品名をクリックすると，その商品の詳細を表示する | 実装
追加 | フォームから新しい商品を登録する | 実装
削除 | 詳細ページから削除する（確認ダイアログあり） | 実装
変更 | 詳細ページから変更フォームを開き，内容を書き換える | 実装

※ 削除・変更は，現時点では授業で学習した方法（formとGETによるリクエスト）で実装している．
　REST API（次回以降の授業）を学習した後，PUT/DELETEを使用する形に変更する予定．

※ データは変数内に記録する（サーバを再起動すると追加したデータは消える）．
※ 価格などのデータは動作確認用のサンプルであり，実際の価格とは異なる場合がある．

---

## 1. 丸亀製麺商品管理メニュー

### スキーマ（変数名：marugame）

項目名 | 型 | 内容 | 例
-|-|-|-
id | 数値 | 商品ID | 1
name | 文字列 | 商品名 | 釜揚げうどん
category | 文字列 | 分類（うどん/天ぷら/おむすび/その他） | うどん
size | 文字列 | サイズ（並/大/得，サイズがない場合は空） | 並
price | 数値 | 価格（円，税込） | 390
description | 文字列 | 商品の説明 | 茹でたてをそのまま味わう

### ページ遷移図

```mermaid
stateDiagram-v2
state "/marugame/edit/:number" as marugame_edit
state "/marugame/update/:number" as marugame_update
state "/marugame/delete/:number" as marugame_delete
state "/marugame/:number" as marugame_detail
[*] --> /marugame
/marugame --> marugame_detail:商品名をクリック
marugame_detail --> /marugame:一覧に戻る
/marugame --> /public/marugame_add.html:商品を追加する
/public/marugame_add.html --> /marugame_add:登録(1)
/marugame_add --> /public/marugame_add.html:リダイレクト
/public/marugame_add.html --> /marugame:一覧に戻る
marugame_detail --> marugame_edit:変更する
marugame_edit --> marugame_update:変更(1)
marugame_update --> marugame_detail:リダイレクト
marugame_detail --> marugame_delete:削除する
marugame_delete --> /marugame:リダイレクト
```

### URL一覧

URL | メソッド | 内容 | テンプレート
-|-|-|-
/marugame | GET | 商品一覧を表示する | views/marugame.ejs
/marugame/:number | GET | number番目（0から数える）の商品の詳細を表示する | views/marugame_detail.ejs
/public/marugame_add.html | GET | 商品追加フォーム（静的ファイル） | -
/marugame_add | GET | 商品を追加し，追加フォームにリダイレクトする | -
/marugame/edit/:number | GET | number番目の商品の変更フォームを表示する | views/marugame_edit.ejs
/marugame/update/:number | GET | number番目の商品を書き換え，詳細ページにリダイレクトする | -
/marugame/delete/:number | GET | number番目の商品を削除し，一覧ページにリダイレクトする | -

#### (1)のパラメータ（追加・変更で共通）

パラメータ名 | 属性 | 内容
-|-|-
id | number | 商品ID
name | text | 商品名
category | text | 分類
size | text | サイズ
price | number | 価格
description | text | 商品の説明

---

## 2. スタバ商品管理メニュー

### スキーマ（変数名：starbucks）

項目名 | 型 | 内容 | 例
-|-|-|-
id | 数値 | 商品ID | 1
name | 文字列 | 商品名 | スターバックス ラテ
category | 文字列 | 分類（ドリンク/フード） | ドリンク
temperature | 文字列 | ホット/アイス（フードの場合は空） | ホット/アイス
size | 文字列 | 価格の基準サイズ（Short/Tall/Grande/Venti） | Tall
price | 数値 | 価格（円，税込，基準サイズ） | 495
description | 文字列 | 商品の説明 | エスプレッソとミルクの定番ドリンク

### ページ遷移図

```mermaid
stateDiagram-v2
state "/starbucks/edit/:number" as starbucks_edit
state "/starbucks/update/:number" as starbucks_update
state "/starbucks/delete/:number" as starbucks_delete
state "/starbucks/:number" as starbucks_detail
[*] --> /starbucks
/starbucks --> starbucks_detail:商品名をクリック
starbucks_detail --> /starbucks:一覧に戻る
/starbucks --> /public/starbucks_add.html:商品を追加する
/public/starbucks_add.html --> /starbucks_add:登録(1)
/starbucks_add --> /public/starbucks_add.html:リダイレクト
/public/starbucks_add.html --> /starbucks:一覧に戻る
starbucks_detail --> starbucks_edit:変更する
starbucks_edit --> starbucks_update:変更(1)
starbucks_update --> starbucks_detail:リダイレクト
starbucks_detail --> starbucks_delete:削除する
starbucks_delete --> /starbucks:リダイレクト
```

### URL一覧

URL | メソッド | 内容 | テンプレート
-|-|-|-
/starbucks | GET | 商品一覧を表示する | views/starbucks.ejs
/starbucks/:number | GET | number番目（0から数える）の商品の詳細を表示する | views/starbucks_detail.ejs
/public/starbucks_add.html | GET | 商品追加フォーム（静的ファイル） | -
/starbucks_add | GET | 商品を追加し，追加フォームにリダイレクトする | -
/starbucks/edit/:number | GET | number番目の商品の変更フォームを表示する | views/starbucks_edit.ejs
/starbucks/update/:number | GET | number番目の商品を書き換え，詳細ページにリダイレクトする | -
/starbucks/delete/:number | GET | number番目の商品を削除し，一覧ページにリダイレクトする | -

#### (1)のパラメータ（追加・変更で共通）

パラメータ名 | 属性 | 内容
-|-|-
id | number | 商品ID
name | text | 商品名
category | text | 分類
temperature | text | ホット/アイス
size | text | 基準サイズ
price | number | 価格
description | text | 商品の説明

---

## 3. サーティーワン商品管理メニュー

### スキーマ（変数名：thirtyone）

項目名 | 型 | 内容 | 例
-|-|-|-
id | 数値 | 商品ID | 1
name | 文字列 | フレーバー名 | ポッピングシャワー
type | 文字列 | 種類（レギュラー/季節限定） | レギュラー
taste | 文字列 | 主な味（ミント/チョコ/フルーツ等） | ミント
price | 数値 | 価格（円，税込，シングル・レギュラーサイズ） | 390
description | 文字列 | フレーバーの説明 | ミントとチェリーにパチパチキャンディ

### ページ遷移図

```mermaid
stateDiagram-v2
state "/thirtyone/edit/:number" as thirtyone_edit
state "/thirtyone/update/:number" as thirtyone_update
state "/thirtyone/delete/:number" as thirtyone_delete
state "/thirtyone/:number" as thirtyone_detail
[*] --> /thirtyone
/thirtyone --> thirtyone_detail:フレーバー名をクリック
thirtyone_detail --> /thirtyone:一覧に戻る
/thirtyone --> /public/thirtyone_add.html:フレーバーを追加する
/public/thirtyone_add.html --> /thirtyone_add:登録(1)
/thirtyone_add --> /public/thirtyone_add.html:リダイレクト
/public/thirtyone_add.html --> /thirtyone:一覧に戻る
thirtyone_detail --> thirtyone_edit:変更する
thirtyone_edit --> thirtyone_update:変更(1)
thirtyone_update --> thirtyone_detail:リダイレクト
thirtyone_detail --> thirtyone_delete:削除する
thirtyone_delete --> /thirtyone:リダイレクト
```

### URL一覧

URL | メソッド | 内容 | テンプレート
-|-|-|-
/thirtyone | GET | フレーバー一覧を表示する | views/thirtyone.ejs
/thirtyone/:number | GET | number番目（0から数える）のフレーバーの詳細を表示する | views/thirtyone_detail.ejs
/public/thirtyone_add.html | GET | フレーバー追加フォーム（静的ファイル） | -
/thirtyone_add | GET | フレーバーを追加し，追加フォームにリダイレクトする | -
/thirtyone/edit/:number | GET | number番目のフレーバーの変更フォームを表示する | views/thirtyone_edit.ejs
/thirtyone/update/:number | GET | number番目のフレーバーを書き換え，詳細ページにリダイレクトする | -
/thirtyone/delete/:number | GET | number番目のフレーバーを削除し，一覧ページにリダイレクトする | -

#### (1)のパラメータ（追加・変更で共通）

パラメータ名 | 属性 | 内容
-|-|-
id | number | 商品ID
name | text | フレーバー名
type | text | 種類
taste | text | 主な味
price | number | 価格
description | text | フレーバーの説明
