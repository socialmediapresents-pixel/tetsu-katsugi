// ゲーム本体（1つ上のフォルダ）をアプリの中身 www/ にコピーする
const fs=require('fs'),p=require('path'),R=process.env.GAME||p.join(__dirname,'..'),W=p.join(__dirname,'www');
fs.rmSync(W,{recursive:true,force:true});fs.mkdirSync(W);
for(const f of['index.html','version.json'])fs.copyFileSync(p.join(R,f),p.join(W,f));
for(const d of['img','bgm'])fs.cpSync(p.join(R,d),p.join(W,d),{recursive:true});
console.log('www を作りました',JSON.parse(fs.readFileSync(p.join(W,'version.json'))));
