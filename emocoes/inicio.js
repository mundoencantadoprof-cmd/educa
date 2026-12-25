/* O Jardim das Emoções: telas (início, mapa da trilha, educadores), nome e navegação. */
'use strict';

/* Cadeado (igual ao Brincando com as Letras): fica DESLIGADO enquanto o mundo está "Em breve".
   Quando entrar à venda: A_VENDA = true. Grátis: as 3 primeiras atrações nos dois níveis. */
const A_VENDA = false, GRATIS = 3, CHAVE_ACESSO = 'me:acesso-emocoes';
function liberado() { try { return localStorage.getItem(CHAVE_ACESSO) === '1'; } catch (e) { return false; } }
function travado(k) { return A_VENDA && !liberado() && k >= GRATIS; }

const CADEADO = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="12" rx="3" fill="#FFC83D" stroke="${INK}" stroke-width="1.8"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="${INK}" stroke-width="2"/><circle cx="12" cy="16" r="2" fill="${INK}"/></svg>`;
const ESTRELA = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z" fill="#FFC83D" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const ESTRELA_V = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z" fill="#fff" stroke="#B5C2D2" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const SOM_ON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#2490D6" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><path d="M16 9q2 3 0 6M18.5 6.5q4 5.5 0 11" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const SOM_OFF = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#B8C2CF" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><path d="M16 9l5 6M21 9l-5 6" stroke="#E5484D" stroke-width="2" stroke-linecap="round"/></svg>`;

/* ---------- telas ---------- */
const VIEWS = ['inicio', 'jogo', 'prof'];
function mostra(v) {
  VIEWS.forEach(x => { $('#v-' + x).hidden = x !== v; });
  $('#btnVoltaJardim').hidden = v === 'inicio';
  $('#subTit').textContent = v === 'prof' ? 'Para educadores' : v === 'jogo' && cur.a ? cur.a.t : 'Coleção Mundo Encantado';
  window.scrollTo({ top: 0, behavior: 'auto' });
}
function vai(h) { if ((location.hash || '#') !== h) location.hash = h; else rota(); }
function rota() {
  calar();
  const h = location.hash.replace('#', '');
  if (h === 'educadores') { abreProf(); return; }
  const [aid, nv] = h.split('/'), k = ATRACOES.findIndex(x => x.id === aid);
  if (k >= 0) {
    if (travado(k)) { abreInicio(true); pedeAdulto(); return; }
    abreJogo(ATRACOES[k], nv === '2' ? 2 : nv === '1' ? 1 : S.nivel); return;
  }
  abreInicio();
}

