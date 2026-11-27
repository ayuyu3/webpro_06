"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db1', { data: station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
  res.redirect('/public/keiyo_add.html');
});


let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

// 一覧
app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

// Create
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

// Read
app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {id: number, data: detail} );
});

// Delete
app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

// Create
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

// Edit
app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

// Update
app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});


// ---- 丸亀製麺商品管理メニュー ----
let marugame = [
  { id:1, name:"釜揚げうどん", category:"うどん", size:"並", price:390, description:"茹でたてのうどんをそのまま味わう看板商品" },
  { id:2, name:"かけうどん", category:"うどん", size:"並", price:390, description:"いりこだしのきいた定番のうどん" },
  { id:3, name:"ぶっかけうどん", category:"うどん", size:"並", price:430, description:"濃いめのだしをかけて食べるうどん" },
  { id:4, name:"明太釜玉うどん", category:"うどん", size:"並", price:590, description:"釜揚げうどんに明太子と卵をのせたもの" },
  { id:5, name:"かしわ天", category:"天ぷら", size:"", price:180, description:"鶏もも肉の天ぷら" },
  { id:6, name:"かぼちゃ天", category:"天ぷら", size:"", price:140, description:"ほくほくのかぼちゃの天ぷら" },
  { id:7, name:"鮭おむすび", category:"おむすび", size:"", price:160, description:"焼き鮭を包んだおむすび" },
];

// 一覧
app.get("/marugame", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('marugame', {data: marugame} );
});

// Create（新規登録フォーム）
app.get("/marugame/create", (req, res) => {
  res.redirect('/public/marugame_new.html');
});

// Read
app.get("/marugame/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = marugame[ number ];
  res.render('marugame_detail', {id: number, data: detail} );
});

// Delete
app.get("/marugame/delete/:number", (req, res) => {
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  marugame.splice( req.params.number, 1 );
  res.redirect('/marugame' );
});

// Create（新規登録処理）
app.post("/marugame", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  // 削除後に追加してもIDが重複しないよう，最後のデータのIDに1を足す
  let id = 1;
  if( marugame.length > 0 ) id = Number( marugame[ marugame.length - 1 ].id ) + 1;
  const name = req.body.name;
  const category = req.body.category;
  const size = req.body.size;
  const price = req.body.price;
  const description = req.body.description;
  marugame.push( { id: id, name: name, category: category, size: size, price: price, description: description } );
  console.log( marugame );
  res.redirect('/marugame' );
});

// Edit
app.get("/marugame/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = marugame[ number ];
  res.render('marugame_edit', {id: number, data: detail} );
});

// Update
app.post("/marugame/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  marugame[req.params.number].name = req.body.name;
  marugame[req.params.number].category = req.body.category;
  marugame[req.params.number].size = req.body.size;
  marugame[req.params.number].price = req.body.price;
  marugame[req.params.number].description = req.body.description;
  console.log( marugame );
  res.redirect('/marugame/' + req.params.number );
});

// ---- スタバ商品管理メニュー ----
let starbucks = [
  { id:1, name:"スターバックス ラテ", category:"ドリンク", temperature:"ホット/アイス", size:"Tall", price:495, description:"エスプレッソとミルクの定番ドリンク" },
  { id:2, name:"ドリップ コーヒー", category:"ドリンク", temperature:"ホット", size:"Tall", price:445, description:"その日のおすすめの豆で淹れるコーヒー" },
  { id:3, name:"キャラメル マキアート", category:"ドリンク", temperature:"ホット/アイス", size:"Tall", price:565, description:"バニラシロップとキャラメルソースのラテ" },
  { id:4, name:"抹茶 ティー ラテ", category:"ドリンク", temperature:"ホット/アイス", size:"Tall", price:545, description:"抹茶とミルクを合わせたラテ" },
  { id:5, name:"ダーク モカ チップ フラペチーノ", category:"ドリンク", temperature:"アイス", size:"Tall", price:590, description:"チョコチップ入りのフラペチーノ" },
  { id:6, name:"チョコレートチャンクスコーン", category:"フード", temperature:"", size:"", price:310, description:"チョコレートがごろっと入ったスコーン" },
  { id:7, name:"ハム＆マリボーチーズ 石窯フィローネ", category:"フード", temperature:"", size:"", price:500, description:"ハムとチーズをはさんだサンドイッチ" },
];

// 一覧
app.get("/starbucks", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('starbucks', {data: starbucks} );
});

// Create（新規登録フォーム）
app.get("/starbucks/create", (req, res) => {
  res.redirect('/public/starbucks_new.html');
});

// Read
app.get("/starbucks/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = starbucks[ number ];
  res.render('starbucks_detail', {id: number, data: detail} );
});

// Delete
app.get("/starbucks/delete/:number", (req, res) => {
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  starbucks.splice( req.params.number, 1 );
  res.redirect('/starbucks' );
});

