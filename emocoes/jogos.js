/* O Jardim das Emoções: as 5 trilhas e as 30 brincadeiras. */
'use strict';

const NV = () => cur.nivel || 1;
const NUM = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito'];
const COR_EMO = em => (EMO[em] || {}).cor || '#F28AB2';
const nomeEmo = em => EMO[em].nome.toLowerCase();

/* ================= modelos de brincadeira ================= */

/* Escolha: uma cena, várias opções, uma certa (ou todas valem, se livre) */
function escolha(st, r) {
  api.prompt(r.p);
  if (r.ler) leOpcoes(r.ler);
  const row = el('div', { class: 'opcoes n' + r.op.length });
  let caixa = st;
  if (r.cena) { const c = r.cena(); if (c.classList.contains('cena')) { caixa = el('div', { class: 'com-cena' }, c); st.append(caixa); } else st.append(c); }
  r.op.forEach((o, j) => {
    const b = cartao(o.html, { label: o.label, legenda: o.leg, cor: o.cor, cls: o.cls || '' });
    if (o.ok) cur.hint = () => b;
    b.onclick = () => {
      if (b.disabled) return;
      if (o.ok || r.livre) {
        $$('.card', row).forEach(x => { x.disabled = true; if (x !== b) x.classList.add('apaga'); });
        b.classList.add('ok'); if (r.depois) r.depois(o); api.win(o.diz || r.certo, b);
      } else api.miss(b, o.diz || r.errado);
    };
    row.append(b);
  });
  caixa.append(row);
}

/* Explorar: tocar em cada item para ouvir; termina quando todos foram tocados */
function explorar(st, itens, op) {
  api.prompt(op.p);
  let vistos = 0, conta = estrelinhas(itens.length, 0);
  const row = el('div', { class: 'opcoes explorar n' + itens.length });
  itens.forEach(it => {
    const b = cartao(it.html, { label: it.label, legenda: it.leg, cor: it.cor, cls: it.cls || '' });
    b.onclick = () => {
      sfx.pop(); pula(b); if (it.toque) it.toque(b); else speak(it.diz);
      if (!b.classList.contains('visto')) {
        b.classList.add('visto'); vistos++;
        const n = estrelinhas(itens.length, vistos); conta.replaceWith(n); conta = n;
        if (vistos === itens.length) setTimeout(() => api.win(op.fim, row), it.espera || 1600);
      }
    };
    row.append(b);
  });
  cur.hint = () => $('.card:not(.visto)', row);
  st.append(conta, row);
}

/* Separar: levar cada cartão para o cesto certo (tocar e tocar, ou arrastar) */
function separar(st, cestos, itens, op) {
  api.prompt(op.p);
  if (op.ler) leOpcoes(op.ler);
  let sel = null, falta = itens.length;
  const mesa = el('div', { class: 'mesa' });
  const cs = el('div', { class: 'cestos' });
  const alvo = {};
  cestos.forEach(c => {
    const b = el('button', { class: 'cesto', type: 'button', 'aria-label': c.label, style: `--pc:${c.cor}` }, el('span', { class: 'ctopo', html: c.html }), el('span', { class: 'cleg' }, c.label), el('span', { class: 'cdentro' }));
    b.onclick = () => solta(c.k, b);
    alvo[c.k] = b; cs.append(b);
  });
  function solta(k, cesto) {
    if (!sel) { sfx.tap(); speak(cestos.find(c => c.k === k).label); return; }
    const it = sel.it, n = sel.n; sel = null; n.classList.remove('sel');
    if (it.k === k) {
      falta--; n.classList.add('foi'); n.disabled = true;
      $('.cdentro', cesto).append(el('span', { class: 'mini', html: it.html }));
      api.good(cesto, it.certo || null);
      if (!falta) setTimeout(() => api.win(op.fim, cs), 500);
    } else api.miss(n, it.errado || 'Esse não vai aqui. Tente o outro cesto!');
  }
  itens.forEach(it => {
    const n = cartao(it.html, { label: it.label, legenda: it.leg, cls: 'pequeno' });
    n.onclick = () => { if (n.disabled) return; if (sel) sel.n.classList.remove('sel'); sel = { it, n }; n.classList.add('sel'); sfx.tap(); speak(it.label); };
    arrastavel(n, () => { if (n.disabled) return false; if (sel) sel.n.classList.remove('sel'); sel = { it, n }; n.classList.add('sel'); return true; },
      (x, y) => { const c = Object.entries(alvo).find(([, b]) => { const r = b.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; }); if (c) solta(c[0], c[1]); });
    mesa.append(n);
  });
  cur.hint = () => sel ? alvo[sel.it.k] : $('.card:not(.foi)', mesa);
  st.append(mesa, cs);
}
/* arrastar com o dedo ou o mouse (opcional: tocar e tocar também funciona) */
function arrastavel(n, comeca, solta) {
  let fant = null, x0 = 0, y0 = 0, moveu = false;
  n.addEventListener('pointerdown', e => {
    if (e.button > 0) return; x0 = e.clientX; y0 = e.clientY; moveu = false;
    const mv = ev => {
      if (!moveu && Math.hypot(ev.clientX - x0, ev.clientY - y0) > 12) {
        if (!comeca()) { fim(); return; }
        moveu = true; const r = n.getBoundingClientRect();
        fant = n.cloneNode(true); fant.classList.add('fantasma'); fant.style.width = r.width + 'px'; fant.style.height = r.height + 'px';
        document.body.append(fant);
      }
      if (fant) { fant.style.left = ev.clientX + 'px'; fant.style.top = ev.clientY + 'px'; ev.preventDefault(); }
    };
    const up = ev => { fim(); if (moveu) { solta(ev.clientX, ev.clientY); n.dataset.arrastou = '1'; setTimeout(() => delete n.dataset.arrastou, 50); } };
    function fim() { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); if (fant) { fant.remove(); fant = null; } }
    window.addEventListener('pointermove', mv, { passive: false }); window.addEventListener('pointerup', up);
  });
  n.addEventListener('click', e => { if (n.dataset.arrastou) e.stopImmediatePropagation(); }, true);
}

/* cena: flor com um objeto ao lado */
function cena(quem, em, o, legenda) {
  return () => el('div', { class: 'cena' }, el('div', { class: 'cflor', html: flor(quem, em) }), el('div', { class: 'cobj', html: obj(o) }), legenda ? el('p', { class: 'cleg' }, legenda) : null);
}
function cenaMuda(st, em) { const c = $('.cena .cflor', st); if (c) { c.innerHTML = flor('margarida', em); pula(c); } }
const opEmo = (lista, certa, txt) => lista.map(em => ({ html: carinha(em), label: nomeEmo(em), leg: EMO[em].nome, ok: em === certa, cor: COR_EMO(em), diz: em === certa ? txt : `Essa carinha é de ${nomeEmo(em)}. Olhe de novo!` }));
const opObj = (k, leg, ok, diz) => ({ html: obj(k), label: leg, leg, ok, diz });

/* ================= situações ================= */
const SIT = {
  presente: { o: 'presente', em: 'alegria', t: 'A Margarida ganhou um presente!' },
  sorvete: { o: 'sorvete', em: 'tristeza', t: 'O sorvete da Margarida caiu no chão.' },
  trovao: { o: 'trovao', em: 'medo', t: 'Fez um trovão bem forte: cabrum!' },
  caixa: { o: 'caixa', em: 'surpresa', t: 'A Margarida abriu a caixa e saiu um boneco: tóim!' },
  torre: { o: 'torre', em: 'raiva', t: 'Alguém derrubou a torre que a Margarida montou.' },
  bolo: { o: 'bolo', em: 'alegria', t: 'Hoje é o aniversário da Margarida!' },
  balao: { o: 'balao', em: 'tristeza', t: 'O balão da Margarida escapou e voou para longe.' },
  escuro: { o: 'escuro', em: 'medo', t: 'A luz apagou e o quarto ficou escuro.' },
  medalha: { o: 'medalha', em: 'alegria', t: 'A Margarida ganhou uma medalha!' },
  machucado: { o: 'machucado', em: 'tristeza', t: 'A Margarida caiu e ralou o joelho.' },
  aranha: { o: 'aranha', em: 'medo', t: 'Apareceu uma aranha bem pertinho!' },
  puxar: { o: 'puxar', em: 'raiva', t: 'Puxaram o brinquedo da mão da Margarida.' },
  festa: { o: 'festa', em: 'surpresa', t: 'Todos gritaram: surpresa! Era uma festa!' },
};
function rodadaSituacao(st, k, opcoes, pergunta) {
  const s = SIT[k];
  escolha(st, {
    p: s.t + ' ' + (pergunta || 'Como a Margarida se sente?'),
    cena: cena('margarida', 'neutro', s.o),
    op: opEmo(shuffle(opcoes.includes(s.em) ? opcoes : [s.em, ...opcoes.slice(1)]), s.em, `Isso! A Margarida está ${EMO[s.em].adj}.`),
    depois: () => cenaMuda(st, s.em),
  });
}

