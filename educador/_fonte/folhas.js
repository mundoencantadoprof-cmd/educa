// Folhas para imprimir (A4) do Brincando com as Letras.
// Cada função devolve o HTML de um documento; o gerar.js transforma em PDF (colorido e preto e branco).
const { esc, fig, svg, lumi, ALFA, FIG, BNCC, CAMPOS, FONTES, FONTE_BNCC, ler, FIG_CSS } = require('./base');

const CSS = `
@page{size:A4;margin:0}
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:#fff;color:#1B2A5E;font:600 13px/1.45 Nunito,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.folha{width:210mm;height:297mm;padding:12mm 13mm 10mm;position:relative;overflow:hidden;page-break-after:always;display:flex;flex-direction:column}
.folha.deitada{width:297mm;height:210mm}
.folha:last-child{page-break-after:auto}
.cab{display:flex;gap:10mm;font:800 14px Nunito;letter-spacing:.04em;margin-bottom:5mm}
.cab span{flex:1;border-bottom:2px solid #1B2A5E;padding-bottom:1mm}.cab span.d{flex:0 0 45mm}
h1{font:800 27px/1.1 "Baloo 2",sans-serif;margin:0 0 1mm;text-transform:uppercase;letter-spacing:.02em}
.n{display:inline-grid;place-items:center;width:11mm;height:11mm;border-radius:50%;background:#EE4F7B;color:#fff;font-size:20px;margin-right:3mm;vertical-align:2px}
.cmd{font:700 15px/1.3 Nunito;margin:0 0 4mm;text-transform:uppercase;color:#55628A}
.corpo{flex:1;display:flex;flex-direction:column;justify-content:center;min-height:0}
.rod{display:flex;justify-content:space-between;gap:6mm;align-items:flex-end;border-top:3px solid transparent;border-image:linear-gradient(90deg,#EE4F7B 0 16.6%,#F7A823 0 33.3%,#3FA535 0 50%,#2490D6 0 66.6%,#8752C8 0 83.3%,#16A3B0 0) 1;padding-top:2.5mm;font-size:10.5px;color:#55628A;margin-top:4mm}
.rod b{color:#1B2A5E}.rod .marca{font:400 13px Pacifico,cursive;color:#16A3B0;white-space:nowrap}
.adulto{max-width:150mm}
.L{font-family:Andika,"Baloo 2",sans-serif;font-weight:700;text-transform:uppercase}
svg{display:block}
.fig{width:100%;height:100%}
.grade{display:grid;gap:4mm}
.cx{border:2.5px solid #1B2A5E;border-radius:5mm}

.tit-capa{font:800 40px/1.1 "Baloo 2";margin:0}
/* cores de apoio (somem na versão PB) */
.pb .n{background:#fff;color:#1B2A5E;border:2px solid #1B2A5E}
.pb .cor-fundo{background:#fff!important}
`;

