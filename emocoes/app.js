/* O Jardim das Emoções: motor das brincadeiras (voz, sons, estrelas, rodadas). */
'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'html') n.innerHTML = v; else if (k === 'text') n.textContent = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v === true ? '' : v);
  }
  kids.flat().forEach(c => c != null && n.append(c.nodeType ? c : document.createTextNode(c)));
  return n;
}
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);
const Cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
/* Base comum dos mundos (/comum/mundo.js): estrelas, figurinhas, Pré I/II, menos movimento e som.
   Se ela ainda não estiver no site, o jardim funciona sozinho com o que guarda aqui. */
const MB = () => window.Mundo || null;
const calmo = MB() ? MB().calmo() : matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- guardar no aparelho ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem('jde:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('jde:' + k, JSON.stringify(v)); } catch (e) {} },
};
// o nome é o mesmo do Brincando com as Letras e dos outros mundos (bcl:nome), para a criança não digitar de novo
function lerBcl(k, d) { try { const v = localStorage.getItem('bcl:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
function gravarBcl(k, v) { try { localStorage.setItem('bcl:' + k, JSON.stringify(v)); } catch (e) {} }
const S = { nome: lerBcl('nome', '') || '', som: MB() ? MB().som() : lerBcl('som', true) !== false, vel: lerBcl('vel', 0.95) || 0.95, prog: store.get('prog', {}),
  nivel: MB() ? (MB().pre2() ? 2 : 1) : store.get('nivel', 1) };
function mudaNivel(n) { S.nivel = n; store.set('nivel', n); if (MB()) MB().ajustar({ nivel: n === 2 ? 'pre2' : 'pre1' }); }
function mudaSom(v) { S.som = v; if (MB()) MB().ajustar({ som: v }); else gravarBcl('som', v); }
const nm = () => S.nome ? Cap(S.nome.toLowerCase()) : 'amiguinho';
function salvar() { store.set('prog', S.prog); }
// progresso: S.prog[atração][nível] = 1
function feito(aid, nv) { return !!(S.prog[aid] && S.prog[aid][nv]); }
function totalEstrelas() { return Object.values(S.prog).reduce((n, t) => n + Object.keys(t).length, 0); }

/* ---------- voz ---------- */
const TTS = { ok: 'speechSynthesis' in window, voice: null };
function escolherVoz() {
  if (!TTS.ok) return;
  const vs = speechSynthesis.getVoices().filter(v => /^pt(-|_)BR/i.test(v.lang));
  const pref = [/Francisca/i, /Luciana/i, /Google/i, /Thalita/i, /Maria/i];
  TTS.voice = pref.map(r => vs.find(v => r.test(v.name))).find(Boolean) || vs[0] || null;
}
if (TTS.ok) { escolherVoz(); speechSynthesis.onvoiceschanged = escolherVoz; }
function speak(text, queue) {
  if (!TTS.ok || !S.som || !text) return;
  try {
    if (!queue) speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/[{}]/g, ''));
    u.lang = 'pt-BR'; if (TTS.voice) u.voice = TTS.voice; u.rate = S.vel; u.pitch = 1.1;
    speechSynthesis.speak(u);
  } catch (e) {}
}
function calar() { try { TTS.ok && speechSynthesis.cancel(); } catch (e) {} }

/* ---------- sons (sintetizados, sem arquivos) ---------- */
let AC = null;
function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } } if (AC.state === 'suspended') AC.resume(); return AC; }
function nota(f, t0, dur, tipo = 'sine', vol = .16, glide) {
  const c = ac(); if (!c || !S.som) return;
  const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + t0;
  o.type = tipo; o.frequency.setValueAtTime(f, t); if (glide) o.frequency.exponentialRampToValueAtTime(glide, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + .05);
}
const sfx = {
  tap() { nota(660, 0, .08, 'triangle', .1); },
  pop() { nota(520, 0, .12, 'sine', .14, 900); },
  ok() { nota(784, 0, .12, 'triangle', .14); nota(1046, .1, .18, 'triangle', .14); },
  no() { nota(300, 0, .18, 'sine', .12, 220); },
  win() { [523, 659, 784, 1046].forEach((f, i) => nota(f, i * .1, .22, 'triangle', .13)); },
  star() { [880, 1175, 1568].forEach((f, i) => nota(f, i * .07, .16, 'sine', .1)); },
  whoosh() { nota(300, 0, .25, 'sine', .08, 900); },
  sino() { nota(1318, 0, .6, 'sine', .08); nota(1976, 0, .5, 'sine', .04); },
};
/* melodias das emoções: alegre (maior, pulando), triste (menor, devagar), raiva (grave e forte),
   medo (tremida), surpresa (sobe e estoura), calma (devagar e suave) */
