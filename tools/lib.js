// Ortak yollar: test edilen oyun dosyası ve ekran görüntüsü klasörü.
// GAME=/yol/oyun.html ve SHOTS=/yol/ ortam değişkenleriyle değiştirilebilir.
const path=require('path'),fs=require('fs');
const gamePath=path.resolve(process.env.GAME||path.join(__dirname,'..','index.html'));
const SHOTS=path.resolve(process.env.SHOTS||path.join(__dirname,'out','shots'))+path.sep;
fs.mkdirSync(SHOTS,{recursive:true});
module.exports={GAME:'file://'+gamePath,gamePath,SHOTS};
