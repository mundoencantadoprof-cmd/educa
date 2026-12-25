/* Fadinha Lumi: componente reutilizável do Mundo Encantado.
 *
 * Ilustrações em camadas (WebP com transparência, pasta img/) + SVG para o que se mexe:
 * asas (batem sozinhas), pálpebras (piscam), mãos (acenam, apontam, gesticulam),
 * corpo (flutua, pula, voa) e brilhos. Cada imagem é um arquivo separado: dá para
 * trocar qualquer desenho sem mexer no código.
 *
 * Uso rápido:
 *   <link rel="stylesheet" href="/comum/lumi/lumi.css">
 *   <script src="/comum/lumi/lumi.js"></script>
 *   const lumi = Lumi.criar(document.getElementById('guia'), { pose: 'acenando', balao: 'direita' });
 *   lumi.pose('apontando');                 // troca de pose com transição suave
 *   lumi.falar('VAMOS BRINCAR?');           // balão + narração (usa Mundo.falar se existir)
 *   lumi.voarAte('40%', '30%', { depois: 'acenando' });   // voa até outro ponto (container absoluto)
 *   Lumi.imagem('livro')                    // endereço da ilustração inteira (para <img>)
 */
(function () {
  'use strict';

  var BASE = (function () {
    var s = document.currentScript && document.currentScript.src;
    return s ? s.replace(/[^/]*$/, '') : '/comum/lumi/';
  })();
  var IMG = BASE + 'img/';

  /* Quadro comum: todas as poses usam a mesma escala (626 x 860) e ficam nesta caixa,
     com espaço para as asas. */
  var VB = { x: -150, y: -70, w: 926, h: 990 };
  var ASA = { w: 496, h: 620, rx: 486, ry: 570 };   // raiz da asa (onde encosta nas costas)

  /* olhos: [cx, cy, rx, ry] na ilustração; ang = inclinação da cabeça.
     partes: pedaços recortados que se mexem sozinhos (px, py = ponto de giro).
     asas: x, y = costas; s = escala; r = abertura (graus). */
  var POSES = {
    'boas-vindas': { nome: 'Boas-vindas', anim: 'balanca',
      olhos: [[258, 230, 28, 26], [367, 210, 28, 27]], ang: -10,
      asas: { x: 312, y: 372, s: .66, r: 4 } },
    acenando: { nome: 'Acenando', anim: 'balanca', base: true,
      partes: [{ nome: 'mao', x: 481, y: 171, w: 72, h: 80, px: 501, py: 240, anim: 'aceno' }],
      olhos: [[255, 225, 26, 26], [355, 194, 26, 25]], ang: -17,
      asas: { x: 305, y: 368, s: .66, r: 4 } },
    apontando: { nome: 'Apontando', anim: 'inclina', base: true,
      partes: [{ nome: 'mao', x: 537, y: 239, w: 85, h: 66, px: 550, py: 283, anim: 'aponta' }],
      olhos: [[279, 220, 27, 26], [377, 191, 20, 24]], ang: -16,
      asas: { x: 318, y: 372, s: .64, r: 6 } },
    voando: { nome: 'Voando', anim: 'voo', img: { x: -50, y: 30, w: 727, h: 760 },
      olhos: [[351, 221, 29, 26], [455, 196, 23, 26]], ang: -13,
      asas: { x: 300, y: 390, s: .68, re: 28, rd: -30 }, fx: 'rastro', toque: [330, 440, 230, 300] },
    comemorando: { nome: 'Comemorando', anim: 'pulo', base: true, fechados: true,
      partes: [{ nome: 'mao', x: 476, y: 139, w: 83, h: 110, px: 497, py: 238, anim: 'mexe' },
               { nome: 'varinha', x: 38, y: 74, w: 113, h: 177, px: 124, py: 240, anim: 'varinha' }],
      olhos: [], ang: -8, asas: { x: 310, y: 372, s: .68, r: -2 }, fx: 'confete' },
    incentivando: { nome: 'Incentivando', anim: 'acena-cabeca',
      olhos: [[255, 224, 26, 26], [357, 193, 27, 26]], ang: -17,
      asas: { x: 306, y: 372, s: .66, r: 4 } },
    pensando: { nome: 'Pensando', anim: 'balanca',
      olhos: [[267, 228, 27, 26], [364, 191, 22, 24]], ang: -21,
      asas: { x: 312, y: 372, s: .64, r: 4 }, fx: 'ideia' },
    livro: { nome: 'Com o livro', anim: 'balanca',
      olhos: [[256, 223, 27, 26], [363, 202, 26, 26]], ang: -11,
      asas: { x: 310, y: 372, s: .66, r: 4 }, fx: 'livro' },
    estrela: { nome: 'Com a estrela', anim: 'balanca',
      olhos: [[234, 242, 24, 23], [321, 208, 22, 22]], ang: -21,
      asas: { x: 300, y: 380, s: .64, r: 4 }, fx: 'estrela' },
    explicando: { nome: 'Explicando', anim: 'balanca', base: true,
      partes: [{ nome: 'mao', x: 509, y: 315, w: 96, h: 67, px: 522, py: 358, anim: 'gesto' }],
      olhos: [[240, 221, 28, 26], [345, 197, 25, 25]], ang: -13,
      asas: { x: 300, y: 372, s: .66, r: 4 } }
  };
  var ORDEM = ['boas-vindas', 'acenando', 'apontando', 'voando', 'comemorando',
               'incentivando', 'pensando', 'livro', 'estrela', 'explicando'];

  var seq = 0;
  function f(n) { return Math.round(n * 10) / 10; }

  /* brilho de quatro pontas (curvas, não um polígono reto) */
  function brilho(x, y, r, cls, atraso) {
    var k = r * .28;
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ')"><path class="' + (cls || '') + '"' +
      (atraso != null ? ' style="animation-delay:' + atraso + 's"' : '') +
      ' d="M0 ' + (-r) + 'C' + k + ' ' + (-k) + ' ' + k + ' ' + (-k) + ' ' + r + ' 0C' + k + ' ' + k + ' ' + k + ' ' + k +
      ' 0 ' + r + 'C' + (-k) + ' ' + k + ' ' + (-k) + ' ' + k + ' ' + (-r) + ' 0C' + (-k) + ' ' + (-k) + ' ' + (-k) + ' ' + (-k) + ' 0 ' + (-r) + 'Z"' +
      ' fill="url(#lmOuro' + '__ID__)"/></g>';
  }

  function asaSvg(a, lado, id) {
    // lado 1 = asa esquerda da tela; -1 = espelhada para a direita
    var r = lado > 0 ? (a.re != null ? a.re : a.r) : (a.rd != null ? a.rd : a.r);
    var t = 'translate(' + a.x + ' ' + a.y + ')' + (lado < 0 ? ' scale(-1 1)' : '') +
            ' rotate(' + (-r) + ') scale(' + a.s + ')';
    return '<g transform="' + t + '"><g class="lm-bate lm-bate-' + (lado > 0 ? 'e' : 'd') + '">' +
      '<image href="' + IMG + 'asa.webp" x="' + (-ASA.rx) + '" y="' + (-ASA.ry) + '" width="' + ASA.w + '" height="' + ASA.h + '" opacity=".93"/>' +
      '</g></g>';
  }

  function olhoSvg(o, ang, id, i) {
    var cx = o[0], cy = o[1], rx = o[2] + 3, ry = o[3] + 3, cid = 'lmOlho' + id + '_' + i;
    var sobe = -(ry * 2.4);
    // pálpebra: pele com degradê, borda de baixo curva e cílios
    var lid = 'M' + (-rx - 3) + ' ' + (-ry * 3) + 'H' + (rx + 3) + 'V' + f(ry * .3) +
      'Q0 ' + f(ry * .75) + ' ' + (-rx - 3) + ' ' + f(ry * .3) + 'Z';
    var cilio = 'M' + f(-rx * .95) + ' ' + f(ry * .28) + 'Q0 ' + f(ry * .72) + ' ' + f(rx * .95) + ' ' + f(ry * .28);
    var ponta = i === 0 ? 'M' + f(-rx * .9) + ' ' + f(ry * .3) + 'q-6 2 -9 -3' : 'M' + f(rx * .9) + ' ' + f(ry * .3) + 'q6 2 9 -3';
    return '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + ang + ')">' +
      '<clipPath id="' + cid + '"><ellipse rx="' + rx + '" ry="' + ry + '"/></clipPath>' +
      '<g clip-path="url(#' + cid + ')"><g class="lm-palpebra" style="--sobe:' + f(sobe) + 'px;transform:translateY(' + f(sobe) + 'px)">' +
      '<path d="' + lid + '" fill="url(#lmPele' + id + ')"/>' +
      '<path d="' + cilio + '" fill="none" stroke="#4A2A22" stroke-width="3.4" stroke-linecap="round"/>' +
      '<path d="' + ponta + '" fill="none" stroke="#4A2A22" stroke-width="2.6" stroke-linecap="round"/>' +
      '</g></g></g>';
  }

  function fxSvg(p) {
    var s = '';
    if (p.fx === 'rastro') {
      [[-60, 470, 16, 0], [-10, 520, 11, .4], [-90, 560, 9, .8], [30, 600, 13, 1.2], [-40, 650, 8, 1.6]].forEach(function (b) {
        s += brilho(b[0], b[1], b[2], 'lm-cintila me-enfeite', b[3]);
      });
    } else if (p.fx === 'confete') {
      [[60, 330, 14, 0], [560, 300, 16, .3], [600, 120, 10, .6], [20, 110, 9, .9], [520, 40, 12, 1.2]].forEach(function (b) {
        s += brilho(b[0], b[1], b[2], 'lm-cintila me-enfeite', b[3]);
      });
    } else if (p.fx === 'ideia') {
      s += '<g class="me-enfeite">' +
        '<circle class="lm-bolha" cx="470" cy="120" r="9" fill="#fff" stroke="#C9B4F2" stroke-width="2.5"/>' +
        '<circle class="lm-bolha" style="animation-delay:.5s" cx="505" cy="70" r="13" fill="#fff" stroke="#C9B4F2" stroke-width="2.5"/>' +
        '<g class="lm-bolha" style="animation-delay:1s">' + brilho(552, 18, 20, '') + '</g></g>';
    } else if (p.fx === 'livro') {
      [[250, 520, 12, 0], [360, 500, 9, .7], [300, 470, 14, 1.4]].forEach(function (b) {
        s += brilho(b[0], b[1], b[2], 'lm-sobe me-enfeite', b[3]);
      });
    } else if (p.fx === 'estrela') {
      s = '<g class="me-enfeite"><circle class="lm-aura" cx="375" cy="85" r="105" fill="url(#lmAura__ID__)"/>' +
        brilho(470, 20, 14, 'lm-cintila', 0) + brilho(280, 30, 10, 'lm-cintila', .6) + brilho(480, 150, 9, 'lm-cintila', 1.1) + '</g>';
    }
    return s;
  }

  function cena(nome, id) {
    var p = POSES[nome], im = p.img || { x: 0, y: 0, w: 626, h: 860 };
    var arquivo = IMG + nome + (p.base ? '-base' : '') + '.webp';
    var toque = p.toque || [312, 470, 175, 380];
    var s = '<g class="lm-cena lm-a-' + p.anim + '" data-pose="' + nome + '">' +
      '<ellipse class="lm-sombra" cx="312" cy="' + (nome === 'voando' ? 905 : 848) + '" rx="' + (nome === 'voando' ? 150 : 190) + '" ry="' + (nome === 'voando' ? 18 : 26) + '" fill="#2B2D63" opacity="' + (nome === 'voando' ? .1 : .2) + '"/>' +
      '<g class="lm-flutua"><g class="lm-corpo">' +
      asaSvg(p.asas, 1, id) + asaSvg(p.asas, -1, id) +
      '<g transform="translate(' + im.x + ' ' + im.y + ')">' +
      '<image href="' + arquivo + '" width="' + im.w + '" height="' + im.h + '"/>';
    (p.partes || []).forEach(function (q) {
      s += '<g transform="translate(' + q.px + ' ' + q.py + ')"><g class="lm-parte lm-p-' + q.anim + '">' +
        '<image href="' + IMG + nome + '-' + q.nome + '.webp" x="' + (q.x - q.px) + '" y="' + (q.y - q.py) + '" width="' + q.w + '" height="' + q.h + '"/></g></g>';
    });
    if (!p.fechados) p.olhos.forEach(function (o, i) { s += olhoSvg(o, p.ang, id + nome.replace(/\W/g, ''), i); });
    s += '</g>' + fxSvg(p) +
      '<ellipse class="lm-toque" cx="' + toque[0] + '" cy="' + toque[1] + '" rx="' + toque[2] + '" ry="' + toque[3] + '"/>' +
      '</g></g></g>';
    return s.replace(/__ID__/g, id).replace(/url\(#lmPele([^)]*)\)/g, 'url(#lmPele' + id + ')');
  }

  function defs(id) {
    return '<defs>' +
      '<linearGradient id="lmPele' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE3CF"/><stop offset=".75" stop-color="#FBCBAB"/><stop offset="1" stop-color="#EFB08C"/></linearGradient>' +
      '<linearGradient id="lmOuro' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF6C2"/><stop offset=".5" stop-color="#FFD54F"/><stop offset="1" stop-color="#F2A81D"/></linearGradient>' +
      '<radialGradient id="lmAura' + id + '"><stop offset="0" stop-color="#FFF4B8" stop-opacity=".85"/><stop offset=".55" stop-color="#FFE27A" stop-opacity=".35"/><stop offset="1" stop-color="#FFE27A" stop-opacity="0"/></radialGradient>' +
      '</defs>';
  }

  /* ---------- som, voz e calma (usa a base comum quando existe) ---------- */
  function lerBcl(k, d) { try { var v = localStorage.getItem('bcl:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function calmo() {
    if (window.Mundo && typeof Mundo.calmo === 'function') return Mundo.calmo() || (Mundo.baixoEstimulo && Mundo.baixoEstimulo());
    if (document.documentElement.classList.contains('me-calmo')) return true;
    var a = lerBcl('acc', null); if (a && typeof a.calmo === 'boolean') return a.calmo;
    try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }
  /* A Lumi é uma fada: sempre voz feminina em português (mesma escolha de /comum/mundo.js).
     Se o aparelho só tiver voz masculina, o tom sobe. */
  var VOZ_FEM = /francisca|thalita|maria|luciana|leila|yara|vit[oó]ria|brenda|elza|fernanda|giovanna|manuela|let[ií]cia|raquel|camila|joana|google portugu[eê]s|female|feminin|mulher/i,
      VOZ_MASC = /daniel|ant[oô]nio|felipe|val[eé]rio|humberto|donato|f[aá]bio|julio|nicolau|male|masculin|homem/i,
      PREF = ['francisca', 'thalita', 'google', 'luciana', 'maria'];
  var vozPt = null, vozFem = false;
  function acharVoz() {
    try {
      var v = speechSynthesis.getVoices();
      var br = v.filter(function (x) { return /^pt[-_]BR/i.test(x.lang); }), pt = v.filter(function (x) { return /^pt/i.test(x.lang); });
      var nota = function (x) { var n = x.name.toLowerCase(), i = -1; PREF.some(function (p, k) { if (n.indexOf(p) >= 0) { i = k; return true; } return false; }); return (i < 0 ? 9 : i) - (/natural|online|neural/.test(n) ? 0.5 : 0); };
      var fem = function (l) { return l.filter(function (x) { return VOZ_FEM.test(x.name) && !/\bmale\b/i.test(x.name); }).sort(function (a, b) { return nota(a) - nota(b); })[0] || null; };
      var neutra = function (l) { return l.filter(function (x) { return !VOZ_MASC.test(x.name); })[0] || null; };
      vozPt = fem(br) || fem(pt) || neutra(br) || neutra(pt) || br[0] || pt[0] || null;
      vozFem = !!(vozPt && VOZ_FEM.test(vozPt.name) && !/\bmale\b/i.test(vozPt.name));
    } catch (e) {}
  }
  try { acharVoz(); speechSynthesis.addEventListener('voiceschanged', acharVoz); } catch (e) {}
  function narrar(texto, orientar, fim) {
    if (window.Mundo && typeof Mundo.falar === 'function') {
      if (orientar && Mundo.orientar) Mundo.orientar(texto); else Mundo.falar(texto);
      return false;   // a base comum cuida da voz
    }
    if (lerBcl('som', true) === false) return false;
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(texto); u.lang = 'pt-BR'; if (vozPt) u.voice = vozPt;
      u.rate = lerBcl('vel', 0.95) || 0.95; u.pitch = vozFem ? 1.15 : 1.35; if (fim) u.onend = fim;
      speechSynthesis.speak(u); return true;
    } catch (e) { return false; }
  }
  function maiusculas(t) { try { return String(t).toLocaleUpperCase('pt-BR'); } catch (e) { return String(t).toUpperCase(); } }

  /* ---------- componente ---------- */
  function criar(el, o) {
    o = o || {};
    var id = 'L' + (++seq);
    el.classList.add('lumi');
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', o.rotulo || 'Fadinha Lumi');
    el.innerHTML = '<svg class="lm-arte" viewBox="' + VB.x + ' ' + VB.y + ' ' + VB.w + ' ' + VB.h + '" aria-hidden="true">' +
      defs(id) + '<g class="lm-palco"></g></svg>' +
      '<div class="lm-balao" aria-live="polite"><span class="lm-texto"></span></div>';
    var svg = el.querySelector('svg'), palco = el.querySelector('.lm-palco'),
        balao = el.querySelector('.lm-balao'), texto = el.querySelector('.lm-texto');
    var atual = null, ultimaFala = '', timerPisca = 0, timerFala = 0, timerBalao = 0;
    var lado = o.balao || 'direita'; el.dataset.balao = lado;

    function aplicarCalma() { el.classList.toggle('lm-calmo', !!calmo()); }
    aplicarCalma();
    addEventListener('mundo:mudou', aplicarCalma);
    addEventListener('storage', aplicarCalma);

    function pose(nome, op) {
      op = op || {};
      if (!POSES[nome]) nome = 'boas-vindas';
      el.classList.toggle('lm-espelho', !!op.espelhar);
      if (nome === atual) return api;
      var tmp = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      tmp.innerHTML = cena(nome, id);
      var nova = tmp.firstChild, velhas = palco.querySelectorAll('.lm-cena');
      nova.classList.add('lm-entra');
      palco.appendChild(nova);
      requestAnimationFrame(function () { requestAnimationFrame(function () { nova.classList.remove('lm-entra'); }); });
      for (var i = 0; i < velhas.length; i++) (function (v) {
        v.classList.add('lm-sai'); setTimeout(function () { if (v.parentNode) v.parentNode.removeChild(v); }, 380);
      })(velhas[i]);
      atual = nome; el.dataset.pose = nome;
      var t = nova.querySelector('.lm-toque');
      if (t && o.toque !== false) t.addEventListener('click', tocou);
      return api;
    }

    function tocou() {
      el.classList.remove('lm-pulinho'); void el.offsetWidth; el.classList.add('lm-pulinho');
      setTimeout(function () { el.classList.remove('lm-pulinho'); }, 600);
      if (ultimaFala) falar(ultimaFala, { repetir: true });
      if (typeof o.aoTocar === 'function') o.aoTocar(api);
    }

    function piscar() {
      clearTimeout(timerPisca);
      timerPisca = setTimeout(function () {
        if (!el.isConnected) return;
        if (!el.classList.contains('lm-calmo') && !document.hidden) {
          svg.classList.add('lm-pisca');
          setTimeout(function () { svg.classList.remove('lm-pisca'); }, 200);
        }
        piscar();
      }, 2200 + Math.random() * 3200);
    }
    piscar();

    function falar(t, op) {
      op = op || {};
      if (!t) return api;
      ultimaFala = t;
      texto.textContent = maiusculas(t);
      balao.classList.add('lm-mostra');
      encaixarBalao();
      el.classList.add('lm-falando');
      clearTimeout(timerFala); clearTimeout(timerBalao);
      var dur = 900 + String(t).length * 75;
      var fim = function () { el.classList.remove('lm-falando'); };
      var propria = op.narrar === false ? false : narrar(t, op.orientar, fim);
      timerFala = setTimeout(fim, propria ? dur + 3000 : dur);
      if (op.fixo !== true) timerBalao = setTimeout(calar, Math.max(op.ms || 0, dur + 4500));
      return api;
    }
    /* o balão nunca sai da tela: se não couber do lado pedido, vai para o outro lado, para cima ou para baixo */
    function encaixarBalao() {
      var lados = [lado, { direita: 'esquerda', esquerda: 'direita' }[lado] || 'direita', 'cima', 'baixo'];
      balao.style.maxWidth = '';
      for (var i = 0; i < lados.length; i++) {
        el.dataset.balao = lados[i];
        var r = balao.getBoundingClientRect(), W = document.documentElement.clientWidth;
        // mede sem o efeito de escala da entrada
        var w = balao.offsetWidth, h = balao.offsetHeight, cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        var esq = cx - w / 2, dir = cx + w / 2, topo = cy - h / 2;
        if (esq >= 6 && dir <= W - 6 && topo >= 0) return;
      }
      // nada coube inteiro: fica do lado pedido, mais estreito
      el.dataset.balao = lado;
      var b = el.getBoundingClientRect(), livre = lado === 'esquerda' ? b.left + b.width * .16 : W - (b.left + b.width * .84);
      balao.style.maxWidth = Math.max(140, livre - 12) + 'px';
    }
    function calar() { balao.classList.remove('lm-mostra'); el.classList.remove('lm-falando'); return api; }

    function voarAte(left, top, op) {
      op = op || {};
      var antes = el.getBoundingClientRect();
      var ms = calmo() ? 0 : (op.ms || 900);
      var depois = op.depois || 'acenando';
      var L = typeof left === 'number' ? left + 'px' : left, T = typeof top === 'number' ? top + 'px' : top;
      var velhoL = el.style.left, velhoT = el.style.top;
      // mede o destino sem animar, para saber se ela vai para a esquerda
      el.style.transition = 'none'; el.style.left = L; el.style.top = T;
      var praEsquerda = el.getBoundingClientRect().left < antes.left - 2;
      el.style.left = velhoL; el.style.top = velhoT; void el.offsetWidth;
      el.style.transition = ms ? 'left ' + ms + 'ms ease-in-out, top ' + ms + 'ms ease-in-out' : 'none';
      el.style.left = L; el.style.top = T;
      if (ms) pose('voando', { espelhar: praEsquerda });
      return new Promise(function (ok) {
        setTimeout(function () { pose(depois, { espelhar: !!op.espelhar }); ok(api); }, ms + 20);
      });
    }

    var api = {
      el: el, pose: pose, falar: falar, calar: calar, voarAte: voarAte,
      get poseAtual() { return atual; },
      destruir: function () { clearTimeout(timerPisca); clearTimeout(timerFala); clearTimeout(timerBalao); el.innerHTML = ''; }
    };
    pose(o.pose || 'boas-vindas', { espelhar: o.espelhar });
    if (o.fala) setTimeout(function () { falar(o.fala, { narrar: o.narrar !== false }); }, o.atrasoFala || 400);
    return api;
  }

  function preCarregar(lista) {
    (lista || ORDEM).forEach(function (n) {
      var p = POSES[n]; if (!p) return;
      [n + (p.base ? '-base' : '')].concat((p.partes || []).map(function (q) { return n + '-' + q.nome; })).forEach(function (a) {
        var i = new Image(); i.src = IMG + a + '.webp';
      });
    });
    var w = new Image(); w.src = IMG + 'asa.webp';
  }

  window.Lumi = {
    criar: criar,
    POSES: ORDEM.slice(),
    nome: function (p) { return POSES[p] ? POSES[p].nome : p; },
    imagem: function (p) { return IMG + (POSES[p] ? p : 'boas-vindas') + '.webp'; },
    preCarregar: preCarregar
  };
})();