const MELODIA = {
  alegria() { [523, 659, 784, 659, 784, 1046, 880, 1046].forEach((f, i) => nota(f, i * .17, .16, 'triangle', .13)); return 1600; },
  tristeza() { [440, 415, 349, 330, 294, 262].forEach((f, i) => nota(f, i * .5, .55, 'sine', .14)); return 3200; },
  raiva() { [110, 117, 110, 117, 104, 110, 98, 110].forEach((f, i) => nota(f, i * .14, .13, 'sawtooth', .09)); nota(73, 1.15, .4, 'square', .08); return 1700; },
  medo() { for (let i = 0; i < 14; i++) nota(i % 2 ? 622 : 587, i * .1, .1, 'sine', .07); nota(196, 1.4, .6, 'triangle', .1, 185); return 2100; },
  surpresa() { nota(330, 0, .7, 'sine', .12, 1320); nota(1568, .75, .12, 'triangle', .14); nota(2093, .85, .2, 'triangle', .12); return 1300; },
  calma() { [392, 494, 587, 494, 392, 330].forEach((f, i) => nota(f, i * .55, .9, 'sine', .08)); return 3400; },
};

/* ---------- efeitos ---------- */
const fx = () => $('#fx');
function confete(n = 50) {
  if (calmo) return;
  const cores = ['#EE4F7B', '#F7A823', '#3FA535', '#4FB3E8', '#8752C8', '#2BB3A3'];
  for (let i = 0; i < n; i++) {
    const p = el('i', { class: 'conf', style: `left:${Math.random() * 100}vw;background:${cores[i % 6]};animation-delay:${Math.random() * .5}s;--dx:${(Math.random() - .5) * 160}px;--r:${Math.random() * 720}deg` });
    fx().append(p); setTimeout(() => p.remove(), 2600);
  }
}
function brilho(node, n = 6) {
  if (calmo || !node) return;
  const r = node.getBoundingClientRect();
  for (let i = 0; i < n; i++) {
    const s = el('i', { class: 'brilho', style: `left:${r.left + r.width * Math.random()}px;top:${r.top + r.height * Math.random()}px;animation-delay:${i * .05}s` });
    fx().append(s); setTimeout(() => s.remove(), 1000);
  }
}
function coracoes(node, n = 5) {
  if (calmo || !node) return;
  const r = node.getBoundingClientRect();
  for (let i = 0; i < n; i++) {
    const s = el('i', { class: 'cor-voa', html: OBJ.coracao.replace(/^/, '<svg viewBox="0 0 100 100">') + '</svg>', style: `left:${r.left + r.width * (.2 + .6 * Math.random())}px;top:${r.top + r.height * .3}px;--dx:${(Math.random() - .5) * 80}px;animation-delay:${i * .12}s` });
    fx().append(s); setTimeout(() => s.remove(), 1800);
  }
}
function balanca(node) { if (!node) return; node.classList.remove('wob'); void node.offsetWidth; node.classList.add('wob'); }
function pula(node) { if (!node) return; node.classList.remove('pula'); void node.offsetWidth; node.classList.add('pula'); }

/* ---------- Lumi ---------- */
function poeLumi(box) { if (box) box.innerHTML = LUMI; }
function lumiHumor(h) { $$('.masc.lumi').forEach(m => { m.classList.toggle('feliz', h === 'feliz'); }); }

