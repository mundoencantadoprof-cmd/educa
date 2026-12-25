/* Viajando pelo Brasil: telas e jogos.
   Telas: #            mapa do Brasil (escolher a região)
          #r=norte      a região (paisagem que reage ao toque + trilha de 10 jogos)
          #r=norte&j=animal  um jogo
          #passaporte   o Passaporte do Brasil (carimbos das regiões)
   Regras da coleção: sem vidas, sem tempo, sem placar; errar não tira nada; depois de 2 erros a resposta certa pisca.
   Arrastar sempre tem alternativa: tocar no objeto e depois tocar no lugar. */
(function () {
  'use strict';
  var D = window.BR_DADOS, ART = window.BR_ARTE || {}, MAPA = window.BR_MAPA, R = D.R;
  var app = document.getElementById('app');

  /* ---------- base comum (comum/mundo.js) ou reserva local ---------- */
  var M = window.Mundo || reserva();
  function reserva() {
    var K = 'me:brasil-reserva';
    function ler() { try { return JSON.parse(localStorage.getItem(K)) || { estrelas: 0, feitas: {}, figurinhas: {} }; } catch (e) { return { estrelas: 0, feitas: {}, figurinhas: {} }; } }
    function gravar(d) { try { localStorage.setItem(K, JSON.stringify(d)); } catch (e) {} }
    var ultima = '';
    function calmo() { try { return localStorage.getItem('me:calmo') === '1' || matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
    function somOn() { try { return localStorage.getItem('me:som') !== '0'; } catch (e) { return true; } }
    /* mesma escolha de voz da base comum: sempre voz feminina em português; se só houver masculina, o tom sobe */
    var VF = /francisca|thalita|maria|luciana|leila|yara|vit[oó]ria|brenda|elza|fernanda|giovanna|manuela|let[ií]cia|raquel|camila|joana|google portugu[eê]s|female|feminin|mulher/i,
        VM = /daniel|ant[oô]nio|felipe|val[eé]rio|humberto|donato|f[aá]bio|julio|nicolau|male|masculin|homem/i,
        PREF = ['francisca', 'thalita', 'google', 'luciana', 'maria'], voz = null, vozF = false;
    function acharVoz() {
      try {
        var v = speechSynthesis.getVoices(), br = v.filter(function (x) { return /^pt[-_]BR/i.test(x.lang); }), pt = v.filter(function (x) { return /^pt/i.test(x.lang); });
        var nota = function (x) { var n = x.name.toLowerCase(), i = -1; PREF.some(function (q, k) { if (n.indexOf(q) >= 0) { i = k; return true; } return false; }); return (i < 0 ? 9 : i) - (/natural|online|neural/.test(n) ? .5 : 0); };
        var fem = function (l) { return l.filter(function (x) { return VF.test(x.name) && !/\bmale\b/i.test(x.name); }).sort(function (a, b) { return nota(a) - nota(b); })[0] || null; };
        var neutra = function (l) { return l.filter(function (x) { return !VM.test(x.name); })[0] || null; };
        voz = fem(br) || fem(pt) || neutra(br) || neutra(pt) || br[0] || pt[0] || null;
        vozF = !!(voz && VF.test(voz.name) && !/\bmale\b/i.test(voz.name));
      } catch (e) {}
    }
    try { acharVoz(); speechSynthesis.addEventListener('voiceschanged', acharVoz); } catch (e) {}
    function falar(t) { if (!somOn() || !t) return; try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = 'pt-BR'; if (voz) u.voice = voz; u.rate = .95; u.pitch = vozF ? 1.15 : 1.35; speechSynthesis.speak(u); } catch (e) {} }
    return {
      reserva: true,
      iniciar: function () { document.documentElement.classList.toggle('me-calmo', calmo()); },
      pre2: function () { try { return localStorage.getItem('me:brasil-nivel') === 'pre2'; } catch (e) { return false; } },
      nivel: function () { return this.pre2() ? 'pre2' : 'pre1'; },
      calmo: calmo, baixoEstimulo: function () { return false; }, som: somOn, volume: function () { return somOn() ? .8 : 0; },
      falar: falar, orientar: function (t) { ultima = t; falar(t); }, repetir: function () { falar(ultima); }, calar: function () { try { speechSynthesis.cancel(); } catch (e) {} },
      estrela: function (n) { var d = ler(); d.estrelas += n || 1; gravar(d); },
      figurinha: function (id, info) { var d = ler(); if (d.figurinhas[id]) return false; d.figurinhas[id] = info; gravar(d); return true; },
      terminei: function (a, o) { var d = ler(); d.feitas[a] = (d.feitas[a] || 0) + 1; gravar(d); return o && o.figurinha ? this.figurinha(o.figurinha.id, o.figurinha) : false; },
      parei: function () {}, favorita: function () {}, progresso: function () { return ler(); },
      botaoAjustes: function () {},
      botaoRepetir: function () { var b = document.createElement('button'); b.type = 'button'; b.className = 'me-repetir-bt'; b.setAttribute('aria-label', 'Ouvir de novo'); b.innerHTML = ICO.ouvir; b.onclick = function () { M.repetir(); }; document.body.appendChild(b); }
    };
  }

  /* ---------- utilidades ---------- */
  function $(s, e) { return (e || document).querySelector(s); }
  function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  function emb(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function esp(ms) { return new Promise(function (r) { setTimeout(r, M.calmo() ? Math.min(ms, 350) : ms); }); }
  function maiusc(t) { return String(t).toLocaleUpperCase('pt-BR'); }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function arte(id) {
    var v = ART[id];
    if (!v) return '<span class="arte"><svg viewBox="0 0 200 200"><ellipse cx="100" cy="110" rx="70" ry="70" fill="#E8EEF7"/></svg></span>';
    if (/\.(webp|png|svg|jpe?g)$/i.test(v)) return '<span class="arte"><img src="' + esc(v) + '" alt="" draggable="false"></span>';
    return '<span class="arte">' + v + '</span>';
  }
  function ehArquivo(v) { return typeof v === 'string' && /\.(webp|png|svg|jpe?g)$/i.test(v); }
  function fundo(k) { var v = ART['fundo_' + k]; return ehArquivo(v) ? '<img src="' + esc(v) + '" alt="" draggable="false">' : (v || ''); }
  function dentroSvg(id, x, y, w, h) { var v = ART[id] || ''; if (ehArquivo(v)) return '<image href="' + esc(v) + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" preserveAspectRatio="xMidYMax meet"/>'; return '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" viewBox="0 0 200 200">' + v.replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</svg>'; }
  function imgFig(id) { return ehArquivo(ART[id]) ? ART[id] : '/brasil/figurinhas/' + id + '.svg'; }
  function todos() { var a = []; D.ORDEM.forEach(function (k) { var r = R[k]; a = a.concat(r.animais, r.plantas, r.lugares, r.instrumentos, r.dancas, [r.prato]); }); return a; }
  var INFO = {}; todos().forEach(function (x) { INFO[x.id] = x; });
  D.ORDEM.forEach(function (k) { R[k].prato.ing.forEach(function (x) { INFO[x.id] = INFO[x.id] || x; }); });
  Object.keys(D.BRINQ).forEach(function (k) { INFO[D.BRINQ[k].id] = D.BRINQ[k]; });
  function nome(id) { return (INFO[id] && INFO[id].nome) || ''; }
  function outrasRegioes(k) { return D.ORDEM.filter(function (x) { return x !== k; }); }

  var ICO = {
    ouvir: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 19h7l10-8v26l-10-8H8z" fill="#fff"/><path d="M31 17q5 7 0 14M36 12q9 12 0 24" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/></svg>',
    voltar: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M24 9 13 20l11 11" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    mapa: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 9l10-4 10 4 10-4v26l-10 4-10-4-10 4z" fill="#BFE8C9" stroke="#3FA535" stroke-width="2.4" stroke-linejoin="round"/><path d="M15 5v26M25 9v26" stroke="#3FA535" stroke-width="2"/><circle cx="20" cy="18" r="3.2" fill="#EE4F7B"/></svg>',
    estrela: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3.5l4.9 10 11 1.4-8.1 7.6 2 10.9L20 28.1l-9.8 5.3 2-10.9-8.1-7.6 11-1.4z" fill="#FFC83D" stroke="#D88A12" stroke-width="2" stroke-linejoin="round"/></svg>',
    feito: '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="#1C9A59"/><path d="M11 21l6 6 12-13" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    seguir: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M15 9l11 11-11 11" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    colher: '<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M30 100 82 34" stroke="#B07A45" stroke-width="10" stroke-linecap="round"/><ellipse cx="90" cy="25" rx="15" ry="20" transform="rotate(38 90 25)" fill="#C98A4B" stroke="#8A5A2B" stroke-width="3"/></svg>',
    sol: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="9" fill="#FFF3C4"/><g stroke="#FFF3C4" stroke-width="3" stroke-linecap="round"><path d="M20 3v5M20 32v5M3 20h5M32 20h5M8 8l3.5 3.5M28.5 28.5 32 32M8 32l3.5-3.5M28.5 11.5 32 8"/></g></svg>'
  };
  var PANELA = '<svg viewBox="0 0 300 220" class="panela" aria-hidden="true"><defs><linearGradient id="pnG" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9AA6B8"/><stop offset="1" stop-color="#5E6A80"/></linearGradient></defs><ellipse cx="150" cy="208" rx="118" ry="10" fill="#1B2A5E" opacity=".18"/><path d="M38 78h224l-14 110q-3 18-24 18H76q-21 0-24-18z" fill="url(#pnG)" stroke="#475369" stroke-width="5" stroke-linejoin="round"/><ellipse cx="150" cy="78" rx="114" ry="22" fill="#3D4658" stroke="#475369" stroke-width="5"/><ellipse cx="150" cy="82" rx="100" ry="15" fill="#C9874E" opacity=".55"/><path d="M38 92q-30 0-30 14" stroke="#475369" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M262 92q30 0 30 14" stroke="#475369" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M226 110q4 30-6 66" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".35" fill="none"/></svg>';

  /* ---------- sons (sintetizados no aparelho; nenhum arquivo de música) ---------- */
  var AC = null;
  function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; } } if (AC && AC.state === 'suspended') AC.resume(); return AC; }
  function vol() { return M.volume ? M.volume() : .8; }
  function saida(g) { var a = ac(); var n = a.createGain(); n.gain.value = g * vol(); n.connect(a.destination); return n; }
  function tom(f, dur, tipo, g, quando, ate) {
    var a = ac(); if (!a || !vol()) return; var t = a.currentTime + (quando || 0), o = a.createOscillator(), e = a.createGain();
    o.type = tipo || 'sine'; o.frequency.setValueAtTime(f, t); if (ate) o.frequency.exponentialRampToValueAtTime(ate, t + dur * .8);
    e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(1, t + .012); e.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(e); e.connect(saida(g || .3)); o.start(t); o.stop(t + dur + .05);
  }
  var BUF = null;
  function ruido(dur, g, freq, tipo, quando, q) {
    var a = ac(); if (!a || !vol()) return; var t = a.currentTime + (quando || 0);
    if (!BUF) { BUF = a.createBuffer(1, a.sampleRate, a.sampleRate); var d = BUF.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    var s = a.createBufferSource(), f = a.createBiquadFilter(), e = a.createGain(); s.buffer = BUF; f.type = tipo || 'highpass'; f.frequency.value = freq || 4000; f.Q.value = q || 1;
    e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(1, t + .006); e.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(e); e.connect(saida(g || .3)); s.start(t); s.stop(t + dur + .05);
  }
  function corda(f, quando, g, brilho) { // Karplus-Strong: corda beliscada
    var a = ac(); if (!a || !vol()) return; var sr = a.sampleRate, n = Math.round(sr / f), len = Math.round(sr * 1.6), b = a.createBuffer(1, len, sr), d = b.getChannelData(0), k = brilho || .5;
    for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    for (i = n; i < len; i++) d[i] = (d[i - n] * k + d[i - n + 1] * (1 - k)) * .996;
    var s = a.createBufferSource(); s.buffer = b; s.connect(saida(g || .35)); s.start(a.currentTime + (quando || 0));
  }
  function fole(notas, dur, g, quando) { // sanfona / gaita
    var a = ac(); if (!a || !vol()) return; var t = a.currentTime + (quando || 0), mix = a.createGain(), lp = a.createBiquadFilter(), lfo = a.createOscillator(), lg = a.createGain();
    lp.type = 'lowpass'; lp.frequency.value = 2200; mix.gain.setValueAtTime(0.0001, t); mix.gain.exponentialRampToValueAtTime(.5, t + .08); mix.gain.setValueAtTime(.5, t + dur - .15); mix.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    lfo.frequency.value = 5.5; lg.gain.value = .12; lfo.connect(lg); lg.connect(mix.gain);
    notas.forEach(function (f) { [1, 1.004].forEach(function (dt) { var o = a.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f * dt; o.connect(mix); o.start(t); o.stop(t + dur + .05); }); });
    mix.connect(lp); lp.connect(saida(g || .12)); lfo.start(t); lfo.stop(t + dur);
  }
  function bumbo(f, quando, g, dur) { tom(f, dur || .45, 'sine', g || .7, quando, f * .45); ruido(.04, (g || .7) * .25, 900, 'lowpass', quando); }
  var SONS = {
    tambor: function () { bumbo(150, 0, .6, .3); bumbo(150, .28, .45, .3); bumbo(120, .5, .6, .4); },
    zabumba: function () { bumbo(95, 0, .8, .5); ruido(.06, .25, 2500, 'bandpass', .32); bumbo(95, .45, .7, .5); },
    surdo: function () { bumbo(70, 0, .9, .9); bumbo(62, .7, .8, .9); },
    bumbo: function () { bumbo(80, 0, .85, .6); bumbo(80, .5, .5, .4); bumbo(80, .7, .8, .6); },
    mocho: function () { [0, .2, .4, .7].forEach(function (q, i) { tom(i % 2 ? 420 : 340, .09, 'triangle', .5, q, 200); ruido(.03, .2, 1800, 'bandpass', q, 3); }); },
    chocalho: function () { [0, .16, .32, .56, .72].forEach(function (q) { ruido(.09, .35, 5500, 'highpass', q); }); },
    ganza: function () { [0, .3, .6, .9].forEach(function (q) { ruido(.24, .3, 6500, 'highpass', q); }); },
    triangulo: function () { [0, .35, .7].forEach(function (q) { tom(2637, 1.1, 'sine', .14, q); tom(3951, .8, 'sine', .07, q); }); },
    sanfona: function () { fole([262, 330, 392], .7, .12, 0); fole([294, 349, 440], .7, .12, .7); },
    gaita: function () { fole([220, 277, 330], .6, .12, 0); fole([247, 311, 370], .6, .12, .6); fole([220, 277, 330], .5, .12, 1.2); },
    banjo: function () { [392, 494, 587, 784, 587].forEach(function (f, i) { corda(f, i * .14, .35, .3); }); },
    viola: function () { [196, 247, 294, 247].forEach(function (f, i) { corda(f, i * .28, .4, .5); }); },
    violao: function () { [165, 196, 247, 330].forEach(function (f, i) { corda(f, i * .06, .3, .6); }); [165, 196, 247, 330].forEach(function (f, i) { corda(f * 1.122, .8 + i * .06, .3, .6); }); },
    pandeiro: function () { [0, .25, .5, .62].forEach(function (q, i) { if (i % 2 === 0) bumbo(180, q, .4, .2); ruido(.12, .3, 7000, 'highpass', q + .02); }); },
    cuica: function () { tom(420, .45, 'sine', .35, 0, 900); tom(820, .4, 'sine', .3, .45, 420); tom(440, .45, 'sine', .35, .9, 950); }
  };
  SONS.curimbo = SONS.tambor; SONS.maraca = SONS.chocalho;
  function tocar(som) { (SONS[som] || SONS.tambor)(); }
  var FX = {
    certo: function () { tom(660, .18, 'triangle', .22); tom(880, .2, 'triangle', .2, .1); tom(1320, .3, 'triangle', .16, .2); },
    quase: function () { tom(392, .18, 'sine', .12); tom(349, .24, 'sine', .1, .14); },
    toque: function () { tom(740, .1, 'sine', .14); },
    pega: function () { tom(520, .08, 'triangle', .12); },
    carimbo: function () { bumbo(110, 0, .8, .25); ruido(.08, .4, 1200, 'lowpass'); },
    festa: function () { [523, 659, 784, 1047].forEach(function (f, i) { tom(f, .3, 'triangle', .18, i * .12); }); }
  };

  /* ---------- progresso ---------- */
  function prog() { return M.progresso('brasil') || { feitas: {}, figurinhas: {}, estrelas: 0 }; }
  function feito(reg, jogo) { var p = prog(); return !!(p.feitas && p.feitas[reg + '-' + jogo]); }
  function temCarimbo(reg) { return feito(reg, 'album'); }
  function figDoJogo(r, j) {
    var m = { paisagem: r.lugares[0].id, animal: r.animais[0].id, planta: r.plantas[0].id, instrumentos: r.instrumentos[0].id, danca: r.dancas[0].id,
      prato: r.prato.id, memoria: r.animais[1].id, mapa: r.lugares[2].id, brincadeira: D.BRINQ[r.brincadeira].id, album: 'carimbo_' + r.chave };
    return m[j];
  }
  function atualizaEstrelas(bate) { var p = prog(); $('#nEst').textContent = p.estrelas || 0; if (bate) { var e = $('#estrelas'); e.classList.remove('bate'); void e.offsetWidth; e.classList.add('bate'); } }
  function atualizaNivel() { var c = $('#nivelChip'); if (c) c.textContent = M.pre2() ? 'Pré II · 5 anos' : 'Pré I · 4 anos'; }

  /* ---------- Lelé ---------- */
  function lele(cls) { var v = ART.lele || ''; return '<span class="lele ' + (cls || '') + '" aria-hidden="true">' + (ehArquivo(v) ? '<img src="' + esc(v) + '" alt="" draggable="false">' : v) + '</span>'; }
  var balaoAtual = null;
  function falaBloco(cor2) { return '<div class="fala"' + (cor2 ? ' style="--cor2:' + cor2 + '"' : '') + '>' + lele() + '<div class="balao"><span class="ref" hidden></span><p></p></div></div>'; }
  function diz(texto, o) { // o = { escrito, ref, guardar:false }
    o = o || {};
    var b = balaoAtual || $('.balao');
    if (b) {
      $('p', b).textContent = maiusc(o.escrito || texto);
      var ref = $('.ref', b); if (o.ref) { ref.innerHTML = arte(o.ref); ref.hidden = false; } else { ref.hidden = true; ref.innerHTML = ''; }
      var l = b.parentNode.querySelector('.lele'); if (l) { l.classList.remove('fala-agora'); void l.offsetWidth; l.classList.add('fala-agora'); }
    }
    if (o.guardar === false) M.falar(texto); else M.orientar(texto);
  }

  /* ---------- comemoração ---------- */
  function brilhos(x, y) {
    if (M.calmo() || (M.baixoEstimulo && M.baixoEstimulo())) return;
    for (var i = 0; i < 10; i++) {
      var s = el('<span class="brilho me-enfeite">' + ICO.estrela + '</span>'); var a = Math.random() * 6.28, d = 60 + Math.random() * 90;
      s.style.left = (x - 13) + 'px'; s.style.top = (y - 13) + 'px'; s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 'px');
      document.body.appendChild(s); setTimeout(s.remove.bind(s), 1200);
    }
  }
  function brilhoEm(e) { var r = e.getBoundingClientRect(); brilhos(r.left + r.width / 2, r.top + r.height / 2); }
  function estrela(alvo) { M.estrela(1); atualizaEstrelas(true); if (alvo) brilhoEm(alvo); }

  /* ---------- arrastar e soltar (com alternativa de toque-toque) ---------- */
  var selecionado = null;
  function arrastavel(item, quando) { // quando(item, x, y, alvoEl) -> true se aceitou
    var ini = null, fantasma = null;
    item.addEventListener('pointerdown', function (e) {
      if (item.classList.contains('usado')) return;
      ini = { x: e.clientX, y: e.clientY, id: e.pointerId }; try { item.setPointerCapture(e.pointerId); } catch (er) {}
    });
    item.addEventListener('pointermove', function (e) {
      if (!ini || e.pointerId !== ini.id) return;
      if (!fantasma && Math.hypot(e.clientX - ini.x, e.clientY - ini.y) > 10) {
        fantasma = item.cloneNode(true); fantasma.classList.add('arrastando'); fantasma.classList.remove('sel');
        var r = item.getBoundingClientRect(); fantasma.style.width = r.width + 'px'; fantasma.style.height = r.height + 'px'; document.body.appendChild(fantasma);
        item.style.opacity = '.35'; FX.pega();
      }
      if (fantasma) { fantasma.style.left = e.clientX + 'px'; fantasma.style.top = e.clientY + 'px'; e.preventDefault(); }
    });
    function fim(e) {
      if (!ini || e.pointerId !== ini.id) return; var era = fantasma; ini = null;
      if (era) { era.remove(); fantasma = null; item.style.opacity = '';
        var sob = document.elementFromPoint(e.clientX, e.clientY);
        quando(item, e.clientX, e.clientY, sob);
      } else { // toque: seleciona
        document.querySelectorAll('.adesivo.sel,.peca-mapa.sel').forEach(function (x) { x.classList.remove('sel'); });
        if (selecionado === item) { selecionado = null; return; }
        selecionado = item; item.classList.add('sel'); FX.pega();
        if (item.dataset.nome) M.falar(item.dataset.nome, false);
      }
    }
    item.addEventListener('pointerup', fim);
    item.addEventListener('pointercancel', function () { if (fantasma) { fantasma.remove(); fantasma = null; } item.style.opacity = ''; ini = null; });
  }
  function soltarSelecionado(cb) { // usar no clique do alvo
    if (!selecionado) return false; var s = selecionado; selecionado = null; s.classList.remove('sel'); cb(s); return true;
  }

  /* ---------- telas ---------- */
  var regAtual = null;
  function limpa() { M.calar(); selecionado = null; balaoAtual = null; document.querySelectorAll('.festa').forEach(function (f) { f.remove(); }); app.innerHTML = ''; scrollTo(0, 0); }

  function rota() {
    var h = location.hash.replace(/^#/, ''), q = {};
    h.split('&').forEach(function (p) { var kv = p.split('='); if (kv[0]) q[kv[0]] = decodeURIComponent(kv[1] || ''); });
    atualizaNivel(); atualizaEstrelas();
    if (h === 'passaporte') return telaPassaporte();
    if (q.r && R[q.r] && q.j) return telaJogo(R[q.r], q.j);
    if (q.r && R[q.r]) return telaRegiao(R[q.r]);
    telaMapa();
  }
  addEventListener('hashchange', rota);
  addEventListener('mundo:mudou', function (e) { if (e.detail && (e.detail.tipo === 'ajustes' || e.detail.tipo === 'fora')) { atualizaNivel(); } });

  /* ===== MAPA DO BRASIL ===== */
  function caixa(d) { var n = d.match(/-?\d+(\.\d+)?/g).map(Number), x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (var i = 0; i < n.length; i += 2) { x0 = Math.min(x0, n[i]); x1 = Math.max(x1, n[i]); y0 = Math.min(y0, n[i + 1]); y1 = Math.max(y1, n[i + 1]); } return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }; }
  var MINI = { norte: ['boto', 'acaizeiro'], nordeste: ['mandacaru', 'jangada'], centrooeste: ['tuiuiu', 'ipe'], sudeste: ['cafeeiro', 'mico'], sul: ['araucaria', 'gralha'] };
  var ROT = { norte: [0, -40], nordeste: [10, -70], centrooeste: [0, -30], sudeste: [40, 40], sul: [10, 20] };
  function svgBrasil(o) {
    o = o || {};
    var s = '<svg viewBox="-40 -30 1080 1090" role="img" aria-label="Mapa do Brasil com as cinco regiões">';
    if (!o.simples) {
      s += '<g opacity=".5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round">';
      for (var i = 0; i < 9; i++) { var y = 60 + i * 120, x = (i % 2) ? 840 : 40; s += '<path class="onda me-so-animado" d="M' + x + ' ' + y + 'q15-10 30 0t30 0t30 0"/>'; }
      s += '</g><g transform="translate(900 900)" opacity=".85"><circle r="56" fill="#fff" opacity=".6"/><path d="M0-48 10 0 0 48-10 0z" fill="#EE4F7B"/><path d="M-48 0 0-10 48 0 0 10z" fill="#1B2A5E" opacity=".6"/><circle r="6" fill="#fff"/></g>';
    }
    D.ORDEM.forEach(function (k) {
      var r = R[k], g = MAPA.reg[k];
      s += '<g class="regiao" data-r="' + k + '" tabindex="' + (o.simples ? -1 : 0) + '" role="button" aria-label="' + r.nome + '"><path class="forma" d="' + g.d + '" fill="' + r.cor + '"/>';
      if (!o.simples) {
        var c = g.c, m = MINI[k];
        s += dentroSvg(m[0], c[0] - 95, c[1] - 95, 95, 95);
        s += dentroSvg(m[1], c[0] + 2, c[1] - 88, 85, 85);
        var rt = ROT[k]; s += '<text class="rotulo" x="' + (c[0] + rt[0]) + '" y="' + (c[1] + 40 + rt[1] + 30) + '" text-anchor="middle">' + maiusc(r.nome) + '</text>';
        if (temCarimbo(k)) s += dentroSvg('carimbo_' + k, c[0] + 50, c[1] + 10, 80, 80);
      }
      s += '</g>';
    });
    // divisas dos estados (bem leves)
    if (!o.simples) { s += '<g fill="none" stroke="#fff" stroke-width="1.4" opacity=".45" pointer-events="none">'; Object.keys(MAPA.est).forEach(function (e) { s += '<path d="' + MAPA.est[e] + '"/>'; }); s += '</g>'; }
    return s + '</svg>';
  }
  function telaMapa() {
    limpa(); document.documentElement.style.setProperty('--cor', '#2490D6'); document.documentElement.style.setProperty('--cor2', '#CFE5FB');
    M.parei('', { titulo: 'Mapa do Brasil', url: location.pathname });
    var v = app.appendChild(el('<section class="tela-mapa"><div class="mapa-box">' + svgBrasil() + '<div class="voa-lele">' + lele() + '</div></div><div class="lado">' + falaBloco() +
      '<div class="cartao"><h2 class="kid">Escolha a região</h2><div class="lista-reg"></div></div>' +
      '<div class="cartao"><h2 class="kid">Meu passaporte</h2><div class="carimbos"></div><p style="margin:8px 0 0"><a class="bt pequeno" href="#passaporte">Abrir o passaporte</a></p></div></div></section>'));
    var lista = $('.lista-reg', v), car = $('.carimbos', v);
    D.ORDEM.forEach(function (k) {
      var r = R[k], n = D.JOGOS.filter(function (j) { return feito(k, j.id); }).length;
      var b = el('<button type="button" class="bt-reg" style="--c:' + r.cor + '"><span class="mini">' + arte(MINI[k][0]) + '</span><span><b>' + r.nome + '</b><small>' + n + ' de 10 jogos</small></span></button>');
      b.onclick = function () { viajar(k); }; lista.appendChild(b);
      car.appendChild(el('<span class="carimbo' + (temCarimbo(k) ? ' tem' : '') + '" title="' + r.nome + '">' + (temCarimbo(k) ? arte('carimbo_' + k) : r.nome) + '</span>'));
    });
    var voa = $('.voa-lele', v); posLele(voa, [905, 760]);
    v.querySelectorAll('.regiao').forEach(function (g) {
      g.addEventListener('click', function () { viajar(g.dataset.r); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); viajar(g.dataset.r); } });
    });
    var visitadas = D.ORDEM.filter(temCarimbo).length;
    diz(visitadas === 5 ? 'Você visitou as cinco regiões! Que viagem! Pode voltar a qualquer uma.' : 'Oi! Eu sou a Lelé, uma ararinha viajante. O Brasil tem cinco regiões. Toque numa delas e vamos viajar!',
      { escrito: visitadas === 5 ? 'Você visitou as 5 regiões!' : 'Oi! Eu sou a Lelé. Toque numa região para viajar!' });
  }
  function posLele(voa, p) { voa.style.left = ((p[0] + 40) / 1080 * 100) + '%'; voa.style.top = ((p[1] + 30) / 1090 * 100) + '%'; }
  var viajando = false;
  async function viajar(k) {
    if (viajando) return; viajando = true; var r = R[k]; ac();
    var voa = $('.voa-lele'); document.querySelectorAll('.regiao').forEach(function (g) { g.classList.toggle('escolhida', g.dataset.r === k); });
    FX.toque();
    if (voa) { voa.querySelector('.lele').classList.add('voando'); posLele(voa, MAPA.reg[k].c); }
    diz('Vamos para o ' + r.nome + '!', { guardar: false });
    await esp(1500); viajando = false; location.hash = 'r=' + k;
  }

  /* ===== REGIÃO ===== */
  var SL = [{ x: 15, y: 93, w: 25 }, { x: 85, y: 93, w: 25 }, { x: 37, y: 76, w: 15 }, { x: 63, y: 78, w: 15 }, { x: 50, y: 97, w: 19 }, { x: 28, y: 99, w: 14 }, { x: 73, y: 99, w: 14 }, { x: 50, y: 66, w: 12 }];
  function cenaIds(r) { return [r.plantas[0], r.lugares[0], r.animais[0], r.animais[1], r.lugares[1], r.plantas[1], r.animais[2], r.lugares[2]].map(function (x) { return x.id; }); }
  function corDe(r) { document.documentElement.style.setProperty('--cor', r.cor); document.documentElement.style.setProperty('--cor2', r.cor2); }
  function telaRegiao(r) {
    limpa(); corDe(r); regAtual = r;
    M.parei(r.chave, { titulo: 'Região ' + r.nome, url: location.pathname + '#r=' + r.chave });
    var v = app.appendChild(el('<section><div class="reg-topo"><a class="bt" href="#">' + ICO.mapa + 'Mapa</a><h1>' + r.nome + '</h1></div>' + falaBloco(r.cor2) +
      '<div class="cena"><div class="fundo">' + fundo(r.chave) + '</div></div><div class="trilha"></div>' +
      '<details class="adulto cartao"><summary>Para o adulto: o que a criança aprende aqui</summary><p>Estados da região ' + r.nome + ': ' + r.estados + '. Os exemplos mostram parte da diversidade da região: nenhum deles representa todas as pessoas ou lugares de lá. Converse sobre o que é parecido e o que é diferente do lugar onde vocês moram.</p><table><tr><th>Jogo</th><th>Objetivo</th><th>BNCC</th><th>Para conversar</th></tr>' +
      D.JOGOS.map(function (j) { return '<tr><td>' + j.titulo + '</td><td>' + j.obj + '</td><td>' + j.bncc + '</td><td>' + j.conversa + '</td></tr>'; }).join('') +
      '</table><p style="margin-top:8px">Pré I (4 anos): menos opções, sombra de apoio e figura de referência. Pré II (5 anos): mais opções, elementos de outras regiões para separar e comandos em duas etapas. A turma é escolhida na engrenagem, no canto da tela.</p></details></section>'));
    var cena = $('.cena', v);
    cenaIds(r).forEach(function (id, i) {
      var s = SL[i], b = el('<button type="button" class="peca-cena idle" aria-label="' + esc(nome(id)) + '" style="left:' + s.x + '%;top:' + s.y + '%;width:' + s.w + '%;animation-delay:' + (i * .4) + 's">' + arte(id) + '</button>');
      b.querySelector('.arte').style.animationDelay = (-i * .7) + 's';
      b.onclick = function () { b.classList.remove('pula'); void b.offsetWidth; b.classList.add('pula'); FX.toque(); diz((INFO[id].fato || INFO[id].nome), { escrito: INFO[id].nome, ref: null, guardar: false }); };
      cena.appendChild(b);
    });
    var tr = $('.trilha', v);
    D.JOGOS.forEach(function (j, i) {
      var ja = feito(r.chave, j.id), ic = j.icone(r);
      var icone = ic === '@mapa' ? '<span class="arte">' + svgBrasil({ simples: true }) + '</span>' : arte(ic);
      var a = el('<a class="parada' + (ja ? ' ja' : '') + '" href="#r=' + r.chave + '&j=' + j.id + '"><span class="num">' + (i + 1) + '</span>' + (ja ? '<span class="feito">' + ICO.feito + '</span>' : '') + '<span class="ico">' + icone + '</span><b>' + j.titulo + '</b></a>');
      a.style.textDecoration = 'none'; a.style.color = 'inherit';
      a.addEventListener('click', function () { FX.toque(); });
      tr.appendChild(a);
    });
    var feitos = D.JOGOS.filter(function (j) { return feito(r.chave, j.id); }).length;
    diz(feitos ? 'Que bom voltar ao ' + r.nome + '! Toque na paisagem para descobrir coisas, ou escolha um jogo.' : r.chegada + ' Toque na paisagem, ou escolha um jogo.',
      { escrito: feitos ? 'Toque na paisagem ou escolha um jogo!' : 'Bem-vindo ao ' + r.nome + '! Toque na paisagem.' });
  }

  /* ===== JOGO: moldura comum ===== */
  function telaJogo(r, jid) {
    var J = D.JOGOS.filter(function (x) { return x.id === jid; })[0]; if (!J) { location.hash = 'r=' + r.chave; return; }
    limpa(); corDe(r); regAtual = r;
    var v = app.appendChild(el('<section><div class="jogo-topo"><a class="bt" href="#r=' + r.chave + '">' + ICO.voltar + '<span>' + r.nome + '</span></a><h1>' + J.titulo + '</h1><div class="pontos"></div></div>' + falaBloco(r.cor2) + '<div class="palco"></div></section>'));
    balaoAtual = $('.balao', v);
    var palco = $('.palco', v), pontos = $('.pontos', v);
    M.parei(r.chave + '-' + jid, { titulo: J.titulo + ' (' + r.nome + ')', url: location.pathname + '#r=' + r.chave + '&j=' + jid });
    var ctx = {
      r: r, k: r.chave, palco: palco, pre2: M.pre2(), J: J,
      rodadas: function (n) { pontos.innerHTML = ''; for (var i = 0; i < n; i++) pontos.appendChild(document.createElement('i')); },
      marca: function (i) { var p = pontos.children[i]; if (p) p.classList.add('ok'); },
      fim: function (extra) { fimDeJogo(r, J, extra); }
    };
    (JOGOS[jid] || JOGOS.animal)(ctx);
  }
  function fimDeJogo(r, J, extra) {
    extra = extra || {}; var fid = figDoJogo(r, J.id), fnome = J.id === 'album' ? 'Carimbo do ' + r.nome : nome(fid);
    var nova = M.terminei(r.chave + '-' + J.id, {
      titulo: J.titulo + ' (' + r.nome + ')', estrelas: 0,
      figurinha: { id: r.chave + '-' + fid, img: imgFig(fid), nome: fnome, grupo: r.grupo },
      descoberta: extra.descoberta || ('No ' + r.nome + ', joguei ' + J.titulo.toLowerCase() + '.')
    });
    atualizaEstrelas();
    var i = D.JOGOS.indexOf(J), prox = D.JOGOS[i + 1];
    var f = document.body.appendChild(el('<div class="festa" role="dialog" aria-modal="true" aria-label="Parabéns"><div class="box"><h2>' + (J.id === 'album' ? 'Carimbo!' : 'Muito bem!') + '</h2><div class="fig">' + arte(fid) + '</div><p>' + (nova ? 'Figurinha nova: ' : '') + esc(fnome) + '</p><div class="bts">' +
      (prox ? '<a class="bt forte" href="#r=' + r.chave + '&j=' + prox.id + '">Próximo jogo' + ICO.seguir + '</a>' : '<a class="bt forte" href="#passaporte">Passaporte' + ICO.seguir + '</a>') +
      '<a class="bt" href="#r=' + r.chave + '">' + ICO.voltar + r.nome + '</a></div></div></div>'));
    FX.festa(); brilhoEm(f.querySelector('.fig'));
    M.falar(J.id === 'album' ? 'Você ganhou o carimbo do ' + r.nome + ' no seu passaporte!' : (nova ? 'Muito bem! Você ganhou a figurinha ' : 'Muito bem! Mais uma vez: ') + fnome + '!', false);
    f.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { f.remove(); }); });
    var b = f.querySelector('.bt.forte'); if (b) b.focus();
  }

  /* opções grandes de escolha. lista = ids; certo = id. o.sombra: mostrar como sombra; o.rotulo: escrever o nome; devolve Promise quando acerta */
  function escolher(ctx, alvo, lista, certo, o) {
    o = o || {};
    return new Promise(function (ok) {
      var box = el('<div class="opcoes' + (lista.length === 4 ? ' n4' : '') + '" style="--n:' + Math.min(lista.length, 4) + '"></div>'), erros = 0, feito_ = false;
      lista.forEach(function (id) {
        var b = el('<button type="button" class="opcao' + (o.sombra ? ' sombra-preta' : '') + '" aria-label="' + esc(o.sombra ? 'Sombra' : nome(id)) + '" data-id="' + id + '">' + arte(id) + (o.rotulo ? '<span class="nome">' + esc(nome(id)) + '</span>' : '') + '</button>');
        b.onclick = function () {
          if (feito_) return;
          if (id === certo) {
            feito_ = true; b.classList.remove('sombra-preta', 'dica'); b.classList.add('certo'); FX.certo(); estrela(b);
            box.querySelectorAll('.opcao').forEach(function (x) { if (x !== b) x.style.opacity = '.35'; });
            setTimeout(ok, 50);
          } else {
            erros++; b.classList.remove('nao'); void b.offsetWidth; b.classList.add('nao'); FX.quase();
            M.falar(o.quase ? o.quase(id) : 'Quase! Esse é ' + artigo(id) + ' ' + nome(id) + '. Tente de novo.', false);
            if (erros >= 2) { var c = box.querySelector('[data-id="' + certo + '"]'); if (c) c.classList.add('dica'); }
          }
        };
        box.appendChild(b);
      });
      alvo.appendChild(box);
    });
  }
  function artigo(id) { var n = nome(id).toLowerCase(); return /^(onça|preguiça|tartaruga|capivara|ovelha|gralha|asa|vitória|castanheira|palafita|canoa|cidade|jangada|chalana|cachoeira|maria|casa|cuca|sanfona|zabumba|viola|cuíca|gaita|peteca|pipa|perna|bolinha|jabuticabeira|araucária|erva|videira|goma|farinha|banana|cuia|congada|cataratas)/.test(n) ? 'a' : 'o'; }
  function amostra(lista, n, deve) { var a = emb(lista.filter(function (x) { return x !== deve; })).slice(0, n - 1); a.push(deve); return emb(a); }

  /* ===== OS 10 JOGOS ===== */
  var JOGOS = {};

  /* 1. Monte a paisagem: arrastar cada elemento para a sua sombra. Pré II: mais elementos e dois "intrusos" de outras regiões. */
  JOGOS.paisagem = function (c) {
    var r = c.r, ids = cenaIds(r).slice(0, c.pre2 ? 6 : 4), intrusos = [];
    if (c.pre2) { intrusos = emb(outrasRegioes(c.k)).slice(0, 2).map(function (k) { return R[k].animais[Math.floor(Math.random() * 4)].id; }); }
    c.rodadas(ids.length); c.palco.classList.add('lado');
    var cena = el('<div class="cena"><div class="fundo">' + fundo(c.k) + '</div></div>'), band = el('<div class="bandeja"></div>');
    c.palco.appendChild(cena); c.palco.appendChild(band);
    var feitos = 0;
    ids.forEach(function (id, i) {
      var s = SL[i], a = el('<button type="button" class="alvo vazio silhueta' + (c.pre2 ? ' pre2' : '') + '" data-id="' + id + '" aria-label="Lugar de ' + esc(nome(id)) + '" style="left:' + s.x + '%;top:' + s.y + '%;width:' + s.w + '%">' + arte(id) + '</button>');
      a.onclick = function () { soltarSelecionado(function (it) { tenta(it, a); }); };
      cena.appendChild(a);
    });
    function tenta(it, alvoEl) {
      var id = it.dataset.id;
      if (intrusos.indexOf(id) >= 0) {
        var reg = D.ORDEM.filter(function (k) { return R[k].animais.some(function (x) { return x.id === id; }); })[0];
        FX.quase(); diz(artigo(id).toUpperCase() === 'A' ? ('A ' + nome(id) + ' mora no ' + R[reg].nome + '. Não é daqui!') : ('O ' + nome(id) + ' mora no ' + R[reg].nome + '. Não é daqui!'), { guardar: false });
        it.classList.add('usado'); return;
      }
      if (!alvoEl || !alvoEl.classList.contains('alvo') || alvoEl.dataset.id !== id) {
        FX.quase(); var certo = cena.querySelector('.alvo[data-id="' + id + '"]'); if (certo) { certo.classList.add('destaca'); setTimeout(function () { certo.classList.remove('destaca'); }, 1600); }
        diz('Procure a sombra igual ao desenho!', { guardar: false }); return;
      }
      alvoEl.classList.remove('vazio', 'silhueta'); alvoEl.classList.add('pronto'); alvoEl.disabled = true; it.classList.add('usado');
      FX.certo(); estrela(alvoEl); c.marca(feitos); feitos++;
      diz(INFO[id].fato, { escrito: nome(id), guardar: false });
      if (feitos === ids.length) setTimeout(function () {
        band.querySelectorAll('.adesivo:not(.usado)').forEach(function (x) { x.classList.add('usado'); });
        c.fim({ descoberta: 'Montei a paisagem do ' + r.nome + '.' });
      }, 2600);
    }
    emb(ids.concat(intrusos)).forEach(function (id) {
      var it = el('<button type="button" class="adesivo" data-id="' + id + '" data-nome="' + esc(nome(id)) + '" aria-label="' + esc(nome(id)) + '">' + arte(id) + '</button>');
      arrastavel(it, function (item, x, y, sob) { tenta(item, sob && sob.closest('.alvo')); });
      band.appendChild(it);
    });
    diz(c.pre2 ? 'Monte a paisagem do ' + r.nome + '! Leve cada desenho para a sua sombra. Atenção: dois bichos não moram aqui. Deixe eles na caixa!' : 'Monte a paisagem do ' + r.nome + '! Arraste cada desenho até a sombra igual. Ou toque no desenho e depois na sombra.',
      { escrito: c.pre2 ? 'Leve cada desenho para a sua sombra. Dois bichos não são daqui!' : 'Leve cada desenho para a sombra igual!' });
  };

  /* 2. Descubra o animal: adivinha com pistas faladas. */
  JOGOS.animal = function (c) {
    var r = c.r, nR = c.pre2 ? 4 : 3, nO = c.pre2 ? 3 : 2, ordem = emb(r.animais).slice(0, nR), i = 0;
    var outros = []; outrasRegioes(c.k).forEach(function (k) { outros = outros.concat(R[k].animais.map(function (a) { return a.id; })); });
    c.rodadas(nR);
    async function rodada() {
      var a = ordem[i]; c.palco.innerHTML = '';
      c.palco.classList.add('com-misterio'); var mis = c.palco.appendChild(el('<div class="misterio" aria-hidden="true">?</div>')), area = c.palco.appendChild(el('<div></div>'));
      var pool = r.animais.map(function (x) { return x.id; }).filter(function (x) { return x !== a.id; });
      if (c.pre2) pool = emb(pool).slice(0, 1).concat(emb(outros).slice(0, 2)); // Pré II: mistura bichos de outras regiões
      var lista = amostra(pool.concat([a.id]), nO, a.id);
      diz('Adivinhe quem sou eu! ' + a.dicas.join(' '), { escrito: a.dicas.join(' ') });
      await escolher(c, area, lista, a.id, { quase: function (id) { return 'Esse é ' + artigo(id) + ' ' + nome(id) + '. Escute a pista de novo: ' + a.dicas[a.dicas.length - 1]; } });
      mis.innerHTML = arte(a.id); mis.style.fontSize = '0';
      diz('Isso! ' + a.nome + '! ' + a.fato, { escrito: a.nome + '!', guardar: false });
      c.marca(i); i++; await esp(3400);
      if (i < nR) rodada(); else c.fim({ descoberta: 'Descobri ' + ordem.map(function (x) { return x.nome; }).join(', ') + '.' });
    }
    rodada();
  };

  /* 3. Encontre a planta: procurar na paisagem. Pré I: com a figura de apoio. Pré II: só o nome e a dica, e plantas de outras regiões no meio. */
  JOGOS.planta = function (c) {
    var r = c.r, alvos = emb(r.plantas), i = 0;
    var itens = r.plantas.map(function (x) { return x.id; }).concat(r.animais.slice(0, c.pre2 ? 3 : 2).map(function (x) { return x.id; }), [r.lugares[1].id]);
    if (c.pre2) outrasRegioes(c.k).slice(0, 3).forEach(function (k, j) { itens.push(R[k].plantas[j % 3].id); });
    var POS = emb([{ x: 12, y: 95, w: 20 }, { x: 88, y: 95, w: 20 }, { x: 33, y: 70, w: 14 }, { x: 66, y: 72, w: 14 }, { x: 50, y: 98, w: 17 }, { x: 26, y: 99, w: 13 }, { x: 74, y: 99, w: 13 }, { x: 50, y: 64, w: 11 }, { x: 10, y: 66, w: 11 }, { x: 90, y: 66, w: 11 }]);
    c.rodadas(alvos.length);
    var cena = c.palco.appendChild(el('<div class="cena"><div class="fundo">' + fundo(c.k) + '</div></div>'));
    var erros = 0;
    emb(itens).forEach(function (id, j) {
      var p = POS[j % POS.length], b = el('<button type="button" class="esconde" data-id="' + id + '" aria-label="' + esc(nome(id)) + '" style="left:' + p.x + '%;top:' + p.y + '%;width:' + p.w + '%">' + arte(id) + '</button>');
      b.onclick = function () {
        var a = alvos[i]; if (!a || b.classList.contains('achou')) return;
        if (id === a.id) {
          b.classList.add('achou'); FX.certo(); estrela(b); c.marca(i); i++; erros = 0;
          cena.querySelectorAll('.esconde').forEach(function (x) { x.classList.remove('dica'); x.style.animation = ''; });
          diz('Achou! ' + a.fato, { escrito: a.nome + '!', guardar: false });
          setTimeout(function () { if (i < alvos.length) pede(); else c.fim({ descoberta: 'Encontrei ' + alvos.map(function (x) { return x.nome; }).join(', ') + ' no ' + r.nome + '.' }); }, 3200);
        } else {
          erros++; FX.quase(); M.falar('Esse é ' + artigo(id) + ' ' + nome(id) + '. Procure mais!', false);
          if (erros >= 2) { var cc = cena.querySelector('.esconde[data-id="' + a.id + '"]'); if (cc) cc.style.animation = 'dica 1.6s ease-in-out infinite'; }
        }
      };
      cena.appendChild(b);
    });
    function pede() { var a = alvos[i]; diz('Encontre ' + artigo(a.id) + ' ' + a.nome + '. ' + a.dica, { escrito: 'Encontre: ' + a.nome, ref: c.pre2 ? null : a.id }); }
    pede();
  };

  /* 4. Conheça os instrumentos: primeiro tocar cada um; depois adivinhar pelo som. */
  JOGOS.instrumentos = function (c) {
    var r = c.r, ins = r.instrumentos, ouvidos = {}, nR = c.pre2 ? 4 : 3, i = 0;
    c.rodadas(nR);
    var grade = c.palco.appendChild(el('<div class="opcoes" style="--n:3"></div>'));
    ins.forEach(function (x) {
      var b = el('<button type="button" class="opcao" aria-label="' + esc(x.nome) + '">' + arte(x.id) + '<span class="nome">' + esc(x.nome) + '</span></button>');
      b.onclick = function () {
        ac(); tocar(x.som); b.classList.remove('anim-toca'); void b.offsetWidth; b.classList.add('anim-toca');
        diz(x.fala, { escrito: x.nome, guardar: false }); ouvidos[x.id] = 1;
        if (Object.keys(ouvidos).length === ins.length && !grade.dataset.ok) { grade.dataset.ok = 1; setTimeout(fase2, 3600); }
      };
      grade.appendChild(b);
    });
    diz('Toque em cada instrumento para ouvir o som dele!', { escrito: 'Toque em cada instrumento para ouvir!' });
    var ordem = [];
    function fase2() { for (var k = 0; k < nR; k++) ordem.push(ins[k % ins.length]); ordem = emb(ordem); rodada(); }
    async function rodada() {
      var x = ordem[i]; c.palco.innerHTML = '';
      var bo = c.palco.appendChild(el('<button type="button" class="bt-ouvir">' + ICO.ouvir + 'Ouvir o som</button>'));
      bo.onclick = function () { tocar(x.som); };
      var area = c.palco.appendChild(el('<div></div>'));
      var lista = c.pre2 ? emb(ins.map(function (y) { return y.id; })) : amostra(ins.map(function (y) { return y.id; }), 2, x.id);
      diz('Escute! Qual instrumento está tocando?', { escrito: 'Qual instrumento está tocando?' });
      setTimeout(function () { tocar(x.som); }, 1700);
      await escolher(c, area, lista, x.id, { rotulo: !c.pre2, quase: function () { setTimeout(function () { tocar(x.som); }, 900); return 'Escute de novo.'; } });
      tocar(x.som); diz('Isso! É ' + artigo(x.id) + ' ' + x.nome + '!', { escrito: x.nome + '!', guardar: false });
      c.marca(i); i++; await esp(2600);
      if (i < nR) rodada(); else c.fim({ descoberta: 'Ouvi ' + ins.map(function (y) { return y.nome; }).join(', ') + ' do ' + r.nome + '.' });
    }
  };

  /* 5. Identifique a dança: ver as danças e depois reconhecê-las pela pista. */
  JOGOS.danca = function (c) {
    var r = c.r, vistas = {}, ordem = emb(r.dancas), i = 0;
    var outras = []; outrasRegioes(c.k).forEach(function (k) { outras = outras.concat(R[k].dancas.map(function (d) { return d.id; })); });
    c.rodadas(ordem.length);
    var grade = c.palco.appendChild(el('<div class="opcoes" style="--n:2;max-width:640px"></div>'));
    r.dancas.forEach(function (d) {
      var b = el('<button type="button" class="opcao" aria-label="' + esc(d.nome) + '">' + arte(d.id) + '<span class="nome">' + esc(d.nome) + '</span></button>');
      b.onclick = function () {
        ac(); var inst = r.instrumentos[vistas[d.id] ? 1 : 0]; tocar(inst.som);
        b.classList.remove('anim-danca'); void b.offsetWidth; b.classList.add('anim-danca');
        diz(d.fala, { escrito: d.nome, guardar: false }); vistas[d.id] = 1;
        if (Object.keys(vistas).length === r.dancas.length && !grade.dataset.ok) { grade.dataset.ok = 1; setTimeout(rodada, 5200); }
      };
      grade.appendChild(b);
    });
    diz('No ' + r.nome + ' tem muitas danças. Toque em cada uma para ver!', { escrito: 'Toque em cada dança para ver!' });
    async function rodada() {
      var d = ordem[i]; c.palco.innerHTML = ''; var area = c.palco.appendChild(el('<div></div>'));
      var lista = c.pre2 ? amostra(r.dancas.map(function (x) { return x.id; }).concat(emb(outras).slice(0, 1)), 3, d.id) : amostra(r.dancas.map(function (x) { return x.id; }), 2, d.id);
      diz('Qual é ' + (/^(Carimbó|Frevo|Forró|Siriri|Cururu|Samba|Pezinho|Fandango|Boi)/.test(d.nome) ? 'o ' : 'a ') + d.nome + '? ' + d.dica, { escrito: 'Qual é: ' + d.nome + '?' });
      await escolher(c, area, lista, d.id, { quase: function (id) { return 'Essa é a dança ' + nome(id) + '. ' + d.dica; } });
      var ok = area.querySelector('.certo'); if (ok) ok.classList.add('anim-danca');
      diz('Isso! ' + d.nome + ', ' + d.onde + '!', { escrito: d.nome + '!', guardar: false });
      c.marca(i); i++; await esp(3000);
      if (i < ordem.length) rodada(); else c.fim({ descoberta: 'Conheci as danças ' + r.dancas.map(function (x) { return x.nome; }).join(' e ') + '.' });
    }
  };

  /* 6. Monte o prato típico: pôr os ingredientes na panela e mexer. Pré II: um de cada vez, na ordem pedida, e com ingredientes que não são da receita. */
  JOGOS.prato = function (c) {
    var r = c.r, p = r.prato, ing = p.ing.map(function (x) { return x.id; }), fora = [], idx = 0, mexidas = 0;
    if (c.pre2) { var todosIng = []; outrasRegioes(c.k).forEach(function (k) { R[k].prato.ing.forEach(function (x) { if (ing.indexOf(x.id) < 0 && todosIng.indexOf(x.id) < 0) todosIng.push(x.id); }); }); fora = emb(todosIng).slice(0, 2); }
    c.rodadas(ing.length + 1);
    var box = c.palco.appendChild(el('<div class="panela-box" role="button" tabindex="0" aria-label="Panela">' + PANELA + '<div class="dentro"></div><div class="prato-final">' + arte(p.id) + '</div></div>'));
    var band = c.palco.appendChild(el('<div class="bandeja"></div>')), dentro = $('.dentro', box);
    function pedeProx() { var x = p.ing[idx]; if (!x || !document.body.contains(box)) return; diz('Agora coloque ' + artigo(x.id) + ' ' + x.nome + '.', { escrito: 'Coloque: ' + x.nome, ref: null }); }
    function poe(it) {
      var id = it.dataset.id;
      if (fora.indexOf(id) >= 0) { FX.quase(); diz(nome(id) + ' não vai no ' + p.nome + '. Esse fica de fora!', { guardar: false }); it.classList.add('usado'); return; }
      if (c.pre2 && id !== p.ing[idx].id) { FX.quase(); M.falar('Ainda não. Agora é ' + artigo(p.ing[idx].id) + ' ' + p.ing[idx].nome + '.', false); var cc = band.querySelector('[data-id="' + p.ing[idx].id + '"]'); if (cc) { cc.classList.add('opcao'); cc.style.animation = 'dica 1.6s ease-in-out 2'; } return; }
      it.classList.add('usado'); dentro.appendChild(el('<span>' + arte(id) + '</span>')); FX.certo(); estrela(box);
      c.marca(dentro.children.length - 1); idx++;
      if (dentro.children.length === ing.length) { band.querySelectorAll('.adesivo').forEach(function (x) { x.classList.add('usado'); }); mexer(); }
      else if (c.pre2) pedeProx(); else M.falar(nome(id) + '!', false);
    }
    function mexer() {
      var col = box.appendChild(el('<span style="position:absolute;right:-6%;top:-12%;width:38%">' + ICO.colher + '</span>'));
      diz('Agora mexa a panela! Toque nela três vezes.', { escrito: 'Toque na panela 3 vezes para mexer!' });
      box.onclick = function () {
        if (box.classList.contains('pronto')) return; mexidas++; col.classList.remove('colher'); void col.offsetWidth; col.classList.add('colher'); FX.toque();
        if (mexidas >= 3) { col.remove(); dentro.innerHTML = ''; box.classList.add('pronto'); FX.festa(); brilhoEm(box); c.marca(ing.length);
          diz('Ficou pronto o ' + p.nome + '! ' + p.fato, { escrito: p.nome + '!', guardar: false }); setTimeout(function () { c.fim({ descoberta: 'Fiz ' + p.nome + ' com ' + p.ing.map(function (x) { return x.nome.toLowerCase(); }).join(', ') + '.' }); }, 4200); }
      };
      box.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); box.onclick(); } };
    }
    box.addEventListener('click', function () { if (!box.classList.contains('pronto') && mexidas === 0) soltarSelecionado(poe); });
    emb(ing.concat(fora)).forEach(function (id) {
      var it = el('<button type="button" class="adesivo" data-id="' + id + '" data-nome="' + esc(nome(id)) + '" aria-label="' + esc(nome(id)) + '">' + arte(id) + '</button>');
      arrastavel(it, function (item, x, y, sob) { if (sob && sob.closest('.panela-box')) poe(item); else { FX.quase(); M.falar('Leve até a panela!', false); } });
      band.appendChild(it);
    });
    if (c.pre2) { diz('Vamos fazer ' + p.nome + '! Escute com atenção e coloque um ingrediente de cada vez. Dois não são da receita!', { escrito: 'Vamos fazer ' + p.nome + '!' }); setTimeout(pedeProx, 4800); }
    else diz('Vamos fazer ' + p.nome + '! Leve todos os ingredientes para a panela.', { escrito: 'Leve os ingredientes para a panela!' });
  };

  /* 7. Jogo da memória. Pré I: 3 pares. Pré II: 6 pares. */
  JOGOS.memoria = function (c) {
    var r = c.r, base = r.animais.concat(r.plantas, r.lugares, r.instrumentos).map(function (x) { return x.id; });
    var pares = emb(base).slice(0, c.pre2 ? 6 : 3), cartas = emb(pares.concat(pares)), abertas = [], achados = 0, trava = false;
    c.rodadas(pares.length);
    var g = c.palco.appendChild(el('<div class="cartas" style="--c:' + (c.pre2 ? 4 : 3) + '"></div>'));
    var col = (innerWidth < 520 && c.pre2) ? 3 : (c.pre2 ? 4 : 3); g.style.setProperty('--c', col); g.style.setProperty('--l', Math.ceil(cartas.length / col));
    cartas.forEach(function (id) {
      var b = el('<button type="button" class="carta" aria-label="Carta virada"><span class="in"><span class="f">' + ICO.sol + '</span><span class="v">' + arte(id) + '</span></span></button>');
      b.onclick = function () {
        if (trava || b.classList.contains('virada') || b.classList.contains('par')) return;
        b.classList.add('virada'); b.setAttribute('aria-label', nome(id)); FX.toque(); M.falar(nome(id), false); abertas.push({ b: b, id: id });
        if (abertas.length === 2) {
          trava = true; var a = abertas[0], z = abertas[1];
          setTimeout(function () {
            if (a.id === z.id) { a.b.classList.add('par'); z.b.classList.add('par'); FX.certo(); estrela(z.b); c.marca(achados); achados++; M.falar('Par! ' + nome(id) + '!', false);
              if (achados === pares.length) setTimeout(function () { c.fim({ descoberta: 'Achei todos os pares do ' + r.nome + '.' }); }, 1500); }
            else { a.b.classList.remove('virada'); z.b.classList.remove('virada'); a.b.setAttribute('aria-label', 'Carta virada'); z.b.setAttribute('aria-label', 'Carta virada'); }
            abertas = []; trava = false;
          }, 1100);
        }
      };
      g.appendChild(b);
    });
    diz('Jogo da memória! Vire duas cartas e encontre os pares iguais.', { escrito: 'Encontre os pares iguais!' });
  };

  /* 8. Quebra-cabeça do mapa. Pré I: só esta região e uma vizinha. Pré II: as cinco regiões. */
  var VIZ = { norte: 'nordeste', nordeste: 'norte', centrooeste: 'sudeste', sudeste: 'centrooeste', sul: 'sudeste' };
  JOGOS.mapa = function (c) {
    var r = c.r, faltam = c.pre2 ? D.ORDEM.slice() : [c.k, VIZ[c.k]], postas = 0;
    c.rodadas(faltam.length); c.palco.classList.add('lado');
    var s = '<svg viewBox="-40 -30 1080 1090" role="img" aria-label="Mapa do Brasil para montar">';
    D.ORDEM.forEach(function (k) { var g = MAPA.reg[k]; s += faltam.indexOf(k) >= 0 ? '<path class="buraco" data-r="' + k + '" d="' + g.d + '"/>' : '<path d="' + g.d + '" fill="' + R[k].cor + '" stroke="#fff" stroke-width="5"/>'; });
    s += '<g class="postas"></g></svg>';
    var mj = c.palco.appendChild(el('<div class="mapa-jogo">' + s + '</div>')), svg = $('svg', mj), band = c.palco.appendChild(el('<div class="bandeja"></div>'));
    function noMapa(x, y) { var pt = svg.createSVGPoint(); pt.x = x; pt.y = y; var m = svg.getScreenCTM(); if (!m) return null; return pt.matrixTransform(m.inverse()); }
    function qualBuraco(x, y) {
      var p = noMapa(x, y); if (!p) return null; var melhor = null, dm = 1e9;
      svg.querySelectorAll('.buraco').forEach(function (b) { var k = b.dataset.r, cc = MAPA.reg[k].c, d = Math.hypot(p.x - cc[0], p.y - cc[1]); try { if (b.isPointInFill && b.isPointInFill(Object.assign(svg.createSVGPoint(), { x: p.x, y: p.y }))) d = 0; } catch (e) {} if (d < dm) { dm = d; melhor = k; } });
      return dm < 170 ? melhor : null;
    }
    function poe(it, k) {
      var id = it.dataset.r;
      if (k !== id) { FX.quase(); var b = svg.querySelector('.buraco[data-r="' + id + '"]'); if (b) { b.classList.add('destaca'); setTimeout(function () { b.classList.remove('destaca'); }, 1600); } diz('Quase! O ' + R[id].nome + ' fica neste lugar que está piscando.', { guardar: false }); return; }
      var b2 = svg.querySelector('.buraco[data-r="' + id + '"]'); b2.setAttribute('class', ''); b2.setAttribute('fill', R[id].cor); b2.setAttribute('stroke', '#fff'); b2.setAttribute('stroke-width', '5');
      it.classList.add('usado'); FX.certo(); estrela(mj); c.marca(postas); postas++;
      diz(R[id].nome + '! ' + (id === c.k ? 'É aqui que estamos!' : ''), { escrito: R[id].nome + '!', guardar: false });
      if (postas === faltam.length) setTimeout(function () { diz('O mapa do Brasil está completo!', { guardar: false }); setTimeout(function () { c.fim({ descoberta: 'Montei o mapa do Brasil e achei o ' + r.nome + '.' }); }, 1800); }, 1600);
    }
    svg.addEventListener('click', function (e) { if (!selecionado) return; var k = qualBuraco(e.clientX, e.clientY); if (k) soltarSelecionado(function (it) { poe(it, k); }); });
    emb(faltam).forEach(function (k) {
      var g = MAPA.reg[k], bx = caixa(g.d), pad = 14;
      var it = el('<button type="button" class="peca-mapa" data-r="' + k + '" data-nome="' + R[k].nome + '" aria-label="Peça ' + R[k].nome + '"><svg viewBox="' + (bx.x - pad) + ' ' + (bx.y - pad) + ' ' + (bx.w + 2 * pad) + ' ' + (bx.h + 2 * pad) + '"><path d="' + g.d + '" fill="' + R[k].cor + '" stroke="#fff" stroke-width="6"/></svg></button>');
      arrastavel(it, function (item, x, y) { var kk = qualBuraco(x, y); if (kk) poe(item, kk); else { FX.quase(); M.falar('Leve a peça até o mapa.', false); } });
      band.appendChild(it);
    });
    diz(c.pre2 ? 'Monte o mapa do Brasil! Leve cada região para o seu lugar.' : 'Monte o mapa! Leve as peças para os buracos do mapa. O ' + r.nome + ' é a peça ' + ({ norte: 'verde', nordeste: 'laranja', centrooeste: 'amarela', sudeste: 'azul', sul: 'roxa' })[c.k] + '.',
      { escrito: 'Leve cada peça para o seu lugar no mapa!' });
  };

  /* 9. Descubra a brincadeira: pela sombra e pela pista. */
  JOGOS.brincadeira = function (c) {
    var r = c.r, chaves = Object.keys(D.BRINQ), nR = c.pre2 ? 3 : 2, ordem = [r.brincadeira].concat(emb(chaves.filter(function (x) { return x !== r.brincadeira; })).slice(0, nR - 1)), i = 0;
    c.rodadas(nR);
    async function rodada() {
      var b = D.BRINQ[ordem[i]]; c.palco.innerHTML = ''; var area = c.palco.appendChild(el('<div></div>'));
      var lista = amostra(chaves.map(function (k) { return D.BRINQ[k].id; }), c.pre2 ? 3 : 2, b.id);
      diz('Qual é a brincadeira? ' + b.dica, { escrito: b.dica });
      await escolher(c, area, lista, b.id, { sombra: true, quase: function () { return 'Não é essa. Escute: ' + b.dica; } });
      var ok = area.querySelector('.certo'); if (ok) ok.classList.add('anim-' + b.anima);
      diz(b.nome + '! ' + b.fato, { escrito: b.nome + '!', guardar: false });
      c.marca(i); i++; await esp(4200);
      if (i < nR) rodada(); else c.fim({ descoberta: 'Brinquei de adivinhar: ' + ordem.map(function (k) { return D.BRINQ[k].nome.toLowerCase(); }).join(', ') + '.' });
    }
    rodada();
  };

  /* 10. Álbum de viagem: colar as figurinhas ganhas nos 9 jogos e receber o carimbo. */
  var ALB = 'me:brasil-album';
  function colados() { try { return JSON.parse(localStorage.getItem(ALB)) || {}; } catch (e) { return {}; } }
  function colar(id) { var c = colados(); c[id] = 1; try { localStorage.setItem(ALB, JSON.stringify(c)); } catch (e) {} }
  JOGOS.album = function (c) {
    var r = c.r, jogos = D.JOGOS.filter(function (j) { return j.id !== 'album'; }), ganhos = jogos.filter(function (j) { return feito(c.k, j.id); }), ja = colados();
    var pend = ganhos.filter(function (j) { return !ja[c.k + '-' + j.id]; });
    c.rodadas(Math.max(pend.length, 1));
    var alb = c.palco.appendChild(el('<div class="album"></div>')), band = c.palco.appendChild(el('<div class="bandeja"></div>')), n = 0;
    jogos.forEach(function (j, idx) {
      var fid = figDoJogo(r, j.id), tem = ja[c.k + '-' + j.id];
      var v = el('<button type="button" class="vaga' + (tem ? ' colada' : '') + '" data-j="' + j.id + '" style="--r:' + ((idx % 3) - 1) * 3 + 'deg" aria-label="' + esc(j.titulo) + '">' + (tem ? arte(fid) : (feito(c.k, j.id) ? '<span class="silhueta" style="width:100%;height:100%">' + arte(fid) + '</span>' : '<span class="falta">' + j.titulo + '</span>')) + '</button>');
      v.onclick = function () {
        if (v.classList.contains('colada')) { M.falar(nome(fid), false); return; }
        if (!feito(c.k, j.id)) { diz('Esta figurinha você ganha no jogo ' + j.titulo + '. Quer jogar?', { escrito: 'Jogue: ' + j.titulo, guardar: false }); setTimeout(function () { location.hash = 'r=' + c.k + '&j=' + j.id; }, 2600); return; }
        soltarSelecionado(function (it) { gruda(it, v); });
      };
      alb.appendChild(v);
    });
    function gruda(it, v) {
      if (!v || it.dataset.j !== v.dataset.j) { FX.quase(); var cc = alb.querySelector('.vaga[data-j="' + it.dataset.j + '"]'); if (cc) { cc.classList.add('destaca'); setTimeout(function () { cc.classList.remove('destaca'); }, 1600); } M.falar('Procure o lugar com a sombra igual.', false); return; }
      var fid = figDoJogo(r, v.dataset.j); v.classList.add('colada'); v.innerHTML = arte(fid); it.classList.add('usado'); colar(c.k + '-' + v.dataset.j); FX.certo(); estrela(v); c.marca(n); n++;
      M.falar(nome(fid) + '!', false); if (n === pend.length) setTimeout(carimbar, 1500);
    }
    pend.forEach(function (j) {
      var fid = figDoJogo(r, j.id), it = el('<button type="button" class="adesivo" data-j="' + j.id + '" data-nome="' + esc(nome(fid)) + '" aria-label="Figurinha ' + esc(nome(fid)) + '">' + arte(fid) + '</button>');
      arrastavel(it, function (item, x, y, sob) { gruda(item, sob && sob.closest('.vaga')); }); band.appendChild(it);
    });
    if (!pend.length) band.innerHTML = '<p class="kid" style="margin:auto;text-align:center">' + (ganhos.length ? 'Todas as figurinhas já estão coladas!' : 'Jogue para ganhar figurinhas!') + '</p>';
    function carimbar() {
      c.palco.innerHTML = '';
      var pg = c.palco.appendChild(el('<div class="passaporte" style="max-width:520px"><div class="pp-capa">' + lele() + '<h2>Passaporte do Brasil</h2></div><div class="pp-pag"><span class="carimbo tem novo" style="width:min(220px,60vw);margin:auto">' + arte('carimbo_' + c.k) + '</span><b>' + r.nome + '</b></div></div>'));
      FX.carimbo(); brilhoEm(pg); c.marca(0);
      diz('Pá! Você ganhou o carimbo do ' + r.nome + '!', { escrito: 'Carimbo do ' + r.nome + '!', guardar: false });
      setTimeout(function () { c.fim({ descoberta: 'Ganhei o carimbo do ' + r.nome + ' no passaporte.' }); }, 2600);
    }
    if (!pend.length) {
      var bt = c.palco.appendChild(el('<p style="text-align:center;margin-top:14px"><button type="button" class="bt forte">Carimbar o passaporte</button></p>'));
      bt.querySelector('button').onclick = carimbar;
      diz(ganhos.length ? 'Seu álbum do ' + r.nome + '! Toque no botão para carimbar o passaporte.' : 'Este é o álbum do ' + r.nome + '. Cada jogo dá uma figurinha. Mas você já pode carimbar o passaporte!', { escrito: 'Carimbe o passaporte!' });
    } else diz('Seu álbum de viagem! Cole cada figurinha no lugar da sombra igual.', { escrito: 'Cole cada figurinha na sombra igual!' });
  };

  /* ===== PASSAPORTE DO BRASIL ===== */
  function telaPassaporte() {
    limpa(); document.documentElement.style.setProperty('--cor', '#1F6E45'); document.documentElement.style.setProperty('--cor2', '#CDEBD9');
    var p = prog(), figs = p.figurinhas || {};
    var v = app.appendChild(el('<section><div class="reg-topo"><a class="bt" href="#">' + ICO.mapa + 'Mapa</a></div>' + falaBloco() + '<div class="passaporte"><div class="pp-capa">' + lele() + '<h2>Passaporte do Brasil</h2></div><div class="pp-paginas"></div></div>' +
      '<p style="text-align:center;margin-top:16px"><a class="bt" href="/passaporte/">Meu Passaporte Encantado</a></p></section>'));
    var pags = $('.pp-paginas', v), n = 0;
    D.ORDEM.forEach(function (k) {
      var r = R[k], tem = temCarimbo(k); if (tem) n++;
      var mine = Object.keys(figs).filter(function (id) { return id.indexOf(k + '-') === 0 && id.indexOf('carimbo_') < 0; });
      var pg = el('<a class="pp-pag" href="#r=' + k + '" style="text-decoration:none;color:inherit"><span class="carimbo' + (tem ? ' tem' : '') + '">' + (tem ? arte('carimbo_' + k) : r.nome) + '</span><b style="color:' + r.cor + '">' + r.nome + '</b><small>' + mine.length + ' de 9 figurinhas</small><span class="pp-figs"></span></a>');
      mine.slice(0, 9).forEach(function (id) { pg.querySelector('.pp-figs').appendChild(el('<span>' + arte(id.slice(k.length + 1)) + '</span>')); });
      pags.appendChild(pg);
    });
    balaoAtual = $('.balao', v);
    diz(n === 5 ? 'Você tem os cinco carimbos! Você é um Viajante do Brasil!' : n ? 'Você já tem ' + n + (n > 1 ? ' carimbos' : ' carimbo') + '. Faltam ' + (5 - n) + '. Termine o álbum de uma região para ganhar o carimbo!' : 'Este é o seu passaporte. Termine o álbum de viagem de uma região para ganhar o carimbo dela!',
      { escrito: n === 5 ? 'Você tem os 5 carimbos!' : 'Carimbos: ' + n + ' de 5' });
  }

  /* ---------- início ---------- */
  M.iniciar('brasil', { selo: '/brasil/figurinhas/selo.svg' });
  if (M.botaoAjustes) M.botaoAjustes();
  if (M.botaoRepetir) M.botaoRepetir();
  document.addEventListener('pointerdown', function () { ac(); }, { once: true });
  rota();
})();