/* ================= as trilhas ================= */
const TRILHAS = [
/* ---------------- 1 ---------------- */
{ id: 't1', n: 1, t: 'As Flores do Jardim', sub: 'Conhecer as emoções', cor: '#F7A823', ini: 'Portão', fim: 'Canteiro das flores', iconeFim: 'alegria',
  txt: 'Conhecer as flores do jardim e as emoções de cada uma: alegria, tristeza, raiva, medo, surpresa e calma.',
  sala: ['Rodinha das emoções: cada criança escolhe uma flor e conta quando já se sentiu assim.', 'Espelho da sala: em frente a um espelho, façam juntos as caretas de cada emoção.', 'Cartaz do jardim: desenhem as seis flores e deixem na parede para consultar.'],
  jogos: [
  { id: 'flores', t: 'As flores do jardim', ic: ['f', 'alegria'], flor: 'alegria', rounds: 1, b: ['EI03EO04', 'EI03EF01'],
    tip: 'Toque nas flores com a criança e repita o nome de cada emoção. Pergunte: “Quando você fica assim?”. Não existe emoção certa ou errada.',
    round(i, d, st) {
      explorar(st, (NV() === 1 ? BASICAS : EMOS).map(em => ({ html: flor(em), label: EMO[em].flor, leg: EMO[em].nome, cor: COR_EMO(em), cls: 'alto', diz: EMO[em].fala, espera: 2600,
        toque: () => { speak(EMO[em].fala); MELODIA[em](); } })),
      { p: 'Estas são as flores do jardim. Toque em cada uma para conhecer!', fim: 'Você conheceu todas as flores do jardim!' });
    } },
  { id: 'onde', t: 'Onde está a flor?', ic: ['c', 'surpresa'], flor: 'surpresa', rounds: 5, b: ['EI03EO04'],
    tip: 'Olhe com a criança os olhos e a boca de cada carinha. Mostre como a boca vai para cima na alegria e para baixo na tristeza.',
    round(i, d, st) {
      const seq = d.seq || (d.seq = shuffle(NV() === 1 ? [...BASICAS] : ['alegria', 'tristeza', 'raiva', 'medo', 'surpresa', 'calma'])), T = seq[i];
      const outras = sample((NV() === 1 ? BASICAS : EMOS).filter(e => e !== T), NV() === 1 ? (i < 1 ? 1 : 2) : 3);
      escolha(st, { p: `Onde está a flor que está ${EMO[T].adj}? Toque nela.`,
        op: shuffle([T, ...outras]).map(em => ({ html: flor(em), label: EMO[em].flor, cls: 'alto', ok: em === T, cor: COR_EMO(em),
          diz: em === T ? `Isso! A ${EMO[em].flor} está ${EMO[em].adj}.` : `Essa é a ${EMO[em].flor}. Ela está ${EMO[em].adj}.` })) });
    } },
  { id: 'memoria', t: 'Pares de carinhas', ic: ['c', 'alegria'], flor: 'calma', rounds: 2, b: ['EI03EO04', 'EI03ET05'],
    tip: 'Quando a criança virar uma carta, pergunte o nome da emoção antes de procurar o par. Jogue também com cartas de papel.',
    round(i, d, st) {
      const ems = NV() === 1 ? sample(BASICAS, 3) : sample(EMOS, 4); let aberta = null, trava = false, pares = ems.length;
      api.prompt(NV() === 1 ? 'Vire as cartas e encontre as carinhas iguais!' : 'Muitas cartas! Vire duas de cada vez e encontre os pares.');
      const g = el('div', { class: 'memoria n' + ems.length * 2 });
      shuffle([...ems, ...ems]).forEach(em => {
        const c = el('button', { class: 'mcarta', type: 'button', 'aria-label': 'carta virada' }, el('span', { class: 'verso', html: obj('coracao', '') }), el('span', { class: 'frente', html: carinha(em) }));
        c.onclick = () => {
          if (trava || c.classList.contains('virada')) return;
          c.classList.add('virada'); c.setAttribute('aria-label', nomeEmo(em)); sfx.pop(); speak(EMO[em].nome);
          if (!aberta) { aberta = { c, em }; return; }
          const a = aberta; aberta = null;
          if (a.em === em) { pares--; [a.c, c].forEach(x => x.classList.add('par')); if (pares) api.good(c, 'Achou um par!'); else setTimeout(() => api.win('Você achou todos os pares!', g), 600); }
          else { trava = true; setTimeout(() => { [a.c, c].forEach(x => { x.classList.remove('virada'); x.setAttribute('aria-label', 'carta virada'); }); trava = false; }, 1100); }
        };
        g.append(c);
      });
      cur.hint = () => { const v = $$('.mcarta:not(.par)', g); return aberta ? v.find(x => !x.classList.contains('virada') && x.querySelector('.carinha').classList.contains('em-' + aberta.em)) : v[0]; };
      st.append(g);
    } },
  { id: 'montar', t: 'Monte a carinha', ic: ['c', 'raiva'], flor: 'raiva', rounds: 4, b: ['EI03EO04', 'EI03TS02'],
    tip: 'Ajude a criança a reparar nas sobrancelhas: elas também mostram o que sentimos. Na última rodada ela inventa a carinha que quiser.',
    round(i, d, st) {
      const seq = d.seq || (d.seq = NV() === 1 ? sample(BASICAS, 3) : [...sample(['alegria', 'tristeza', 'raiva', 'medo', 'surpresa'], 3), 'livre']), T = seq[i], livre = T === 'livre', so = NV() === 1 && !livre;
      const OLH = { alegria: ['feliz', 'nada'], tristeza: ['normal', 'triste'], raiva: ['normal', 'brava'], medo: ['grande', 'preocupada'], surpresa: ['redondo', 'alta'] };
      const BOC = { alegria: 'sorriso', tristeza: 'triste', raiva: 'brava', medo: 'tremida', surpresa: 'oh' };
      let o = null, b = null;
      if (so) o = OLH[T];
      api.prompt(so ? `Vamos montar uma carinha de ${nomeEmo(T)}! Os olhos já estão prontos. Escolha a boca.` : livre ? 'Agora invente uma carinha do seu jeito! Escolha os olhos e a boca.' : `Vamos montar uma carinha de ${nomeEmo(T)}! Escolha os olhos e depois a boca.`);
      const tela = el('div', { class: 'montar' }), cara = el('div', { class: 'montcara' });
      const desenha = () => { cara.innerHTML = `<svg class="carinha" viewBox="-34 -34 68 68"><circle r="30" fill="${livre ? '#F28AB2' : COR_EMO(T)}" stroke="${INK}" stroke-width="2.6"/><circle r="24" fill="#FFF1C1"/>${o ? rostoPartes(o[0], o[1], 'reta', '').replace(BOCA.reta, '') : ''}${b ? BOCA[b] : ''}${!o && !b ? '<text y="8" text-anchor="middle" font-size="22" font-weight="900" fill="#B5DFE4">?</text>' : ''}</svg>`; };
      const confere = () => {
        if (!o || !b) return;
        if (livre) { const em = Object.keys(BOC).find(k => BOC[k] === b && OLH[k][0] === o[0]); api.win(em ? `Que linda! Parece uma carinha de ${nomeEmo(em)}.` : 'Que carinha divertida! Como ela está se sentindo?', cara); return; }
        if (o[0] === OLH[T][0] && b === BOC[T]) api.win(`Isso! Uma carinha de ${nomeEmo(T)}.`, cara);
        else api.miss(cara, o[0] !== OLH[T][0] ? 'Hum, olhe os olhos. Eles combinam com ' + nomeEmo(T) + '?' : 'Hum, olhe a boca. Ela combina com ' + nomeEmo(T) + '?');
      };
      const ems = livre ? Object.keys(OLH) : shuffle([T, ...sample(Object.keys(OLH).filter(k => k !== T), 2)]);
      const linha = (tit, tipo) => { const r = el('div', { class: 'partes' }, el('span', { class: 'ptit' }, tit));
        ems.forEach(em => { const h = tipo === 'o' ? `<svg viewBox="-20 -20 40 22">${SOBR[OLH[em][1]]}${OLHOS[OLH[em][0]]}</svg>` : `<svg viewBox="-16 0 32 22">${BOCA[BOC[em]]}</svg>`;
          const bt = el('button', { class: 'parte', type: 'button', 'aria-label': tipo === 'o' ? 'olhos' : 'boca', html: h });
          if (!livre && em === T) bt.dataset.certo = tipo;
          bt.onclick = () => { sfx.tap(); $$('.parte', r).forEach(x => x.classList.remove('sel')); bt.classList.add('sel'); if (tipo === 'o') o = OLH[em]; else b = BOC[em]; desenha(); pula(cara); confere(); };
          r.append(bt); });
        return r; };
      desenha();
      tela.append(cara, el('div', { class: 'pcol' }, so ? null : linha('Olhos', 'o'), linha('Boca', 'b')));
      cur.hint = () => livre ? null : (!o || o[0] !== OLH[T][0] ? $('[data-certo="o"]', tela) : $('[data-certo="b"]', tela));
      st.append(tela);
    } },
  { id: 'espelho', t: 'Faça a careta!', ic: ['f', 'surpresa'], flor: 'surpresa', rounds: 4, b: ['EI03CG01', 'EI03EO04'],
    tip: 'Fiquem juntos em frente a um espelho ou façam as caretas um para o outro. Brinque de adivinhar a emoção da careta do adulto também.',
    round(i, d, st) {
      const seq = d.seq || (d.seq = shuffle(['alegria', 'tristeza', 'raiva', 'surpresa'])), T = seq[i];
      const corpo = { alegria: 'Agora pule de alegria!', tristeza: 'Agora abaixe os ombros, bem devagar.', raiva: 'Agora feche as mãos com força e depois solte.', surpresa: 'Agora abra bem os braços: uau!' };
      api.prompt(`Faça uma cara de ${nomeEmo(T)}, igual à ${EMO[T].flor}! Olhe no espelho ou para um adulto. ${corpo[T]}`);
      const ok = btnPronto('Eu fiz! ✓');
      ok.onclick = () => { ok.disabled = true; MELODIA[T](); api.win(`Que careta linda de ${nomeEmo(T)}!`, ok); };
      cur.hint = () => ok;
      st.append(el('div', { class: 'espelho' }, el('div', { class: 'cflor', html: flor(T) }), el('div', { class: 'moldura' }, el('div', { class: 'vidro' }, el('span', {}, 'Faça aqui a sua careta!')))), ok);
    } },
  { id: 'diferente', t: 'Qual é diferente?', ic: ['c', 'medo'], flor: 'medo', rounds: 4, b: ['EI03ET05', 'EI03EO04'],
    tip: 'Peça para a criança explicar o que mudou: os olhos, a boca ou as sobrancelhas. As últimas rodadas são mais difíceis.',
    round(i, d, st) {
      const pares = [['alegria', 'tristeza'], ['raiva', 'alegria'], ['medo', 'surpresa'], ['alegria', 'calma']];
      if (!d.p) d.p = shuffle(pares); const [a, b] = d.p[i];
      const pos = Math.floor(Math.random() * 4);
      escolha(st, { p: 'Três carinhas são iguais e uma é diferente. Qual é a diferente?',
        op: [0, 1, 2, 3].map(k => { const em = k === pos ? b : a; return { html: carinha(em), label: 'carinha', ok: k === pos, cor: '#FFFFFF', diz: k === pos ? `Isso! Essa é de ${nomeEmo(b)}. As outras são de ${nomeEmo(a)}.` : 'Essa é igual às outras. Procure a diferente!' }; }) });
    } },
  ] },

/* ---------------- 2 ---------------- */
{ id: 't2', n: 2, t: 'O Que Eu Sinto?', sub: 'Emoções no dia a dia', cor: '#4FB3E8', ini: 'Casinha', fim: 'Árvore dos sentimentos', iconeFim: 'calma',
  txt: 'Descobrir o que a gente sente em cada situação, ouvir a música das emoções e contar como está o coração hoje.',
  sala: ['Caixa das situações: o adulto conta uma situação e as crianças mostram a flor da emoção.', 'Música e movimento: toque músicas alegres e tristes e deixe as crianças dançarem do jeito que sentirem.', 'Quadro do dia: na chegada, cada criança cola seu nome na flor de como está se sentindo.'],
  jogos: [
  { id: 'sente', t: 'Como a Margarida se sente?', ic: ['o', 'presente'], flor: 'alegria', rounds: 5, b: ['EI03EO01', 'EI03EO04'],
    tip: 'Depois de cada resposta, pergunte: “E você, já sentiu isso? O que aconteceu?”. Escute sem corrigir: cada pessoa pode sentir de um jeito.',
    round(i, d, st) {
      const seq = d.seq || (d.seq = shuffle(NV() === 1 ? ['presente', 'sorvete', 'trovao', 'puxar'] : ['caixa', 'torre', 'balao', 'escuro', 'festa'])), k = seq[i];
      const base = NV() === 1 ? BASICAS : ['alegria', 'tristeza', 'raiva', 'medo', 'surpresa'];
      rodadaSituacao(st, k, sample(base.filter(e => e !== SIT[k].em), NV() === 1 ? 1 : 2).concat(SIT[k].em));
    } },
  { id: 'musica', t: 'A música das emoções', ic: ['o', 'musica'], flor: 'calma', rounds: 4, b: ['EI03TS01', 'EI03EO04'],
    tip: 'Ouçam juntos e conversem: a música é rápida ou devagar? Alta ou baixinha? Que flor dançaria essa música? Deixe a criança se mexer como a música pede.',
    round(i, d, st) {
      const seq = d.seq || (d.seq = shuffle(NV() === 1 ? ['alegria', 'tristeza', 'calma'] : ['alegria', 'tristeza', 'raiva', 'calma'])), T = seq[i];
      const outras = sample(['alegria', 'tristeza', 'raiva', 'calma', 'medo'].filter(e => e !== T), NV() === 1 ? 1 : 2);
      const tocar = el('button', { class: 'btn grande tocar', type: 'button' }, '♪ Ouvir a música');
      tocar.onclick = () => { calar(); pula(tocar); MELODIA[T](); };
      escolha(st, { p: 'Escute a música. Qual flor sente o que a música mostra?', cena: () => tocar,
        op: shuffle([T, ...outras]).map(em => ({ html: flor(em), label: EMO[em].flor, leg: EMO[em].nome, cls: 'alto', cor: COR_EMO(em), ok: em === T, diz: em === T ? `Isso! É uma música de ${nomeEmo(T)}.` : 'Escute de novo. Ela combina com essa flor?' })) });
      setTimeout(() => MELODIA[T](), 2600);
    } },
  { id: 'separa', t: 'Alegre ou triste?', ic: ['o', 'balao'], flor: 'tristeza', rounds: 2, b: ['EI03ET05', 'EI03EO04'],
    tip: 'Se a criança colocar no outro cesto, pergunte por quê. Às vezes ela tem uma boa razão! O importante é conversar sobre os sentimentos.',
    round(i, d, st) {
      const al = i === 0 ? ['presente', 'bolo'] : ['medalha', 'festa'], tr = i === 0 ? ['sorvete', 'balao'] : ['machucado', 'chuva'];
      const lbl = { presente: 'ganhar um presente', bolo: 'festa de aniversário', medalha: 'ganhar uma medalha', festa: 'uma festa com amigos', sorvete: 'o sorvete caiu', balao: 'o balão voou', machucado: 'ralar o joelho', chuva: 'chuva no dia do passeio' };
      separar(st, [{ k: 'alegria', label: 'Deixa alegre', html: flor('alegria', null, { haste: false }), cor: '#F7A823' }, { k: 'tristeza', label: 'Deixa triste', html: flor('tristeza', null, { haste: false }), cor: '#4FB3E8' }],
        shuffle([...al.map(k => ({ k: 'alegria', html: obj(k, ''), label: lbl[k], leg: Cap(lbl[k]) })), ...tr.map(k => ({ k: 'tristeza', html: obj(k, ''), label: lbl[k], leg: Cap(lbl[k]) }))]),
        { p: 'O que deixa a gente alegre? E triste? Leve cada desenho para a flor certa.', fim: 'Muito bem! Você separou tudo.' });
    } },
  { id: 'tamanho', t: 'Do tamanho do sentimento', ic: ['f', 'raiva'], flor: 'raiva', rounds: 3, b: ['EI03EO04', 'EI03ET04'],
    tip: 'Aqui não existe resposta errada. Ajude a criança a perceber que um sentimento pode ser pequeno, médio ou grande, e que ele pode mudar.',
    round(i, d, st) {
      const seq = d.seq || (d.seq = shuffle([['sorvete', 'tristeza'], ['puxar', 'raiva'], ['bolo', 'alegria']])), [k, em] = seq[i];
      const s = SIT[k];
      escolha(st, { p: `${s.t} Se fosse com você, de que tamanho seria a sua ${nomeEmo(em)}? Pequena, média ou grande?`, livre: true, cena: cena('margarida', em, s.o),
        op: ['Pequena', 'Média', 'Grande'].map((t, j) => ({ html: `<div class="tam t${j}">${flor(em)}</div>`, label: t, leg: t, cor: COR_EMO(em), ok: j === 1,
          diz: ['Uma ' + nomeEmo(em) + ' pequenininha. Ela passa rapidinho.', 'Uma ' + nomeEmo(em) + ' média. Dá para conversar sobre ela.', 'Uma ' + nomeEmo(em) + ' bem grande! Quando é grande, a gente pode pedir ajuda.'][j] })) });
      cur.hint = null;
    } },
  { id: 'pintar', t: 'As cores do meu coração', ic: ['o', 'lapis'], flor: 'surpresa', rounds: 1, b: ['EI03TS02', 'EI03EO04'],
    tip: 'Depois de pintar, peça para a criança contar por que escolheu cada cor. Não há cor certa: cada pessoa sente de um jeito.',
    round(i, d, st) {
      api.prompt('Pinte as pétalas com as cores das emoções que você sentiu hoje. Toque numa cor e depois numa pétala.');
      let cor = null, pintadas = 0;
      const pal = el('div', { class: 'paleta' });
      ['alegria', 'tristeza', 'raiva', 'medo', 'surpresa', 'calma'].forEach(em => {
        const b = el('button', { class: 'tinta', type: 'button', 'aria-label': EMO[em].nome, style: `--pc:${COR_EMO(em)}`, html: carinha(em) }, el('span', {}, EMO[em].nome));
        b.onclick = () => { $$('.tinta', pal).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); cor = COR_EMO(em); sfx.tap(); speak(EMO[em].nome); };
        pal.append(b);
      });
      const n = 8; let pet = '';
      for (let k = 0; k < n; k++) pet += `<ellipse class="pet" data-k="${k}" cx="0" cy="-44" rx="17" ry="27" transform="rotate(${k * 45})" fill="#fff" stroke="${INK}" stroke-width="2.6"/>`;
      const fl = el('div', { class: 'pinta', html: `<svg viewBox="-80 -80 160 160" role="img" aria-label="flor para pintar">${pet}<circle r="24" fill="#FFE08A" stroke="${INK}" stroke-width="2.6"/>${rosto('calma')}</svg>` });
      const pronto = btnPronto('Terminei!'); pronto.hidden = true;
      $$('.pet', fl).forEach(p => p.addEventListener('click', () => {
        if (!cor) { api.fb('Primeiro escolha uma cor!', 'no'); balanca(pal); return; }
        if (p.getAttribute('fill') === '#fff') pintadas++; p.setAttribute('fill', cor); sfx.pop(); if (pintadas >= 3) pronto.hidden = false;
      }));
      pronto.onclick = () => { pronto.disabled = true; api.win(`Que flor colorida, ${nm()}! Conte para um adulto por que você escolheu essas cores.`, fl); };
      cur.hint = () => !pronto.hidden ? pronto : cor ? $('.pet[fill="#fff"]', fl) : $('.tinta', pal);
      st.append(el('div', { class: 'pintar' }, fl, pal), pronto);
    } },
  { id: 'hoje', t: 'Como você está hoje?', ic: ['f', 'calma'], flor: 'calma', rounds: 1, b: ['EI03EO04', 'EI03EF01'],
    tip: 'Use esta brincadeira na chegada ou antes de dormir. Se a criança escolher tristeza, raiva ou medo, acolha: “Obrigado por me contar. Quer falar sobre isso?”.',
    round(i, d, st) {
      const resp = { alegria: 'Que bom que você está alegre! Conte para alguém o que te deixou feliz.', tristeza: 'Tudo bem ficar triste. Um abraço e uma conversa com um adulto podem ajudar.', raiva: 'Tudo bem sentir raiva. Vamos respirar fundo juntos? Depois conte para um adulto o que aconteceu.', medo: 'Todo mundo sente medo às vezes. Fique pertinho de um adulto de confiança e conte para ele.', surpresa: 'Uau! Alguma coisa nova aconteceu? Conte para alguém!', calma: 'Que bom que você está calmo. A calma é ótima para brincar e aprender.' };
      escolha(st, { p: `E você, ${nm()}, como está se sentindo agora? Toque na flor.`, livre: true,
        op: EMOS.map(em => ({ html: flor(em), label: EMO[em].nome, leg: EMO[em].nome, cls: 'alto', cor: COR_EMO(em), diz: resp[em] })),
        depois: o => coracoes($('.card.ok', st), 6) });
    } },
  ] },