// Create（新規登録処理）
app.post("/starbucks", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  // 削除後に追加してもIDが重複しないよう，最後のデータのIDに1を足す
  let id = 1;
  if( starbucks.length > 0 ) id = Number( starbucks[ starbucks.length - 1 ].id ) + 1;
  const name = req.body.name;
  const category = req.body.category;
  const temperature = req.body.temperature;
  const size = req.body.size;
  const price = req.body.price;
  const description = req.body.description;
  starbucks.push( { id: id, name: name, category: category, temperature: temperature, size: size, price: price, description: description } );
  console.log( starbucks );
  res.redirect('/starbucks' );
});

// Edit
app.get("/starbucks/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = starbucks[ number ];
  res.render('starbucks_edit', {id: number, data: detail} );
});

// Update
app.post("/starbucks/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  starbucks[req.params.number].name = req.body.name;
  starbucks[req.params.number].category = req.body.category;
  starbucks[req.params.number].temperature = req.body.temperature;
  starbucks[req.params.number].size = req.body.size;
  starbucks[req.params.number].price = req.body.price;
  starbucks[req.params.number].description = req.body.description;
  console.log( starbucks );
  res.redirect('/starbucks/' + req.params.number );
});

// ---- サーティーワン商品管理メニュー ----
let thirtyone = [
  { id:1, name:"ポッピングシャワー", type:"レギュラー", taste:"ミント", price:390, description:"ミントとチェリーにパチパチキャンディ入り" },
  { id:2, name:"ラブポーションサーティワン", type:"レギュラー", taste:"フルーツ", price:390, description:"ラズベリーとホワイトチョコのアイス" },
  { id:3, name:"チョコレートミント", type:"レギュラー", taste:"ミント", price:390, description:"ミントアイスにチョコチップ入り" },
  { id:4, name:"キャラメルリボン", type:"レギュラー", taste:"キャラメル", price:390, description:"バニラアイスにキャラメルソースのリボン" },
  { id:5, name:"ストロベリーチーズケーキ", type:"レギュラー", taste:"チーズ", price:390, description:"チーズケーキアイスにいちごとケーキのかけら" },
  { id:6, name:"ジャモカアーモンドファッジ", type:"レギュラー", taste:"コーヒー", price:390, description:"コーヒーアイスにアーモンドとファッジ" },
  { id:7, name:"バニラ", type:"レギュラー", taste:"バニラ", price:390, description:"シンプルなバニラアイス" },
];

// 一覧
app.get("/thirtyone", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('thirtyone', {data: thirtyone} );
});

// Create（新規登録フォーム）
app.get("/thirtyone/create", (req, res) => {
  res.redirect('/public/thirtyone_new.html');
});

// Read
app.get("/thirtyone/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = thirtyone[ number ];
  res.render('thirtyone_detail', {id: number, data: detail} );
});

// Delete
app.get("/thirtyone/delete/:number", (req, res) => {
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  thirtyone.splice( req.params.number, 1 );
  res.redirect('/thirtyone' );
});

// Create（新規登録処理）
app.post("/thirtyone", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  // 削除後に追加してもIDが重複しないよう，最後のデータのIDに1を足す
  let id = 1;
  if( thirtyone.length > 0 ) id = Number( thirtyone[ thirtyone.length - 1 ].id ) + 1;
  const name = req.body.name;
  const type = req.body.type;
  const taste = req.body.taste;
  const price = req.body.price;
  const description = req.body.description;
  thirtyone.push( { id: id, name: name, type: type, taste: taste, price: price, description: description } );
  console.log( thirtyone );
  res.redirect('/thirtyone' );
});

// Edit
app.get("/thirtyone/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = thirtyone[ number ];
  res.render('thirtyone_edit', {id: number, data: detail} );
});

// Update
app.post("/thirtyone/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  thirtyone[req.params.number].name = req.body.name;
  thirtyone[req.params.number].type = req.body.type;
  thirtyone[req.params.number].taste = req.body.taste;
  thirtyone[req.params.number].price = req.body.price;
  thirtyone[req.params.number].description = req.body.description;
  console.log( thirtyone );
  res.redirect('/thirtyone/' + req.params.number );
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

// ---- ここから /janken2（ラジオボタン版）----
app.get("/janken2", (req, res) => {
  const hand = req.query.hand;
  let win = Number( req.query.win ) || 0;
  let total = Number( req.query.total ) || 0;
  console.log( {hand, win, total} );

  const hands = ['グー', 'チョキ', 'パー'];
  const yourIdx = hands.indexOf( hand );
  // 手が選ばれていない（直接URLを開いた等）場合は入力ページへ戻す
  if( yourIdx === -1 ) return res.redirect( '/public/janken2.html' );

  const cpuIdx = Math.floor( Math.random() * 3 );
  const cpu = hands[cpuIdx];

  // 0:あいこ 1:負け 2:勝ち （グー=0, チョキ=1, パー=2）
  const diff = ( yourIdx - cpuIdx + 3 ) % 3;
  let judgement = '';
  if( diff === 0 ) judgement = 'あいこ';
  else if( diff === 2 ) { judgement = '勝ち'; win += 1; }
  else judgement = '負け';
  total += 1;

  res.render( 'janken2', { your: hand, cpu: cpu, judgement: judgement, win: win, total: total } );
});
// ---- ここまで ----

app.listen(8080, () => console.log("Example app listening on port 8080!"));
