// Gera o Portal do Educador: páginas, imagens e PDFs.
// Uso: cd educador/_fonte && node gerar.js        (precisa do Playwright com Chromium)
//      node gerar.js --sem-pdf                       (só as páginas, mais rápido)
const fs = require('fs'), path = require('path');
const B = require('./base'), FL = require('./folhas');
const { esc, json, BNCC, CAMPOS, DIREITOS, FONTE_BNCC, FONTES } = B;

const RAIZ = path.join(__dirname, '..');            // educador/
const LET = path.join(RAIZ, 'letras');
const SEM_PDF = process.argv.includes('--sem-pdf');
const mk = d => fs.mkdirSync(d, { recursive: true });
const grava = (p, s) => { mk(path.dirname(p)); fs.writeFileSync(p, s); };

const MUNDOS = json('mundos.json');
const PERS = json('personagens.json');
const T = json('textos-letras.json');
const L = json('letras.json');
const TRILHAS = ['trilha', 'familia', 'escola', 'bichos', 'comidas', 'brincar', 'roda', 'parlendas', 'contos', 'festa'];
const NOME_TRILHA = Object.fromEntries(TRILHAS.map(k => [k, L[k].title]));
const nomeTrilha = k => NOME_TRILHA[k] || k;
const MAPAS = [
  [1, 'Reino das Descobertas', 'Linguagem, raciocínio lógico e habilidades cognitivas', 'linear-gradient(160deg,#FFE7EF,#FFF4D6)'],
  [2, 'Planeta Natureza', 'Educação ambiental e investigação científica', 'linear-gradient(160deg,#DDF4D6,#E6F7F8)'],
  [3, 'Eu e o Meu Mundo', 'Desenvolvimento socioemocional, autonomia e convivência', 'linear-gradient(160deg,#FDE2F0,#EFE6FB)'],
  [4, 'Brasil Encantado', 'Cultura brasileira, tradições e diversidade', 'linear-gradient(160deg,#FFF0C9,#DDF4D6)'],
  [5, 'Aventuras e Imaginação', 'Criatividade, expressão artística, espaço e tempo', 'linear-gradient(160deg,#DCEBFF,#EFE6FB)'],
];
const RECURSOS = [
  ['Sequências didáticas', 'Percursos de 3 a 4 semanas, com etapas para Pré I e Pré II.', 'rosa'],
  ['Planos de aula Pré I', 'Aulas de 40 minutos para crianças de 4 anos.', 'laranja'],
  ['Planos de aula Pré II', 'Aulas de 50 minutos para crianças de 5 anos.', 'verde'],
  ['Objetivos da BNCC', 'Código e texto oficial de cada objetivo trabalhado.', 'azul'],
  ['Campos de experiências', 'Cada atividade indica os campos que desenvolve.', 'roxo'],
  ['Atividades para imprimir', 'Folhas em PDF, coloridas e em preto e branco.', 'turquesa'],
  ['Jogos para recortar', 'Memória, bingo, dominó, quebra-cabeça e trilha.', 'rosa'],
  ['Cartazes para a sala', 'Alfabeto, varal de letras, vogais e chamadinha.', 'laranja'],
  ['Histórias e cantigas', 'Contos, parlendas e cantigas de domínio público.', 'verde'],
  ['Projetos interdisciplinares', 'Projetos longos que juntam vários campos.', 'azul'],
  ['Brincadeiras sem tela', 'Propostas com corpo, roda e materiais simples.', 'roxo'],
  ['Ficha de observação', 'Instrumento para acompanhar cada criança, sem nota.', 'turquesa'],
  ['Inclusão', 'Adaptações para deficiências, TEA, TDAH e comunicação alternativa.', 'rosa'],
  ['Orientações às famílias', 'Bilhete, dicas e brincadeiras para casa.', 'laranja'],
  ['Fichas dos jogos digitais', 'O que cada jogo da tela trabalha e como levar para a sala.', 'verde'],
];
const PRODUCAO = [['Jogos digitais', 10], ['Atividades para impressão', 20], ['Sequências didáticas', 4], ['Planos de aula', 10], ['Histórias interativas', 2], ['Jogos para recortar', 5], ['Cartazes pedagógicos', 3], ['Projetos temáticos', 2]];

/* imagens do site: educador/img/arte (WebP do Canva, ver arte-canva.json). Os SVG de _fonte/desenhos ficam só para os PDFs. */

/* ---------- moldura das páginas ---------- */
const CENA = `<svg class="cena" viewBox="0 0 1600 260" preserveAspectRatio="none" aria-hidden="true">
<path d="M0 120 C180 60 330 70 480 110 S820 60 980 95 1300 50 1600 90 V260 H0Z" fill="#C9D3F2"/>
<path d="M0 160 C220 100 380 130 560 150 S900 100 1100 135 1400 110 1600 140 V260 H0Z" fill="#A8C9E8"/>
<path d="M0 200 C260 150 460 175 700 185 S1100 150 1320 170 1500 165 1600 175 V260 H0Z" fill="#8FD15F"/>
<path d="M0 232 C300 200 560 220 820 225 S1300 205 1600 222 V260 H0Z" fill="#6DBB4A"/>
<path d="M640 260 C700 232 780 222 860 228 S1000 246 1040 260Z" fill="#F3D9A4" stroke="#D9A863" stroke-width="3"/>
</svg>`;
const topo = (atual, prefixo = '') => `<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<header class="topo"><div class="barra"><a class="marca" href="/"><img src="/logo-mundo-encantado.webp" width="54" height="54" alt=""><span>Mundo Encantado<small>Portal do Educador</small></span></a>
<nav class="menu" aria-label="Portal do Educador"><a href="/educador/"${atual === 'inicio' ? ' aria-current="page"' : ''}>Início</a><a href="/educador/#mundos">Os 30 mundos</a><a href="/educador/letras/"${atual === 'letras' ? ' aria-current="page"' : ''}>Material das Letras</a><a href="/educador/bncc.html"${atual === 'bncc' ? ' aria-current="page"' : ''}>BNCC</a><a href="/">Site das crianças</a></nav></div></header>`;
const rodape = () => `<footer class="rodape"><div class="rodape-in"><span>Coleção Mundo Encantado · Educação Infantil · Pré I e Pré II (4 e 5 anos)</span><span>Contato: <a href="mailto:mundo.encantado.prof@gmail.com">mundo.encantado.prof@gmail.com</a></span><span>Objetivos: ${esc(FONTE_BNCC)}</span></div></footer>`;
const pagina = ({ titulo, desc, atual, corpo, script = '' }) => `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(titulo)}</title><meta name="description" content="${esc(desc)}"><meta name="theme-color" content="#16A3B0">
<link rel="icon" href="/logo-mundo-encantado.webp">${FONTES}<link rel="stylesheet" href="/educador/educador.css">
</head><body>${topo(atual)}<main id="conteudo">${corpo}</main>${rodape()}${script}</body></html>`;