/* ---------------- 3 ---------------- */
{ id: 't3', n: 3, t: 'Acalmando o Coração', sub: 'Respirar e se acalmar', cor: '#2BB3A3', ini: 'Banquinho', fim: 'Cantinho da calma', iconeFim: 'calma',
  txt: 'Aprender jeitos de se acalmar: cheirar a flor, soprar a vela, encher o balão, contar até cinco e pedir ajuda.',
  sala: ['Cantinho da calma: monte na sala um lugar com almofada, livros, ursinho e uma garrafa da calma.', 'Garrafa da calma de verdade: garrafa com água, cola glitter e purpurina, bem fechada por um adulto.', 'Respiração da flor: antes de voltar do parque, todos cheiram a flor e sopram a vela três vezes.'],
  jogos: [
  { id: 'respira', t: 'Cheire a flor, sopre a vela', ic: ['o', 'vela'], flor: 'calma', rounds: 1, b: ['EI03CG01', 'EI03EO04'],
    tip: 'Faça junto com a criança: puxe o ar pelo nariz como quem cheira uma flor e solte pela boca como quem sopra uma vela, bem devagar.',
    round(i, d, st) {
      api.prompt('Vamos respirar juntos? Puxe o ar pelo nariz, como quem cheira uma flor. Depois sopre devagar, como quem apaga uma vela. Toque em começar.');
      let ciclo = 0, conta = estrelinhas(3, 0);
      const fl = el('div', { class: 'resp-flor', html: flor('calma') }), vl = el('div', { class: 'resp-vela', html: obj('vela', '') }), txt = el('p', { class: 'resp-txt' }, ' ');
      const ir = btnPronto('Começar');
      const passo = () => {
        if (!fl.isConnected) return;
        txt.textContent = 'Cheire a flor...'; speak('Cheire a flor.'); fl.className = 'resp-flor cheira'; vl.className = 'resp-vela';
        setTimeout(() => {
          txt.textContent = 'Sopre a vela devagar...'; speak('Sopre a vela, devagar.'); fl.className = 'resp-flor'; vl.className = 'resp-vela sopra';
          setTimeout(() => { ciclo++; const n = estrelinhas(3, ciclo); conta.replaceWith(n); conta = n; sfx.sino();
            if (ciclo < 3) passo(); else { txt.textContent = 'Muito bem!'; vl.className = 'resp-vela'; api.win('Você respirou três vezes. O corpo fica mais calmo!', fl); } }, 4500);
        }, 3800);
      };
      ir.onclick = () => { if (ir.hidden) return; ir.hidden = true; calar(); passo(); };
      cur.hint = () => ir.hidden ? null : ir;
      st.append(conta, el('div', { class: 'respira' }, fl, vl), txt, ir);
    } },
  { id: 'garrafa', t: 'A garrafa da calma', ic: ['o', 'agua'], flor: 'tristeza', rounds: 2, b: ['EI03EO04', 'EI03ET02'],
    tip: 'Explique: quando ficamos nervosos, os pensamentos ficam assim, todos agitados. Respirando e esperando, eles vão se acalmando, como o brilho que desce.',
    round(i, d, st) {
      api.prompt('Chacoalhe a garrafa! Depois respire devagar e espere o brilho descer até o fundo.');
      const W = 220, H = 340, cv = el('canvas', { width: W * 2, height: H * 2, class: 'garrafa', 'aria-label': 'garrafa da calma' }), g = cv.getContext('2d');
      const cores = i === 0 ? ['#F28AB2', '#FFD43B', '#A576E0', '#fff'] : ['#4FB3E8', '#2BB3A3', '#FFE27A', '#fff'];
      const P = Array.from({ length: 140 }, (_, k) => ({ x: 60 + Math.random() * 100, y: 300 - Math.random() * 18, vx: 0, vy: 0, c: cores[k % cores.length], r: 2 + Math.random() * 3.5 }));
      let agitada = false, fim = false, t0 = 0, raf = 0;
      const desenha = () => {
        g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H);
        g.fillStyle = '#E8E1FF'; g.strokeStyle = INK; g.lineWidth = 4;
        g.beginPath(); g.roundRect(84, 10, 52, 30, 8); g.fillStyle = '#8752C8'; g.fill(); g.stroke();
        g.beginPath(); g.moveTo(92, 40); g.lineTo(92, 70); g.quadraticCurveTo(40, 90, 40, 140); g.lineTo(40, 300); g.quadraticCurveTo(40, 326, 66, 326); g.lineTo(154, 326); g.quadraticCurveTo(180, 326, 180, 300); g.lineTo(180, 140); g.quadraticCurveTo(180, 90, 128, 70); g.lineTo(128, 40); g.closePath();
        g.fillStyle = i === 0 ? '#EAF6FF' : '#E6FBF7'; g.fill(); g.save(); g.clip();
        P.forEach(p => { g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); });
        g.restore(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
        g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.roundRect(54, 120, 12, 150, 6); g.fill();
      };
      const passo = t => {
        let paradas = 0;
        P.forEach(p => {
          if (agitada) { p.vx += (Math.random() - .5) * 2.4; p.vy += (Math.random() - .5) * 2.4 - .2; }
          p.vy += .018; p.vx *= .965; p.vy *= .965; p.x += p.vx; p.y += p.vy;
          if (p.x < 46) { p.x = 46; p.vx *= -.5; } if (p.x > 174) { p.x = 174; p.vx *= -.5; }
          if (p.y < 90) { p.y = 90; p.vy *= -.5; } if (p.y > 318 - p.r) { p.y = 318 - p.r; p.vy = 0; p.vx *= .6; }
          if (p.y > 290 - p.r) paradas++;
        });
        desenha();
        if (t0 && !agitada && !fim && paradas > P.length * .9) { fim = true; api.win('O brilho desceu. Agora está tudo calminho!', cv); }
        raf = requestAnimationFrame(passo);
      };
      const chacoalha = () => { if (fim) return; agitada = true; t0 = 1; sfx.whoosh(); cv.classList.add('chacoalha'); setTimeout(() => { agitada = false; cv.classList.remove('chacoalha'); txt.textContent = 'Agora respire devagar e olhe o brilho descer...'; speak('Agora respire devagar e olhe o brilho descer.'); }, 1400); };
      const b = el('button', { class: 'btn grande', type: 'button' }, 'Chacoalhar');
      const txt = el('p', { class: 'resp-txt' }, ' ');
      b.onclick = chacoalha; cv.addEventListener('click', chacoalha);
      cur.hint = () => t0 ? null : b;
      desenha(); raf = requestAnimationFrame(passo);
      const obs = new MutationObserver(() => { if (!cv.isConnected) { cancelAnimationFrame(raf); obs.disconnect(); } }); obs.observe(st, { childList: true });
      st.append(el('div', { class: 'garrafabox' }, cv), txt, b);
    } },
  { id: 'balao', t: 'Encha o balão', ic: ['o', 'balao'], flor: 'surpresa', rounds: 1, b: ['EI03CG01', 'EI03EO04'],
    tip: 'Enquanto a criança segura o botão, ela puxa o ar. Quando solta, ela sopra devagar. Faça junto e exagere a barriga enchendo como um balão.',
    round(i, d, st) {
      api.prompt('Segure o botão e puxe o ar: o balão vai encher! Quando ele ficar grande, solte o botão e sopre o ar devagar.');
      let tam = 0, segura = false, cheio = false, vezes = 0, conta = estrelinhas(3, 0), raf = 0, ult = 0;
      const bal = el('div', { class: 'balao-resp', html: `<svg viewBox="0 0 100 130"><path d="M50 98q-4 14 4 30" stroke="${INK}" stroke-width="2" fill="none"/><ellipse cx="50" cy="52" rx="36" ry="44" fill="#F28AB2" stroke="${INK}" stroke-width="3"/><path d="M45 96h10l-5 6z" fill="#F28AB2" stroke="${INK}" stroke-width="2.4"/><ellipse cx="36" cy="34" rx="7" ry="13" fill="#fff" opacity=".5" transform="rotate(20 36 34)"/></svg>` });
      const txt = el('p', { class: 'resp-txt' }, 'Segure o botão!');
      const bt = el('button', { class: 'btn grande segurar', type: 'button' }, 'Segure aqui');
      const loop = t => {
        const dt = Math.min(50, t - (ult || t)) / 1000; ult = t;
        if (segura) tam = Math.min(1, tam + dt / 3); else tam = Math.max(0, tam - dt / 4);
        bal.style.setProperty('--t', tam.toFixed(3));
        if (segura && tam >= 1 && !cheio) { cheio = true; txt.textContent = 'Está cheio! Agora solte e sopre devagar...'; speak('Agora solte e sopre devagar.'); }
        if (!segura && cheio && tam <= 0.02) { cheio = false; vezes++; sfx.sino(); const n = estrelinhas(3, vezes); conta.replaceWith(n); conta = n;
          if (vezes >= 3) { txt.textContent = 'Muito bem!'; api.win('Três balões! Você respirou bem fundo.', bal); bt.disabled = true; } else txt.textContent = 'De novo! Segure o botão.'; }
        if (bal.isConnected) raf = requestAnimationFrame(loop);
      };
      const on = e => { e.preventDefault(); if (bt.disabled) return; if (e.pointerId != null && bt.setPointerCapture) try { bt.setPointerCapture(e.pointerId); } catch (x) {} segura = true; bt.classList.add('apertado'); if (!cheio) txt.textContent = 'Puxe o ar pelo nariz...'; };
      const off = () => { segura = false; bt.classList.remove('apertado'); if (!cheio && tam > 0 && tam < 1 && vezes < 3) txt.textContent = 'Segure mais um pouquinho, até o balão ficar grande.'; };
      bt.addEventListener('pointerdown', on); bt.addEventListener('pointerup', off); bt.addEventListener('pointercancel', off);
      bt.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') on(e); }); bt.addEventListener('keyup', off);
      bt.addEventListener('contextmenu', e => e.preventDefault());
      cur.hint = () => bt;
      raf = requestAnimationFrame(loop);
      st.append(conta, el('div', { class: 'balao-box' }, bal), txt, bt);
    } },
  { id: 'cantinho', t: 'O cantinho da calma', ic: ['o', 'ursinho'], flor: 'calma', rounds: 2, b: ['EI03EO04', 'EI03EO07'],
    tip: 'Pergunte o que ajuda a criança a se acalmar em casa. Montem juntos um cantinho da calma com o que ela escolher.',
    round(i, d, st) {
      const bom = i === 0 ? ['ursinho', 'agua', 'respirar'] : ['livro', 'musica', 'lapis'], ruim = i === 0 ? ['gritar', 'jogar'] : ['chutar', 'empurrar'];
      const lbl = { ursinho: 'abraçar o ursinho', agua: 'beber água', respirar: 'respirar fundo', livro: 'olhar um livro', musica: 'ouvir uma música', lapis: 'desenhar', gritar: 'gritar com os outros', jogar: 'jogar as coisas', chutar: 'chutar', empurrar: 'empurrar' };
      separar(st, [{ k: 'sim', label: 'Ajuda a acalmar', html: obj('joia', ''), cor: '#3FA535' }, { k: 'nao', label: 'Não ajuda', html: obj('naojoia', ''), cor: '#E5484D' }],
        shuffle([...bom.map(k => ({ k: 'sim', html: obj(k, ''), label: lbl[k], leg: Cap(lbl[k]) })), ...ruim.map(k => ({ k: 'nao', html: obj(k, ''), label: lbl[k], leg: Cap(lbl[k]), errado: 'Hum, isso pode machucar alguém. Será que ajuda a acalmar?' }))]),
        { p: 'O que ajuda a gente a se acalmar? Leve cada desenho para o cesto certo.', fim: 'Isso! Agora você sabe o que colocar no cantinho da calma.' });
    } },
  { id: 'contar', t: 'Contando até cinco', ic: ['f', 'raiva'], flor: 'raiva', rounds: 2, b: ['EI03ET07', 'EI03EO04'],
    tip: 'Contar devagar até cinco dá tempo para o corpo se acalmar. Conte em voz alta junto com a criança, tocando um dedo de cada vez.',
    round(i, d, st) {
      const Q = i === 0 ? 'raiva' : 'medo';
      api.prompt(i === 0 ? 'A Brasa está com raiva! Vamos ajudar? Toque nos números, um de cada vez, e conte bem devagar.' : 'A Violeta está com medo. Vamos contar juntos até cinco para ela se acalmar?');
      const fases = i === 0 ? ['raiva', 'raiva', 'neutro', 'neutro', 'calma', 'calma'] : ['medo', 'medo', 'neutro', 'neutro', 'calma', 'calma'];
      const fl = el('div', { class: 'cflor grande', html: flor(Q, fases[0]) });
      const nums = el('div', { class: 'numeros' }); let prox = 1;
      for (let k = 1; k <= 5; k++) {
        const b = el('button', { class: 'num', type: 'button', 'aria-label': NUM[k] }, String(k));
        b.onclick = () => {
          if (k !== prox) { api.miss(b, `Agora é o número ${NUM[prox]}.`); return; }
          b.classList.add('ok'); b.disabled = true; prox++; nota(392 + k * 60, 0, .4, 'sine', .12); speak(NUM[k] + '...');
          fl.innerHTML = flor(Q, fases[k]); pula(fl);
          if (k === 5) setTimeout(() => api.win(`A ${EMO[Q].flor} se acalmou! Obrigada pela ajuda.`, fl), 700);
        };
        nums.append(b);
      }
      cur.hint = () => $$('.num', nums)[prox - 1];
      st.append(fl, nums);
    } },
  { id: 'ajude', t: 'Ajude a flor', ic: ['o', 'abraco'], flor: 'medo', rounds: 3, b: ['EI03EO01', 'EI03EO04'],
    tip: 'Converse sobre o que a criança faz quando sente isso. Lembre que pedir ajuda a um adulto de confiança é sempre uma boa ideia.',
    round(i, d, st) {
      const R = [
        { em: 'raiva', o: 'torre', p: 'A Brasa ficou com raiva porque a torre caiu. O que ajuda a Brasa?', op: [opObj('respirar', 'Respirar fundo', true, 'Isso! Respirar fundo ajuda a raiva a passar.'), opObj('chutar', 'Chutar tudo', false, 'Chutar pode machucar. O que mais pode ajudar?')] },
        { em: 'medo', o: 'escuro', p: 'A Violeta está com medo do escuro. O que ajuda a Violeta?', op: [opObj('luz', 'Acender a luz e chamar um adulto', true, 'Isso! Com a luz e alguém por perto, o medo diminui.'), opObj('sozinho', 'Ficar sozinha', false, 'Sozinha o medo fica maior. O que mais pode ajudar?')] },
        { em: 'tristeza', o: 'balao', p: 'A Gotinha está triste porque o balão voou. O que ajuda a Gotinha?', op: [opObj('abraco', 'Um abraço e uma conversa', true, 'Isso! Um abraço e uma conversa ajudam a tristeza.'), opObj('gritar', 'Gritar com ela', false, 'Gritar deixa ela mais triste. O que mais pode ajudar?')] },
      ];
      const seq = d.seq || (d.seq = shuffle(R)), r = seq[i];
      escolha(st, { p: r.p, ler: r.op.map(o => o.leg), cena: cena(r.em, r.em, r.o), op: shuffle(r.op), depois: () => { const c = $('.cena .cflor', st); c.innerHTML = flor(r.em, 'calma'); pula(c); } });
    } },

  { id: 'empilhar', t: 'A torre da paciência', ic: ['l', 'torre'], flor: 'raiva', rounds: 1, b: ['EI03EO04', 'EI03CG05'],
    tip: 'A torre cai de propósito na primeira vez. Converse: “Quando a gente tenta e não consegue, sente frustração. É uma mistura de raiva e tristeza.” Mostre que respirar e tentar de novo ajuda.',
    round(i, d, st) {
      const N = NV() === 1 ? 3 : 5, cores = ['#4FB3E8', '#3FA535', '#F7A823', '#E5484D', '#8752C8'];
      let tent = 0, postos = 0;
      api.prompt(`Vamos montar uma torre com ${NUM[N]} blocos? Toque nos blocos, um de cada vez.`);
      const area = el('div', { class: 'torre-area' }), torre = el('div', { class: 'torre-pilha' }), bandeja = el('div', { class: 'torre-bandeja' });
      const fl = el('div', { class: 'cflor', html: flor('margarida', 'alegria') });
      const acoes = el('div', { class: 'hero-act' });
      function monta() {
        torre.innerHTML = ''; torre.className = 'torre-pilha'; bandeja.innerHTML = ''; acoes.innerHTML = ''; postos = 0;
        for (let k = 0; k < N; k++) {
          const b = el('button', { class: 'bloco', type: 'button', 'aria-label': 'bloco', style: `--bc:${cores[k]};--w:${100 - k * 8}px` });
          b.onclick = () => {
            b.disabled = true; b.classList.add('usado'); postos++; nota(330 + postos * 70, 0, .15, 'triangle', .12);
            torre.prepend(el('div', { class: 'bpeca', style: `--bc:${cores[k]};--w:${100 - k * 8}px` }));
            if (postos === N) {
              if (tent === 0) setTimeout(cai, 500);
              else { fl.innerHTML = flor('margarida', 'alegria'); confete(30); api.win('Você tentou de novo e conseguiu! Isso se chama paciência.', torre); }
            }
          };
          bandeja.append(b);
        }
        cur.hint = () => $('.bloco:not([disabled])', bandeja);
      }
      function cai() {
        tent++; torre.classList.add('cai'); sfx.no(); fl.innerHTML = flor('margarida', 'raiva'); balanca(fl);
        api.prompt('Ah, não! A torre caiu. Quando a gente tenta e não consegue, sente frustração. Tudo bem sentir isso. Vamos respirar fundo?');
        const r = el('button', { class: 'btn grande', type: 'button' }, 'Respirar fundo');
        r.onclick = () => {
          r.disabled = true; speak('Puxe o ar... e solte devagar.'); fl.classList.add('respirando');
          setTimeout(() => {
            fl.classList.remove('respirando'); fl.innerHTML = flor('margarida', 'calma'); acoes.innerHTML = '';
            const t = el('button', { class: 'btn go grande', type: 'button' }, 'Tentar de novo');
            t.onclick = () => { monta(); api.prompt('Agora com calma! Toque nos blocos de novo.'); };
            acoes.append(t); cur.hint = () => t; api.fb('Muito bem! Agora vamos tentar de novo?', 'ok');
          }, 3600);
        };
        acoes.innerHTML = ''; acoes.append(r); cur.hint = () => r;
      }
      area.append(fl, el('div', { class: 'torre-base' }, torre));
      st.append(area, bandeja, acoes); monta();
    } },
  { id: 'tentar', t: 'Tentar de novo', ic: ['o', 'joia'], flor: 'calma', rounds: 3, b: ['EI03EO04', 'EI03EO02'],
    tip: 'Elogie o esforço, não só o resultado: “Você tentou bastante!”. Conte uma vez em que você também ficou frustrado e o que fez.',
    round(i, d, st) {
      const R = [
        { o: 'lapis', p: 'O desenho não ficou do jeito que a Margarida queria. Ela ficou frustrada. O que ela pode fazer?', op: [opObj('lapis', 'Respirar e desenhar de novo', true, 'Isso! Respirar e tentar de novo, com calma.'), opObj('jogar', 'Rasgar e jogar fora', false, 'Assim ela fica sem desenho. O que mais pode fazer?')] },
        { o: 'medalha', p: 'A Margarida perdeu no jogo e ficou frustrada. O que ela pode fazer?', op: [opObj('joia', 'Dar parabéns e jogar de novo', true, 'Isso! Perder faz parte do jogo.'), opObj('chutar', 'Chutar o jogo', false, 'Chutar estraga a brincadeira. O que mais pode fazer?')] },
        { o: 'torre', p: 'A torre caiu de novo e de novo. A Margarida está frustrada. O que ela pode fazer?', op: [opObj('adulto', 'Pedir ajuda', true, 'Isso! Pedir ajuda é coisa de quem é esperto.'), opObj('gritar', 'Gritar e desistir', false, 'Gritar não monta a torre. O que mais pode fazer?')] },
      ];
      const seq = d.seq || (d.seq = shuffle(R)), r = seq[i];
      escolha(st, { p: r.p, ler: r.op.map(o => o.leg), cena: cena('margarida', 'raiva', r.o), op: shuffle(r.op), depois: () => cenaMuda(st, 'alegria') });
    } },
  ] },

