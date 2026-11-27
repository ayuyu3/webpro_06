# スタバ商品管理メニュー 仕様書

スターバックスのドリンク・フードを一覧表示し，詳細表示・追加・変更・削除を行うWebアプリケーションである．

- ソースコード：https://github.com/ayuyu3/webpro_06
- サーバプログラム：`app5.js`（先頭に `"use strict";` を記述）

---

# 第1部 利用者向け

## 1.1 できること

機能 | 内容
-|-
一覧表示 | 登録されている商品を表形式で一覧表示する
詳細表示 | 一覧で商品名をクリックすると，その商品の詳細を表示する
追加 | フォームに入力して，新しい商品を登録する
変更 | 登録されている商品の内容を書き換える
削除 | 登録されている商品を削除する

## 1.2 使い方

### 一覧を見る
Webブラウザで `http://localhost:8080/starbucks` を開く．
一覧には ID・商品名・分類・基準サイズ・価格 が表示される．

### 詳細を見る
一覧ページで商品名（リンク）をクリックすると，詳細ページが表示される．
詳細ページ下部の「商品一覧に戻る」で一覧ページに戻る．

### 追加する
1. 一覧ページ上部の「商品を追加する」をクリックする
2. 下表の項目を入力し，送信ボタンを押す
3. 入力ページに戻るので，続けて追加できる．「商品一覧に戻る」で一覧に戻ると，追加した商品が一番下に表示される

項目 | 入力 | 内容
-|-|-
ID | 必須 | 商品ID
商品名 | 必須 | 商品の名前
分類 | 必須 | ドリンク/フード
ホット/アイス | 任意 | ホット/アイス．フードは空欄
基準サイズ | 任意 | 価格の基準となるサイズ（Short/Tall/Grande/Venti）．フードは空欄
価格 | 必須 | 基準サイズの税込価格（円）
説明 | 任意 | 商品の説明

### 変更する
1. 詳細ページの「この商品を変更する」をクリックする
2. 現在の内容が入力された状態のフォームが表示されるので，変更したい項目を書き換える
3. 「変更する」ボタンを押すと，変更後の詳細ページが表示される
4. 変更をやめる場合は「変更せずに戻る」をクリックする

### 削除する
1. 詳細ページの「この商品を削除する」ボタンを押す
2. 確認ダイアログが表示されるので，削除してよければ「OK」を押す
3. 削除され，一覧ページが表示される

## 1.3 注意事項
- サーバが再起動されると，追加・変更・削除した内容は失われ，初期データに戻る
- 削除した商品は元に戻せない
- 価格などの初期データは動作確認用のサンプルであり，実際の価格とは異なる場合がある

---

# 第2部 管理者向け

## 2.1 動作環境
- Node.js（授業で使用しているバージョン）
- npmパッケージ：express，ejs（`package.json` に記載）

## 2.2 導入方法
```bash
git clone https://github.com/ayuyu3/webpro_06.git
cd webpro_06
npm install
```

## 2.3 起動と停止
```bash
node app5.js
```
`Example app listening on port 8080!` と表示されれば起動している．
停止するには，サーバを実行しているターミナルで `Ctrl + C` を押す．

## 2.4 データの管理
- データはサーバプログラム（`app5.js`）内の変数 `starbucks` に記録している．データベースは使用していない
- 初期データを変更する場合は，`app5.js` の `let starbucks = [ ... ];` を編集し，サーバを再起動する
- 利用者が追加・変更・削除した内容は，サーバを停止すると失われる

## 2.5 トラブルシューティング
症状 | 対処
-|-
`Cannot find module 'express'` と表示される | `npm install` を実行する
`EADDRINUSE` と表示される | 別のプログラムがポート8080を使用している．先に起動したサーバを停止する
存在しない番号のURL（例：`/starbucks/99`）を開くとエラーになる | 一覧ページから操作する

---

# 第3部 開発者向け

## 3.1 ファイル構成

ファイル | 役割
-|-
app5.js | サーバプログラム．データの定義とすべての処理を記述する
views/starbucks.ejs | 一覧表示のテンプレート
views/starbucks_detail.ejs | 詳細表示のテンプレート（変更リンク・削除ボタンを含む）
views/starbucks_edit.ejs | 変更フォームのテンプレート（現在の値を入力済みで表示する）
public/starbucks_add.html | 追加フォーム（静的ファイル）

## 3.2 データ構造（スキーマ）

データはオブジェクトの配列として変数 `starbucks` に記録する．

項目名 | 型 | 内容 | 例
-|-|-|-
id | 数値 | 商品ID | 1
name | 文字列 | 商品の名前 | スターバックス ラテ
category | 文字列 | ドリンク/フード | ドリンク
temperature | 文字列 | ホット/アイス．フードは空欄 | ホット/アイス
size | 文字列 | 価格の基準となるサイズ（Short/Tall/Grande/Venti）．フードは空欄 | Tall
price | 数値 | 基準サイズの税込価格（円） | 495
description | 文字列 | 商品の説明 | エスプレッソとミルクの定番ドリンク

## 3.3 ページ遷移図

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

## 3.4 URL一覧

`:number` は配列の何番目か（0から数える）を表し，IDとは異なる．

URL | メソッド | 処理 | 応答
-|-|-|-
/starbucks | GET | 配列 `starbucks` 全体をテンプレートに渡す | views/starbucks.ejs
/starbucks/:number | GET | `starbucks[number]` をテンプレートに渡す | views/starbucks_detail.ejs
/public/starbucks_add.html | GET | 追加フォームを返す | 静的ファイル
/starbucks_add | GET | クエリパラメータ(1)からオブジェクトを作り，`push` で配列の末尾に追加する | /public/starbucks_add.html へリダイレクト
/starbucks/edit/:number | GET | `starbucks[number]` をテンプレートに渡す | views/starbucks_edit.ejs
/starbucks/update/:number | GET | `starbucks[number]` の各項目をクエリパラメータ(1)の値で書き換える | /starbucks/:number へリダイレクト
/starbucks/delete/:number | GET | `splice` で `starbucks[number]` を配列から取り除く | /starbucks へリダイレクト

### (1)のパラメータ（追加・変更で共通）

パラメータ名 | input要素のtype属性 | 内容
-|-|-
id | number | ID
name | text | 商品名
category | text | 分類
temperature | text | ホット/アイス
size | text | 基準サイズ
price | number | 価格
description | text | 説明

## 3.5 授業で説明していない技術

技術 | 概要 | 採用理由
-|-|-
`Array.prototype.splice()` | `配列.splice(開始位置, 個数)` で，配列の指定位置から指定個数の要素を取り除く | 配列から1件だけを取り除き，残りを詰めるため．削除機能に必要
`confirm()` と `onsubmit` 属性 | `confirm()` はOK/キャンセルを選ぶダイアログを表示し，OKならtrueを返す．formの `onsubmit` で `false` を返すと送信が中止される | 削除は元に戻せないため，誤操作を防ぐ確認を入れるため
input要素の `value` 属性 | 入力欄に初期値を設定する | 変更フォームで現在の値を最初から表示し，変えたい項目だけ書き換えられるようにするため
`res.render` への複数の値の受け渡し（`{data: detail, number: number}`） | テンプレートにデータと番号の2つを渡す | 詳細・変更ページで，変更・削除のURLに番号を埋め込むため

## 3.6 今後の予定
- 削除・変更は，現時点では授業で学習した方法（formとGETによるリクエスト）で実装している．REST API（次回以降の授業）を学習した後，PUT/DELETEを使用する形に変更する
