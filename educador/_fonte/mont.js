// Folha de contatos: node mont.js <pasta> <saida.png> [pb]
// Com "pb", mostra também a versão preto e branco (para colorir) ao lado de cada desenho.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');(async()=>{const [,,dir,out,pb]=process.argv;
const fl=fs.readdirSync(dir).filter(f=>f.endsWith('.svg')).sort();
const box=(f,cls)=>`<div class="${cls}" style="width:190px;height:180px;border:1px solid #ddd">${fs.readFileSync(path.join(dir,f),'utf8').replace('<svg','<svg style="width:100%;height:100%"')}</div>`;
const h='<body style="margin:0;font:14px sans-serif;display:flex;flex-wrap:wrap;gap:8px;padding:8px;width:1000px">'+fl.map(f=>`<div style="text-align:center"><div style="display:flex;gap:4px">${box(f,'cor')}${pb?box(f,'pb'):''}</div>${f}</div>`).join('')+'</body>';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1016,height:400}});await p.setContent(h);
await p.addScriptTag({path:path.join(__dirname,'pb.js')});await p.evaluate(()=>document.querySelectorAll('.pb svg').forEach(s=>paraPB(s)));
await p.screenshot({path:out,fullPage:true});await b.close()})()