/* ---------------- 4 ---------------- */
{ id: 't4', n: 4, t: 'Amigos do Jardim', sub: 'Cuidar dos amigos', cor: '#F28AB2', ini: 'Ponte', fim: 'Piquenique dos amigos', iconeFim: 'alegria',
  txt: 'Perceber como o amigo se sente, ajudar, dividir e usar as palavras mágicas: por favor, obrigado, desculpa e com licença.',
  sala: ['Amigo secreto do carinho: cada criança faz um desenho para um colega.', 'Palavras mágicas: combinem um gesto para cada palavra e usem no dia a dia.', 'Piquenique da partilha: cada um traz uma fruta e todos dividem.'],
  jogos: [
  { id: 'amigo', t: 'Como o amigo se sente?', ic: ['o', 'medalha'], flor: 'margarida', rounds: 4, b: ['EI03EO01', 'EI03EO04'],
    tip: 'Pergunte: “Como você sabe que ela está assim?”. Olhar o rosto do outro é o começo da empatia.',
    round(i, d, st) {
      const seq = d.seq || (d.seq = shuffle(['medalha', 'machucado', 'aranha', 'puxar'])), k = seq[i];
      rodadaSituacao(st, k, sample(BASICAS.filter(e => e !== SIT[k].em), NV() === 1 ? 1 : 2).concat(SIT[k].em), 'Como a amiga Margarida se sente?');
    } },
  { id: 'fazer', t: 'O que posso fazer?', ic: ['o', 'abraco'], flor: 'tristeza', rounds: 4, b: ['EI03EO01', 'EI03EO03'],
    tip: 'Depois do jogo, combinem um jeito de ajudar um amigo de verdade nesta semana.',
    round(i, d, st) {
      const R = [
        { em: 'tristeza', o: 'machucado', p: 'A Margarida caiu e está chorando. O que você pode fazer?', op: [opObj('adulto', 'Chamar um adulto para ajudar', true, 'Isso! Chamar um adulto é cuidar do amigo.'), opObj('rir', 'Dar risada dela', false, 'Rir deixa a amiga mais triste. O que mais você pode fazer?')] },
        { em: 'tristeza', o: 'sozinho', p: 'A Margarida está sozinha no recreio. O que você pode fazer?', op: [opObj('bola', 'Chamar para brincar', true, 'Isso! Agora vocês brincam juntos.'), opObj('empurrar', 'Empurrar ela', false, 'Empurrar machuca. O que mais você pode fazer?')] },
        { em: 'tristeza', o: 'sorvete', p: 'O sorvete da Margarida caiu. O que você pode fazer?', op: [opObj('dividir', 'Dividir o meu lanche', true, 'Que gentil! Dividir deixa o amigo feliz.'), opObj('rir', 'Dar risada dela', false, 'Rir deixa a amiga mais triste. O que mais você pode fazer?')] },
        { em: 'medo', o: 'trovao', p: 'A Margarida está com medo do trovão. O que você pode fazer?', op: [opObj('abraco', 'Ficar pertinho e dar a mão', true, 'Isso! Juntinho o medo fica menor.'), opObj('gritar', 'Gritar: buuu!', false, 'Assim ela fica com mais medo. O que mais você pode fazer?')] },
      ];
      const seq = d.seq || (d.seq = shuffle(R)), r = seq[i];
      escolha(st, { p: r.p, ler: r.op.map(o => o.leg), cena: cena('margarida', r.em, r.o), op: shuffle(r.op), depois: () => cenaMuda(st, 'alegria') });
    } },
  { id: 'magicas', t: 'As palavras mágicas', ic: ['o', 'coracao'], flor: 'surpresa', rounds: 4, b: ['EI03EO04', 'EI03EF01'],
    tip: 'Repita a palavra mágica junto com a criança. Em casa, elogie quando ela usar as palavras sem ninguém pedir.',
    round(i, d, st) {
      const W = { favor: ['Por favor', 'coracao'], obrigado: ['Obrigado', 'presente'], desculpa: ['Desculpa', 'desculpa'], licenca: ['Com licença', 'fila'] };
      const R = [
        { k: 'favor', o: 'lapis', p: 'Você quer o lápis da amiga emprestado. O que você diz?' },
        { k: 'obrigado', o: 'presente', p: 'A amiga te deu um presente. O que você diz?' },
        { k: 'desculpa', o: 'torre', p: 'Você derrubou a torre da amiga sem querer. O que você diz?' },
        { k: 'licenca', o: 'fila', p: 'Você precisa passar e os amigos estão no caminho. O que você diz?' },
      ];
      const seq = d.seq || (d.seq = shuffle(R)), r = seq[i];
      const ops = shuffle([r.k, ...sample(Object.keys(W).filter(x => x !== r.k), NV() === 1 ? 1 : 2)]);
      escolha(st, { p: r.p, ler: ops.map(k => W[k][0]), cena: cena('margarida', 'neutro', r.o),
        op: ops.map(k => ({ html: obj(W[k][1], ''), label: W[k][0], leg: W[k][0], ok: k === r.k, cls: 'palavra', diz: k === r.k ? `Isso! ${W[k][0]}! É uma palavra mágica.` : `${W[k][0]} é mágica também, mas não serve aqui. Tente outra!` })),
        depois: () => cenaMuda(st, 'alegria') });
    } },
  { id: 'dividir', t: 'Dividir os morangos', ic: ['o', 'morango'], flor: 'alegria', rounds: 2, b: ['EI03EO03', 'EI03ET07'],
    tip: 'Contem juntos quantos morangos cada flor ganhou. Dividir em partes iguais é justo e deixa todos felizes.',
    round(i, d, st) {
      const tot = i === 0 ? 4 : 6, A = ['margarida', 'surpresa'];
      api.prompt(`Vamos dividir os ${NUM[tot]} morangos entre as duas amigas? Cada uma tem que ganhar a mesma quantidade. Toque num morango e depois num prato.`);
      let sel = null; const qtd = [0, 0];
      const cesta = el('div', { class: 'cesta-m' }), pratos = el('div', { class: 'pratos' });
      const prs = A.map((q, j) => {
        const p = el('button', { class: 'prato', type: 'button', 'aria-label': 'prato da ' + EMO[q].flor }, el('div', { class: 'cflor', html: flor(q, 'neutro', { haste: false }) }), el('div', { class: 'pdentro' }), el('b', { class: 'pqt' }, '0'));
        p.onclick = () => poe(j); pratos.append(p); return p;
      });
      function confere() {
        $$('.pqt', pratos).forEach((b, j) => b.textContent = qtd[j]);
        if (qtd[0] + qtd[1] < tot) return;
        if (qtd[0] === qtd[1]) { prs.forEach((p, j) => { $('.cflor', p).innerHTML = flor(A[j], 'alegria', { haste: false }); coracoes(p, 3); }); api.win(`Cada amiga ganhou ${NUM[qtd[0]]} morangos. Ficou justo!`, pratos); }
        else { const mais = qtd[0] > qtd[1] ? 0 : 1; $('.cflor', prs[1 - mais]).innerHTML = flor(A[1 - mais], 'tristeza', { haste: false }); api.miss(prs[mais], `A ${EMO[A[mais]].flor} ficou com mais. Toque num morango do prato dela para tirar.`); }
      }
      function poe(j) {
        if (!sel) { sfx.tap(); return; }
        const m = sel; sel = null; m.classList.remove('sel'); qtd[j]++; sfx.pop();
        const mini = el('button', { class: 'mmini', type: 'button', 'aria-label': 'tirar morango', html: obj('morango', '') });
        mini.onclick = e => { e.stopPropagation(); mini.remove(); qtd[j]--; m.hidden = false; $('.cflor', prs[j]).innerHTML = flor(A[j], 'neutro', { haste: false }); $('.cflor', prs[1 - j]).innerHTML = flor(A[1 - j], 'neutro', { haste: false }); $$('.pqt', pratos).forEach((b, k) => b.textContent = qtd[k]); };
        $('.pdentro', prs[j]).append(mini); m.hidden = true; confere();
      }
      for (let k = 0; k < tot; k++) {
        const m = el('button', { class: 'morango', type: 'button', 'aria-label': 'morango', html: obj('morango', '') });
        m.onclick = () => { if (sel) sel.classList.remove('sel'); sel = m; m.classList.add('sel'); sfx.tap(); };
        arrastavel(m, () => { if (sel) sel.classList.remove('sel'); sel = m; m.classList.add('sel'); return true; }, (x, y) => { const j = prs.findIndex(p => { const r = p.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; }); if (j >= 0) poe(j); });
        cesta.append(m);
      }
      cur.hint = () => sel ? prs[qtd[0] <= qtd[1] ? 0 : 1] : $('.morango:not([hidden])', cesta);
      st.append(cesta, pratos);
    } },
  { id: 'abracos', t: 'Chuva de abraços', ic: ['o', 'coracao'], flor: 'tristeza', rounds: 1, b: ['EI03EO01', 'EI03EO03'],
    tip: 'Pergunte para a criança se ela gosta de abraço. Lembre: só abraçamos quando o amigo quer. Também dá para dar um sorriso ou um “tchauzinho”.',
    round(i, d, st) {
      const fl = shuffle(['tristeza', 'medo', 'raiva', 'tristeza', 'medo']), cor = ['tristeza', 'medo', 'raiva', 'margarida', 'surpresa'];
      explorar(st, fl.map((em, k) => ({ html: flor(cor[k], em), label: 'flor ' + EMO[em].adj, cls: 'alto', cor: '#fff', espera: 1200,
        toque: b => { if (b.classList.contains('visto')) { speak('Essa já está feliz!'); return; } b.innerHTML = flor(cor[k], 'alegria'); coracoes(b, 5); speak(['Obrigada!', 'Que abraço gostoso!', 'Agora estou melhor!', 'Você é um bom amigo!', 'Fiquei feliz!'][k]); } })),
      { p: 'Algumas flores não estão bem. Toque em cada uma para dar um abraço!', fim: 'Todas as flores ficaram felizes com o seu carinho!' });
    } },
  { id: 'precisa', t: 'Quem precisa de ajuda?', ic: ['f', 'margarida'], flor: 'margarida', rounds: 3, b: ['EI03EO01'],
    tip: 'Na escola ou no parque, brinque de ser “detetive do carinho”: observar quem está triste ou sozinho e chamar para brincar.',
    round(i, d, st) {
      const seq = d.seq || (d.seq = shuffle(['tristeza', 'medo', 'raiva'])), T = seq[i];
      const quem = shuffle(['alegria', 'margarida', 'surpresa', 'calma']), pos = Math.floor(Math.random() * 4);
      escolha(st, { p: `Uma amiga está ${EMO[T].adj} e precisa de ajuda. Quem é?`,
        op: quem.map((q, k) => ({ html: flor(q, k === pos ? T : (q === 'calma' ? 'calma' : 'alegria')), label: EMO[q].flor, cls: 'alto', ok: k === pos, cor: '#fff',
          diz: k === pos ? `Isso! A ${EMO[q].flor} está ${EMO[T].adj}. Vamos perguntar o que aconteceu?` : 'Essa amiga está bem. Procure quem está precisando de ajuda.' })),
        depois: () => { const c = $('.card.ok', st); setTimeout(() => { c.innerHTML = flor(quem[pos], 'alegria'); coracoes(c, 4); }, 1800); } });
    } },
  ] },