const codigo = (c, comTexto) => `<span class="cod" style="--c:${CAMPOS[c.slice(4, 6)][1]}" title="${esc(BNCC[c])}">${c}</span>${comTexto ? ' ' + esc(BNCC[c]) : ''}`;
const ul = a => `<ul>${a.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
const ol = a => `<ol>${a.map(t => `<li>${esc(t)}</li>`).join('')}</ol>`;
const nomeGuia = id => id ? (PERS[id] || '').split(' (')[0] : '';

/* ---------- 1. página inicial do portal ---------- */
function paginaInicial() {
  const porMapa = MAPAS.map(([n, nome, sub, fundo]) => {
    const ms = MUNDOS.filter(m => m.mapa === n);
    return `<div class="mapa" style="--fundo:${fundo}"><div class="mapa-t"><span class="num">Mapa ${n}</span><h3>${esc(nome)}</h3><span>${esc(sub)}</span></div>
<ul class="mundos">${ms.map(m => {
      const pronto = m.id === 'letras';
      return `<li class="mundo"><span class="n" aria-hidden="true">${m.n}</span><img class="arte" src="/educador/img/arte/${m.id}.webp" alt="" loading="lazy" width="400" height="400">
<h4>${esc(m.t)}</h4><p>${esc(m.temas)}</p>${m.guia ? `<p class="guia"><img src="/educador/img/arte/p-${m.guia}.webp" alt="" width="40" height="40" loading="lazy">${esc(nomeGuia(m.guia))}</p>` : ''}
<div class="pe">${pronto ? `<span class="selo ok">Material completo</span><a class="btn peq" href="/educador/letras/">Abrir o material</a>` : `<span class="selo">Em produção</span>`}</div></li>`;
    }).join('')}</ul></div>`;
  }).join('');
  const corpo = `
<section class="hero">${CENA}<div class="hero-in"><div><p class="olho">Para professoras e professores</p><h1>Portal do Educador</h1>
<p class="lead">Tudo o que você precisa para levar o Mundo Encantado para a sala de aula: sequências didáticas, planos de aula para o Pré I e o Pré II, atividades para imprimir, jogos para recortar, cartazes e os objetivos da BNCC de cada mundo.</p>
<div class="botoes"><a class="btn" href="/educador/letras/">Material das Letras</a><a class="btn sec" href="#mundos">Ver os 30 mundos</a></div></div>
<div class="turma" aria-hidden="true"><img class="flutua" src="/educador/img/arte/letras.webp" alt="" style="width:60%;left:20%;top:0"><img class="flutua d2" src="/educador/img/arte/p-lola.webp" alt="" style="width:36%;left:0;bottom:0"><img class="flutua d3" src="/educador/img/arte/p-nino.webp" alt="" style="width:34%;right:0;bottom:2%"></div></div></section>

<section class="bloco" aria-labelledby="tRec"><p class="olhinho">Como o material é organizado</p><h2 id="tRec">O que cada mundo traz para o professor</h2>
<p class="sub">Todos os mundos seguem o mesmo modelo. O Brincando com as Letras já está completo e serve de exemplo para os próximos.</p>
<ul class="recursos">${RECURSOS.map(([t, d, c], i) => `<li style="--c:var(--${c})"><i aria-hidden="true">${i + 1}</i><b>${esc(t)}</b>${esc(d)}</li>`).join('')}</ul></section>

<section class="bloco" id="mundos" aria-labelledby="tMundos"><p class="olhinho">30 mundos em 5 mapas</p><h2 id="tMundos">Os mundos da coleção</h2>
<p class="sub">Cada mapa reúne seis mundos de uma mesma grande área. O material do professor de cada mundo é publicado aqui assim que fica pronto.</p>${porMapa}</section>

<section class="bloco" aria-labelledby="tProd"><p class="olhinho">Planejamento</p><h2 id="tProd">Quanto material cada mundo vai ter</h2>
<p class="sub">A produção é gradual, mundo por mundo. Esta é a meta para cada um.</p>
<div class="rolar"><table class="tabela"><thead><tr><th>Recurso</th><th class="num">Por mundo</th><th class="num">Nos 30 mundos</th></tr></thead><tbody>${PRODUCAO.map(([r, n]) => `<tr><td>${r}</td><td class="num">${n}</td><td class="num">${(n * 30).toLocaleString('pt-BR')}</td></tr>`).join('')}<tr><td><b>Total</b></td><td class="num"><b>${PRODUCAO.reduce((a, b) => a + b[1], 0)}</b></td><td class="num"><b>${(PRODUCAO.reduce((a, b) => a + b[1], 0) * 30).toLocaleString('pt-BR')}</b></td></tr></tbody></table></div></section>

<section class="bloco" aria-labelledby="tBncc"><p class="olhinho">Base Nacional Comum Curricular</p><h2 id="tBncc">Os seis direitos de aprendizagem</h2>
<p class="sub">Todas as propostas garantem os direitos de aprendizagem e desenvolvimento da Educação Infantil e se organizam pelos cinco campos de experiências.</p>
<ul class="direitos">${DIREITOS.map(([d, t]) => `<li><b>${d}</b>${esc(t)}</li>`).join('')}</ul>
<div class="botoes"><a class="btn" href="/educador/bncc.html">Ver os 32 objetivos das crianças pequenas</a></div></section>