/* ---------- capa do mundo ---------- */
function capaSVG() {
  const W = 1000, H = 380;
  let s = `<defs><linearGradient id="cCeu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CCBFF"/><stop offset="1" stop-color="#D9F0FF"/></linearGradient>
  <linearGradient id="cGrama" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9BD96F"/><stop offset="1" stop-color="#6FBF4A"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#cCeu)"/>`;
  ['#EE4F7B', '#F7A823', '#FFD43B', '#3FA535', '#4FB3E8', '#8752C8'].forEach((c, k) => { s += `<path d="M${200 + k * 16} 300A${300 - k * 16} ${250 - k * 16} 0 0 1 ${800 - k * 16} 300" fill="none" stroke="${c}" stroke-width="16" opacity=".85"/>`; });
  s += `<g class="sol"><circle cx="900" cy="70" r="40" fill="#FFC83D"/>${[...Array(10)].map((_, k) => `<path d="M${900 + Math.cos(k * .628) * 52} ${70 + Math.sin(k * .628) * 52}L${900 + Math.cos(k * .628) * 66} ${70 + Math.sin(k * .628) * 66}" stroke="#FFC83D" stroke-width="7" stroke-linecap="round"/>`).join('')}<circle cx="886" cy="64" r="4" fill="${INK}"/><circle cx="914" cy="64" r="4" fill="${INK}"/><path d="M886 80q14 12 28 0" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
  s += `<g fill="#fff" class="nuvem"><ellipse cx="120" cy="80" rx="46" ry="22"/><ellipse cx="150" cy="66" rx="30" ry="24"/><ellipse cx="96" cy="70" rx="24" ry="18"/></g><g fill="#fff" class="nuvem n2"><ellipse cx="700" cy="50" rx="36" ry="16"/><ellipse cx="724" cy="40" rx="22" ry="18"/></g>`;
  s += `<path d="M0 270Q200 220 420 260T1000 240V${H}H0z" fill="#B7E28E"/><path d="M0 300Q260 260 520 300T1000 290V${H}H0z" fill="url(#cGrama)"/>`;
  s += `<path d="M440 ${H}Q480 330 500 300T560 ${H}z" fill="#F8DFA0" stroke="#D8A850" stroke-width="3"/>`;
  [[40, 330, '#EE4F7B'], [90, 350, '#fff'], [300, 340, '#A576E0'], [640, 345, '#FFE27A'], [700, 330, '#EE4F7B'], [960, 340, '#fff'], [380, 360, '#FFE27A'], [610, 362, '#4FB3E8']].forEach(([x, y, c]) => { s += florzinha(x, y, c, 1.3); });
  s += arvore(60, 250, 30) + arvore(950, 245, 34);
  s += borboleta(330, 150, '#F28AB2', 1.1) + borboleta(680, 120, '#FFD43B', .9, 'borb b2');
  return `<svg class="capa-fundo" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${s}</svg>`;
}
function montaCapa() {
  const letras = [...'EMOÇÕES'], cores = ['#EE4F7B', '#F7A823', '#3FA535', '#4FB3E8', '#8752C8', '#16A3B0', '#F28AB2'];
  $('#capa').innerHTML = `<img class="capa-fundo capa-ilus" src="img/capa.webp" alt="" draggable="false" decoding="async" onerror="this.outerHTML=capaSVG()"><span class="capa-veu" aria-hidden="true"></span>` +
    `<div class="capa-tit"><img class="clogo" src="/logo-mundo-encantado.webp" alt="Coleção Mundo Encantado"><span class="cpre">O Jardim das</span>
     <h1 class="cpal" aria-label="Emoções">${letras.map((l, k) => `<span style="--tc:${cores[k]};--r:${[-6, 4, -3, 5, -4, 3, -5][k]}deg">${l}</span>`).join('')}</h1>
     <span class="clema">Sentir · Nomear · Cuidar · Conviver</span></div>
     <div class="capa-flores">${['alegria', 'surpresa', 'tristeza'].map((e, k) => `<button type="button" class="cf cf${k}" aria-label="${EMO[e].flor}" data-em="${e}">${flor(e)}</button>`).join('')}</div>
     <div class="capa-lumi">${LUMI}</div>`;
  $$('.cf', $('#capa')).forEach(b => b.onclick = () => { const em = b.dataset.em; pula(b); speak(EMO[em].fala); MELODIA[em](); });
}

/* ---------- início: capa, nível e o mapa do jardim ---------- */
function abreInicio(semVoz) {
  cur.a = null; mostra('inicio');
  $('#hello').textContent = S.nome ? `Olá, ${nm()}!` : 'Olá!';
  $$('.nv').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.nv === S.nivel)));
  const n = totalEstrelas(), tot = ATRACOES.length * 2;
  $('#meuJardim').innerHTML = `<b class="mj-tit">Meu jardim <span>${n} de ${tot} flores</span></b><div class="mj-canteiro">${ATRACOES.flatMap(a => [1, 2].map(nv => feito(a.id, nv) ? `<span class="mj-f" title="${a.t} (${nv === 2 ? 'Pré II' : 'Pré I'})">${flor(a.fig, ['raiva', 'tristeza', 'medo'].includes(a.fig) ? 'alegria' : null)}</span>` : '<span class="mj-v" aria-hidden="true"></span>')).join('')}</div>`;
  desenhaMapa();
  if (!semVoz) setTimeout(() => speak(S.nome ? `Olá, ${nm()}! Eu sou o Bento. Escolha um lugar do jardim para brincar!` : 'Olá! Eu sou o Bento. Escolha um lugar do jardim para brincar!'), 400);
}
function curva(p) { // Catmull-Rom para curvas suaves
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
    d += ` C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0]} ${c[1]}`;
  }
  return d;
}
function layoutMapa() {
  const alto = matchMedia('(max-width:680px)').matches;
  if (alto) { // 2 por linha, em zigue-zague
    const W = 400, H = 1500, pts = [];
    for (let k = 0; k <= 10; k++) { const r = Math.floor((k + 1) / 2), dir = r % 2 === 0; const col = k === 0 ? 0 : ((k - 1) % 2 === 0) === dir ? 0 : 1; pts.push([col ? 300 : 100, 110 + r * 245 + (k % 2 ? 0 : 50)]); }
    pts[0] = [100, 110];
    return { W, H, alto, pts };
  }
  const W = 1000, H = 860;
  return { W, H, alto, pts: [[90, 150], [320, 120], [570, 170], [830, 130], [880, 410], [640, 450], [380, 410], [130, 450], [150, 720], [440, 760], [760, 710]] };
}
function fundoMapa(L) {
  const { W, H } = L;
  let s = `<defs><linearGradient id="mG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B5E48C"/><stop offset="1" stop-color="#86CC5C"/></linearGradient><radialGradient id="mLuz" cx=".5" cy=".2" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#mG)"/><rect width="${W}" height="${H}" fill="url(#mLuz)"/>`;
  for (let k = 0; k < (L.alto ? 34 : 46); k++) { const x = (k * 137 + 40) % W, y = (k * 89 + 30) % H; s += `<path d="M${x} ${y}l-4-9M${x} ${y}v-11M${x} ${y}l4-9" stroke="#5FAE3E" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".55"/>`; }
  const arv = L.alto ? [[30, 300], [370, 560], [30, 820], [370, 1080], [30, 1340], [370, 230]] : [[220, 300], [740, 300], [980, 600], [30, 330], [980, 40], [290, 600], [600, 600], [960, 820], [40, 840]];
  arv.forEach(([x, y], k) => { s += arvore(x, y, 18 + (k % 3) * 5); });
  const fl = ['#EE4F7B', '#FFE27A', '#fff', '#A576E0', '#4FB3E8', '#F7A823'];
  for (let k = 0; k < (L.alto ? 26 : 34); k++) { const x = (k * 173 + 60) % W, y = (k * 97 + 80) % H; s += florzinha(x, y, fl[k % 6], .9); }
  s += borboleta(L.alto ? 320 : 640, L.alto ? 300 : 80, '#F28AB2', 1) + borboleta(L.alto ? 80 : 240, L.alto ? 700 : 590, '#FFD43B', .9, 'borb b2') + borboleta(L.alto ? 260 : 900, L.alto ? 1200 : 300, '#A576E0', .8, 'borb b3');
  const cam = curva(L.pts);
  s += `<path d="${cam}" stroke="#3D8B2E" stroke-opacity=".18" stroke-width="60" fill="none" stroke-linecap="round" transform="translate(0 6)"/><path d="${cam}" stroke="#D8A850" stroke-width="52" fill="none" stroke-linecap="round"/><path d="${cam}" stroke="#F8DFA0" stroke-width="42" fill="none" stroke-linecap="round"/><path d="${cam}" stroke="#E8C98A" stroke-width="10" fill="none" stroke-dasharray="2 26" stroke-linecap="round"/>`;
  return s;
}
function pos(n, L, [x, y]) { n.style.left = (x / L.W * 100) + '%'; n.style.top = (y / L.H * 100) + '%'; }
function desenhaMapa() {
  const L = layoutMapa(), m = $('#mapa'), f = $('#mapaFundo');
  m.style.setProperty('--ar', `${L.W}/${L.H}`); f.setAttribute('viewBox', `0 0 ${L.W} ${L.H}`); f.innerHTML = fundoMapa(L);
  $$('.parada, .lumi-mapa', m).forEach(x => x.remove());
  const ini = el('div', { class: 'parada marco' }, el('span', { class: 'pbola', html: BENTO }), el('span', { class: 'pnome' }, 'Entrada')); pos(ini, L, L.pts[0]); m.append(ini);
  let prox = ATRACOES.findIndex(a => !feito(a.id, S.nivel));
  ATRACOES.forEach((a, k) => {
    const tr = travado(k), ok1 = feito(a.id, 1), ok2 = feito(a.id, 2);
    const b = el('button', { class: 'parada' + (feito(a.id, S.nivel) ? ' feita' : '') + (k === prox ? ' agora' : '') + (tr ? ' travada' : '') + (k === 9 ? ' final' : ''), type: 'button',
      'aria-label': `${k + 1}. ${a.t}${ok1 ? ', Pré I feito' : ''}${ok2 ? ', Pré II feito' : ''}${tr ? ', com cadeado' : ''}`, style: `--tc:${a.cor}` },
      el('span', { class: 'pbola', html: lugar(a.l) }), el('span', { class: 'pnum' }, String(k + 1)), el('span', { class: 'pnome' }, a.t),
      el('span', { class: 'pniveis', title: 'Pré I e Pré II', html: (ok1 ? ESTRELA : ESTRELA_V) + (ok2 ? ESTRELA : ESTRELA_V) }),
      tr ? el('span', { class: 'pcad', html: CADEADO }) : null);
    b.onclick = () => { sfx.tap(); if (tr) { pedeAdulto(); return; } vai(`#${a.id}/${S.nivel}`); };
    pos(b, L, L.pts[k + 1]); m.append(b);
  });
  if (prox < 0) prox = 9;
  const lm = el('div', { class: 'lumi-mapa', html: LUMI }); pos(lm, L, L.pts[prox + 1]); m.append(lm);
}
let ultimaLarg = matchMedia('(max-width:680px)').matches;
addEventListener('resize', () => { const a = matchMedia('(max-width:680px)').matches; if (a !== ultimaLarg) { ultimaLarg = a; if (!$('#v-inicio').hidden) desenhaMapa(); } });

