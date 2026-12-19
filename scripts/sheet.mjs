import sharp from 'sharp'; import fs from 'node:fs'; import path from 'node:path';
const [dir, out, pattern, cols='5', th='300'] = process.argv.slice(2);
const files = fs.readdirSync(dir).filter(f => new RegExp(pattern).test(f)).sort();
const C = +cols, T = +th, W = Math.round(T*1.5);
const rows = Math.ceil(files.length / C);
const comps = [];
for (let i=0;i<files.length;i++){
  const b = await sharp(path.join(dir, files[i])).resize(W, T, {fit:'cover'}).jpeg().toBuffer();
  comps.push({input:b, left:(i%C)*(W+6), top:Math.floor(i/C)*(T+6)});
}
await sharp({create:{width:C*(W+6), height:rows*(T+6), channels:3, background:'#222'}}).composite(comps).jpeg({quality:70}).toFile(out);
console.log(files.map((f,i)=>`${i}:${f}`).join('\n'));