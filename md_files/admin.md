# 管理者向け仕様書

<!-- 読む人：サービスを立ち上げる人．3システムは1つのサーバで動くので1つにまとめる -->

## 概要

丸亀製麺・スタバ・サーティーワンの商品管理メニューを提供するWebサーバである．
1つのプログラム（`app5.js`）を起動すると3システムすべてが使えるようになる．

ソースコード：https://github.com/ayuyu3/webpro_06

## 動作環境

項目 | 内容
-|-
OS | macOS
Node.js | v26.12.1
npm | 11.20.0
使用ポート | 8080

## インストール方法

```text
$ git clone https://github.com/ayuyu3/webpro_06.git
$ cd webpro_06
$ npm install
```

`npm install` で `package.json` に書かれたライブラリ（express，ejs）がインストールされる．

## 起動方法

```text
$ node app5.js
```

起動後，Webブラウザで次のURLを開く．

システム | URL
-|-
丸亀製麺 | http://localhost:8080/marugame
スタバ | http://localhost:8080/starbucks
サーティーワン | http://localhost:8080/thirtyone

## 起動できない場合

> [!WARNING]
> `Error: listen EADDRINUSE: address already in use :::8080` と表示された場合，前に起動したサーバが残っている．

```text
$ lsof -i :8080
$ kill （表示されたPID）
```

その他の場合：

- `Error: Cannot find module 'express'` → `npm install` を実行していない
- `Error: Cannot find module '…/app5.js'` → `pwd` と `ls` で，リポジトリのフォルダにいるか確認する

## 終了方法

サーバを起動したターミナルで `Ctrl+C` を押す．
`app5.js` を変更した場合は，一度終了してから再び起動しないと変更が反映されない．

## データの管理

- データはデータベースを使わず，`app5.js` 内の配列変数に記録している
- 各システムの初期データは次の変数に定義している

システム | 変数名
-|-
丸亀製麺 | `marugame`
スタバ | `starbucks`
サーティーワン | `thirtyone`

- 初期データを変える場合は，`app5.js` の該当する変数を編集し，サーバを再起動する
- 追加・更新を行うたびに，サーバを起動したターミナルに現在のデータ全体が表示される（`console.log`）．データの確認に使える

## 分かっている不具合

- データは変数に記録しているため，サーバを終了すると追加・編集・削除した内容は失われ，初期データに戻る
- URLの番号は配列の何番目かを表すため，削除すると後ろの商品の番号がずれる
- 存在しない番号のURL（例：`/marugame/99`）を開くとエラーになる
- （その他，動作確認で見つかったもの）