const doc = (titulo, folhas, pb) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${esc(titulo)}</title>${FONTES}<style>${CSS}${FIG_CSS}</style></head><body class="${pb ? 'pb' : ''}">${folhas.join('\n')}${pb ? `<script>${ler('pb.js')};document.querySelectorAll('.folha svg').forEach(s=>{paraPB(s)})</script>` : ''}</body></html>`;

const rodape = (adulto, trilha, codigos) => `<div class="rod"><div class="adulto"><b>Para o adulto:</b> ${esc(adulto)}${trilha ? ` <br><b>Trilha:</b> ${esc(trilha)}` : ''}${codigos ? ` · <b>BNCC:</b> ${codigos.join(', ')}` : ''}</div><div class="marca">Mundo Encantado</div></div>`;
const cab = (nome = true) => nome ? `<div class="cab"><span>NOME:</span><span class="d">DATA:</span></div>` : '';
const folha = ({ n, titulo, cmd, corpo, adulto, trilha, bncc, nome = true, deitada = false, cor = '#EE4F7B' }) =>
  `<section class="folha${deitada ? ' deitada' : ''}">${cab(nome)}<h1>${n ? `<span class="n" style="background:${cor}">${n}</span>` : ''}${esc(titulo)}</h1>${cmd ? `<p class="cmd">${esc(cmd)}</p>` : ''}<div class="corpo">${corpo}</div>${rodape(adulto, trilha, bncc)}</section>`;

// letra vazada em SVG: contorno contínuo e grosso, por dentro vazio para a criança preencher
// (dedinho com tinta, bolinhas de papel, massinha). Sem pontilhado para cobrir.
const vazada = (txt, w, h, size) => `<svg class="vaz" viewBox="0 0 ${w} ${h}" width="100%" height="100%"><text x="${w / 2}" y="${h * .86}" text-anchor="middle" font-size="${size}" fill="#fff" stroke="#1B2A5E" stroke-width="2.2" stroke-linejoin="round" paint-order="stroke" font-family="'Baloo 2'" font-weight="800">${esc(txt)}</text></svg>`;
const letraCheia = (l, size = 60, cor = '#1B2A5E') => `<span class="L" style="font-size:${size}px;color:${cor};line-height:1">${esc(l)}</span>`;
const CORES = ['#EE4F7B', '#F7A823', '#3FA535', '#2490D6', '#8752C8', '#16A3B0'];

/* ---------------- 20 atividades ---------------- */
function atividades() {
  const A = [];
  let n = 0;
  const add = o => A.push(folha({ n: ++n, cor: CORES[(n - 1) % 6], ...o }));

  // 1 Meu nome
  add({ titulo: 'Meu nome', cmd: 'Escreva o seu nome do seu jeito. Depois desenhe você.',
    corpo: `<div class="cx" style="height:42mm;margin-bottom:6mm;display:flex;align-items:center;padding:0 6mm;gap:4mm"><span style="font:800 15px Nunito;color:#55628A">EU ME CHAMO</span></div>
      <div class="cx" style="flex:1;position:relative"><div style="position:absolute;right:4mm;bottom:3mm;width:42mm;height:42mm" class="manter">${lumi('class="fig"')}</div></div>`,
    adulto: 'deixe a criança copiar o nome do crachá, se quiser. Vale a escrita do jeito dela (escrita espontânea). Escreva embaixo, em letra bastão, só se ela pedir.',
    trilha: 'Trilha do Meu Nome', bncc: ['EI03EF09', 'EI03EO02', 'EI03TS02'] });

  // 2 A primeira letra do meu nome
  const abc = ALFA.map(a => a[0]);
  add({ titulo: 'A primeira letra do meu nome', cmd: 'Ache a letra que começa o seu nome. Pinte por dentro dela.',
    corpo: `<div class="grade" style="grid-template-columns:repeat(6,1fr);grid-auto-rows:30mm">${abc.map((l, i) => `<div class="cx" style="display:grid;place-items:center">${vazada(l, 60, 60, 66)}</div>`).join('')}</div>`,
    adulto: 'mostre o crachá e ajude a criança a achar a mesma letra. Pergunte quem mais da turma tem nome com essa letra.',
    trilha: 'Trilha do Meu Nome', bncc: ['EI03EF09', 'EI03ET05'] });

  // 3 e 4 Ligue a figura à letra
  const ligue = (pal, letras) => `<div style="display:grid;grid-template-columns:1fr 40mm 1fr;align-items:center;row-gap:8mm">${pal.map((p, i) => `<div style="height:40mm;display:flex;align-items:center;gap:4mm"><div style="width:40mm;height:40mm">${fig(p, 'class="fig"')}</div><span style="width:5mm;height:5mm;border-radius:50%;background:#1B2A5E;margin-left:auto"></span></div><div></div><div style="display:flex;align-items:center;gap:6mm"><span style="width:5mm;height:5mm;border-radius:50%;background:#1B2A5E"></span>${letraCheia(letras[i], 78)}</div>`).join('')}</div>`;
  add({ titulo: 'Ligue a figura à primeira letra', cmd: 'Fale o nome da figura. Ligue à letra do começo.',
    corpo: ligue(['BOLA', 'DADO', 'ABACAXI', 'CASA'], ['A', 'B', 'C', 'D']),
    adulto: 'diga o nome de cada figura devagar, esticando o primeiro som. A criança traça a linha com lápis de cor.',
    trilha: 'Bichos do Jardim e Da Feira para Casa', bncc: ['EI03EF09', 'EI03CG05'] });
  add({ titulo: 'Ligue a figura à primeira letra', cmd: 'Fale o nome da figura. Ligue à letra do começo.',
    corpo: ligue(['MACACO', 'GATO', 'PATO', 'LUA'], ['G', 'L', 'M', 'P']),
    adulto: 'se a criança errar, diga o nome da figura de novo e pergunte: “qual é o pedacinho do começo?”.',
    trilha: 'Bichos do Jardim', bncc: ['EI03EF09', 'EI03CG05'] });

  // 5 Circule
  const lin = (l, figs) => `<div style="display:flex;align-items:center;gap:6mm;padding:4mm 0;border-bottom:2px dashed #CFE9EC"><div class="cx" style="width:30mm;height:30mm;display:grid;place-items:center">${letraCheia(l, 72)}</div>${figs.map(p => `<div style="width:42mm;height:42mm">${fig(p, 'class="fig"')}</div>`).join('')}</div>`;
  add({ titulo: 'Qual começa com esta letra?', cmd: 'Faça um círculo nas figuras que começam com a letra do quadrinho.',
    corpo: lin('B', ['BOLA', 'GATO', 'BOLO']) + lin('P', ['PATO', 'PIPA', 'SOL']) + lin('S', ['UVA', 'SAPO', 'SOL']) + lin('M', ['MALA', 'MACACO', 'FLOR']),
    adulto: 'em cada linha há duas figuras certas. Leia as palavras com a criança e comemore cada descoberta.',
    trilha: 'Da Feira para Casa', bncc: ['EI03EF09', 'EI03ET05'] });

  // 6 Vogais
  const vog = [['A', 'ABELHA'], ['E', 'ESTRELA'], ['I', 'ILHA'], ['O', 'OVELHA'], ['U', 'UVA']];
  add({ titulo: 'As vogais', cmd: 'Passe o dedinho por dentro das letras. Depois preencha e pinte as figuras.',
    corpo: `<div class="grade" style="grid-template-rows:repeat(5,1fr);height:100%">${vog.map(([l, p]) => `<div style="display:grid;grid-template-columns:40mm 1fr 1fr 1fr;align-items:center;gap:3mm;border-bottom:2px dashed #CFE9EC"><div style="height:38mm">${fig(p, 'class="fig"')}</div>${[0, 1, 2].map(() => `<div style="height:36mm">${vazada(l, 60, 60, 68)}</div>`).join('')}</div>`).join('')}</div>`,
    adulto: 'a criança explora a forma da letra: passa o dedo por dentro, preenche com tinta, giz de cera, bolinhas de papel ou massinha. Diga o nome da figura: “a-belha”, “es-trela”.', trilha: 'Parlendas', bncc: ['EI03EF09', 'EI03CG05'] });

  // 7, 8, 9 Alfabeto tracejado
  [[0, 9], [9, 18], [18, 26]].forEach(([a, b], k) => add({ titulo: `Alfabeto para preencher ${k + 1}`, cmd: 'Fale o nome da figura. Preencha a letra do seu jeito.',
    corpo: `<div class="grade" style="grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);height:100%">${ALFA.slice(a, b).map(([l, p]) => `<div class="cx" style="display:grid;grid-template-rows:1fr auto;padding:2mm"><div style="display:grid;grid-template-columns:1fr 1fr;align-items:center"><div style="height:34mm">${vazada(l, 60, 60, 68)}</div><div style="height:30mm">${fig(p, 'class="fig"')}</div></div><div class="L" style="text-align:center;font-size:17px;letter-spacing:.08em">${esc(p)}</div></div>`).join('')}</div>`,
    adulto: 'sem pontilhado para cobrir: a criança preenche a letra com o dedo e tinta, cola bolinhas de papel crepom, modela com massinha ou pinta. Uma ou duas letras por dia bastam, começando pela letra do nome.', trilha: 'Trilha do Meu Nome', bncc: ['EI03EF09', 'EI03CG05'] }));

  // 10 Caça-letra A
  const caca = (alvo, outras, total, nAlvo, seed) => {
    let s = seed; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    const arr = Array.from({ length: total }, (_, i) => i < nAlvo ? alvo : outras[Math.floor(r() * outras.length)]);
    for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1));[arr[i], arr[j]] = [arr[j], arr[i]]; }
    return `<div class="grade" style="grid-template-columns:repeat(6,1fr);gap:3mm">${arr.map((l, i) => `<div style="aspect-ratio:1;border:2.5px solid #1B2A5E;border-radius:50%;display:grid;place-items:center">${letraCheia(l, 46)}</div>`).join('')}</div>`;
  };
  add({ titulo: 'Caça-letras: A', cmd: 'Pinte todos os círculos que têm a letra A.',
    corpo: `<div style="display:flex;gap:6mm;align-items:center;margin-bottom:5mm"><div style="width:34mm;height:34mm">${fig('ABELHA', 'class="fig"')}</div><div>${letraCheia('A', 90, '#EE4F7B')}</div></div>${caca('A', ['E', 'M', 'R', 'V', 'H', 'N'], 36, 10, 7)}`,
    adulto: 'são 10 letras A. Depois, contem juntos quantas pintaram.', trilha: 'Trilha do Meu Nome', bncc: ['EI03ET05', 'EI03ET07', 'EI03EF09'] });
  // 11 Caça-letra M
  add({ titulo: 'Caça-letras: M', cmd: 'Pinte todos os círculos que têm a letra M.',
    corpo: `<div style="display:flex;gap:6mm;align-items:center;margin-bottom:5mm"><div style="width:34mm;height:34mm">${fig('MACACO', 'class="fig"')}</div><div>${letraCheia('M', 90, '#8752C8')}</div></div>${caca('M', ['N', 'W', 'A', 'V', 'H', 'U'], 36, 9, 13)}`,
    adulto: 'o M e o N, o M e o W se parecem. Peça que a criança compare com a letra grande do alto.', trilha: 'Trilha do Meu Nome', bncc: ['EI03ET05', 'EI03ET07', 'EI03EF09'] });

  // 12 Quantas letras
  const qt = [['SOL'], ['GATO'], ['URSO'], ['MACACO']];
  add({ titulo: 'Quantas letras tem?', cmd: 'Conte as letras da palavra. Pinte um quadradinho para cada letra.',
    corpo: qt.map(([p]) => `<div style="display:grid;grid-template-columns:42mm 1fr;align-items:center;gap:5mm;padding:3mm 0;border-bottom:2px dashed #CFE9EC"><div style="height:40mm">${fig(p, 'class="fig"')}</div><div><div class="L" style="font-size:40px;letter-spacing:.18em">${esc(p)}</div><div style="display:flex;gap:2mm;margin-top:3mm">${Array.from({ length: 8 }, () => '<span style="width:11mm;height:11mm;border:2.5px solid #1B2A5E;border-radius:2mm"></span>').join('')}</div></div></div>`).join(''),
    adulto: 'aponte cada letra enquanto contam juntos. Pergunte: qual palavra é a mais comprida? E a mais curta?', trilha: 'Minha Escola', bncc: ['EI03ET07', 'EI03ET01', 'EI03EF09'] });

  // 13 Rimas
  const rima = (a, ops) => `<div style="display:grid;grid-template-columns:44mm 12mm repeat(3,1fr);align-items:center;gap:4mm;padding:4mm 0;border-bottom:2px dashed #CFE9EC"><div class="cx" style="height:44mm;padding:2mm">${fig(a, 'class="fig"')}</div><div style="font:800 30px Nunito;text-align:center">?</div>${ops.map(p => `<div style="height:38mm">${fig(p, 'class="fig"')}</div>`).join('')}</div>`;
  add({ titulo: 'Palavras que rimam', cmd: 'Fale os nomes. Faça um círculo na figura que rima com a do quadro.',
    corpo: rima('GATO', ['SOL', 'PATO', 'UVA']) + rima('RATO', ['BOLA', 'LUA', 'GATO']) + rima('PATO', ['FLOR', 'RATO', 'DADO']),
    adulto: 'fale os nomes em voz alta, marcando o final: ga-TO, pa-TO. Rimar é ouvir o pedacinho do fim igual.', trilha: 'Parlendas e Cantigas de Roda', bncc: ['EI03EF02', 'EI03EF09'] });

  // 14 Letra que falta
  const falta = [['GATO', 0], ['SOL', 0], ['LUA', 0], ['PATO', 0], ['UVA', 0], ['BOLO', 0]];
  add({ titulo: 'Qual letra está faltando?', cmd: 'Escreva a primeira letra de cada palavra.',
    corpo: `<div class="grade" style="grid-template-columns:1fr 1fr;grid-template-rows:repeat(3,1fr);height:100%">${falta.map(([p]) => `<div class="cx" style="display:grid;grid-template-rows:1fr auto;padding:3mm"><div style="height:46mm">${fig(p, 'class="fig"')}</div><div style="display:flex;justify-content:center;gap:2mm;align-items:flex-end">${[...p].map((c, i) => `<span class="L" style="width:13mm;height:16mm;border-bottom:3px solid #1B2A5E;display:grid;place-items:center;font-size:34px">${i ? esc(c) : ''}</span>`).join('')}</div></div>`).join('')}</div>`,
    adulto: 'diga a palavra e pergunte com que letra começa. Tenha o alfabeto da sala à vista para consulta.', trilha: 'Bichos do Jardim', bncc: ['EI03EF09'] });

  // 15 Monte a palavra (recortar)
  const pal3 = ['SOL', 'LUA', 'UVA'];
  const letrasRec = pal3.join('').split('').sort();
  add({ titulo: 'Monte a palavra', cmd: 'Recorte as letras de baixo. Cole nos quadrinhos certos.',
    corpo: `${pal3.map(p => `<div style="display:grid;grid-template-columns:44mm 1fr;align-items:center;gap:6mm;padding:3mm 0"><div style="height:40mm">${fig(p, 'class="fig"')}</div><div style="display:flex;gap:3mm">${[...p].map(() => '<span style="width:22mm;height:24mm;border:2.5px dashed #1B2A5E;border-radius:3mm"></span>').join('')}</div></div>`).join('')}
      <div style="margin-top:4mm;border-top:3px dashed #55628A;padding-top:4mm;display:flex;gap:3mm;flex-wrap:wrap;justify-content:center">${letrasRec.map(l => `<span style="width:22mm;height:24mm;border:2px solid #1B2A5E;display:grid;place-items:center">${letraCheia(l, 46)}</span>`).join('')}</div>`,
    adulto: 'recorte antes para crianças que ainda não usam a tesoura. Monte primeiro em voz alta: “S… O… L”.', trilha: 'Da Feira para Casa', bncc: ['EI03EF09', 'EI03CG05'] });

  // 16 Caminho da letra
  const cam = () => { // grade 6x6 com caminho de E fixo
    const g = ['EAEMRT', 'MEEUOB', 'RSELAP', 'TOEEEN', 'BVMSEI', 'LPRTEE'];
    return `<div style="display:grid;grid-template-columns:30mm repeat(6,1fr) 30mm;align-items:center;gap:2mm"><div style="height:30mm">${fig('ABELHA', 'class="fig"')}</div><div style="grid-column:span 6;display:grid;grid-template-columns:repeat(6,1fr);gap:2.5mm">${g.join('').split('').map(l => `<div style="aspect-ratio:1;border:2.5px solid #1B2A5E;border-radius:4mm;display:grid;place-items:center">${letraCheia(l, 38)}</div>`).join('')}</div><div style="height:30mm">${fig('FLOR', 'class="fig"')}</div></div>`;
  };
  add({ titulo: 'O caminho da letra E', cmd: 'Ajude a abelha a chegar até a flor. Pinte só as casas com a letra E.',
    corpo: `<div style="display:flex;gap:5mm;align-items:center;justify-content:center;margin-bottom:6mm">${letraCheia('E', 80, '#F7A823')}<div style="width:36mm;height:36mm">${fig('ESTRELA', 'class="fig"')}</div></div>` + cam(),
    adulto: 'o caminho começa na primeira fileira e termina no canto de baixo, perto da flor. Algumas letras E estão soltas e não levam a lugar nenhum: é só voltar e tentar outro lado.', trilha: 'Bichos do Jardim', bncc: ['EI03ET05', 'EI03EF09', 'EI03CG05'] });

  // 17 Escreva a inicial
  const ini = ['NAVIO', 'ZEBRA', 'TATU', 'VACA', 'QUEIJO', 'JACARE'.replace('JACARE', 'JACARÉ')];
  add({ titulo: 'Com que letra começa?', cmd: 'Escreva no quadrinho a primeira letra do nome da figura.',
    corpo: `<div class="grade" style="grid-template-columns:repeat(3,1fr);grid-template-rows:1fr 1fr;height:100%">${ini.map(p => `<div class="cx" style="display:grid;grid-template-rows:1fr auto;padding:3mm;justify-items:center"><div style="height:52mm;width:100%">${fig(p, 'class="fig"')}</div><span style="width:22mm;height:22mm;border:3px solid #1B2A5E;border-radius:3mm"></span></div>`).join('')}</div>`,
    adulto: 'Pré I: a criança pode procurar a letra no alfabeto da sala e copiar. Pré II: tente sem consulta e confira depois.', trilha: 'Bichos do Jardim', bncc: ['EI03EF09'] });

  // 18 Parlenda
  const par = ['UM, DOIS,', 'FEIJÃO COM ARROZ.', 'TRÊS, QUATRO,', 'FEIJÃO NO PRATO.', 'CINCO, SEIS,', 'FALAR INGLÊS.', 'SETE, OITO,', 'COMER BISCOITO.', 'NOVE, DEZ,', 'COMER PASTÉIS.'];
  add({ titulo: 'Parlenda: um, dois, feijão com arroz', cmd: 'Recite com a professora. Pinte a palavra FEIJÃO sempre que aparecer.',
    corpo: `<div style="display:grid;grid-template-columns:1fr 52mm;gap:6mm;align-items:center"><div class="cx" style="padding:6mm 8mm"><p class="L" style="font-size:22px;line-height:1.45;margin:0">${par.map((v, i) => esc(v) + '<br>').join('')}</p></div><div><div style="height:50mm" class="manter">${lumi('class="fig"')}</div></div></div><p style="font:800 15px Nunito;margin:7mm 0 2mm">DESENHE O SEU PRATO PREFERIDO:</p><div class="cx" style="flex:1;min-height:60mm"></div>`,
    adulto: 'parlenda popular, de domínio público. Recitem várias vezes, batendo palmas. Aponte as palavras enquanto falam: assim a criança percebe que o que se fala pode ser escrito.', trilha: 'Parlendas', bncc: ['EI03EF02', 'EI03EF07', 'EI03ET07'] });

  // 19 Lista do piquenique
  add({ titulo: 'A lista do piquenique', cmd: 'O que você vai levar? Escreva do seu jeito ao lado de cada figura.',
    corpo: ['UVA', 'QUEIJO', 'BOLO', 'KIWI', 'WAFFLE'].map(p => `<div style="display:grid;grid-template-columns:34mm 1fr;gap:5mm;align-items:end;padding:2mm 0"><div style="height:32mm">${fig(p, 'class="fig"')}</div><div style="border-bottom:2.5px solid #1B2A5E;height:22mm"></div></div>`).join('') + `<div style="display:grid;grid-template-columns:34mm 1fr;gap:5mm;align-items:end;padding:2mm 0"><div class="cx" style="height:32mm;display:grid;place-items:center;font:800 11px Nunito;text-align:center;color:#55628A">DESENHE<br>OUTRA<br>COISA</div><div style="border-bottom:2.5px solid #1B2A5E;height:22mm"></div></div>`,
    adulto: 'é escrita espontânea: a criança escreve como acha que é. Peça que ela leia para você o que escreveu e valorize a tentativa.', trilha: 'Da Feira para Casa e Festa de Aniversário', bncc: ['EI03EF09', 'EI03EF06', 'EI03EF07'] });

  // 20 Convite
  add({ titulo: 'Meu convite de festa', cmd: 'Faça um convite para uma festa. Escreva o seu nome e desenhe.',
    corpo: `<div class="cx" style="flex:1;padding:6mm;display:grid;grid-template-rows:auto auto 1fr;gap:5mm;border-style:dashed;border-width:3px"><div style="display:flex;align-items:center;gap:5mm"><div style="width:30mm;height:30mm">${fig('BOLO', 'class="fig"')}</div><div class="L" style="font-size:44px;color:#EE4F7B">VENHA PARA A MINHA FESTA!</div></div>
      <div style="display:grid;grid-template-columns:auto 1fr;gap:4mm 4mm;align-items:end;font:800 15px Nunito"><span>DE:</span><span style="border-bottom:2.5px solid #1B2A5E;height:12mm"></span><span>PARA:</span><span style="border-bottom:2.5px solid #1B2A5E;height:12mm"></span><span>DIA:</span><span style="border-bottom:2.5px solid #1B2A5E;height:12mm"></span></div>
      <div class="cx" style="position:relative"><div style="position:absolute;right:3mm;top:3mm;width:30mm;height:30mm">${fig('ESTRELA', 'class="fig"')}</div></div></div>`,
    adulto: 'mostre convites de verdade antes (aniversário, festa junina). Converse: para que serve um convite? O que precisa estar escrito?', trilha: 'Festa de Aniversário', bncc: ['EI03EF06', 'EI03EF07', 'EI03EF09', 'EI03TS02'] });
  return A;
}

/* ---------------- jogos para recortar ---------------- */
function jogos() {
  const J = [];
  const corte = 'border:2px dashed #55628A';
  // capa de regras + peças
  const MASC = { 1: 'lola', 2: 'kiko', 3: 'dengo', 4: 'tico', 5: 'lele' };
  const regras = (titulo, n, como, materiais, bncc, cor) => folha({ n, cor, titulo, nome: false, cmd: 'Como brincar', corpo: `<div style="display:grid;grid-template-columns:1fr 70mm;gap:8mm;align-items:start;align-self:stretch;margin-top:6mm;margin-bottom:auto"><div style="font-size:19px;line-height:1.55">${como}<p><b>Materiais:</b> ${materiais}</p><p><b>Pré I:</b> use menos peças (6 a 8) e jogue em dupla com um adulto.<br><b>Pré II:</b> use todas as peças e deixe as crianças conferirem umas às outras.</p><p>Ninguém perde: o jogo acaba quando todas as peças forem usadas. Comemorem juntos.</p></div><div style="height:70mm">${svg('personagens', MASC[n], 'class="fig"')}</div></div>`, adulto: 'imprima em papel mais grosso (180 g) ou cole em papelão. Plastifique para durar.', bncc });

  // 1 Memória figura-letra
  const mem = ALFA.filter(a => 'ABCDFGLMPSUV'.includes(a[0]));
  J.push(regras('Jogo da memória das letras', 1, '<p>Recorte as 24 cartas. Metade tem uma figura e metade tem uma letra. Vire tudo para baixo. Na sua vez, desvire duas cartas: se a letra for a primeira letra do nome da figura, você forma um par.</p><p>Diga sempre o nome da figura em voz alta.</p>', 'tesoura, cola e papel-cartão.', ['EI03EF09', 'EI03EO03', 'EI03ET05'], '#EE4F7B'));
  for (let pg = 0; pg < 2; pg++) {
    const itens = mem.slice(pg * 6, pg * 6 + 6);
    J.push(`<section class="folha">${`<div class="grade" style="grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(4,1fr);gap:0;flex:1">${itens.flatMap(([l, p]) => [`<div style="${corte};padding:5mm">${fig(p, 'class="fig"')}</div>`, `<div style="${corte};display:grid;place-items:center">${letraCheia(l, 120)}</div>`]).join('')}</div>`}${rodape('recorte nas linhas tracejadas.', 'Jogo da memória das letras', null)}</section>`);
  }

  // 2 Bingo
  const bingoL = 'ABCDEFGLMOPSUV'.split('');
  J.push(regras('Bingo das letras', 2, '<p>Cada criança recebe uma cartela. O adulto sorteia uma figura, mostra e diz o nome. Quem tiver na cartela a primeira letra daquela figura marca com uma tampinha ou grão de feijão.</p><p>Quando alguém completa a cartela, todos falam juntos as palavras marcadas. Continuem até todos completarem.</p>', 'tampinhas ou grãos para marcar, tesoura.', ['EI03EF09', 'EI03ET05', 'EI03EO03'], '#F7A823'));
  const cartelas = [[0, 1, 2, 3, 4, 5, 6, 7, 8], [5, 6, 7, 8, 9, 10, 11, 12, 13], [0, 2, 4, 6, 8, 10, 12, 1, 3], [1, 3, 5, 7, 9, 11, 13, 0, 4], [2, 5, 8, 11, 0, 3, 6, 9, 12], [13, 10, 7, 4, 1, 12, 9, 6, 3]];
  for (let pg = 0; pg < 3; pg++) J.push(`<section class="folha">${`<div class="grade" style="grid-template-rows:1fr 1fr;flex:1;gap:8mm">${cartelas.slice(pg * 2, pg * 2 + 2).map((c, k) => `<div style="${corte};padding:4mm;display:grid;grid-template-rows:auto 1fr"><div style="display:flex;justify-content:space-between;font:800 18px 'Baloo 2'"><span>BINGO DAS LETRAS</span><span>CARTELA ${pg * 2 + k + 1}</span></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2mm">${c.map((i, j) => `<div style="border:2.5px solid #1B2A5E;border-radius:3mm;display:grid;place-items:center">${letraCheia(bingoL[i], 64, CORES[j % 6])}</div>`).join('')}</div></div>`).join('')}</div>`}${rodape('recorte as cartelas. Cada criança fica com uma.', 'Bingo das letras', null)}</section>`);
  const sorteio = bingoL.map(l => ALFA.find(a => a[0] === l));
  J.push(`<section class="folha"><h1>Figuras para sortear</h1><div class="grade" style="grid-template-columns:repeat(4,1fr);grid-auto-rows:52mm;gap:0;flex:1">${sorteio.map(([l, p]) => `<div style="${corte};padding:3mm;display:grid;grid-template-rows:1fr auto;justify-items:center"><div style="width:100%;height:100%">${fig(p, 'class="fig"')}</div><span class="L" style="font-size:14px">${esc(p)}</span></div>`).join('')}</div>${rodape('recorte e coloque num saquinho para sortear.', 'Bingo das letras', null)}</section>`);

  // 3 Dominó
  const dom = ['GATO', 'SOL', 'LUA', 'UVA', 'VACA', 'CASA', 'ABELHA', 'BOLA', 'PATO', 'PEIXE', 'FLOR', 'MALA', 'DADO', 'ZEBRA'];
  // peça i: letra da peça anterior (inicial de dom[i]) | figura dom[i]... formato: [letra inicial de dom[i+1]] [figura dom[i]]
  J.push(regras('Dominó das iniciais', 3, '<p>Cada peça tem uma figura e uma letra. Encoste a figura na peça que tem a primeira letra do nome dela. Assim o dominó vai crescendo em fila.</p><p>Comece por qualquer peça. Vale ajudar o colega.</p>', 'tesoura e uma mesa ou o chão da sala.', ['EI03EF09', 'EI03ET05', 'EI03EO03'], '#3FA535'));
  const pecas = dom.map((p, i) => [p[0], dom[(i + 1) % dom.length]]);
  J.push(`<section class="folha"><div class="grade" style="grid-template-columns:1fr 1fr;grid-template-rows:repeat(7,1fr);gap:4mm;flex:1">${pecas.map(([l, p]) => `<div style="${corte};border-radius:4mm;display:grid;grid-template-columns:1fr 2px 1fr;align-items:center"><div style="display:grid;place-items:center">${l === '★' ? `<div style="width:24mm;height:24mm">${fig('ESTRELA', 'class="fig"')}</div>` : letraCheia(l, 62)}</div><div style="background:#1B2A5E;height:80%"></div><div style="height:30mm;padding:1mm">${fig(p, 'class="fig"')}</div></div>`).join('')}</div>${rodape('recorte as 14 peças. A fila fecha um círculo: a última figura encaixa na primeira letra.', 'Dominó das iniciais', null)}</section>`);

  // 4 Quebra-cabeça de palavras
  J.push(regras('Quebra-cabeça das palavras', 4, '<p>Recorte cada faixa nas linhas tracejadas. Cada pedaço tem uma parte da figura e uma letra. Monte a figura e leia a palavra que aparece embaixo.</p>', 'tesoura, envelopes para guardar cada palavra.', ['EI03EF09', 'EI03ET05', 'EI03CG05'], '#2490D6'));
  const qc = ['GATO', 'SAPO', 'PATO', 'URSO'];
  const S = 84;
  J.push(`<section class="folha"><div class="grade" style="grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:8mm;flex:1;align-items:center;justify-items:center">${qc.map(p => { const k = p.length, w = S / k; return `<div><div style="display:flex;border:2.5px solid #1B2A5E;width:${S}mm">${[...p].map((c, i) => `<div style="${i ? 'border-left:2.5px dashed #55628A;' : ''}width:${w}mm;overflow:hidden"><div style="width:${S}mm;height:${S}mm;margin-left:-${i * w}mm">${fig(p, 'class="fig"')}</div><div style="text-align:center;border-top:2px solid #1B2A5E;padding:1mm 0">${letraCheia(c, 34)}</div></div>`).join('')}</div></div>`; }).join('')}</div>${rodape('recorte só nas linhas tracejadas de dentro. Pré I: corte cada palavra em 2 partes, não em letras.', 'Quebra-cabeça das palavras', null)}</section>`);

  // 5 Trilha das letras (tabuleiro) + dado
  J.push(regras('Trilha das letras', 5, '<p>Joguem o dado e andem as casas. Quando parar numa letra, diga uma palavra que começa com ela: um nome da turma, um bicho, uma comida. Os colegas podem ajudar.</p><p>Todos chegam à casa da chegada: quem chega primeiro espera e torce pelos outros.</p>', 'dado (molde na folha seguinte), uma tampinha de cor diferente para cada criança.', ['EI03EF09', 'EI03ET07', 'EI03EO03'], '#8752C8'));
  const casas = 'SAÍDA,A,★,B,M,★,G,L,★,P,S,★,C,R,★,F,T,★,V,E,★,D,O,CHEGADA'.split(',');
  const pos = []; // caminho em zigue-zague 6 x 4
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) pos.push([r, r % 2 ? 5 - c : c]);
  J.push(`<section class="folha deitada"><h1>Trilha das letras</h1><div style="flex:1;display:grid;grid-template-columns:repeat(6,1fr);grid-template-rows:repeat(4,1fr);gap:5mm;position:relative">${casas.map((t, i) => { const [r, c] = pos[i]; const fim = t.length > 2; return `<div style="grid-row:${r + 1};grid-column:${c + 1};border:3px solid #1B2A5E;border-radius:8mm;display:grid;place-items:center;background:${fim ? '#FFF4D6' : i % 2 ? '#E6F7F8' : '#FDE7EE'}" class="cor-fundo">${t === '★' ? `<div style="width:22mm;height:22mm">${fig('ESTRELA', 'class="fig"')}</div>` : fim ? `<div style="text-align:center"><div style="width:22mm;height:22mm;margin:auto">${fig(i ? 'CASA' : 'PIPA', 'class="fig"')}</div><b style="font:800 14px Nunito">${t}</b></div>` : letraCheia(t, 54, CORES[i % 6])}</div>`; }).join('')}</div>${rodape('na estrela, a criança escolhe: cantar uma cantiga ou falar o próprio nome bem devagar.', 'Trilha das letras', null)}</section>`);
  // molde do dado
  const face = (n) => { const P = { 1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[25, 25], [50, 50], [75, 75]], 4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[25, 25], [75, 25], [50, 50], [25, 75], [75, 75]], 6: [[28, 22], [72, 22], [28, 50], [72, 50], [28, 78], [72, 78]] }[n]; return `<svg viewBox="0 0 100 100" class="fig"><rect x="2" y="2" width="96" height="96" fill="#fff" stroke="#1B2A5E" stroke-width="3"/>${P.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${CORES[n - 1]}" stroke="#1B2A5E" stroke-width="2.5"/>`).join('')}</svg>`; };
  const L = 45; // mm
  const netPos = [[1, 0, 1], [0, 1, 2], [1, 1, 3], [2, 1, 5], [3, 1, 4], [1, 2, 6]];
  J.push(`<section class="folha"><h1>Molde do dado</h1><p class="cmd">Recorte, dobre nas linhas e cole nas abas.</p><div class="corpo" style="align-items:center"><div style="position:relative;width:${4 * L}mm;height:${3 * L}mm">${netPos.map(([c, r, n]) => `<div style="position:absolute;left:${c * L}mm;top:${r * L}mm;width:${L}mm;height:${L}mm">${face(n)}</div>`).join('')}${[[1, 0, 'l'], [1, 0, 'r'], [1, 2, 'l'], [1, 2, 'r'], [3, 1, 't'], [3, 1, 'b'], [0, 1, 't']].map(([c, r, s]) => { const st = s === 'l' ? `left:${c * L - 9}mm;top:${r * L + 4}mm;width:9mm;height:${L - 8}mm;border-radius:3mm 0 0 3mm` : s === 'r' ? `left:${(c + 1) * L}mm;top:${r * L + 4}mm;width:9mm;height:${L - 8}mm;border-radius:0 3mm 3mm 0` : s === 't' ? `left:${c * L + 4}mm;top:${r * L - 9}mm;width:${L - 8}mm;height:9mm;border-radius:3mm 3mm 0 0` : `left:${c * L + 4}mm;top:${(r + 1) * L}mm;width:${L - 8}mm;height:9mm;border-radius:0 0 3mm 3mm`; return `<div style="position:absolute;${st};border:2px dashed #55628A;background:#F3FBFB" class="cor-fundo"></div>`; }).join('')}</div></div>${rodape('um adulto recorta e cola. Papel mais grosso deixa o dado firme.', 'Trilha das letras', null)}</section>`);
  return J;
}

/* ---------------- cartazes ---------------- */
function cartazes() {
  const C = [];
  // 1 alfabeto em uma folha
  C.push(`<section class="folha deitada" style="padding:9mm 10mm 8mm"><div style="display:flex;align-items:center;gap:5mm;margin-bottom:3mm"><div style="width:22mm;height:22mm" class="manter">${lumi('class="fig"')}</div><h1 style="font-size:34px">O alfabeto do Mundo Encantado</h1></div><div style="flex:1;display:grid;grid-template-columns:repeat(9,1fr);grid-template-rows:repeat(3,1fr);gap:2.5mm">${ALFA.map(([l, p], i) => `<div style="border:2.5px solid ${CORES[i % 6]};border-radius:4mm;display:grid;grid-template-rows:auto 1fr auto;justify-items:center;padding:1.5mm"><span class="L" style="font-size:40px;line-height:1;color:${CORES[i % 6]}">${l}</span><div style="width:100%;min-height:0">${fig(p, 'class="fig"')}</div><span class="L" style="font-size:10.5px;letter-spacing:.04em">${esc(p)}</span></div>`).join('')}<div style="display:grid;place-items:center">${fig('ESTRELA', 'class="fig" style="width:70%"')}</div></div>${rodape('fixe na altura dos olhos das crianças. Aponte a letra do nome de cada uma na chamada.', null, null)}</section>`);
  // 2 varal: uma letra por meia folha (13 folhas)
  for (let i = 0; i < 26; i += 2) C.push(`<section class="folha" style="padding:8mm">${[ALFA[i], ALFA[i + 1]].map(([l, p], k) => `<div style="flex:1;border:3px solid ${CORES[(i + k) % 6]};border-radius:8mm;margin:${k ? '4mm' : '0'} 0 0;display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:6mm;position:relative"><div style="text-align:center"><span class="L" style="font-size:190px;line-height:1;color:${CORES[(i + k) % 6]}">${l}</span><div class="L" style="font-size:40px;letter-spacing:.06em">${esc(p)}</div></div><div style="height:100mm">${fig(p, 'class="fig"')}</div><span style="position:absolute;top:3mm;left:50%;width:6mm;height:6mm;border:2px solid #1B2A5E;border-radius:50%;transform:translateX(-50%)"></span></div>`).join('')}</section>`);
  // 3 vogais
  const vog = [['A', 'ABELHA'], ['E', 'ESTRELA'], ['I', 'ILHA'], ['O', 'OVELHA'], ['U', 'URSO']];
  C.push(`<section class="folha deitada"><h1 style="font-size:40px;text-align:center">As vogais</h1><div style="flex:1;display:grid;grid-template-columns:repeat(5,1fr);gap:5mm;margin-top:4mm">${vog.map(([l, p], i) => `<div style="border:3px solid ${CORES[i]};border-radius:8mm;display:grid;grid-template-rows:auto 1fr auto;justify-items:center;padding:4mm"><span class="L" style="font-size:120px;line-height:1;color:${CORES[i]}">${l}</span><div style="width:100%;height:78mm">${fig(p, 'class="fig"')}</div><span class="L" style="font-size:22px">${esc(p)}</span></div>`).join('')}</div>${rodape('cantem juntos as vogais e procurem cada uma nos nomes da turma.', null, ['EI03EF09'])}</section>`);
  // 4 chamadinha
  C.push(`<section class="folha deitada"><div style="display:flex;align-items:center;gap:6mm"><div style="width:34mm;height:34mm" class="manter">${lumi('class="fig"')}</div><div><h1 style="font-size:40px">Quem veio hoje?</h1><p class="cmd" style="margin:0">Cole aqui o crachá de cada criança que chegou.</p></div><div style="margin-left:auto;width:34mm;height:34mm">${svg('personagens', 'lola', 'class="fig"')}</div></div><div style="flex:1;display:grid;grid-template-columns:repeat(5,1fr);grid-template-rows:repeat(5,1fr);gap:3mm;margin-top:4mm">${Array.from({ length: 25 }, (_, i) => `<div style="border:2.5px dashed ${CORES[i % 6]};border-radius:4mm"></div>`).join('')}</div>${rodape('use velcro ou fita dupla face para os crachás. Contem juntos quantos vieram e quantos faltaram.', null, ['EI03EF09', 'EI03EO03', 'EI03ET07'])}</section>`);
  return C;
}

/* ---------------- ficha de observação ---------------- */
function observacao(T) {
  const o = T.observacao;
  const bloco = b => `<tr><th colspan="4" style="background:${CAMPOS[b.campo][1]};color:#fff;text-align:left;padding:2mm 3mm;font:800 13.5px Nunito" class="cor-fundo">${esc(b.titulo || CAMPOS[b.campo][0])}</th></tr>` + b.itens.map(it => `<tr><td style="padding:2.4mm 3mm;border-bottom:1px solid #CFE9EC">${esc(it.texto)} <span style="color:#55628A;font-size:10.5px">(${it.codigo})</span></td>${o.escala.map(() => '<td style="border:1px solid #B5DFE4;width:21mm"></td>').join('')}</tr>`).join('');
  const tabela = bs => `<table style="border-collapse:collapse;width:100%;font-size:12.5px"><thead><tr><th></th>${o.escala.map(e => `<th style="font:800 11px Nunito;padding:1mm">${esc(e)}</th>`).join('')}</tr></thead><tbody>${bs.map(bloco).join('<tr><td colspan="4" style="height:3mm"></td></tr>')}</tbody></table>`;
  const dados = `<div style="display:grid;grid-template-columns:2fr 1fr 1fr;gap:4mm;font:800 13px Nunito;margin-bottom:4mm"><span style="border-bottom:2px solid #1B2A5E">CRIANÇA:</span><span style="border-bottom:2px solid #1B2A5E">TURMA:</span><span style="border-bottom:2px solid #1B2A5E">PERÍODO:</span></div>`;
  const pag1 = `<section class="folha"><h1>Ficha de observação</h1><p class="cmd" style="text-transform:none">Brincando com as Letras · Pré I e Pré II</p>${dados}<p style="font-size:12px;margin:0 0 4mm">${esc(o.instrucoes)}</p>${tabela(o.blocos.slice(0, 3))}<div style="flex:1"></div>${rodape('não é prova nem nota. Observe em vários dias, nas brincadeiras do dia a dia, e converse com a família sobre os avanços.', null, null)}</section>`;
  const pag2 = `<section class="folha"><h1>Ficha de observação (continuação)</h1>${dados}${tabela(o.blocos.slice(3))}<div style="flex:1"></div>${rodape('marque uma coluna por item. Repita a observação a cada bimestre com outra cor de caneta.', null, null)}</section>`;
  const pag3 = `<section class="folha"><h1>Registro do percurso</h1><p class="cmd">Anote o que a criança disse, escreveu ou descobriu.</p>${['Como a criança escreve o próprio nome (cole ou copie uma amostra)', 'Primeiro bimestre', 'Segundo bimestre', 'Terceiro bimestre', 'Quarto bimestre', 'Conversa com a família'].map((t, i) => `<div style="margin-bottom:3mm"><b style="font:800 13px Nunito">${t}</b><div class="cx" style="height:${i ? 30 : 40}mm;border-width:2px"></div></div>`).join('')}${rodape('guarde amostras da escrita do nome no começo, no meio e no fim do ano: a comparação mostra o avanço.', null, null)}</section>`;
  return [pag1, pag2, pag3];
}

/* ---------------- documentos de texto (planos, sequências, adaptações, famílias, fichas) ---------------- */
const TXT_CSS = `.txt{font-size:12.5px}.txt h2{font:800 19px/1.15 "Baloo 2";margin:0 0 2mm}.txt h3{font:800 14px Nunito;margin:3mm 0 1mm;color:#16A3B0;text-transform:uppercase;letter-spacing:.03em}.txt p{margin:0 0 2mm}.txt ul,.txt ol{margin:0 0 2mm;padding-left:5mm}.txt li{margin-bottom:.8mm}.cod{display:inline-block;background:#E6F7F8;border-radius:2mm;padding:0 1.5mm;font-weight:800;font-size:11px;margin:0 1mm 1mm 0}.pb .cod{border:1px solid #1B2A5E;background:#fff}`;
function docTexto(titulo, sub, blocos) {
  // blocos: [{h, html}] - um plano por folha
  const capa = `<section class="folha"><div class="corpo" style="justify-content:center;align-items:center;text-align:center;gap:6mm"><div style="width:70mm;height:70mm" class="manter">${lumi('class="fig"')}</div><p class="tit-capa">${esc(titulo)}</p><p style="font:700 17px Nunito;color:#55628A;margin:0">${esc(sub)}</p><p style="font:400 22px Pacifico;color:#16A3B0;margin:0">Coleção Mundo Encantado</p></div>${rodape('material de apoio ao professor. Todos os objetivos são da BNCC, grupo Crianças pequenas (4 anos a 5 anos e 11 meses).', null, null)}</section>`;
  return [capa, ...blocos.map(b => `<section class="folha"><div class="txt" style="flex:1;overflow:hidden">${b}</div>${rodape(FONTE_BNCC, null, null)}</section>`)];
}
const codigos = cs => cs.map(c => `<span class="cod" title="${esc(BNCC[c])}">${c}</span>`).join('');
const objetivosTxt = cs => `<ul>${cs.map(c => `<li><b>${c}</b> ${esc(BNCC[c])}</li>`).join('')}</ul>`;
const lista = a => `<ul>${a.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;

module.exports = { CSS, TXT_CSS, doc, folha, atividades, jogos, cartazes, observacao, docTexto, codigos, objetivosTxt, lista };