<section class="bloco" aria-labelledby="tRede"><div class="cartao" style="display:grid;grid-template-columns:auto 1fr;gap:18px;align-items:center"><img src="/educador/img/arte/p-lele.webp" alt="" width="110" height="110"><div><h2 id="tRede" class="sec-t" style="font-size:28px">Para secretarias de educação e escolas</h2><p style="margin:0 0 12px">A coleção pode chegar a todas as turmas de Educação Infantil do município, com formação para os professores.</p><a class="btn peq" href="/#redes">Saber como funciona</a></div></div></section>`;
  grava(path.join(RAIZ, 'index.html'), pagina({ titulo: 'Portal do Educador · Mundo Encantado', desc: 'Sequências didáticas, planos de aula para Pré I e Pré II, atividades para imprimir e BNCC da Coleção Mundo Encantado.', atual: 'inicio', corpo }));
}

/* ---------- 2. BNCC ---------- */
function usoLetras() { // código -> trilhas que usam
  const u = {};
  for (const k of TRILHAS) for (const f of L[k].F) for (const c of f.b) { (u[c] ||= {})[k] = ((u[c] || {})[k] || 0) + 1; }
  return u;
}
function paginaBncc() {
  const u = usoLetras();
  const corpo = `<section class="bloco"><p class="olhinho">BNCC · Educação Infantil</p><h2>Objetivos de aprendizagem e desenvolvimento</h2>
<p class="sub">Grupo das crianças pequenas (4 anos a 5 anos e 11 meses), que inclui o Pré I e o Pré II. Os textos são os oficiais, conferidos no site da BNCC do Ministério da Educação. Ao lado de cada objetivo, veja quantas fichas do Brincando com as Letras o trabalham.</p>
<div class="campos">${Object.entries(CAMPOS).map(([k, [nome, cor]]) => `<div class="campo" style="--c:${cor}"><h3>${esc(nome)}</h3><ul>${Object.keys(BNCC).filter(c => c.slice(4, 6) === k).map(c => { const n = Object.values(u[c] || {}).reduce((a, b) => a + b, 0); return `<li>${codigo(c)} ${esc(BNCC[c])}${n ? ` <a href="/educador/letras/fichas.html?bncc=${c}" style="font-size:13.5px;white-space:nowrap">${n} ficha${n > 1 ? 's' : ''} nas Letras</a>` : ''}</li>`; }).join('')}</ul></div>`).join('')}</div>
<p class="fonte">Fonte: ${esc(FONTE_BNCC)}</p></section>`;
  grava(path.join(RAIZ, 'bncc.html'), pagina({ titulo: 'BNCC · Portal do Educador · Mundo Encantado', desc: 'Os 32 objetivos de aprendizagem da BNCC para crianças pequenas, com o material do Mundo Encantado que trabalha cada um.', atual: 'bncc', corpo }));
}

/* ---------- 3. material das Letras ---------- */
const PDFS = [
  ['atividades', 'Atividades para imprimir', '20 folhas: nome, letra inicial, vogais, alfabeto para preencher, caça-letras, rimas, parlenda, lista e convite.', true],
  ['jogos', 'Jogos para recortar', 'Memória das letras, bingo, dominó das iniciais, quebra-cabeça das palavras e trilha das letras com dado.', true],
  ['cartazes', 'Cartazes para a sala', 'Alfabeto em uma folha, varal do alfabeto (26 letras), vogais e chamadinha “Quem veio hoje?”.', true, true],
  ['ficha-de-observacao', 'Ficha de observação', 'Um instrumento por criança, com os cinco campos de experiências e o registro do percurso.', false],
  ['planos-pre-1', 'Planos de aula · Pré I', '10 planos de 40 minutos, um por trilha, para crianças de 4 anos.', false],
  ['planos-pre-2', 'Planos de aula · Pré II', '10 planos de 50 minutos, um por trilha, para crianças de 5 anos.', false],
  ['sequencias-didaticas', 'Sequências didáticas', '4 sequências de 3 a 4 semanas, com etapas para Pré I e Pré II.', false],
  ['inclusao', 'Inclusão e adaptações', 'Ideias para TEA, deficiências, TDAH e comunicação alternativa, com prancha de letras para apontar.', false],
  ['familias', 'Orientações às famílias', 'Bilhete de apresentação, dicas e uma brincadeira para casa por trilha.', false],
  ['projetos-e-brincadeiras', 'Projetos e brincadeiras', '2 projetos interdisciplinares e 10 brincadeiras sem tela.', false],
  ['fichas-das-trilhas', 'Fichas das 10 trilhas', 'As 163 fichas dos jogos do site, com materiais, passo a passo e perguntas para a roda.', false],
];

function paginaLetras() {
  const u = usoLetras();
  const sec = (id, titulo, sub, html) => `<section id="${id}" aria-labelledby="t-${id}"><h2 id="t-${id}">${esc(titulo)}</h2>${sub ? `<p class="sub">${esc(sub)}</p>` : ''}${html}</section>`;
  const indice = [['inicio', 'Começo'], ['sequencias', 'Sequências didáticas'], ['planos', 'Planos de aula'], ['imprimir', 'Para imprimir'], ['bncc', 'BNCC nas trilhas'], ['fichas', 'Fichas dos jogos'], ['brincadeiras', 'Brincadeiras sem tela'], ['projetos', 'Projetos'], ['inclusao', 'Inclusão'], ['observacao', 'Observação'], ['familias', 'Famílias']];
  const CORT = ['rosa', 'laranja', 'verde', 'azul', 'roxo', 'turquesa'];

  const inicio = `<div class="cartao" style="display:grid;grid-template-columns:150px 1fr;gap:20px;align-items:center;margin-bottom:18px"><img src="/educador/img/arte/p-lola.webp" alt="" width="150" height="150"><div><p style="margin:0 0 8px">O <b>Brincando com as Letras</b> tem 10 trilhas no site, com 163 brincadeiras, e este material para a sala de aula. As trilhas vão do nome da criança até contos e festas, sempre a partir de palavras com significado para ela.</p><p style="margin:0">Use a tela por poucos minutos e leve cada proposta para o corpo, a roda e o papel. Todo o material vale para o <b>Pré I</b> (4 anos) e o <b>Pré II</b> (5 anos), com o nível ajustado em cada plano.</p></div></div>