/* ---------- cadeado (só quando A_VENDA = true) ---------- */
function pedeAdulto() {
  speak('Chame um adulto!');
  $('#adultoTxt').textContent = 'As três primeiras atrações são grátis. O Jardim das Emoções completo é liberado com uma compra única na loja do site.';
  $('#adultoLoja').onclick = () => { try { const c = JSON.parse(localStorage.getItem('me:carrinho') || '[]'); if (Array.isArray(c) && !c.includes('emocoes') && !c.includes('colecao')) { c.push('emocoes'); localStorage.setItem('me:carrinho', JSON.stringify(c)); } } catch (e) {} };
  $('#dlgAdulto').hidden = false; poeLumi($('#dlgAdulto .masc'));
}
$('#adultoFechar').onclick = () => { $('#dlgAdulto').hidden = true; };

/* ---------- educadores ---------- */
const OBJETIVOS = [
  ['EI03EO01', 'Demonstrar empatia pelos outros, percebendo que as pessoas têm diferentes sentimentos, necessidades e maneiras de pensar e agir.'],
  ['EI03EO03', 'Ampliar as relações interpessoais, desenvolvendo atitudes de participação e cooperação.'],
  ['EI03EO04', 'Comunicar suas ideias e sentimentos a pessoas e grupos diversos.'],
  ['EI03EO07', 'Usar estratégias pautadas no respeito mútuo para lidar com conflitos nas interações com crianças e adultos.'],
  ['EI03CG01', 'Criar com o corpo formas diversificadas de expressão de sentimentos, sensações e emoções.'],
  ['EI03TS01', 'Utilizar sons produzidos por materiais, objetos e instrumentos musicais durante brincadeiras de faz de conta, encenações, criações musicais, festas.'],
];
function abreProf() {
  cur.a = null; mostra('prof');
  const b = $('#profBody'); b.innerHTML = '';
  b.append(el('div', { class: 'panel' }, el('h2', {}, 'Objetivos de aprendizagem'), el('p', {}, 'Campo de experiências principal: O eu, o outro e o nós. Também aparecem Corpo, gestos e movimentos; Traços, sons, cores e formas; e Espaços, tempos, quantidades, relações e transformações.'),
    el('ul', { class: 'objs' }, ...OBJETIVOS.map(([c, t]) => el('li', {}, el('span', { class: 'cod' }, c), ' ' + t)))));
  b.append(el('div', { class: 'panel' }, el('h2', {}, 'Pré I e Pré II'),
    el('table', {}, el('thead', {}, el('tr', {}, el('th', {}, 'Pré I (4 anos)'), el('th', {}, 'Pré II (5 anos)'))), el('tbody', {},
      ...[['Quatro emoções: alegria, tristeza, raiva e medo', 'Seis emoções: também surpresa e calma'], ['Duas ou três alternativas', 'Três ou quatro alternativas'], ['Situações bem conhecidas', 'Situações novas e o tamanho do sentimento'], ['Comandos curtos, com mais apoio (ex.: os olhos já vêm prontos)', 'Comandos com mais de uma etapa'], ['Respirar e esperar a calma chegar', 'Escolher estratégias e resolver conflitos']].map(([x, y]) => el('tr', {}, el('td', {}, x), el('td', {}, y))))),
    el('p', {}, 'A progressão é flexível: a criança pode brincar nos dois níveis. Troque o nível no alto do jardim.')));
  b.append(el('div', { class: 'panel' }, el('h2', {}, 'Como usar'), el('ul', {},
    el('li', {}, 'Brinque junto. A tela é um ponto de partida: o mais importante é a conversa depois de cada brincadeira.'),
    el('li', {}, 'Acolha todas as emoções. Diga “tudo bem sentir isso” e ajude a criança a encontrar o que fazer com o sentimento.'),
    el('li', {}, 'Em várias brincadeiras não há resposta errada: Do tamanho do sentimento, As cores do meu coração e Como você está hoje?'),
    el('li', {}, 'Aqui ninguém perde: não há pontos tirados, vidas nem ranking. Só se ganha estrelas e flores.'),
    el('li', {}, 'Pouco tempo de tela: uma atração por vez é suficiente para crianças de 4 e 5 anos.'),
    el('li', {}, 'Se a criança mostrar sofrimento intenso ou frequente, converse com a família e com a equipe da escola.'))));
  ATRACOES.forEach((a, k) => {
    const linha = nv => a['p' + nv].map(([id, n]) => JOGOS[id]);
    const jogos = [...new Set([...linha(1), ...linha(2)])];
    const sala = (TRILHAS.find(t => t.jogos.some(g => g.id === a.p1[0][0])) || {}).sala || [];
    b.append(el('div', { class: 'panel trilha-prof', style: `--tc:${a.cor}` }, el('h2', {}, `${k + 1}. ${a.t}`), el('p', {}, el('b', {}, a.foco + '. '), a.txt),
      el('p', { class: 'niveis-prof' }, el('b', {}, 'Pré I: '), linha(1).map(g => g.t).join(', ') + '.', el('br'), el('b', {}, 'Pré II: '), linha(2).map(g => g.t).join(', ') + '.'),
      el('table', {}, el('thead', {}, el('tr', {}, el('th', {}, 'Brincadeira'), el('th', {}, 'Dica para o adulto'), el('th', {}, 'BNCC'))),
        el('tbody', {}, ...jogos.map(g => el('tr', {}, el('td', {}, el('b', {}, g.t)), el('td', {}, g.tip), el('td', { class: 'cods' }, g.b.join(' ')))))),
      sala.length ? el('h3', {}, 'Atividades para a sala ou para casa') : null, sala.length ? el('ul', {}, ...sala.map(x => el('li', {}, x))) : null));
  });
  b.append(el('div', { class: 'panel' }, el('h2', {}, 'Voz e som'),
    el('p', {}, 'A voz usa o próprio aparelho. Se estiver muito rápida, ajuste aqui.'),
    (() => { const r = el('input', { type: 'range', min: '0.6', max: '1.2', step: '0.05', value: String(S.vel), 'aria-label': 'velocidade da voz' }); r.oninput = () => { S.vel = +r.value; gravarBcl('vel', S.vel); }; r.onchange = () => speak('Olá! Eu sou o Bento.'); return el('label', { class: 'vel' }, 'Velocidade da voz ', r); })()));
}