/* ---------------- 5 ---------------- */
{ id: 't5', n: 5, t: 'Resolvendo com Respeito', sub: 'Conflitos e combinados', cor: '#8752C8', ini: 'Balanço', fim: 'Festa no jardim', iconeFim: 'surpresa',
  txt: 'Resolver brigas com respeito: parar, pensar e conversar, esperar a vez, brincar junto e pedir desculpas.',
  sala: ['Semáforo da calma na parede: vermelho para parar, amarelo para pensar e verde para conversar.', 'Teatrinho: duas crianças querem o mesmo brinquedo. A turma inventa soluções.', 'Roda dos combinados: a turma escolhe três combinados para o recreio.'],
  jogos: [
  { id: 'semaforo', t: 'O semáforo da calma', ic: ['o', 'luz'], flor: 'raiva', rounds: 2, b: ['EI03EO07', 'EI03EO04'],
    tip: 'Ensine os três passos com gestos: mão para frente (pare), dedo na cabeça (pense), mão aberta (converse). Use na próxima briga de verdade.',
    round(i, d, st) {
      api.prompt(i === 0 ? 'Quando a raiva chega, a gente usa o semáforo da calma. Toque nas luzes em ordem: vermelho, amarelo e verde.' : 'A Brasa brigou com a amiga e ficou com raiva. Vamos usar o semáforo de novo? Vermelho, amarelo e verde!');
      const L = [['vermelho', '#E5484D', 'Vermelho: pare e respire.'], ['amarelo', '#FFD43B', 'Amarelo: pense. O que posso fazer?'], ['verde', '#3FA535', 'Verde: converse com calma.']];
      let prox = 0;
      const sem = el('div', { class: 'semaforo' }), leg = el('div', { class: 'sem-leg' });
      const fl = el('div', { class: 'cflor', html: flor('raiva', 'raiva') });
      L.forEach(([n, c, t], k) => {
        const b = el('button', { class: 'luz', type: 'button', 'aria-label': n, style: `--lc:${c}` });
        b.onclick = () => {
          if (prox >= 3 || b.classList.contains('acesa')) return;
          if (k !== prox) { api.miss(b, `Primeiro o ${L[prox][0]}.`); return; }
          b.classList.add('acesa'); prox++; sfx.ok(); speak(t); leg.append(el('p', { style: `--lc:${c}` }, t));
          fl.innerHTML = flor('raiva', ['raiva', 'neutro', 'calma'][k]);
          if (prox === 3) setTimeout(() => api.win('Parar, pensar e conversar. Assim a briga se resolve!', sem), 1800);
        };
        sem.append(b);
      });
      cur.hint = () => $$('.luz', sem)[prox];
      st.append(el('div', { class: 'sem-box' }, el('div', { class: 'sem-poste' }, sem), fl, leg));
    } },
  { id: 'resolver', t: 'Vamos resolver?', ic: ['o', 'balanco'], flor: 'calma', rounds: 4, b: ['EI03EO07', 'EI03EO03'],
    tip: 'Pergunte: “O que mais daria para fazer?”. Muitas vezes há mais de uma boa solução. A briga se resolve sem machucar ninguém.',
    round(i, d, st) {
      const R = [
        { o: 'balanco', p: 'A Margarida e a Rosinha querem o mesmo balanço. O que elas podem fazer?', op: [opObj('esperar', 'Esperar a vez', true, 'Isso! Uma de cada vez, e as duas brincam.'), opObj('empurrar', 'Empurrar a amiga', false, 'Empurrar machuca. Qual é o jeito justo?')] },
        { o: 'bola', p: 'Duas amigas querem a mesma bola. O que elas podem fazer?', op: [opObj('bola', 'Brincar juntas', true, 'Isso! Juntas é mais divertido.'), opObj('puxar', 'Puxar a bola', false, 'Puxando, alguém sai triste. Qual é o jeito justo?')] },
        { o: 'castelo', p: 'Uma amiga derrubou seu castelo sem querer e pediu desculpas. O que você faz?', op: [opObj('conversar', 'Desculpar e construir juntos', true, 'Isso! Foi sem querer, e juntos fica ainda mais bonito.'), opObj('chutar', 'Chutar o castelo dela', false, 'Assim a briga fica maior. O que mais você pode fazer?')] },
        { o: 'fila', p: 'Alguém passou na sua frente na fila. O que você faz?', op: [opObj('adulto', 'Falar com calma ou chamar um adulto', true, 'Isso! Falar com calma resolve.'), opObj('gritar', 'Gritar bem alto', false, 'Gritar assusta todo mundo. O que mais você pode fazer?')] },
      ];
      const seq = d.seq || (d.seq = shuffle(R)), r = seq[i];
      escolha(st, { p: r.p, ler: r.op.map(o => o.leg), cena: () => el('div', { class: 'cena' }, el('div', { class: 'cflor', html: flor('margarida', 'neutro') }), el('div', { class: 'cobj', html: obj(r.o) }), el('div', { class: 'cflor', html: flor('surpresa', 'neutro') })),
        op: shuffle(r.op), depois: () => $$('.cena .cflor', st).forEach((c, k) => { c.innerHTML = flor(k ? 'surpresa' : 'margarida', 'alegria'); pula(c); }) });
    } },
  { id: 'joia', t: 'Legal ou não legal?', ic: ['o', 'joia'], flor: 'alegria', rounds: 2, b: ['EI03EO07', 'EI03ET05'],
    tip: 'Para cada atitude, pergunte: “Como o amigo se sentiria?”. Assim a criança liga a atitude ao sentimento do outro.',
    round(i, d, st) {
      const bom = i === 0 ? ['dividir', 'esperar'] : ['conversar', 'desculpa'], ruim = i === 0 ? ['empurrar', 'gritar'] : ['puxar', 'chutar'];
      const lbl = { dividir: 'dividir', esperar: 'esperar a vez', conversar: 'conversar', desculpa: 'pedir desculpas', empurrar: 'empurrar', gritar: 'gritar com o amigo', puxar: 'puxar o brinquedo', chutar: 'chutar' };
      separar(st, [{ k: 'sim', label: 'Legal', html: obj('joia', ''), cor: '#3FA535' }, { k: 'nao', label: 'Não legal', html: obj('naojoia', ''), cor: '#E5484D' }],
        shuffle([...bom.map(k => ({ k: 'sim', html: obj(k, ''), label: lbl[k], leg: Cap(lbl[k]) })), ...ruim.map(k => ({ k: 'nao', html: obj(k, ''), label: lbl[k], leg: Cap(lbl[k]), errado: 'Hum, como o amigo se sentiria? Tente o outro cesto.' }))]),
        { p: 'Essas atitudes são legais ou não legais com os amigos? Leve cada uma para o cesto certo.', fim: 'Muito bem! Você sabe ser um ótimo amigo.' });
    } },
  { id: 'historia', t: 'A história do desculpa', ic: ['o', 'desculpa'], flor: 'surpresa', rounds: 2, b: ['EI03EO07', 'EI03EF04'],
    tip: 'Peça para a criança contar a história com as próprias palavras, olhando os desenhos na ordem. Pergunte como cada flor se sentiu.',
    round(i, d, st) {
      const H = [
        [{ o: 'empurrar', q: ['raiva', 'margarida'], e: ['raiva', 'surpresa'], t: 'A Brasa empurrou a Margarida.' }, { o: 'machucado', q: ['margarida'], e: ['tristeza'], t: 'A Margarida ficou triste.' }, { o: 'desculpa', q: ['raiva', 'margarida'], e: ['calma', 'alegria'], t: 'A Brasa pediu desculpas. Amigas de novo!' }],
        [{ o: 'puxar', q: ['alegria', 'tristeza'], e: ['raiva', 'raiva'], t: 'A Sol e a Gotinha brigaram pela bola.' }, { o: 'conversar', q: ['alegria', 'tristeza'], e: ['calma', 'calma'], t: 'Elas pararam e conversaram.' }, { o: 'bola', q: ['alegria', 'tristeza'], e: ['alegria', 'alegria'], t: 'E brincaram juntas!' }],
      ][i];
      api.prompt('Coloque a história na ordem! Toque no que aconteceu primeiro, depois no segundo e no terceiro.');
      let prox = 0;
      const slots = el('div', { class: 'slots' }, ...[1, 2, 3].map(n => el('div', { class: 'slot' }, el('b', {}, String(n)))));
      const quad = q => el('div', { class: 'quadro' }, el('div', { class: 'qcena' }, ...q.q.map((f, k) => el('div', { class: 'qflor', html: flor(f, q.e[k], { haste: false }) })), el('div', { class: 'qobj', html: obj(q.o, '') })), el('p', {}, q.t));
      const mesa = el('div', { class: 'opcoes historia' });
      shuffle(H.map((q, k) => ({ q, k }))).forEach(({ q, k }) => {
        const b = el('button', { class: 'card hist', type: 'button', 'aria-label': q.t }, quad(q));
        b.onclick = () => {
          if (k !== prox) { speak(q.t); api.miss(b, prox === 0 ? 'Isso aconteceu depois. O que aconteceu primeiro?' : 'Hum, ainda não. O que aconteceu antes?'); return; }
          sfx.ok(); speak(q.t); $$('.slot', slots)[prox].append(quad(q)); $$('.slot', slots)[prox].classList.add('cheio'); b.remove(); prox++;
          if (prox === 3) setTimeout(() => api.win('A história ficou na ordem! Pedir desculpas e conversar deixa todo mundo bem.', slots), 1600);
        };
        mesa.append(b);
      });
      cur.hint = () => $$('.card.hist', mesa).find(b => b.getAttribute('aria-label') === H[prox].t);
      st.append(slots, mesa);
    } },
  { id: 'roda', t: 'A roda das soluções', ic: ['o', 'conversar'], flor: 'calma', rounds: 1, b: ['EI03EO07', 'EI03EO03'],
    tip: 'Monte uma roda de papel com estas soluções e use na sala ou em casa quando surgir uma briga.',
    round(i, d, st) {
      const SOL = [['esperar', 'Esperar a vez', '#F7A823', 'Esperar a vez: primeiro um, depois o outro.'], ['bola', 'Brincar juntos', '#3FA535', 'Brincar juntos: dividir a brincadeira.'], ['conversar', 'Conversar', '#4FB3E8', 'Conversar: contar como se sente, com calma.'], ['desculpa', 'Pedir desculpas', '#F28AB2', 'Pedir desculpas quando a gente erra.'], ['adulto', 'Chamar um adulto', '#8752C8', 'Chamar um adulto quando não der para resolver sozinho.']];
      api.prompt('Gire a roda e descubra jeitos de resolver uma briga. Gire até ver todos!');
      const n = SOL.length, ang = 360 / n; let rot = 0, vistos = new Set(), conta = estrelinhas(n, 0), girando = false;
      let fat = '';
      SOL.forEach(([o, t, c], k) => {
        const a0 = (k * ang - 90 - ang / 2) * Math.PI / 180, a1 = ((k + 1) * ang - 90 - ang / 2) * Math.PI / 180;
        fat += `<path d="M0 0L${(Math.cos(a0) * 140).toFixed(1)} ${(Math.sin(a0) * 140).toFixed(1)}A140 140 0 0 1 ${(Math.cos(a1) * 140).toFixed(1)} ${(Math.sin(a1) * 140).toFixed(1)}z" fill="${c}" stroke="${INK}" stroke-width="3"/>`;
        fat += `<g transform="rotate(${k * ang}) translate(0 -92) rotate(${-k * ang}) translate(-26 -26) scale(.52)">${OBJ[o]}</g>`;
      });
      const roda = el('div', { class: 'roda' }, el('div', { class: 'rgira', html: `<svg viewBox="-150 -150 300 300" role="img" aria-label="roda das soluções">${fat}<circle r="22" fill="#fff" stroke="${INK}" stroke-width="3"/></svg>` }), el('div', { class: 'rseta', html: `<svg viewBox="0 0 40 40"><path d="M20 38L6 6h28z" fill="#1B2A5E"/></svg>` }));
      const res = el('p', { class: 'resp-txt' }, ' ');
      const b = el('button', { class: 'btn grande', type: 'button' }, 'Girar a roda');
      b.onclick = () => {
        if (girando) return; girando = true; b.disabled = true; sfx.whoosh(); calar();
        const falta = SOL.map((_, k) => k).filter(k => !vistos.has(k)), alvo = (falta.length && Math.random() < .7) ? falta[Math.floor(Math.random() * falta.length)] : Math.floor(Math.random() * n);
        const atual = ((rot % 360) + 360) % 360, desejado = (360 - alvo * ang) % 360;
        rot += 360 * 3 + ((desejado - atual + 360) % 360);
        $('.rgira', roda).style.transform = `rotate(${rot}deg)`;
        setTimeout(() => {
          girando = false; b.disabled = false; sfx.sino(); const s = SOL[alvo]; res.textContent = s[3]; speak(s[3]);
          if (!vistos.has(alvo)) { vistos.add(alvo); const c2 = estrelinhas(n, vistos.size); conta.replaceWith(c2); conta = c2; }
          if (vistos.size === n) { b.hidden = true; setTimeout(() => api.win('Você descobriu todos os jeitos de resolver uma briga!', roda), 2600); }
        }, calmo ? 300 : 2600);
      };
      cur.hint = () => b;
      st.append(conta, roda, res, b);
    } },
  { id: 'festa', t: 'Festa no jardim', ic: ['o', 'festa'], flor: 'alegria', rounds: 1, b: ['EI03EO04', 'EI03CG01'],
    tip: 'Para fechar, peça para a criança contar o que aprendeu com cada flor. Comemore o caminho que ela fez!',
    round(i, d, st) {
      const fala = { alegria: 'Eu sou a Sol! Quando estou alegre, eu sorrio e conto para os amigos.', tristeza: 'Eu sou a Gotinha! Quando estou triste, um abraço me ajuda.', raiva: 'Eu sou a Brasa! Quando sinto raiva, eu paro e respiro.', medo: 'Eu sou a Violeta! Quando tenho medo, eu chamo um adulto.', surpresa: 'Eu sou a Rosinha! Eu adoro surpresas boas.', calma: 'Eu sou a Brisa! Calma, a gente resolve tudo conversando.' };
      explorar(st, EMOS.map(em => ({ html: flor(em, em === 'raiva' || em === 'tristeza' || em === 'medo' ? 'alegria' : em), label: EMO[em].flor, leg: EMO[em].flor, cls: 'alto danca-on', cor: COR_EMO(em), espera: 3200,
        toque: b => { b.classList.add('danca'); speak(fala[em]); MELODIA.alegria(); } })),
      { p: 'É festa no jardim! Toque em cada flor para ela dançar e contar o que aprendeu.', fim: `Que festa linda! Você aprendeu muito sobre as emoções, ${nm()}!` });
      setTimeout(() => confete(30), 400);
    } },
  ] },
];