<h3 style="font:800 22px var(--display);margin:0 0 10px">As 10 trilhas</h3><ul class="trilhas">${TRILHAS.map((k, i) => `<li><b>${i + 1}. ${esc(nomeTrilha(k))}</b>${L[k].F.length} fichas · ${L[k].ETAPAS.map(e => e[1]).slice(0, 3).join(', ')}…<br><a href="/letras/${k}.html">Abrir no site</a> · <a href="/educador/letras/fichas.html?trilha=${k}">Fichas</a></li>`).join('')}</ul>`;

  const seqs = T.sequencias.map((s, i) => `<details class="item" style="--c:var(--${CORT[i]})"${i ? '' : ' open'}><summary>${esc(s.titulo)}<small>${esc(s.duracao)} · ${s.trilhas.map(nomeTrilha).join(', ')}</small></summary><div class="dentro">
<p>${esc(s.apresentacao)}</p><p><b>Pergunta para começar:</b> ${esc(s.perguntaDisparadora)}</p>
<h4>Objetivos da BNCC</h4><p>${s.objetivos.map(c => codigo(c)).join('')}</p>
${s.etapas.map((e, j) => `<div class="etapa"><h5>Etapa ${j + 1}. ${esc(e.titulo)}</h5><p>${esc(e.descricao)}</p><div class="duas"><div class="nivel"><b>Pré I:</b> ${esc(e.preI)}</div><div class="nivel"><b>Pré II:</b> ${esc(e.preII)}</div></div>${e.materiais?.length ? `<p style="margin-top:6px;font-size:15px"><b>Materiais:</b> ${esc(e.materiais.join('; '))}.</p>` : ''}</div>`).join('')}
<h4>Produto final</h4><p>${esc(s.produtoFinal)}</p><h4>Avaliação</h4>${ul(s.avaliacao)}<h4>Com a família</h4><p>${esc(s.familia)}</p></div></details>`).join('');

  const plano = (p, i) => `<details class="item" style="--c:var(--${CORT[i % 6]})"><summary>${i + 1}. ${esc(p.titulo)}<small>${esc(nomeTrilha(p.trilha))} · ${esc(p.duracao)}</small></summary><div class="dentro">
<p><b>Objetivo do dia:</b> ${esc(p.objetivoDoDia)}</p><p>${p.objetivos.map(c => codigo(c)).join('')}</p>
<h4>Materiais</h4>${ul(p.materiais)}<h4>Acolhida</h4><p>${esc(p.acolhida)}</p><h4>Desenvolvimento</h4>${ol(p.desenvolvimento)}
<h4>Na tela</h4><p>${esc(p.naTela)} <a href="/letras/${p.trilha}.html">Abrir a trilha</a></p><h4>Fechamento</h4><p>${esc(p.fechamento)}</p>
<h4>Variação</h4><p>${esc(p.variacao)}</p><h4>Observe</h4>${ul(p.observar)}</div></details>`;
  const planos = `<div class="abas" role="tablist" aria-label="Turma"><button role="tab" type="button" id="ab1" aria-controls="pl1" aria-selected="true">Pré I · 4 anos</button><button role="tab" type="button" id="ab2" aria-controls="pl2" aria-selected="false" tabindex="-1">Pré II · 5 anos</button></div>
<div role="tabpanel" id="pl1" aria-labelledby="ab1">${T.planos.pre1.map(plano).join('')}</div><div role="tabpanel" id="pl2" aria-labelledby="ab2" hidden>${T.planos.pre2.map(plano).join('')}</div>`;

  const imprimir = `<ul class="pdfs">${PDFS.map(([id, t, d, pb, deitado]) => `<li class="pdf${deitado ? ' deitado' : ''}"><img src="/educador/letras/img/${id}.jpg" alt="Primeira página: ${esc(t)}" loading="lazy" width="460" height="${deitado ? 325 : 650}"><h3>${esc(t)}</h3><p>${esc(d)}</p><div class="pe"><a href="/educador/letras/pdf/${id}.pdf" download>${pb ? 'Colorido' : 'Baixar PDF'}</a>${pb ? `<a class="pb" href="/educador/letras/pdf/${id}-pb.pdf" download>Preto e branco</a>` : ''}</div></li>`).join('')}</ul>
<p class="fonte" style="margin-top:12px">Todas as folhas são A4. A versão em preto e branco economiza tinta e vira desenho para colorir.</p>`;

  const cods = Object.keys(BNCC).filter(c => u[c]);
  const matriz = `<div class="rolar"><table class="tabela matriz"><thead><tr><th>Objetivo</th>${TRILHAS.map((k, i) => `<th title="${esc(nomeTrilha(k))}">${i + 1}</th>`).join('')}</tr></thead><tbody>${cods.map(c => `<tr><td>${codigo(c)}<span style="font-size:13.5px">${esc(BNCC[c].slice(0, 70))}${BNCC[c].length > 70 ? '…' : ''}</span></td>${TRILHAS.map(k => { const n = (u[c] || {})[k] || 0; return n ? `<td class="v" style="--n:${Math.min(n, 6)}"><a href="/educador/letras/fichas.html?trilha=${k}&bncc=${c}" aria-label="${n} fichas de ${esc(nomeTrilha(k))} com ${c}">${n}</a></td>` : '<td></td>'; }).join('')}</tr>`).join('')}</tbody></table></div>