/* ---------- nome ---------- */
function abreNome(podeCancelar) {
  const d = $('#dlg'), inp = $('#nomeInput');
  inp.value = S.nome || ''; $('#nomeErr').textContent = ''; $('#nomeCancel').hidden = !podeCancelar;
  poeLumi($('#dlgMasc')); d.hidden = false;
  speak('Oi! Eu sou a fadinha Lumi. Como você se chama?');
}
function montaTeclado() {
  const k = $('#wKeys');
  [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].forEach(l => k.append(el('button', { class: 'key', type: 'button', onclick: () => { const i = $('#nomeInput'); if (i.value.length < 18) i.value += l; sfx.tap(); } }, l)));
  k.append(el('button', { class: 'key wide', type: 'button', onclick: () => { $('#nomeInput').value += ' '; } }, 'Espaço'));
  k.append(el('button', { class: 'key wide', type: 'button', onclick: () => { const i = $('#nomeInput'); i.value = i.value.slice(0, -1); sfx.tap(); } }, '← Apagar'));
}
$('#nomeForm').onsubmit = e => {
  e.preventDefault();
  const v = $('#nomeInput').value.trim().replace(/\s+/g, ' ').toUpperCase();
  if (!v) { $('#nomeErr').textContent = 'Escreva o seu nome.'; speak('Escreva o seu nome.'); return; }
  S.nome = v; if (MB()) MB().escolherCrianca(v); else gravarBcl('nome', v); $('#chipNome').textContent = v; $('#dlg').hidden = true; sfx.win();
  rota();
};
$('#nomeCancel').onclick = () => { $('#dlg').hidden = true; };

