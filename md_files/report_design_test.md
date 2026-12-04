# 開発者向け仕様書（雛形）

<!-- 第11回スライド「開発者向け仕様書に書くべき内容」に沿った雛形 -->
<!-- （　　）を自分の言葉で埋める．読む人：自分，プログラムを改良しようとする人 -->

## 概要

（このシステムは何をするものか，3システムの関係を書く）

ソースコード：（GitHubのURL）

## 3システム共通の設計

### HTTPメソッドとリソース名一覧

<!-- ○○は各システムの変数名．:number は配列の何番目か（0から） -->

機能 | HTTPメソッド | リソース名 | 処理後に表示する内容
-|-|-|-
一覧表示 | GET | /○○ | （　　）
新規登録フォーム | GET | /○○/create | （　　）
新規登録処理 | POST | /○○ | （　　）
詳細表示 | GET | /○○/:number | （　　）
編集フォーム | GET | /○○/edit/:number | （　　）
更新処理 | POST | /○○/update/:number | （　　）
削除処理 | GET | /○○/delete/:number | （　　）

### ページ遷移の方法

<!-- どのページの，何をクリックすると，どこへ移動するか -->

- 一覧 → 詳細：（　　）
- 一覧 → 新規登録：（　　）
- 詳細 → 編集：（　　）
- 詳細 → 削除：（　　）
- 追加・削除・編集の後：（　　）

### keiyo2と異なる点とその理由

<!-- 統一できない・あえて変えた点があれば書く -->

異なる点 | keiyo2 | 3システム | 理由
-|-|-|-
（　　） | （　　） | （　　） | （　　）

### 授業で説明していない技術

技術 | 概要 | 採用理由
-|-|-
（　　） | （　　） | （　　）

---

## 丸亀製麺商品管理メニュー

### データ構造（変数名：marugame）

項目名 | 型 | 内容 | 例
-|-|-|-
id | （　　） | （　　） | （　　）
name | （　　） | （　　） | （　　）
category | （　　） | （　　） | （　　）
size | （　　） | （　　） | （　　）
price | （　　） | （　　） | （　　）
description | （　　） | （　　） | （　　）

### ページ遷移図

<!-- page_sequence_test.md の書き方を参考に，画面名とラベルを書く -->

```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示: （商品名）からリンク
```

### リソースごとの機能の詳細

#### GET /marugame
（　　）

#### GET /marugame/create
（　　）

#### POST /marugame
（受け取るパラメータ，処理内容，処理後に表示するページ）

#### GET /marugame/:number
（　　）

#### GET /marugame/edit/:number
（　　）

#### POST /marugame/update/:number
（受け取るパラメータ，処理内容，処理後に表示するページ）

#### GET /marugame/delete/:number
（　　）

---

## スタバ商品管理メニュー

### データ構造（変数名：starbucks）

項目名 | 型 | 内容 | 例
-|-|-|-
id | （　　） | （　　） | （　　）
name | （　　） | （　　） | （　　）
category | （　　） | （　　） | （　　）
temperature | （　　） | （　　） | （　　）
size | （　　） | （　　） | （　　）
price | （　　） | （　　） | （　　）
description | （　　） | （　　） | （　　）

### ページ遷移図

<!-- page_sequence_test.md の書き方を参考に，画面名とラベルを書く -->

```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示: （商品名）からリンク
```

### リソースごとの機能の詳細

#### GET /starbucks
（　　）

#### GET /starbucks/create
（　　）

#### POST /starbucks
（受け取るパラメータ，処理内容，処理後に表示するページ）

#### GET /starbucks/:number
（　　）

#### GET /starbucks/edit/:number
（　　）

#### POST /starbucks/update/:number
（受け取るパラメータ，処理内容，処理後に表示するページ）

#### GET /starbucks/delete/:number
（　　）

---

## サーティーワン商品管理メニュー

### データ構造（変数名：thirtyone）

項目名 | 型 | 内容 | 例
-|-|-|-
id | （　　） | （　　） | （　　）
name | （　　） | （　　） | （　　）
type | （　　） | （　　） | （　　）
taste | （　　） | （　　） | （　　）
price | （　　） | （　　） | （　　）
description | （　　） | （　　） | （　　）

### ページ遷移図

<!-- page_sequence_test.md の書き方を参考に，画面名とラベルを書く -->

```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示: （フレーバー名）からリンク
```

### リソースごとの機能の詳細

#### GET /thirtyone
（　　）

#### GET /thirtyone/create
（　　）

#### POST /thirtyone
（受け取るパラメータ，処理内容，処理後に表示するページ）

#### GET /thirtyone/:number
（　　）

#### GET /thirtyone/edit/:number
（　　）

#### POST /thirtyone/update/:number
（受け取るパラメータ，処理内容，処理後に表示するページ）

#### GET /thirtyone/delete/:number
（　　）