<p class="fonte">Números das colunas: ${TRILHAS.map((k, i) => `${i + 1}. ${esc(nomeTrilha(k))}`).join(' · ')}. Cada número na tabela é a quantidade de fichas da trilha que trabalham aquele objetivo.</p>`;

  const fichas = `<div class="cartao"><p style="margin:0 0 12px">Cada jogo do site tem uma ficha com a habilidade, os materiais, o passo a passo para a sala, perguntas para a roda e o que observar. São 163 fichas, que você pode filtrar por trilha, campo de experiência ou código da BNCC.</p><div class="botoes"><a class="btn peq" href="/educador/letras/fichas.html">Ver as 163 fichas</a><a class="btn sec peq" href="/educador/letras/pdf/fichas-das-trilhas.pdf" download>Baixar todas em PDF</a></div></div>`;

  const brinc = T.brincadeiras.map((b, i) => `<details class="item" style="--c:var(--${CORT[i % 6]})"><summary>${esc(b.titulo)}<small>${esc(b.materiais)}</small></summary><div class="dentro"><p>${esc(b.comoBrincar)}</p><p>${codigo(b.codigo, true)}</p></div></details>`).join('');
  const proj = T.projetos.map((p, i) => `<details class="item" style="--c:var(--${CORT[i + 3]})"><summary>${esc(p.titulo)}<small>${esc(p.duracao)} · ${p.campos.map(c => CAMPOS[c][0]).join(', ')}</small></summary><div class="dentro"><p>${esc(p.ideia)}</p><h4>Etapas</h4>${ol(p.etapas)}<h4>Produto final</h4><p>${esc(p.produtoFinal)}</p></div></details>`).join('');
  const incl = T.adaptacoes.map((a, i) => `<details class="item" style="--c:var(--${CORT[i % 6]})"><summary>${esc(a.titulo)}<small>${esc(a.publico)}</small></summary><div class="dentro">${ul(a.ideias)}</div></details>`).join('');
  const o = T.observacao;
  const obs = `<div class="cartao"><p style="margin:0 0 10px">${esc(o.instrucoes)}</p><p style="margin:0 0 12px"><b>Escala:</b> ${o.escala.join(' · ')}. Não é prova nem nota.</p><div class="campos">${o.blocos.map(b => `<div class="campo" style="--c:${CAMPOS[b.campo][1]}"><h3>${esc(b.titulo || CAMPOS[b.campo][0])}</h3><ul>${b.itens.map(it => `<li>${esc(it.texto)} ${codigo(it.codigo)}</li>`).join('')}</ul></div>`).join('')}</div><div class="botoes" style="margin-top:14px"><a class="btn peq" href="/educador/letras/pdf/ficha-de-observacao.pdf" download>Baixar a ficha em PDF</a></div></div>`;
  const fam = T.familias;
  const familias = `<div class="cartao"><p>${esc(fam.intro)}</p><h3 style="font:800 20px var(--display);margin:12px 0 6px">Dicas para as famílias</h3>${ul(fam.dicas)}<h3 style="font:800 20px var(--display);margin:12px 0 6px">Uma brincadeira para casa em cada trilha</h3><ul>${fam.porTrilha.map(t => `<li><b>${esc(nomeTrilha(t.trilha))}:</b> ${esc(t.ideia)}</li>`).join('')}</ul><div class="botoes" style="margin-top:14px"><a class="btn peq" href="/educador/letras/pdf/familias.pdf" download>Baixar o bilhete e as dicas</a></div></div>`;

  const corpo = `<section class="hero">${CENA}<div class="hero-in"><div><p class="olho">Mundo 1 · Reino das Descobertas</p><h1>Brincando com as Letras</h1><p class="lead">Material completo do professor: 4 sequências didáticas, 20 planos de aula, 20 atividades para imprimir, 5 jogos para recortar, cartazes, ficha de observação, inclusão e orientações às famílias.</p><div class="botoes"><a class="btn" href="#imprimir">Materiais para imprimir</a><a class="btn sec" href="/letras/">Abrir as trilhas</a></div></div>