/* ---------- botões fixos ---------- */
function somIcone() { $('#btnSom').innerHTML = S.som ? SOM_ON : SOM_OFF; $('#btnSom').setAttribute('aria-pressed', String(S.som)); }
$('#btnSom').onclick = () => { mudaSom(!S.som); if (!S.som) calar(); somIcone(); };
$$('.nv').forEach(b => b.onclick = () => { mudaNivel(+b.dataset.nv); sfx.tap(); speak(S.nivel === 2 ? 'Pré dois, para quem tem cinco anos.' : 'Pré um, para quem tem quatro anos.'); abreInicio(true); });
$('#btnNome').onclick = () => abreNome(true);
$('#btnProf').onclick = () => vai('#educadores');
$('#adProf').onclick = () => vai('#educadores');
$('#profBack').onclick = () => history.length > 1 ? history.back() : vai('');
$('#goHome').onclick = () => vai('#');
$('#btnVoltaJardim').onclick = () => vai('#');
$('#back').onclick = () => vai('#');
$('#next').onclick = proxima;
$('#ouvir').onclick = () => { sfx.tap(); speak(cur.last); };
$('#heroOuvir').onclick = () => speak($('#hello').textContent + ' Eu sou o Bento. Neste jardim as flores sentem como a gente. Escolha um lugar do jardim para brincar!');
function ajuda() { const h = cur.hint && cur.hint(); $('#talkMasc').classList.remove('chama'); if (h) { h.classList.remove('dica'); void h.offsetWidth; h.classList.add('dica'); speak('Olhe aqui!'); } else speak(cur.last); }
$('#helpBtn').onclick = ajuda; $('#talkMasc').onclick = ajuda;
$('#bentoHome').onclick = () => { pula($('#bentoHome')); speak(`Oi, ${nm()}! Eu sou o Bento, o ursinho do jardim. Quando alguém está triste, eu dou um abraço!`); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') { $('#dlgAdulto').hidden = true; if (S.nome) $('#dlg').hidden = true; } });

/* ---------- começar ---------- */
$('#bentoHome').innerHTML = BENTO; $('#talkMasc').innerHTML = BENTO; montaCapa(); montaTeclado(); somIcone(); atualizaEstrelas();
$$('.ico-estrela').forEach(x => x.innerHTML = ESTRELA); $$('.ico-som').forEach(x => x.innerHTML = SOM_ON);
$('#chipNome').textContent = S.nome || '—';
addEventListener('hashchange', rota);
if (MB()) { MB().iniciar('emocoes'); if (MB().botaoAjustes) MB().botaoAjustes(); addEventListener('mundo:mudou', e => { if (e.detail.tipo === 'ajustes') { S.som = MB().som(); S.nivel = MB().pre2() ? 2 : 1; somIcone(); if (!$('#v-inicio').hidden) abreInicio(true); } }); }
rota();
if (!S.nome) abreNome(false);