/* ================= as 10 atrações do Jardim (cada uma com Pré I e Pré II) ================= */
const JOGOS = Object.fromEntries(TRILHAS.flatMap(t => t.jogos).map(g => [g.id, g]));
const ATRACOES = [
  { id: 'arco', t: 'Arco das Flores', l: 'arco', cor: '#F28AB2', fig: 'alegria', foco: 'Conhecer as emoções',
    txt: 'Conhecer as seis flores do jardim e o nome de cada emoção.',
    p1: [['flores', 1]], p2: [['flores', 1], ['onde', 2]] },
  { id: 'lago', t: 'Lago dos Espelhos', l: 'lago', cor: '#4FB3E8', fig: 'surpresa', foco: 'Reconhecer as carinhas',
    txt: 'Olhar os olhos, a boca e as sobrancelhas para descobrir a emoção.',
    p1: [['onde', 3], ['memoria', 1]], p2: [['diferente', 3], ['memoria', 1]] },
  { id: 'casinha', t: 'Casinha das Caretas', l: 'casinha', cor: '#F7A823', fig: 'raiva', foco: 'Expressar com o rosto e o corpo',
    txt: 'Montar carinhas e fazer caretas no espelho, usando o rosto e o corpo.',
    p1: [['montar', 2], ['espelho', 2]], p2: [['montar', 4], ['espelho', 3]] },
  { id: 'ponte', t: 'Ponte dos Sentimentos', l: 'ponte', cor: '#8752C8', fig: 'medo', foco: 'Emoções no dia a dia',
    txt: 'Descobrir o que a gente sente em cada situação.',
    p1: [['sente', 3], ['hoje', 1]], p2: [['sente', 4], ['tamanho', 2]] },
  { id: 'borboletas', t: 'Dança das Borboletas', l: 'borboletas', cor: '#A576E0', fig: 'alegria', foco: 'Música e cores das emoções',
    txt: 'Ouvir a música de cada emoção e pintar a flor do coração.',
    p1: [['musica', 2], ['pintar', 1]], p2: [['musica', 4], ['separa', 1], ['pintar', 1]] },
  { id: 'banco', t: 'Banco da Calma do Bento', l: 'banco', cor: '#2BB3A3', fig: 'calma', foco: 'Autorregulação',
    txt: 'Respirar, esperar o brilho descer e contar até cinco para se acalmar.',
    p1: [['respira', 1], ['garrafa', 1]], p2: [['balao', 1], ['contar', 2], ['cantinho', 1]] },
  { id: 'torre', t: 'Torre da Paciência', l: 'torre', cor: '#E5484D', fig: 'calma', foco: 'Lidar com a frustração',
    txt: 'Quando a torre cai, a gente sente frustração. Respirar e tentar de novo ajuda.',
    p1: [['empilhar', 1], ['ajude', 1]], p2: [['empilhar', 1], ['tentar', 3]] },
  { id: 'arbustos', t: 'Arbustos da Amizade', l: 'arbustos', cor: '#3FA535', fig: 'tristeza', foco: 'Empatia',
    txt: 'Perceber como o amigo se sente e escolher um jeito de ajudar.',
    p1: [['abracos', 1], ['amigo', 2]], p2: [['amigo', 2], ['fazer', 3], ['precisa', 2]] },
  { id: 'pedras', t: 'Caminho dos Combinados', l: 'pedras', cor: '#16A3B0', fig: 'calma', foco: 'Conflitos e respeito',
    txt: 'Parar, pensar e conversar. Esperar a vez, dividir e usar as palavras mágicas.',
    p1: [['semaforo', 1], ['magicas', 2], ['dividir', 1]], p2: [['semaforo', 2], ['resolver', 3], ['joia', 1], ['dividir', 1]] },
  { id: 'arvore', t: 'Árvore Coração', l: 'arvore', cor: '#EE4F7B', fig: 'surpresa', foco: 'Desafio final',
    txt: 'O desafio final: contar a história, girar a roda das soluções e fazer a festa no jardim.',
    p1: [['memoria', 1], ['festa', 1]], p2: [['historia', 2], ['roda', 1], ['festa', 1]] },
];