<div class="turma" aria-hidden="true"><img class="flutua" src="/educador/img/arte/letras.webp" alt="" style="width:62%;left:20%;top:0"><img class="flutua d2" src="/educador/img/arte/p-lola.webp" alt="" style="width:36%;left:0;bottom:0"><img class="flutua d3" src="/educador/img/arte/p-bibi.webp" alt="" style="width:30%;right:0;bottom:4%"></div></div></section>
<div class="kit"><nav class="indice" aria-label="Nesta página"><b>Nesta página</b><ol>${indice.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ol></nav><div>
${sec('inicio', 'Como usar este material', null, inicio)}
${sec('sequencias', 'Sequências didáticas', 'Percursos de 3 a 4 semanas que juntam várias trilhas. Cada etapa diz como fazer no Pré I e no Pré II.', seqs)}
${sec('planos', 'Planos de aula', 'Um plano por trilha para cada turma. No Pré I, as primeiras etapas das trilhas; no Pré II, as etapas de montar palavras, ler e escrever do seu jeito.', planos)}
${sec('imprimir', 'Para imprimir', 'Folhas em PDF, prontas para a impressora da escola.', imprimir)}
${sec('bncc', 'BNCC nas trilhas', 'Quais objetivos de aprendizagem cada trilha trabalha. Toque no número para ver as fichas.', matriz)}
${sec('fichas', 'Fichas dos jogos', null, fichas)}
${sec('brincadeiras', 'Brincadeiras sem tela', 'Propostas para o pátio, a roda e a mesa, com materiais simples.', brinc)}
${sec('projetos', 'Projetos interdisciplinares', 'Projetos mais longos, que terminam com um produto para mostrar à comunidade.', proj)}
${sec('inclusao', 'Inclusão e adaptações', 'Todas as crianças participam. Planeje junto com o Atendimento Educacional Especializado (AEE) e com a família.', incl + `<p><a class="btn sec peq" href="/educador/letras/pdf/inclusao.pdf" download>Baixar em PDF, com a prancha de letras</a></p>`)}
${sec('observacao', 'Ficha de observação', 'Para acompanhar o percurso de cada criança ao longo do ano.', obs)}
${sec('familias', 'Orientações às famílias', null, familias)}
<p class="fonte">Objetivos de aprendizagem: ${esc(FONTE_BNCC)} Contos, cantigas e parlendas citados são de domínio público.</p></div></div>`;
  const script = `<script>(function(){var t=[document.getElementById('ab1'),document.getElementById('ab2')];function sel(i){t.forEach(function(b,j){b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=i!==j});t[i].focus()}t.forEach(function(b,i){b.addEventListener('click',function(){sel(i)});b.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft')sel(1-i)})});})();</script>`;
  grava(path.join(LET, 'index.html'), pagina({ titulo: 'Brincando com as Letras · Portal do Educador · Mundo Encantado', desc: 'Sequências didáticas, planos de aula para Pré I e Pré II, atividades para imprimir e jogos para recortar do Brincando com as Letras.', atual: 'letras', corpo, script }));
}

/* ---------- 4. as 163 fichas ---------- */
function paginaFichas() {
  const todas = TRILHAS.flatMap(k => L[k].F.map(f => ({ ...f, k })));
  const card = f => `<article class="ficha" data-trilha="${f.k}" data-campos="${f.c.join(' ')}" data-bncc="${f.b.join(' ')}"><p class="olhinho">${esc(nomeTrilha(f.k))} · Ficha ${f.n}${L[f.k].ETAPAS[f.e - 1] ? ' · ' + esc(L[f.k].ETAPAS[f.e - 1][1]) : ''}</p><h3>${esc(f.t)}</h3><p>${f.b.map(c => codigo(c)).join('')}</p><dl>${f.h ? `<dt>Habilidade</dt><dd>${esc(f.h)}</dd>` : ''}${f.tela ? `<dt>Na tela</dt><dd>${esc(f.tela)}</dd>` : ''}<dt>Materiais</dt><dd>${esc(f.m)}</dd><dt>Como fazer</dt><dd>${ol(f.p)}</dd><dt>Perguntas para a roda</dt><dd>${ul(f.q)}</dd><dt>Para avançar</dt><dd>${esc(f.a)}</dd><dt>Observe e registre</dt><dd>${esc(f.o)}</dd></dl><p style="margin:8px 0 0"><a href="/letras/${f.k}.html">Abrir a trilha no site</a></p></article>`;
  const corpo = `<section class="bloco"><p class="olhinho"><a href="/educador/letras/">Brincando com as Letras</a></p><h2>As 163 fichas dos jogos</h2><p class="sub">Cada ficha leva um jogo da tela para a sala, sem tela: materiais, passo a passo, perguntas para a roda e o que observar.</p>
<div class="filtros"><label for="fT">Trilha</label><select id="fT"><option value="">Todas</option>${TRILHAS.map(k => `<option value="${k}">${esc(nomeTrilha(k))}</option>`).join('')}</select>
<label for="fC">Campo</label><select id="fC"><option value="">Todos</option>${Object.entries(CAMPOS).map(([k, [n]]) => `<option value="${k}">${esc(n)}</option>`).join('')}</select>
<label for="fB">BNCC</label><select id="fB"><option value="">Todos</option>${Object.keys(BNCC).map(c => `<option>${c}</option>`).join('')}</select>
<span id="conta" role="status" aria-live="polite" style="font-weight:800"></span></div>
<div id="lista">${todas.map(card).join('')}</div><p class="vazio" id="vazio" hidden>Nenhuma ficha com esses filtros. Tire um deles para ver mais.</p></section>`;
  const script = `<script>(function(){var q=new URLSearchParams(location.search),T=document.getElementById('fT'),C=document.getElementById('fC'),Bn=document.getElementById('fB'),fs=[].slice.call(document.querySelectorAll('.ficha'));T.value=q.get('trilha')||'';C.value=q.get('campo')||'';Bn.value=q.get('bncc')||'';
function ap(){var n=0;fs.forEach(function(f){var ok=(!T.value||f.dataset.trilha===T.value)&&(!C.value||f.dataset.campos.split(' ').indexOf(C.value)>=0)&&(!Bn.value||f.dataset.bncc.split(' ').indexOf(Bn.value)>=0);f.hidden=!ok;if(ok)n++});document.getElementById('conta').textContent=n+(n===1?' ficha':' fichas');document.getElementById('vazio').hidden=n>0;
var p=new URLSearchParams();if(T.value)p.set('trilha',T.value);if(C.value)p.set('campo',C.value);if(Bn.value)p.set('bncc',Bn.value);history.replaceState(null,'',location.pathname+(p.toString()?'?'+p:''))}
[T,C,Bn].forEach(function(s){s.addEventListener('change',ap)});ap();})();</script>`;
  grava(path.join(LET, 'fichas.html'), pagina({ titulo: 'Fichas dos jogos · Brincando com as Letras · Portal do Educador', desc: 'As 163 fichas pedagógicas dos jogos do Brincando com as Letras, com filtros por trilha, campo de experiência e BNCC.', atual: 'letras', corpo, script }));
  return todas;
}

/* ---------- 5. PDFs ---------- */
const DOC_CSS = `@page{size:A4;margin:14mm 15mm 18mm}*{box-sizing:border-box}html,body{margin:0;color:#1B2A5E;font:600 10.5pt/1.45 Nunito,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1{font:800 26pt/1.1 "Baloo 2";margin:0 0 3mm}h2{font:800 17pt/1.15 "Baloo 2";margin:0 0 2mm}h3{font:800 10.5pt Nunito;text-transform:uppercase;letter-spacing:.04em;color:#16A3B0;margin:4mm 0 1mm}
p{margin:0 0 2mm}ul,ol{margin:0 0 2mm;padding-left:6mm}li{margin:0 0 1mm}article{break-before:page}article.seg{break-before:auto;margin-top:8mm}
.cod{display:inline-block;background:#E6F7F8;border-radius:2mm;padding:0 1.6mm;font-weight:800;font-size:9.5pt;margin:0 1mm 1mm 0}
.olho{font:800 9.5pt Nunito;text-transform:uppercase;letter-spacing:.08em;color:#EE4F7B;margin:0 0 1mm}.niveis{display:grid;grid-template-columns:1fr 1fr;gap:3mm}.niveis div{background:#F3FBFB;border-radius:3mm;padding:2mm 3mm}
.etapa{border-left:3px solid #2490D6;padding-left:3mm;margin:0 0 3mm;break-inside:avoid}.ficha{border:1.5px solid #CFE9EC;border-radius:3mm;padding:3mm 4mm;margin:0 0 3mm;break-inside:avoid}
.capa{height:250mm;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:5mm}.capa svg{width:65mm;height:65mm}.capa .s{font:400 20pt Pacifico;color:#16A3B0}
@media screen{body{padding:14mm 15mm}}.bilhete{border:2px dashed #EE4F7B;border-radius:5mm;padding:7mm 9mm;font-size:12.5pt;white-space:pre-line}`;
const docFluxo = (titulo, sub, artigos) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${esc(titulo)}</title>${FONTES}<style>${DOC_CSS}${B.FIG_CSS}</style></head><body>
<div class="capa">${B.lumi()}<h1 style="font-size:34pt">${esc(titulo)}</h1><p style="font:700 14pt Nunito;color:#55628A">${esc(sub)}</p><p class="s">Coleção Mundo Encantado</p><p style="font-size:9.5pt;color:#55628A;max-width:140mm">Objetivos de aprendizagem e desenvolvimento do grupo Crianças pequenas (4 anos a 5 anos e 11 meses). ${esc(FONTE_BNCC)}</p></div>${artigos.join('')}</body></html>`;
const cods = cs => cs.map(c => `<span class="cod">${c}</span>`).join('');
const objs = cs => `<ul>${cs.map(c => `<li><b>${c}</b> ${esc(BNCC[c])}</li>`).join('')}</ul>`;

function documentos(todas) {
  const D = {};
  const planoArt = (p, i, turma) => `<article><p class="olho">${turma} · Plano ${i + 1} · ${esc(nomeTrilha(p.trilha))} · ${esc(p.duracao)}</p><h2>${esc(p.titulo)}</h2><p><b>Objetivo do dia:</b> ${esc(p.objetivoDoDia)}</p><h3>Objetivos da BNCC</h3>${objs(p.objetivos)}<h3>Materiais</h3>${ul(p.materiais)}<h3>Acolhida</h3><p>${esc(p.acolhida)}</p><h3>Desenvolvimento</h3>${ol(p.desenvolvimento)}<h3>Na tela</h3><p>${esc(p.naTela)}</p><h3>Fechamento</h3><p>${esc(p.fechamento)}</p><h3>Variação</h3><p>${esc(p.variacao)}</p><h3>Observe</h3>${ul(p.observar)}</article>`;
  D['planos-pre-1'] = docFluxo('Planos de aula · Pré I', 'Brincando com as Letras · crianças de 4 anos', T.planos.pre1.map((p, i) => planoArt(p, i, 'Pré I')));
  D['planos-pre-2'] = docFluxo('Planos de aula · Pré II', 'Brincando com as Letras · crianças de 5 anos', T.planos.pre2.map((p, i) => planoArt(p, i, 'Pré II')));
  D['sequencias-didaticas'] = docFluxo('Sequências didáticas', 'Brincando com as Letras · Pré I e Pré II', T.sequencias.map((s, i) => `<article><p class="olho">Sequência ${i + 1} · ${esc(s.duracao)} · ${s.trilhas.map(nomeTrilha).join(', ')}</p><h2>${esc(s.titulo)}</h2><p>${esc(s.apresentacao)}</p><p><b>Pergunta para começar:</b> ${esc(s.perguntaDisparadora)}</p><h3>Objetivos da BNCC</h3>${objs(s.objetivos)}<h3>Etapas</h3>${s.etapas.map((e, j) => `<div class="etapa"><b>Etapa ${j + 1}. ${esc(e.titulo)}</b><p>${esc(e.descricao)}</p><div class="niveis"><div><b>Pré I:</b> ${esc(e.preI)}</div><div><b>Pré II:</b> ${esc(e.preII)}</div></div>${e.materiais?.length ? `<p style="margin-top:1.5mm"><b>Materiais:</b> ${esc(e.materiais.join('; '))}.</p>` : ''}</div>`).join('')}<h3>Produto final</h3><p>${esc(s.produtoFinal)}</p><h3>Avaliação</h3>${ul(s.avaliacao)}<h3>Com a família</h3><p>${esc(s.familia)}</p></article>`));
  const prancha = `<article><h2>Prancha de letras para apontar</h2><p>Para crianças que ainda não falam, usam comunicação alternativa ou têm dificuldade motora: a criança aponta, olha ou toca a letra e a figura. Recorte as casas para montar pranchas menores.</p><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:2mm">${B.ALFA.map(([l, p]) => `<div style="border:2px solid #1B2A5E;border-radius:3mm;text-align:center;padding:1.5mm;break-inside:avoid"><div style="font:700 26pt Andika;line-height:1">${l}</div><div style="height:17mm">${B.fig(p, 'style="width:100%;height:100%"')}</div><div style="font:700 7.5pt Andika">${esc(p)}</div></div>`).join('')}<div style="border:2px solid #1B2A5E;border-radius:3mm;display:grid;place-items:center;font:800 13pt Nunito;color:#3FA535">SIM</div><div style="border:2px solid #1B2A5E;border-radius:3mm;display:grid;place-items:center;font:800 13pt Nunito;color:#EE4F7B">NÃO</div><div style="border:2px solid #1B2A5E;border-radius:3mm;display:grid;place-items:center;font:800 11pt Nunito;color:#2490D6;text-align:center">DE NOVO</div><div style="border:2px solid #1B2A5E;border-radius:3mm;display:grid;place-items:center;font:800 11pt Nunito;color:#8752C8">AJUDA</div></div></article>`;
  D['inclusao'] = docFluxo('Inclusão e adaptações', 'Brincando com as Letras · todas as crianças participam', [`<article><h2>Antes de começar</h2><p>As ideias a seguir são pontos de partida. Planeje junto com o Atendimento Educacional Especializado (AEE) e com a família, que conhecem a criança. Observe o que funciona e ajuste: cada criança é única, e o diagnóstico não define o que ela pode aprender.</p>${T.adaptacoes.map(a => `<div class="seg" style="margin-top:5mm;break-inside:avoid"><p class="olho">${esc(a.publico)}</p><h2>${esc(a.titulo)}</h2>${ul(a.ideias)}</div>`).join('')}</article>`, prancha]);
  D['familias'] = docFluxo('Orientações às famílias', 'Brincando com as Letras', [`<article><h2>Bilhete para as famílias</h2><p style="font-size:10pt;color:#55628A">Recorte, copie para a agenda ou envie pelo aplicativo da escola.</p><div class="bilhete">${esc(T.familias.bilhete)}</div></article>`, `<article><h2>Como ajudar em casa</h2><p>${esc(T.familias.intro)}</p>${ul(T.familias.dicas)}<h2 style="margin-top:6mm">Uma brincadeira por trilha</h2><ul>${T.familias.porTrilha.map(t => `<li><b>${esc(nomeTrilha(t.trilha))}:</b> ${esc(t.ideia)}</li>`).join('')}</ul></article>`]);
  D['projetos-e-brincadeiras'] = docFluxo('Projetos e brincadeiras', 'Brincando com as Letras · para além da tela', [...T.projetos.map(p => `<article><p class="olho">Projeto interdisciplinar · ${esc(p.duracao)}</p><h2>${esc(p.titulo)}</h2><p>${esc(p.ideia)}</p><p>${p.campos.map(c => `<span class="cod">${esc(CAMPOS[c][0])}</span>`).join('')}</p><h3>Etapas</h3>${ol(p.etapas)}<h3>Produto final</h3><p>${esc(p.produtoFinal)}</p></article>`), `<article><h2>10 brincadeiras sem tela</h2>${T.brincadeiras.map(b => `<div class="ficha"><b style="font:800 13pt 'Baloo 2'">${esc(b.titulo)}</b><p>${esc(b.comoBrincar)}</p><p><b>Materiais:</b> ${esc(b.materiais)} · <span class="cod">${b.codigo}</span></p></div>`).join('')}</article>`]);
  D['fichas-das-trilhas'] = docFluxo('Fichas das 10 trilhas', 'Brincando com as Letras · 163 fichas', TRILHAS.map((k, i) => `<article><p class="olho">Trilha ${i + 1}</p><h2>${esc(nomeTrilha(k))}</h2>${L[k].F.map(f => `<div class="ficha"><b style="font:800 12.5pt 'Baloo 2'">${f.n}. ${esc(f.t)}</b> ${cods(f.b)}${f.h ? `<p><b>Habilidade:</b> ${esc(f.h)}</p>` : ''}<p><b>Materiais:</b> ${esc(f.m)}</p>${ol(f.p)}<p><b>Perguntas:</b> ${esc(f.q.join(' '))}</p><p><b>Para avançar:</b> ${esc(f.a)}</p><p><b>Observe:</b> ${esc(f.o)}</p></div>`).join('')}</article>`));
  return D;
}

async function pdfs(todas) {
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  const PDFDIR = path.join(LET, 'pdf'), IMG = path.join(LET, 'img'); mk(PDFDIR); mk(IMG);
  const tmp = path.join(require('os').tmpdir(), 'educador-html'); mk(tmp);
  const rodapePdf = `<div style="width:100%;font:8px Nunito,sans-serif;color:#55628A;padding:0 15mm;display:flex;justify-content:space-between"><span>Coleção Mundo Encantado · Brincando com as Letras</span><span><span class="pageNumber"></span>/<span class="totalPages"></span></span></div>`;
  async function gera(id, html, { pb = false, fluxo = false, deitado = false } = {}) {
    const f = path.join(tmp, id + (pb ? '-pb' : '') + '.html'); fs.writeFileSync(f, html);
    const p = await b.newPage({ viewport: { width: deitado ? 1123 : 794, height: deitado ? 794 : 1123 } });
    await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.pdf({ path: path.join(PDFDIR, id + (pb ? '-pb' : '') + '.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: !fluxo, displayHeaderFooter: fluxo, headerTemplate: '<span></span>', footerTemplate: rodapePdf, margin: fluxo ? { top: '14mm', bottom: '18mm', left: '15mm', right: '15mm' } : undefined });
    if (!pb) { // prévia da primeira página
      const el = await p.$('.folha');
      const shot = fluxo ? await p.screenshot({ type: 'jpeg', quality: 82, clip: { x: 0, y: 0, width: 794, height: 1123 } }) : await el.screenshot({ type: 'jpeg', quality: 82 });
      // reduz para 460 px de largura
      const q = await b.newPage({ viewport: { width: 460, height: deitado ? 325 : 650 } });
      await q.setContent(`<body style="margin:0"><img src="data:image/jpeg;base64,${shot.toString('base64')}" style="width:460px;height:${deitado ? 325 : 650}px;object-fit:cover;object-position:top"></body>`);
      await q.screenshot({ path: path.join(IMG, id + '.jpg'), type: 'jpeg', quality: 80 }); await q.close();
    }
    await p.close(); console.log('PDF', id, pb ? 'pb' : '');
  }
  const kits = { atividades: FL.atividades, jogos: FL.jogos, cartazes: FL.cartazes };
  for (const [id, fn] of Object.entries(kits)) for (const pb of [false, true]) await gera(id, FL.doc(id, fn(), pb), { pb, deitado: id === 'cartazes' });
  await gera('ficha-de-observacao', FL.doc('Ficha de observação', FL.observacao(T), false));
  for (const [id, html] of Object.entries(documentos(todas))) await gera(id, html, { fluxo: true });
  await b.close();
}

(async () => {
  fs.copyFileSync(path.join(__dirname, 'educador.css'), path.join(RAIZ, 'educador.css'));
  paginaInicial(); paginaBncc(); paginaLetras(); const todas = paginaFichas();
  console.log('páginas ok');
  if (!SEM_PDF) await pdfs(todas);
})().catch(e => { console.error(e); process.exit(1); });
