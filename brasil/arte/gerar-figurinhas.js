/* Gera brasil/figurinhas/<id>.svg a partir dos desenhos (BR_ARTE), para o álbum e o passaporte.
   Rode de novo quando trocar a arte:  node brasil/arte/gerar-figurinhas.js */
const fs = require('fs'), path = require('path');
global.window = {};
const dir = __dirname;
fs.readdirSync(dir).filter(f => /^provisoria.*\.js$/.test(f)).sort().forEach(f => require(path.join(dir, f)));
const A = window.BR_ARTE, out = path.join(dir, '..', 'figurinhas');
fs.mkdirSync(out, { recursive: true });
let n = 0;
for (const [id, svg] of Object.entries(A)) {
  if (id.startsWith('fundo_') || typeof svg !== 'string' || !svg.startsWith('<svg')) continue;
  fs.writeFileSync(path.join(out, id + '.svg'), svg.includes('xmlns=') ? svg : svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"'));
  n++;
}
if (A.lele) fs.writeFileSync(path.join(out, 'selo.svg'), A.lele.includes('xmlns=') ? A.lele : A.lele.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"'));
console.log(n + ' figurinhas em ' + out);