/* ---------- partida ---------- */
const cur = { g: null, a: null, t: null, nivel: 1, passos: [], i: 0, hint: null, miss: 0, last: '' };
const api = {
  prompt(t, o = {}) { cur.last = t; $('#ptext').textContent = t; $('#pfb').hidden = true; if (!o.silent) speak(t, o.queue); },
  fb(t, kind, o = {}) { const f = $('#pfb'); f.textContent = t; f.className = kind || ''; f.hidden = false; if (!o.silent) speak(t, o.queue); },
  good(node, t) { if (node && !node.isConnected) return; if (MB()) MB().estrela(); sfx.ok(); pula(node); brilho(node, 5); if (t) api.fb(t, 'ok'); },
  miss(node, t) {
    sfx.no(); balanca(node); if (t) api.fb(t, 'no'); cur.miss++;
    if (cur.miss === 2 && cur.hint) { $('#talkMasc').classList.add('chama'); speak('Se quiser ajuda, toque em mim!', true); }
  },
  win(t, node) { // fim da rodada (acertou ou terminou)
    if (node && !node.isConnected) return; // um temporizador de uma rodada que já acabou
    if (!$('#next').hidden) return;
    if (MB()) MB().estrela(); lumiHumor('feliz'); sfx.ok(); if (node) { pula(node); brilho(node, 8); }
    if (t) api.fb(t, 'ok');
    cur.hint = null; $('#talkMasc').classList.remove('chama');
    const ult = cur.i >= cur.total - 1;
    marcaProg(cur.i + 1);
    const b = $('#next'); b.hidden = false; b.textContent = ult ? 'Terminar ➜' : 'Continuar ➜';
    setTimeout(() => b.focus({ preventScroll: true }), 50);
  },
};
function marcaProg(n) { $$('#prog i').forEach((p, k) => p.classList.toggle('on', k < n)); }
function abreJogo(at, nivel) {
  cur.a = at; cur.nivel = nivel; cur.i = 0;
  cur.passos = at['p' + nivel].map(([id, n]) => ({ g: JOGOS[id], n, d: {} }));
  cur.total = cur.passos.reduce((s, p) => s + p.n, 0);
  $('#prog').innerHTML = Array.from({ length: cur.total }, () => '<i></i>').join('');
  $('#gnivel').textContent = nivel === 2 ? 'Pré II' : 'Pré I';
  if (MB()) MB().parei(at.id, { titulo: at.t, url: location.pathname + '#' + at.id + '/' + nivel });
  mostra('jogo'); rodada();
}
function passoAtual() { let k = cur.i; for (const p of cur.passos) { if (k < p.n) return [p, k]; k -= p.n; } return [cur.passos[cur.passos.length - 1], 0]; }
function rodada() {
  const [p, k] = passoAtual(); cur.g = p.g;
  $('#gtitle').textContent = cur.a.t;
  $('#gsub').textContent = p.g.t;
  $('#tipText').textContent = p.g.tip || '';
  $('#tipCodes').textContent = p.g.b && p.g.b.length ? 'BNCC: ' + p.g.b.join(' · ') : '';
  const st = $('#stage'); st.innerHTML = ''; st.className = 'stage ' + (p.g.palco || '');
  $('#next').hidden = true; cur.hint = null; cur.miss = 0; lumiHumor(''); $('#talkMasc').classList.remove('chama');
  marcaProg(cur.i);
  p.g.round(k, p.d, st);
}
function proxima() {
  calar(); sfx.tap();
  if (cur.i < cur.total - 1) { cur.i++; rodada(); return; }
  fimJogo();
}
function fimJogo() {
  const at = cur.a, nv = cur.nivel, novo = !feito(at.id, nv);
  (S.prog[at.id] = S.prog[at.id] || {})[nv] = 1; salvar(); atualizaEstrelas();
  if (MB()) MB().terminei(at.id + '-pre' + nv, { titulo: at.t + (nv === 2 ? ' (Pré II)' : ' (Pré I)'),
    figurinha: { id: at.id + '-pre' + nv, svg: flor(at.fig, at.fig === 'raiva' || at.fig === 'tristeza' || at.fig === 'medo' ? 'alegria' : null), nome: at.t },
    descoberta: 'No Jardim das Emoções eu brinquei: ' + at.t + '.' });
  sfx.win(); confete(70);
  const st = $('#stage'); st.innerHTML = ''; st.className = 'stage fim';
  const f = el('div', { class: 'parabens' },
    el('div', { class: 'pflor', html: flor(at.fig, 'alegria') }),
    el('h3', {}, `Parabéns, ${nm()}!`),
    el('p', {}, novo ? 'Uma flor nova nasceu no seu jardim!' : 'Você brincou de novo. Muito bem!'),
    el('div', { class: 'hero-act' },
      el('button', { class: 'btn go', type: 'button', onclick: () => { calar(); vai('#'); } }, 'Voltar para o jardim ➜'),
      el('button', { class: 'btn soft', type: 'button', onclick: () => abreJogo(at, nv) }, 'Brincar de novo')));
  st.append(f);
  $('#next').hidden = true;
  api.prompt(`Parabéns, ${nm()}! ` + (novo ? 'Uma flor nova nasceu no seu jardim!' : 'Você terminou a brincadeira!'));
  lumiHumor('feliz');
}
function atualizaEstrelas() { $('#starN').textContent = totalEstrelas(); }

/* ---------- peças prontas para as brincadeiras ---------- */
// cartão com desenho (flor, carinha ou objeto) e legenda opcional
function cartao(html, op = {}) {
  const b = el('button', { class: 'card ' + (op.cls || ''), type: 'button', 'aria-label': op.label || '', style: op.cor ? `--pc:${op.cor}` : null, html });
  if (op.legenda) b.append(el('span', { class: 'leg' }, op.legenda));
  return b;
}
// estrelinhas de progresso dentro da rodada
function estrelinhas(total, n) { return el('div', { class: 'estrelinhas', 'aria-label': `${n} de ${total}` }, ...Array.from({ length: total }, (_, k) => el('i', { class: k < n ? 'on' : '' }))); }
// botão "pronto" para brincadeiras sem resposta errada
function btnPronto(txt = 'Pronto!') { return el('button', { class: 'btn go grande', type: 'button' }, txt); }
// lê as opções em voz alta, uma depois da outra
function leOpcoes(lista) { lista.forEach(t => speak(t, true)); }
