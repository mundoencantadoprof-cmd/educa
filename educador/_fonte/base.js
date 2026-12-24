// Peças comuns do gerador do Portal do Educador.
const fs = require('fs'), path = require('path');
const F = path.join(__dirname);
const ler = p => fs.readFileSync(path.join(F, p), 'utf8');
const json = p => JSON.parse(ler(p));

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// desenhos: cada chamada devolve o SVG com um prefixo único nos ids (evita conflito na mesma página)
let seq = 0;
function svg(pasta, nome, attrs = '') {
  let s = ler(`desenhos/${pasta}/${nome}.svg`).trim();
  const p = 'u' + (++seq) + '-';
  s = s.replace(/id="([^"]+)"/g, `id="${p}$1"`).replace(/url\(#([^)]+)\)/g, `url(#${p}$1)`).replace(/href="#([^"]+)"/g, `href="#${p}$1"`);
  return s.replace('<svg', `<svg ${attrs}`);
}
const lumi = (attrs = '') => ler('lumi.svg').replace('<svg', `<svg ${attrs}`);

const BNCC = json('bncc_oficial.json');
const CAMPOS = {
  EO: ['O eu, o outro e o nós', '#EE4F7B'],
  CG: ['Corpo, gestos e movimentos', '#F7A823'],
  TS: ['Traços, sons, cores e formas', '#8752C8'],
  EF: ['Escuta, fala, pensamento e imaginação', '#2490D6'],
  ET: ['Espaços, tempos, quantidades, relações e transformações', '#3FA535'],
};
const DIREITOS = [
  ['Conviver', 'com outras crianças e adultos, em pequenos e grandes grupos, usando diferentes linguagens.'],
  ['Brincar', 'de diversas formas, em diferentes espaços e tempos, com diferentes parceiros.'],
  ['Participar', 'ativamente do planejamento e das atividades propostas pelo educador e da vida da escola.'],
  ['Explorar', 'movimentos, gestos, sons, formas, texturas, cores, palavras, emoções e relacionamentos.'],
  ['Expressar', 'necessidades, emoções, sentimentos, dúvidas, hipóteses e opiniões.'],
  ['Conhecer-se', 'e construir sua identidade pessoal, social e cultural.'],
];
const FONTE_BNCC = 'BRASIL. Ministério da Educação. Base Nacional Comum Curricular. Brasília, DF: MEC, 2018.';

// alfabeto ilustrado (desenhos/letras)
const ALFA = [['A','ABACAXI','abacaxi'],['B','BOLA','bola'],['C','CASA','casa'],['D','DADO','dado'],['E','ESTRELA','estrela'],['F','FLOR','flor'],['G','GATO','gato'],['H','HIPOPÓTAMO','hipopotamo'],['I','ILHA','ilha'],['J','JACARÉ','jacare'],['K','KIWI','kiwi'],['L','LEÃO','leao'],['M','MACACO','macaco'],['N','NAVIO','navio'],['O','OVELHA','ovelha'],['P','PATO','pato'],['Q','QUEIJO','queijo'],['R','RATO','rato'],['S','SAPO','sapo'],['T','TATU','tatu'],['U','UVA','uva'],['V','VACA','vaca'],['W','WAFFLE','waffle'],['X','XÍCARA','xicara'],['Y','YAKISOBA','yakisoba'],['Z','ZEBRA','zebra']];
const EXTRAS = { ABELHA: 'abelha', BOLO: 'bolo', LUA: 'lua', MALA: 'mala', SOL: 'sol', PEIXE: 'peixe', PIPA: 'pipa', URSO: 'urso' };
const FIG = {}; ALFA.forEach(([, p, f]) => FIG[p] = f); Object.assign(FIG, EXTRAS);
// Cor: figura 2.5D do Canva (figuras/pdf/<id>.png: 480 px, 256 cores, para o PDF não ficar pesado; gerada de figuras/<id>.webp). Preto e branco: o SVG com contorno, que vira desenho de colorir.
// As duas vão no HTML; o CSS mostra uma ou outra (.f25 / .fsvg).
const B64 = {};
const fig = (palavra, attrs = '') => {
  const id = FIG[palavra], arq = path.join(F, 'figuras', 'pdf', id + '.png');
  if (!fs.existsSync(arq)) return svg('letras', id, attrs);
  const a = k => /class="/.test(attrs) ? attrs.replace('class="', `class="${k} `) : `class="${k}" ${attrs}`;
  B64[id] ??= fs.readFileSync(arq).toString('base64');
  return `<img ${a('f25')} alt="" src="data:image/png;base64,${B64[id]}">` + svg('letras', id, a('fsvg'));
};
const FIG_CSS = '.f25{display:block;object-fit:contain}body:not(.pb) .fsvg{display:none}.pb .f25{display:none}';

const FONTES = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=Baloo+2:wght@600;700;800&family=Nunito:wght@600;700;800;900&family=Pacifico&display=swap" rel="stylesheet">';

module.exports = { ler, json, esc, svg, lumi, BNCC, CAMPOS, DIREITOS, FONTE_BNCC, ALFA, FIG, fig, FIG_CSS, FONTES, F };
