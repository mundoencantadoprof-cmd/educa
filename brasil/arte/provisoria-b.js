/* Viajando pelo Brasil — desenhos provisórios (Centro-Oeste, Sudeste e Sul).
   Feitos em SVG puro, para serem trocados depois pela arte final (ver arte/ESPEC.md).
   Luz no alto à direita, sombra de contato embaixo, contorno no tom escuro da própria cor. */
window.BR_ARTE = window.BR_ARTE || {};
(function () {
  var BR_ARTE = window.BR_ARTE;

  /* ---------- peças reutilizáveis ---------- */

  // escurece (f<1) ou clareia (f>1) uma cor #rrggbb
  function E(hex, f) {
    f = f || 0.7;
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    function c(v) { v = f < 1 ? v * f : v + (255 - v) * (f - 1); return Math.max(0, Math.min(255, Math.round(v))); }
    return '#' + ((1 << 24) + (c(r) << 16) + (c(g) << 8) + c(b)).toString(16).slice(1);
  }
  // degradê linear: claro no alto à direita
  function G(id, a, b, vertical) {
    return vertical
      ? '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>'
      : '<linearGradient id="' + id + '" x1="0.85" y1="0" x2="0.15" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>';
  }
  // degradê radial com brilho no alto à direita
  function R(id, a, b) {
    return '<radialGradient id="' + id + '" cx="0.65" cy="0.3" r="0.85"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></radialGradient>';
  }
  // sombra de contato (duas elipses suaves)
  function S(cx, cy, rx, ry) {
    ry = ry || rx * 0.16;
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#3a2414" opacity=".12"/>' +
      '<ellipse cx="' + (cx - rx * 0.05) + '" cy="' + cy + '" rx="' + (rx * 0.72) + '" ry="' + (ry * 0.7) + '" fill="#3a2414" opacity=".14"/>';
  }
  // olho expressivo
  function O(x, y, r, iris) {
    var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="#3a2a20" stroke-width="' + (r * 0.18) + '"/>';
    if (iris) s += '<circle cx="' + (x + r * 0.12) + '" cy="' + (y + r * 0.05) + '" r="' + (r * 0.68) + '" fill="' + iris + '"/>';
    s += '<circle cx="' + (x + r * 0.15) + '" cy="' + (y + r * 0.08) + '" r="' + (r * (iris ? 0.4 : 0.62)) + '" fill="#241812"/>' +
      '<circle cx="' + (x + r * 0.38) + '" cy="' + (y - r * 0.25) + '" r="' + (r * 0.24) + '" fill="#fff"/>';
    return s;
  }
  // olhinho simples (bichos pequenos)
  function o(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#241812"/><circle cx="' + (x + r * 0.35) + '" cy="' + (y - r * 0.35) + '" r="' + (r * 0.38) + '" fill="#fff"/>';
  }
  function bochecha(x, y, r) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + (r * 0.65) + '" fill="#ff8a8a" opacity=".45"/>'; }
  // monta o svg de um item
  function svg(defs, corpo, vb) {
    return '<svg viewBox="' + (vb || '0 0 200 200') + '" xmlns="http://www.w3.org/2000/svg">' +
      (defs ? '<defs>' + defs + '</defs>' : '') +
      '<g stroke-linejoin="round" stroke-linecap="round">' + corpo + '</g></svg>';
  }
  // gerador pseudoaleatório fixo (o desenho sai sempre igual)
  function rnd(seed) { var s = seed; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  // florzinha de 5 pétalas
  function flor(x, y, r, cor, miolo) {
    x = +x; y = +y; r = +r;
    var s = '';
    for (var i = 0; i < 5; i++) {
      var a = i * 72 * Math.PI / 180 - Math.PI / 2;
      s += '<circle cx="' + (x + Math.cos(a) * r).toFixed(1) + '" cy="' + (y + Math.sin(a) * r).toFixed(1) + '" r="' + (r * 0.75).toFixed(1) + '" fill="' + cor + '"/>';
    }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.55).toFixed(1) + '" fill="' + (miolo || '#f7a823') + '"/>';
  }
  // nuvem fofa (para os fundos)
  function nuvem(x, y, s, op) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" opacity="' + (op || 1) + '">' +
      '<path d="M-70 20 Q-80 -5 -52 -10 Q-48 -38 -18 -34 Q0 -58 28 -38 Q58 -44 60 -14 Q86 -8 74 20 Z" fill="#ffffff"/>' +
      '<path d="M-70 20 Q-40 30 0 26 Q40 30 74 20 Q60 12 30 16 Q0 8 -30 16 Q-55 12 -70 20Z" fill="#dce9f5"/></g>';
  }
  // sol com halo
  function sol(x, y, r, id) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 2.2) + '" fill="url(#' + id + ')"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffe27a"/><circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.8) + '" fill="#fff1a8"/>';
  }

  /* pessoa vista de frente, pés em (0,0), altura ~125.
     o: pele, cabelo, penteado (curto|coque|longo|cacheado|tranca), roupa, blusa, calca, saia, babado, flores,
        bombacha, botas, tamanco, bracos (palmas|cima|lado|quadril|tocar|segura), chapeu (palha|gaucho|coroa|flor),
        lenco, faixa, fitas, pe (frente), extra (svg por cima, mesmas coordenadas) */
  function pessoa(x, y, s, o) {
    var p = o.pele, pe = E(p, 0.72), r = o.roupa, b = o.blusa || r, k = o.calca || '#4b5d80', g = '';
    var cab = o.cabelo || '#3a2418';
    g += S(0, 0, 26, 4.5);
    // cabelo comprido (atrás)
    if (o.penteado === 'longo' || o.penteado === 'tranca')
      g += '<path d="M-16 -104 Q-19 -82 -13 -74 L13 -74 Q19 -82 16 -104Z" fill="' + cab + '" stroke="' + E(cab) + '" stroke-width="1.5"/>';
    // pernas / saia
    var sap = o.sapato || '#5a3a26';
    if (o.saia) {
      var L = o.largura || 34;
      if (o.pe) g += '<path d="M8 -10 L22 -3" stroke="' + p + '" stroke-width="6"/><ellipse cx="25" cy="-2" rx="7" ry="3.5" fill="' + sap + '"/>';
      g += '<ellipse cx="-7" cy="-2" rx="6.5" ry="3.5" fill="' + sap + '"/>' + (o.pe ? '' : '<ellipse cx="7" cy="-2" rx="6.5" ry="3.5" fill="' + sap + '"/>');
      g += '<path d="M-11 -64 Q-15 -36 -' + L + ' -8 Q0 -1 ' + L + ' -8 Q15 -36 11 -64Z" fill="' + r + '" stroke="' + E(r) + '" stroke-width="2"/>';
      g += '<path d="M-' + (L * 0.4) + ' -48 Q-' + (L * 0.55) + ' -26 -' + (L * 0.7) + ' -9 M' + (L * 0.4) + ' -48 Q' + (L * 0.55) + ' -26 ' + (L * 0.7) + ' -9 M0 -50 L0 -5" stroke="' + E(r, 0.82) + '" stroke-width="1.5" fill="none" opacity=".8"/>';
      if (o.babado) {
        var d = 'M-' + L + ' -8';
        for (var i = 0; i < 6; i++) { var x0 = -L + (i + 0.5) * (2 * L / 6), x1 = -L + (i + 1) * (2 * L / 6); d += ' Q' + x0.toFixed(1) + ' -1 ' + x1.toFixed(1) + ' -8'; }
        g += '<path d="' + d + ' L' + L + ' -14 Q0 -8 -' + L + ' -14Z" fill="' + o.babado + '" stroke="' + E(o.babado) + '" stroke-width="1.5"/>';
      }
      if (o.flores) {
        var rr = rnd(o.semente || 7);
        for (var j = 0; j < 9; j++) {
          var fy = -58 + rr() * 46, w = 11 + (fy + 64) / 56 * (L - 11) - 4, fx = (rr() * 2 - 1) * w;
          g += flor(fx.toFixed(1), fy.toFixed(1), 2.6, o.flores[j % o.flores.length], '#fff6c8');
        }
      }
    } else {
      if (o.bombacha) {
        g += '<path d="M-12 -50 Q-22 -30 -14 -14 L-3 -14 Q-1 -32 -1 -50Z M12 -50 Q22 -30 14 -14 L3 -14 Q1 -32 1 -50Z" fill="' + k + '" stroke="' + E(k) + '" stroke-width="1.8"/>';
      } else if (o.pe) {
        g += '<path d="M-11 -50 L-10 -6 L-2 -6 L-1 -50Z" fill="' + k + '" stroke="' + E(k) + '" stroke-width="1.8"/>' +
          '<path d="M1 -50 L18 -8 L25 -11 L11 -50Z" fill="' + k + '" stroke="' + E(k) + '" stroke-width="1.8"/>';
      } else {
        g += '<path d="M-11 -50 L-10 -6 L-2 -6 L-1 -50Z M11 -50 L10 -6 L2 -6 L1 -50Z" fill="' + k + '" stroke="' + E(k) + '" stroke-width="1.8"/>';
      }
      var bota = o.botas ? '#4a2e1e' : sap;
      if (o.botas) g += '<path d="M-13 -18 L-13 -3 L-2 -3 L-2 -18Z' + (o.pe ? '' : ' M13 -18 L13 -3 L2 -3 L2 -18Z') + '" fill="' + bota + '"/>';
      if (o.pe) g += '<path d="M14 -12 L21 -17 L30 -4 Q26 0 20 -2Z" fill="' + bota + '"/><ellipse cx="-7" cy="-3" rx="8" ry="3.8" fill="' + bota + '"/>';
      else if (o.tamanco) g += '<path d="M-15 -5 L-1 -5 L-1 1 L-15 1Z M15 -5 L1 -5 L1 1 L15 1Z" fill="#c98a4b" stroke="#8a5a2b" stroke-width="1.5"/>';
      else g += '<ellipse cx="-7" cy="-3" rx="7.5" ry="3.8" fill="' + bota + '"/><ellipse cx="7" cy="-3" rx="7.5" ry="3.8" fill="' + bota + '"/>';
    }
    // tronco
    g += '<path d="M-13 -86 Q-17 -66 -12 -' + (o.saia ? 60 : 48) + ' L12 -' + (o.saia ? 60 : 48) + ' Q17 -66 13 -86 Q0 -91 -13 -86Z" fill="' + b + '" stroke="' + E(b) + '" stroke-width="1.8"/>';
    if (!o.saia) g += '<path d="M-12 -52 L12 -52 L12 -47 L-12 -47Z" fill="' + E(k, 0.75) + '"/>';
    if (o.faixa) g += '<path d="M-13 -84 L-7 -86 L13 -58 L12 -52Z" fill="' + o.faixa + '" stroke="' + E(o.faixa) + '" stroke-width="1"/>';
    // braços
    var m = {
      palmas: [[-3, -70], [3, -70]], cima: [[-25, -114], [25, -114]], lado: [[-31, -58], [31, -58]],
      quadril: [[-13, -60], [13, -60]], tocar: [[-14, -66], [12, -74]], segura: [[-33, -66], [33, -66]]
    }[o.bracos || 'lado'];
    if (o.maos) m = o.maos;
    [[-13, -83, m[0], -1], [13, -83, m[1], 1]].forEach(function (a) {
      var hx = a[2][0], hy = a[2][1], ex = (a[0] + hx) / 2 + a[3] * 9, ey = (a[1] + hy) / 2 + 6;
      g += '<path d="M' + a[0] + ' ' + a[1] + ' Q' + ex + ' ' + ey + ' ' + hx + ' ' + hy + '" stroke="' + E(b) + '" stroke-width="9.5" fill="none"/>' +
        '<path d="M' + a[0] + ' ' + a[1] + ' Q' + ex + ' ' + ey + ' ' + hx + ' ' + hy + '" stroke="' + b + '" stroke-width="7" fill="none"/>' +
        '<circle cx="' + hx + '" cy="' + hy + '" r="4.6" fill="' + p + '" stroke="' + pe + '" stroke-width="1.2"/>';
    });
    // pescoço, cabeça
    g += '<path d="M-4 -94 L-4 -85 L4 -85 L4 -94Z" fill="' + pe + '"/>';
    if (o.lenco) g += '<path d="M-9 -88 L9 -88 L0 -76Z" fill="' + o.lenco + '" stroke="' + E(o.lenco) + '" stroke-width="1.2"/>';
    g += '<circle cx="-14" cy="-103" r="3.5" fill="' + p + '" stroke="' + pe + '" stroke-width="1.2"/><circle cx="14" cy="-103" r="3.5" fill="' + p + '" stroke="' + pe + '" stroke-width="1.2"/>';
    g += '<circle cx="0" cy="-104" r="14" fill="' + p + '" stroke="' + pe + '" stroke-width="1.5"/>';
    // cabelo
    var pt = o.penteado || 'curto';
    var capa = '<path d="M-14.5 -103 Q-16 -122 0 -121 Q16 -122 14.5 -103 Q10 -113 0 -113 Q-9 -114 -14.5 -103Z" fill="' + cab + '" stroke="' + E(cab) + '" stroke-width="1.2"/>';
    if (pt === 'cacheado') {
      g += '<g fill="' + cab + '" stroke="' + E(cab) + '" stroke-width="1">';
      [[-12, -108], [-7, -116], [0, -119], [7, -116], [12, -108], [-14, -100], [14, -100]].forEach(function (c) { g += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="6"/>'; });
      g += '</g>';
    } else if (pt !== 'nenhum') g += capa;
    if (pt === 'coque') g += '<circle cx="0" cy="-123" r="7" fill="' + cab + '" stroke="' + E(cab) + '" stroke-width="1.2"/>';
    if (pt === 'tranca') g += '<path d="M12 -100 Q20 -86 15 -72" stroke="' + cab + '" stroke-width="5" fill="none"/>';
    // rosto
    g += '<ellipse cx="-5" cy="-104" rx="1.9" ry="2.5" fill="#241812"/><ellipse cx="5" cy="-104" rx="1.9" ry="2.5" fill="#241812"/>' +
      '<circle cx="-4.4" cy="-105" r=".7" fill="#fff"/><circle cx="5.6" cy="-105" r=".7" fill="#fff"/>' +
      '<path d="M-5 -97.5 Q0 -93 5 -97.5" stroke="#8a3a2a" stroke-width="1.6" fill="none"/>' + bochecha(-9, -99, 3) + bochecha(9, -99, 3);
    // chapéus
    if (o.chapeu === 'palha')
      g += '<ellipse cx="0" cy="-114" rx="25" ry="5.5" fill="#e8c26a" stroke="#b8913a" stroke-width="1.5"/><path d="M-12 -115 Q-12 -130 0 -130 Q12 -130 12 -115Z" fill="#efcf7c" stroke="#b8913a" stroke-width="1.5"/><path d="M-12 -118 L12 -118" stroke="' + (o.fita || '#c0392b') + '" stroke-width="3"/>';
    if (o.chapeu === 'gaucho')
      g += '<ellipse cx="0" cy="-115" rx="24" ry="4.5" fill="#3b2b24" stroke="#20160f" stroke-width="1.2"/><path d="M-11 -116 L-10 -127 Q0 -129 10 -127 L11 -116Z" fill="#4a372e" stroke="#20160f" stroke-width="1.2"/><path d="M-13 -112 Q-12 -95 0 -90 Q12 -95 13 -112" stroke="#20160f" stroke-width="1" fill="none"/>';
    if (o.chapeu === 'coroa')
      g += '<path d="M-14 -112 L-14 -126 L-8 -119 L-3 -131 L0 -121 L3 -131 L8 -119 L14 -126 L14 -112Z" fill="#f4c430" stroke="#b8860b" stroke-width="1.5"/>' +
        '<circle cx="0" cy="-116" r="2.5" fill="#d64545"/><circle cx="-8" cy="-116" r="1.8" fill="#2f80c8"/><circle cx="8" cy="-116" r="1.8" fill="#3aa357"/>' +
        '<path d="M-14 -112 Q-22 -95 -19 -80 M14 -112 Q22 -95 19 -80" stroke="' + ((o.fitas && o.fitas[0]) || '#d64545') + '" stroke-width="3" fill="none"/>' +
        '<path d="M-12 -112 Q-17 -96 -14 -84 M12 -112 Q17 -96 14 -84" stroke="' + ((o.fitas && o.fitas[1]) || '#2f80c8') + '" stroke-width="3" fill="none"/>';
    if (o.chapeu === 'flor') g += flor(10, -117, 3.4, o.corflor || '#ff5c8a', '#ffe066');
    if (o.fitas && o.chapeu !== 'coroa') {
      o.fitas.forEach(function (c, i) { var xx = -10 + i * 7; g += '<path d="M' + xx + ' -52 Q' + (xx - 3) + ' -38 ' + (xx + 2) + ' -28" stroke="' + c + '" stroke-width="3.5" fill="none"/>'; });
    }
    if (o.extra) g += o.extra;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + g + '</g>';
  }
  // viola pequena para mãos de pessoa (coordenadas da pessoa)
  function violaMini(cor) {
    cor = cor || '#c98a4b';
    return '<g transform="translate(-2 -66) rotate(-28)"><path d="M-22 0 Q-24 -9 -15 -9 Q-10 -9 -8 -5 Q-6 -9 -1 -9 Q8 -9 6 0 Q8 9 -1 9 Q-6 9 -8 5 Q-10 9 -15 9 Q-24 9 -22 0Z" fill="' + cor + '" stroke="' + E(cor) + '" stroke-width="1.5"/>' +
      '<circle cx="-10" cy="0" r="2.6" fill="#4a2e1a"/><rect x="5" y="-2" width="22" height="4" rx="1.5" fill="#8a5a2b"/><rect x="26" y="-3.5" width="6" height="7" rx="1.5" fill="#6b4220"/></g>';
  }

  /* ================= CENTRO-OESTE ================= */

  // Pantanal e Cerrado: planície alagada e chapada vermelha ao longe
  (function () {
    var id = 'fundo_centrooeste', d = '', c = '';
    d += G(id + '-ceu', '#7cc8f0', '#fff2d2', true) + R(id + '-sol', 'rgba(255,240,170,.9)', 'rgba(255,240,170,0)') +
      G(id + '-ped', '#ec8d5c', '#b95638') + G(id + '-chao', '#a9d872', '#73b553', true) + G(id + '-agua', '#9fe3ee', '#5fc5d8', true);
    c += '<rect width="1200" height="640" fill="url(#' + id + '-ceu)"/>' + sol(1040, 95, 46, id + '-sol');
    c += nuvem(220, 90, 1.1) + nuvem(640, 60, 0.8, 0.95) + nuvem(860, 150, 0.6, 0.9);
    // chapadas ao longe
    c += '<g opacity=".88"><path d="M150 302 L195 302 L226 218 Q232 206 248 205 L462 199 Q480 200 488 214 L534 302Z" fill="url(#' + id + '-ped)"/>' +
      '<path d="M232 230 L496 226 M222 252 L506 250 M214 276 L518 276" stroke="#a84a30" stroke-width="3" opacity=".45" fill="none"/>' +
      '<path d="M248 205 L462 199 Q470 203 466 208 L250 212Z" fill="#7fae55"/>' +
      '<path d="M760 302 L790 252 Q796 244 808 244 L902 241 Q914 242 920 252 L950 302Z" fill="url(#' + id + '-ped)" opacity=".8"/>' +
      '<path d="M808 244 L902 241 L904 247 L808 249Z" fill="#7fae55" opacity=".8"/></g>';
    c += '<rect y="0" width="1200" height="320" fill="#fff6e0" opacity=".18"/>';
    // mata ciliar distante
    var m = 'M0 312'; for (var i = 0; i <= 40; i++) m += ' Q' + (i * 30 + 15) + ' ' + (292 + (i % 3) * 4) + ' ' + (i * 30 + 30) + ' 310';
    c += '<path d="' + m + ' L1200 330 L0 330Z" fill="#6fa859" opacity=".75"/>';
    c += '<rect y="306" width="1200" height="334" fill="url(#' + id + '-chao)"/>';
    // lâminas de água
    c += '<path d="M90 400 Q260 360 470 388 Q560 404 470 430 Q260 460 110 432 Q40 420 90 400Z" fill="url(#' + id + '-agua)" stroke="#3fb0c4" stroke-width="3"/>' +
      '<path d="M700 360 Q860 336 1010 352 Q1080 366 990 384 Q850 400 730 384 Q650 372 700 360Z" fill="url(#' + id + '-agua)" stroke="#3fb0c4" stroke-width="3"/>' +
      '<path d="M560 520 Q760 486 980 512 Q1060 530 960 556 Q760 584 580 556 Q500 540 560 520Z" fill="url(#' + id + '-agua)" stroke="#3fb0c4" stroke-width="3"/>' +
      '<path d="M160 405 L260 398 M760 357 L840 352 M640 522 L760 512" stroke="#e6fcff" stroke-width="5" opacity=".9"/>';
    // capim
    var r = rnd(11);
    for (var k = 0; k < 60; k++) {
      var x = r() * 1200, y = 330 + r() * 300;
      c += '<path d="M' + x.toFixed(0) + ' ' + y.toFixed(0) + ' q-4 -12 -8 -16 M' + x.toFixed(0) + ' ' + y.toFixed(0) + ' q0 -14 2 -19 M' + x.toFixed(0) + ' ' + y.toFixed(0) + ' q5 -10 10 -13" stroke="#4e9e3a" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>';
    }
    // arbustos tortos do cerrado
    function arv(x, y, s) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cx="0" cy="0" rx="34" ry="6" fill="#3a2414" opacity=".15"/>' +
        '<path d="M-4 0 Q-8 -20 4 -34 Q14 -46 2 -60 M2 -36 Q20 -42 30 -56 M-2 -26 Q-20 -34 -28 -50" stroke="#7a5034" stroke-width="7" fill="none" stroke-linecap="round"/>' +
        '<g fill="#6fae4a" stroke="#4e8a36" stroke-width="2"><ellipse cx="2" cy="-66" rx="22" ry="13"/><ellipse cx="32" cy="-60" rx="18" ry="11"/><ellipse cx="-30" cy="-54" rx="18" ry="11"/></g>' +
        '<g fill="#8fd15f"><ellipse cx="8" cy="-70" rx="10" ry="5"/><ellipse cx="36" cy="-64" rx="8" ry="4"/></g></g>';
    }
    c += arv(600, 318, 0.45) + arv(1080, 322, 0.5) + arv(60, 330, 0.55) + arv(70, 640, 1.5) + arv(1150, 648, 1.7);
    BR_ARTE[id] = svg(d, c, '0 0 1200 640');
  })();

  // tuiuiú
  (function () {
    var id = 'tuiuiu';
    var d = G(id + '-c', '#ffffff', '#d6e0ea');
    var c = S(112, 189, 48) +
      '<path d="M104 140 L98 186 M124 140 L132 186" stroke="#2c2c30" stroke-width="5.5"/>' +
      '<path d="M86 188 L98 186 L108 189 M120 189 L132 186 L144 188" stroke="#2c2c30" stroke-width="4"/>' +
      '<path d="M150 104 Q178 108 186 124 Q170 128 156 124Z" fill="#2f3036" stroke="#1b1b1f" stroke-width="2"/>' +
      '<path d="M62 104 Q70 74 114 76 Q158 78 166 106 Q162 140 116 144 Q76 142 62 104Z" fill="url(#' + id + '-c)" stroke="#a9b7c4" stroke-width="3"/>' +
      '<path d="M88 98 Q118 92 160 110 M96 112 Q126 110 152 122" stroke="#b7c4cf" stroke-width="2.5" fill="none"/>' +
      '<path d="M80 98 Q60 76 66 50" stroke="#1f1f24" stroke-width="17" fill="none"/>' +
      '<path d="M80 98 Q60 76 66 50" stroke="#34343a" stroke-width="11" fill="none"/>' +
      '<ellipse cx="78" cy="94" rx="15" ry="11" fill="#e2373f" stroke="#a91f26" stroke-width="2.5"/>' +
      '<path d="M70 90 Q78 86 88 91" stroke="#ff7a7f" stroke-width="2.5" fill="none"/>' +
      '<path d="M58 36 Q32 40 8 50 Q34 54 60 50Z" fill="#3a3a40" stroke="#1b1b1f" stroke-width="2"/>' +
      '<path d="M12 49 Q34 47 58 44" stroke="#5a5a62" stroke-width="1.5" fill="none"/>' +
      '<ellipse cx="68" cy="42" rx="15" ry="13" fill="#2f2f35" stroke="#1b1b1f" stroke-width="2"/>' +
      O(71, 38, 5);
    BR_ARTE[id] = svg(d, c);
  })();

  // onça-pintada (sentadinha)
  (function () {
    var id = 'onca', d = G(id + '-c', '#f9c25c', '#df8a2a') + G(id + '-b', '#fff4dc', '#f6dfb4'), c = S(100, 189, 62);
    function ros(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#d98228" stroke="#5a3a1f" stroke-width="' + (r * 0.45) + '" stroke-dasharray="' + (r * 1.3) + ' ' + (r * 0.6) + '"/><circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.3) + '" fill="#5a3a1f"/>'; }
    c += '<path d="M146 170 Q186 168 182 128 Q180 112 168 116" stroke="#b8701e" stroke-width="15" fill="none"/>' +
      '<path d="M146 170 Q186 168 182 128 Q180 112 168 116" stroke="#f0a640" stroke-width="10" fill="none"/>' +
      '<circle cx="176" cy="150" r="3" fill="#5a3a1f"/><circle cx="182" cy="132" r="3" fill="#5a3a1f"/><path d="M168 116 Q163 115 164 121" stroke="#5a3a1f" stroke-width="6"/>' +
      '<path d="M52 186 Q44 130 70 106 Q100 90 130 106 Q156 130 148 186Z" fill="url(#' + id + '-c)" stroke="#b8701e" stroke-width="3"/>' +
      '<path d="M80 186 Q74 140 100 124 Q126 140 120 186Z" fill="url(#' + id + '-b)"/>' +
      ros(66, 150, 7) + ros(136, 150, 7) + ros(70, 124, 5) + ros(132, 124, 5) + ros(58, 172, 5) + ros(142, 172, 5) +
      '<path d="M76 186 L76 150 M124 186 L124 150" stroke="#c07a26" stroke-width="2" fill="none"/>' +
      '<ellipse cx="76" cy="184" rx="14" ry="8" fill="#fbe7c2" stroke="#c99a5a" stroke-width="2.5"/><ellipse cx="124" cy="184" rx="14" ry="8" fill="#fbe7c2" stroke="#c99a5a" stroke-width="2.5"/>' +
      // cabeça
      '<circle cx="66" cy="38" r="14" fill="#f0a640" stroke="#b8701e" stroke-width="3"/><circle cx="66" cy="39" r="7" fill="#f4c4a0"/>' +
      '<circle cx="134" cy="38" r="14" fill="#f0a640" stroke="#b8701e" stroke-width="3"/><circle cx="134" cy="39" r="7" fill="#f4c4a0"/>' +
      '<path d="M54 70 Q54 32 100 30 Q146 32 146 70 Q146 108 100 110 Q54 108 54 70Z" fill="url(#' + id + '-c)" stroke="#b8701e" stroke-width="3"/>' +
      '<circle cx="74" cy="48" r="3.5" fill="#5a3a1f"/><circle cx="126" cy="48" r="3.5" fill="#5a3a1f"/><circle cx="100" cy="42" r="3.5" fill="#5a3a1f"/><circle cx="88" cy="46" r="2.5" fill="#5a3a1f"/><circle cx="112" cy="46" r="2.5" fill="#5a3a1f"/>' +
      '<circle cx="62" cy="76" r="3" fill="#5a3a1f"/><circle cx="138" cy="76" r="3" fill="#5a3a1f"/>' +
      '<path d="M74 88 Q74 74 100 74 Q126 74 126 88 Q126 104 100 104 Q74 104 74 88Z" fill="url(#' + id + '-b)"/>' +
      O(82, 66, 9, '#c8a03a') + O(118, 66, 9, '#c8a03a') +
      '<path d="M93 80 Q100 77 107 80 Q104 87 100 88 Q96 87 93 80Z" fill="#8a4a3a"/>' +
      '<path d="M100 88 L100 92 M90 93 Q95 97 100 92 Q105 97 110 93" stroke="#6a3a2a" stroke-width="2.2" fill="none"/>' +
      bochecha(70, 86, 6) + bochecha(130, 86, 6) +
      '<circle cx="84" cy="92" r="1.3" fill="#8a5a3a"/><circle cx="80" cy="88" r="1.3" fill="#8a5a3a"/><circle cx="116" cy="92" r="1.3" fill="#8a5a3a"/><circle cx="120" cy="88" r="1.3" fill="#8a5a3a"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // capivara
  (function () {
    var id = 'capivara', d = G(id + '-c', '#c48f5c', '#8e5d36'), c = S(108, 189, 72);
    c += '<path d="M60 160 L58 186 M90 166 L90 186 M140 164 L142 186 M168 156 L170 186" stroke="#7a4f2e" stroke-width="13"/>' +
      '<path d="M60 160 L58 186 M90 166 L90 186 M140 164 L142 186 M168 156 L170 186" stroke="#9c6a40" stroke-width="8"/>' +
      '<path d="M56 112 Q70 80 120 80 Q172 82 184 120 Q188 160 150 170 Q100 178 70 166 Q48 150 56 112Z" fill="url(#' + id + '-c)" stroke="#6e4527" stroke-width="3"/>' +
      '<path d="M110 92 Q140 90 166 108 M100 104 Q130 100 160 120" stroke="#a87545" stroke-width="2" fill="none" opacity=".7"/>' +
      // cabeça
      '<path d="M22 104 Q22 72 52 68 Q78 66 88 88 L92 128 Q70 140 44 132 Q22 126 22 104Z" fill="url(#' + id + '-c)" stroke="#6e4527" stroke-width="3"/>' +
      '<ellipse cx="72" cy="68" rx="8" ry="10" fill="#9c6a40" stroke="#6e4527" stroke-width="2.5"/><ellipse cx="72" cy="69" rx="3.5" ry="5" fill="#5e3a22"/>' +
      '<path d="M22 104 Q22 88 34 86 Q30 104 30 120 Q22 116 22 104Z" fill="#6e4527" opacity=".55"/>' +
      '<ellipse cx="29" cy="100" rx="2" ry="3" fill="#3a2414"/>' +
      '<path d="M26 118 Q34 122 42 118" stroke="#4a2c18" stroke-width="2" fill="none"/>' +
      O(58, 90, 6) + bochecha(54, 108, 6) +
      '<path d="M150 92 Q160 74 152 66 Q148 80 150 92Z" fill="#f5b041" opacity="0"/>';
    // passarinho nas costas
    c += '<g transform="translate(130 76)"><ellipse cx="0" cy="0" rx="9" ry="7" fill="#f2c94c" stroke="#c99a2a" stroke-width="1.5"/><circle cx="-6" cy="-5" r="5" fill="#f2c94c" stroke="#c99a2a" stroke-width="1.5"/><path d="M-11 -5 L-15 -4 L-11 -3Z" fill="#e67e22"/>' + o(-6, -6, 1.3) + '<path d="M8 -2 L15 -5 L12 2Z" fill="#c99a2a"/></g>';
    BR_ARTE[id] = svg(d, c);
  })();

  // jacaré
  (function () {
    var id = 'jacare', d = G(id + '-c', '#86b05a', '#4f7a36'), c = S(104, 186, 90, 10);
    c += '<path d="M70 168 L62 184 L74 184 M100 170 L96 186 L108 186 M134 168 L134 184 L146 184 M156 160 L160 180 L170 180" stroke="#4f7a36" stroke-width="9" fill="none"/>' +
      '<path d="M8 150 Q10 136 30 134 Q46 118 64 126 Q100 116 136 124 Q166 130 196 108 Q196 132 170 150 Q130 176 76 174 Q36 174 16 164 Q6 158 8 150Z" fill="url(#' + id + '-c)" stroke="#3d6029" stroke-width="3"/>' +
      '<path d="M14 160 Q50 168 90 166 Q130 164 170 148" stroke="#d6d89a" stroke-width="8" fill="none" opacity=".9"/>';
    for (var i = 0; i < 9; i++) { var x = 76 + i * 12, y = 123 - Math.sin(i / 8 * 2.2) * 2 + (i > 5 ? (i - 5) * -3 : 0); c += '<path d="M' + x + ' ' + (y + 3) + ' L' + (x + 5) + ' ' + (y - 5) + ' L' + (x + 10) + ' ' + (y + 3) + '" fill="#5f8a40" stroke="#3d6029" stroke-width="2"/>'; }
    c += '<path d="M10 152 Q40 158 64 148" stroke="#2f4a20" stroke-width="2.5" fill="none"/>' +
      '<path d="M22 154 L24 150 L26 154 M36 156 L38 152 L40 156 M50 154 L52 150 L54 153" stroke="#fff" stroke-width="2" fill="#fff"/>' +
      '<ellipse cx="14" cy="141" rx="2" ry="1.5" fill="#2f4a20"/>' +
      '<ellipse cx="52" cy="126" rx="11" ry="10" fill="#7aa64e" stroke="#3d6029" stroke-width="2.5"/>' + O(53, 125, 7, '#e8c547') +
      '<path d="M44 119 Q52 114 61 119" stroke="#3d6029" stroke-width="2.5" fill="none"/>' + bochecha(40, 146, 5);
    BR_ARTE[id] = svg(d, c);
  })();

  // ipê-amarelo florido
  (function () {
    var id = 'ipe', d = R(id + '-f', '#ffe97a', '#f0b11a') + G(id + '-t', '#9a6a46', '#6b4428'), c = S(100, 189, 60);
    var r = rnd(5);
    for (var k = 0; k < 14; k++) c += flor((40 + r() * 120).toFixed(0), (180 + r() * 10).toFixed(0), 3, '#ffd43b');
    c += '<path d="M90 188 Q94 160 92 140 Q90 124 72 108 L78 102 Q94 114 100 126 Q106 112 124 100 L130 106 Q112 122 108 140 Q106 162 112 188Z" fill="url(#' + id + '-t)" stroke="#55331c" stroke-width="2.5"/>' +
      '<path d="M98 150 Q100 165 98 180" stroke="#55331c" stroke-width="1.5" opacity=".6" fill="none"/>';
    var bolas = [[100, 60, 44], [58, 76, 30], [142, 76, 30], [76, 42, 28], [126, 40, 28], [100, 26, 24], [60, 100, 18], [140, 100, 18], [100, 92, 30]];
    bolas.forEach(function (b) { c += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="url(#' + id + '-f)" stroke="#d99a12" stroke-width="2.5"/>'; });
    for (var j = 0; j < 46; j++) {
      var a = r() * Math.PI * 2, dd = Math.sqrt(r()) * 62;
      c += flor((100 + Math.cos(a) * dd * 1.15).toFixed(1), (64 + Math.sin(a) * dd * 0.7).toFixed(1), 3.4, r() > 0.5 ? '#fff0a0' : '#ffcf2e', '#e08a1a');
    }
    BR_ARTE[id] = svg(d, c);
  })();

  // pequizeiro
  (function () {
    var id = 'pequizeiro', d = R(id + '-f', '#8ccc5a', '#4f8f38') + R(id + '-p', '#b5d870', '#6d9a3a') + G(id + '-t', '#8a6040', '#5e3c22'), c = S(96, 189, 62);
    c += '<path d="M86 188 Q90 160 82 140 Q74 124 56 116 L60 108 Q80 116 92 130 Q98 112 118 104 L122 112 Q104 124 104 144 Q104 168 110 188Z" fill="url(#' + id + '-t)" stroke="#4a2c18" stroke-width="2.5"/>' +
      '<path d="M90 150 Q94 160 92 176 M96 140 L100 150" stroke="#4a2c18" stroke-width="1.5" fill="none" opacity=".6"/>';
    [[98, 66, 46, 34], [56, 84, 30, 22], [142, 82, 30, 22], [80, 40, 30, 22], [124, 42, 28, 20]].forEach(function (b) {
      c += '<ellipse cx="' + b[0] + '" cy="' + b[1] + '" rx="' + b[2] + '" ry="' + b[3] + '" fill="url(#' + id + '-f)" stroke="#3e7a2e" stroke-width="2.5"/>';
    });
    var r = rnd(3);
    for (var i = 0; i < 18; i++) c += '<ellipse cx="' + (50 + r() * 100).toFixed(0) + '" cy="' + (36 + r() * 60).toFixed(0) + '" rx="7" ry="3" fill="#a5e07a" opacity=".6"/>';
    [[64, 100], [100, 104], [134, 98], [82, 82], [120, 78]].forEach(function (p) {
      c += '<path d="M' + p[0] + ' ' + (p[1] - 10) + ' L' + p[0] + ' ' + (p[1] - 4) + '" stroke="#5e3c22" stroke-width="2"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="url(#' + id + '-p)" stroke="#557a2a" stroke-width="2"/><circle cx="' + (p[0] + 3) + '" cy="' + (p[1] - 3) + '" r="2" fill="#e8f5c0"/>';
    });
    // pequi aberto no chão
    c += S(150, 188, 22, 4) + '<path d="M132 184 Q132 168 146 166 L148 186Z" fill="#7da544" stroke="#557a2a" stroke-width="2"/><path d="M168 184 Q168 168 154 166 L152 186Z" fill="#7da544" stroke="#557a2a" stroke-width="2"/>' +
      '<circle cx="150" cy="176" r="10" fill="#ffb21a" stroke="#d98a0a" stroke-width="2"/><circle cx="153" cy="172" r="3" fill="#ffe08a"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // buriti
  (function () {
    var id = 'buriti', d = G(id + '-t', '#a89070', '#6e5a42') + G(id + '-f', '#7fc35a', '#3f8a36'), c = S(100, 189, 40);
    c += '<path d="M92 188 Q90 120 96 60 L106 60 Q110 120 110 188Z" fill="url(#' + id + '-t)" stroke="#54432f" stroke-width="2.5"/>';
    for (var y = 70; y < 186; y += 10) c += '<path d="M' + (93 - (y - 60) * 0.01) + ' ' + y + ' Q101 ' + (y + 4) + ' ' + (109 + (y - 60) * 0.008) + ' ' + y + '" stroke="#54432f" stroke-width="1.5" fill="none" opacity=".6"/>';
    function leque(cx, cy, ang, len) {
      var s = '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + ang + ')"><path d="M0 0 L0 ' + (-len * 0.35) + '" stroke="#5e8a3a" stroke-width="3"/>';
      for (var i = -5; i <= 5; i++) {
        var a = i * 11 * Math.PI / 180, x = Math.sin(a) * len, yy = -len * 0.3 - Math.cos(a) * len * 0.75;
        s += '<path d="M0 ' + (-len * 0.32) + ' Q' + (x * 0.5 - 3) + ' ' + (yy * 0.7) + ' ' + x.toFixed(1) + ' ' + yy.toFixed(1) + ' Q' + (x * 0.5 + 3) + ' ' + (yy * 0.7) + ' 0 ' + (-len * 0.32) + 'Z" fill="url(#' + id + '-f)" stroke="#2f6e2a" stroke-width="1.5"/>';
      }
      return s + '</g>';
    }
    c += leque(100, 62, -100, 52) + leque(100, 62, 100, 52) + leque(100, 60, -45, 50) + leque(100, 60, 45, 50) + leque(100, 58, 0, 48);
    // cachos de frutos
    function cacho(x, y) {
      var s = '<path d="M' + (x + 6) + ' ' + (y - 16) + ' Q' + x + ' ' + (y - 6) + ' ' + x + ' ' + y + '" stroke="#8a5a2b" stroke-width="2.5" fill="none"/>';
      [[0, 0], [-8, 6], [8, 6], [-4, 14], [6, 15], [0, 22], [-10, 16], [10, 22]].forEach(function (q) {
        s += '<ellipse cx="' + (x + q[0]) + '" cy="' + (y + q[1]) + '" rx="5.5" ry="6.5" fill="#a8412a" stroke="#6e2416" stroke-width="1.5"/><path d="M' + (x + q[0] - 3) + ' ' + (y + q[1] - 1) + ' l3 2 l3 -2 M' + (x + q[0] - 3) + ' ' + (y + q[1] + 2.5) + ' l3 2 l3 -2" stroke="#d8704a" stroke-width="1" fill="none"/>';
      });
      return s;
    }
    c += cacho(84, 80) + cacho(118, 82);
    BR_ARTE[id] = svg(d, c);
  })();

  // chalana do Pantanal
  (function () {
    var id = 'chalana', d = G(id + '-a', '#8fe0ee', '#47b6cc', true) + G(id + '-c', '#ffffff', '#dfe6ee'), c = '';
    c += '<path d="M10 178 Q100 166 190 178 Q190 192 100 194 Q10 192 10 178Z" fill="url(#' + id + '-a)" opacity=".9"/>' +
      '<path d="M30 182 Q50 178 70 182 M120 184 Q140 180 160 184" stroke="#e6fcff" stroke-width="3" fill="none"/>';
    // casco
    c += '<path d="M14 140 L186 140 Q180 168 160 176 L42 176 Q22 166 14 140Z" fill="url(#' + id + '-c)" stroke="#9aa8b6" stroke-width="3"/>' +
      '<path d="M18 150 L183 150 L180 158 L22 158Z" fill="#2f80c8"/><path d="M26 166 L172 166" stroke="#d64545" stroke-width="4"/>' +
      // cabine
      '<path d="M40 140 L40 92 L160 92 L160 140" fill="#f6efe2" stroke="#c9b48a" stroke-width="2.5"/>' +
      '<path d="M52 104 L74 104 L74 124 L52 124Z M86 104 L108 104 L108 124 L86 124Z M120 104 L142 104 L142 124 L120 124Z" fill="#9fd8ee" stroke="#2f80c8" stroke-width="2.5"/>' +
      '<path d="M56 108 L64 108" stroke="#fff" stroke-width="2"/>' +
      '<path d="M36 92 L36 140 M164 92 L164 140" stroke="#c98a4b" stroke-width="4"/>' +
      // telhado
      '<path d="M22 92 L178 92 L170 76 L30 76Z" fill="#c98a4b" stroke="#8a5a2b" stroke-width="2.5"/><path d="M30 76 L170 76 L166 70 L34 70Z" fill="#a86a3c" stroke="#8a5a2b" stroke-width="2"/>' +
      '<path d="M40 84 L160 84" stroke="#a86a3c" stroke-width="1.5"/>' +
      // bandeirinha e boia
      '<path d="M150 70 L150 50 L166 56 L150 62" fill="#f4c430" stroke="#8a5a2b" stroke-width="2"/>' +
      '<circle cx="172" cy="124" r="8" fill="none" stroke="#ff6b4a" stroke-width="5"/><circle cx="172" cy="124" r="8" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="6 6.5"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // cachoeira sobre pedras vermelhas (chapada)
  (function () {
    var id = 'cachoeira', d = G(id + '-p', '#e98a5a', '#a94e32') + G(id + '-a', '#e8fbff', '#7fd6e6', true) + G(id + '-l', '#7fd6e6', '#3fb0c4', true), c = '';
    c += '<path d="M8 186 Q8 150 20 120 Q24 70 44 40 Q70 22 82 30 L84 190Z" fill="url(#' + id + '-p)" stroke="#8a3a22" stroke-width="3"/>' +
      '<path d="M192 186 Q194 146 182 116 Q180 66 160 40 Q132 22 118 30 L116 190Z" fill="url(#' + id + '-p)" stroke="#8a3a22" stroke-width="3"/>' +
      '<path d="M24 80 L78 76 M18 120 L80 118 M150 72 L184 82 M122 116 L186 120" stroke="#8a3a22" stroke-width="2" opacity=".45" fill="none"/>' +
      // vegetação no alto
      '<g fill="#6fae4a" stroke="#4e8a36" stroke-width="2"><ellipse cx="50" cy="36" rx="26" ry="12"/><ellipse cx="150" cy="36" rx="26" ry="12"/><ellipse cx="30" cy="54" rx="14" ry="8"/><ellipse cx="172" cy="54" rx="14" ry="8"/></g>' +
      '<g fill="#8fd15f"><ellipse cx="56" cy="32" rx="12" ry="5"/><ellipse cx="156" cy="32" rx="12" ry="5"/></g>' +
      // queda d'água
      '<path d="M80 34 Q100 28 120 34 L124 160 L76 160Z" fill="url(#' + id + '-a)" stroke="#5fc5d8" stroke-width="2.5"/>' +
      '<path d="M88 40 L86 150 M100 36 L100 156 M112 40 L114 150" stroke="#fff" stroke-width="4" opacity=".85"/>' +
      '<path d="M94 50 L93 120 M106 50 L107 130" stroke="#bfeff7" stroke-width="2.5"/>' +
      // poço
      '<path d="M16 178 Q100 150 184 178 Q184 196 100 196 Q16 196 16 178Z" fill="url(#' + id + '-l)" stroke="#2ba7b8" stroke-width="3"/>' +
      '<g fill="#fff"><circle cx="80" cy="162" r="9"/><circle cx="96" cy="158" r="11"/><circle cx="112" cy="160" r="10"/><circle cx="124" cy="166" r="7"/><circle cx="72" cy="168" r="6"/></g>' +
      '<path d="M40 182 Q60 178 76 182 M124 184 Q144 180 162 184" stroke="#dffbff" stroke-width="3" fill="none"/>' +
      '<path d="M8 186 Q20 178 34 184 Q26 192 8 190Z M192 186 Q180 178 166 184 Q174 192 192 190Z" fill="#b95638" stroke="#8a3a22" stroke-width="2"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // cidade moderna do Centro-Oeste (prédios brancos curvos, genéricos)
  (function () {
    var id = 'cidade_co', d = G(id + '-b', '#ffffff', '#d5dee8') + G(id + '-v', '#9fdcf0', '#5fb8d8', true) + G(id + '-g', '#9fd86a', '#6dbb4a', true), c = '';
    c += '<path d="M6 176 Q100 160 194 176 L194 190 Q100 198 6 190Z" fill="url(#' + id + '-g)" stroke="#4e9e3a" stroke-width="2.5"/>' +
      '<path d="M40 182 Q100 174 160 182 Q100 190 40 182Z" fill="url(#' + id + '-v)" stroke="#3fa9c4" stroke-width="2"/>' +
      // duas torres altas
      '<path d="M86 172 L86 40 L100 40 L100 172Z M104 172 L104 40 L118 40 L118 172Z" fill="url(#' + id + '-b)" stroke="#9aa8b6" stroke-width="2.5"/>' +
      '<path d="M84 92 L120 92 L120 98 L84 98Z" fill="#e8eef4" stroke="#9aa8b6" stroke-width="2"/>';
    for (var y = 50; y < 168; y += 10) c += '<path d="M89 ' + y + ' L97 ' + y + ' M107 ' + y + ' L115 ' + y + '" stroke="#8fc8e0" stroke-width="3"/>';
    // cúpula (tigela) e domo
    c += '<path d="M20 160 Q40 132 66 160Z" fill="url(#' + id + '-b)" stroke="#9aa8b6" stroke-width="2.5"/>' +
      '<path d="M134 146 Q160 168 188 146 Z" fill="url(#' + id + '-b)" stroke="#9aa8b6" stroke-width="2.5"/>' +
      '<path d="M122 172 L122 146 L192 146 L192 172Z" fill="#eef2f6" stroke="#9aa8b6" stroke-width="2"/>' +
      '<path d="M128 150 L186 150 L186 168 L128 168Z" fill="#6fb6d6" opacity=".7"/>' +
      '<path d="M12 172 L12 160 L74 160 L74 172Z" fill="#eef2f6" stroke="#9aa8b6" stroke-width="2"/>';
    // colunata curva
    c += '<path d="M28 160 L28 160" />';
    for (var i = 0; i < 6; i++) { var x = 128 + i * 11; c += '<path d="M' + x + ' 168 Q' + (x + 5.5) + ' 158 ' + (x + 11) + ' 168" stroke="#ffffff" stroke-width="3" fill="none"/>'; }
    for (var j = 0; j < 5; j++) { var xx = 16 + j * 12; c += '<path d="M' + xx + ' 172 Q' + (xx + 6) + ' 162 ' + (xx + 12) + ' 172" stroke="#c7d2dc" stroke-width="2.5" fill="#fff"/>'; }
    // arvorezinhas
    c += '<g fill="#6fae4a" stroke="#4e8a36" stroke-width="2"><circle cx="76" cy="168" r="7"/><circle cx="128" cy="172" r="6"/><circle cx="8" cy="174" r="6"/></g>';
    BR_ARTE[id] = svg(d, c);
  })();

  // prato de arroz com pequi
  (function () {
    var id = 'arrozpequi', d = R(id + '-p', '#ffffff', '#dfe6ee') + R(id + '-a', '#fff2a0', '#f2c43a'), c = S(100, 184, 86, 12);
    c += '<ellipse cx="100" cy="148" rx="92" ry="38" fill="url(#' + id + '-p)" stroke="#9fb3c8" stroke-width="3"/>' +
      '<ellipse cx="100" cy="142" rx="72" ry="26" fill="none" stroke="#5aa0d8" stroke-width="3" stroke-dasharray="2 7"/>' +
      '<path d="M34 146 Q36 100 100 94 Q164 100 166 146 Q100 166 34 146Z" fill="url(#' + id + '-a)" stroke="#d6a420" stroke-width="2.5"/>';
    var r = rnd(9);
    for (var i = 0; i < 70; i++) { var x = 42 + r() * 116, y = 102 + r() * 44; if (Math.abs(x - 100) / 64 + (146 - y) / 52 < 1.2) c += '<ellipse cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" rx="3.2" ry="1.5" fill="#fff8d0" opacity=".9"/>'; }
    // frango
    [[62, 124], [122, 112], [138, 134]].forEach(function (p) { c += '<path d="M' + (p[0] - 11) + ' ' + p[1] + ' Q' + (p[0] - 10) + ' ' + (p[1] - 12) + ' ' + p[0] + ' ' + (p[1] - 11) + ' Q' + (p[0] + 12) + ' ' + (p[1] - 10) + ' ' + (p[0] + 11) + ' ' + (p[1] + 1) + ' Q' + p[0] + ' ' + (p[1] + 8) + ' ' + (p[0] - 11) + ' ' + p[1] + 'Z" fill="#c9783a" stroke="#8a4a1e" stroke-width="2"/><path d="M' + (p[0] - 4) + ' ' + (p[1] - 6) + ' Q' + (p[0] + 2) + ' ' + (p[1] - 8) + ' ' + (p[0] + 6) + ' ' + (p[1] - 4) + '" stroke="#e8a060" stroke-width="2" fill="none"/>'; });
    // pequis
    [[90, 112], [100, 134], [76, 140], [118, 140], [108, 100]].forEach(function (p) { c += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="#ffab1a" stroke="#d07a0a" stroke-width="2"/><circle cx="' + (p[0] + 3) + '" cy="' + (p[1] - 3) + '" r="3" fill="#ffd97a"/>'; });
    for (var k = 0; k < 16; k++) c += '<path d="M' + (50 + r() * 100).toFixed(0) + ' ' + (104 + r() * 38).toFixed(0) + ' l4 -2" stroke="#3aa357" stroke-width="2.5"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // ingrediente: pequi
  (function () {
    var id = 'ing_pequi', d = R(id + '-c', '#b5dc72', '#5f8f34'), c = S(100, 184, 76);
    [[56, 140, 30], [116, 122, 34]].forEach(function (p) { c += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="url(#' + id + '-c)" stroke="#4a7a26" stroke-width="3"/><path d="M' + p[0] + ' ' + (p[1] - p[2]) + ' q2 -8 8 -10" stroke="#6b4220" stroke-width="3" fill="none"/><ellipse cx="' + (p[0] + p[2] * 0.4) + '" cy="' + (p[1] - p[2] * 0.45) + '" rx="' + (p[2] * 0.25) + '" ry="' + (p[2] * 0.15) + '" fill="#eaf8c8" opacity=".8"/>'; });
    // pequi aberto
    c += '<path d="M118 182 Q104 150 124 136 L150 138 Q144 168 118 182Z" fill="#8bb04a" stroke="#4a7a26" stroke-width="3"/>' +
      '<path d="M190 176 Q196 146 172 136 L150 138 Q156 170 190 176Z" fill="#8bb04a" stroke="#4a7a26" stroke-width="3"/>' +
      '<path d="M124 140 Q136 172 150 172 Q166 172 176 142" fill="#f5f0d0" stroke="#d8cfa0" stroke-width="2"/>' +
      '<circle cx="150" cy="156" r="17" fill="#ffb21a" stroke="#d07a0a" stroke-width="3"/><ellipse cx="156" cy="149" rx="6" ry="4" fill="#ffe08a"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // ingrediente: frango (coxinhas da asa / coxas)
  (function () {
    var id = 'ing_frango', d = R(id + '-c', '#f2b46a', '#b8642a'), c = S(100, 184, 80);
    function coxa(x, y, a) {
      return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')">' +
        '<path d="M0 -6 L46 -4 L46 4 L0 6Z" fill="#f8f2e4" stroke="#cfc2a0" stroke-width="2"/>' +
        '<circle cx="50" cy="-6" r="6" fill="#fbf6ea" stroke="#cfc2a0" stroke-width="2"/><circle cx="50" cy="6" r="6" fill="#fbf6ea" stroke="#cfc2a0" stroke-width="2"/>' +
        '<path d="M-48 0 Q-48 -30 -16 -26 Q4 -22 14 -8 L14 8 Q4 22 -16 26 Q-48 30 -48 0Z" fill="url(#' + id + '-c)" stroke="#8a4a1e" stroke-width="3"/>' +
        '<path d="M-36 -12 Q-20 -20 -4 -14" stroke="#ffd49a" stroke-width="4" fill="none"/></g>';
    }
    c += coxa(80, 150, -15) + coxa(110, 110, 20) + coxa(70, 96, -40);
    BR_ARTE[id] = svg(d, c);
  })();

  // ingrediente: cheiro-verde
  (function () {
    var id = 'ing_cheiroverde', d = G(id + '-c', '#9be06a', '#3f9a3a', true), c = S(100, 188, 56);
    for (var i = 0; i < 6; i++) { var x = 72 + i * 7; c += '<path d="M' + (92 + i * 3) + ' 186 Q' + (x + 2) + ' 100 ' + (x - 6 + i * 2) + ' 22" stroke="#3a8a34" stroke-width="9" fill="none"/><path d="M' + (92 + i * 3) + ' 186 Q' + (x + 2) + ' 100 ' + (x - 6 + i * 2) + ' 22" stroke="#7fcf5a" stroke-width="5" fill="none"/><path d="M' + (92 + i * 3) + ' 186 L' + (90 + i * 2.6) + ' 150" stroke="#f2f6e6" stroke-width="6"/>'; }
    // salsinha
    function folha(x, y, s) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="url(#' + id + '-c)" stroke="#2f7a2e" stroke-width="2"><path d="M0 0 Q-14 -6 -12 -18 Q-4 -14 0 -22 Q4 -14 12 -18 Q14 -6 0 0Z"/><path d="M0 -22 Q-8 -30 -4 -40 Q0 -34 4 -40 Q8 -30 0 -22Z"/></g>';
    }
    c += '<path d="M104 186 Q112 120 132 70 M106 186 Q120 130 150 100 M102 186 Q120 140 128 120" stroke="#4fa03a" stroke-width="3.5" fill="none"/>' +
      folha(132, 72, 1.1) + folha(150, 102, 1) + folha(128, 122, 0.9) + folha(118, 90, 0.8);
    // amarrado
    c += '<path d="M84 158 Q100 152 116 158 L116 168 Q100 162 84 168Z" fill="#e8b04a" stroke="#b8802a" stroke-width="2"/><path d="M100 164 Q90 176 84 180 M100 164 Q110 178 118 180" stroke="#e8b04a" stroke-width="3" fill="none"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // viola de cocho
  (function () {
    var id = 'violacocho', d = G(id + '-m', '#e0a868', '#a8693a'), c = S(96, 188, 64);
    c += '<g transform="translate(100 104) rotate(32)">' +
      '<path d="M-6 -88 L6 -88 L8 -64 L-8 -64Z" fill="#8a5a2b" stroke="#5e3a1a" stroke-width="2.5"/>' +
      '<circle cx="-9" cy="-84" r="3.5" fill="#f2e2c0" stroke="#8a5a2b" stroke-width="1.5"/><circle cx="9" cy="-84" r="3.5" fill="#f2e2c0" stroke="#8a5a2b" stroke-width="1.5"/><circle cx="-10" cy="-74" r="3.5" fill="#f2e2c0" stroke="#8a5a2b" stroke-width="1.5"/><circle cx="10" cy="-74" r="3.5" fill="#f2e2c0" stroke="#8a5a2b" stroke-width="1.5"/>' +
      '<path d="M-7 -64 L7 -64 L8 -30 L-8 -30Z" fill="#b97a44" stroke="#7a4a22" stroke-width="2.5"/>' +
      '<path d="M-7 -56 L7 -56 M-7 -48 L7 -48 M-7 -40 L7 -40" stroke="#e8d4a0" stroke-width="1.5"/>' +
      '<path d="M0 -34 Q-30 -36 -30 -12 Q-30 2 -22 8 Q-38 20 -34 44 Q-28 70 0 70 Q28 70 34 44 Q38 20 22 8 Q30 2 30 -12 Q30 -36 0 -34Z" fill="url(#' + id + '-m)" stroke="#7a4a22" stroke-width="3"/>' +
      '<path d="M-20 -20 Q-24 0 -16 12 M22 30 Q26 50 14 62" stroke="#c88a50" stroke-width="2" fill="none" opacity=".8"/>' +
      '<circle cx="0" cy="10" r="9" fill="#4a2e1a" stroke="#7a4a22" stroke-width="2"/>' +
      '<path d="M-10 46 L10 46 L10 52 L-10 52Z" fill="#6b4220"/>' +
      '<path d="M-4 -86 L-4 49 M-1.5 -86 L-1.5 49 M1.5 -86 L1.5 49 M4 -86 L4 49" stroke="#f4f0e4" stroke-width="1"/></g>';
    BR_ARTE[id] = svg(d, c);
  })();

  // ganzá (chocalho de lata)
  (function () {
    var id = 'ganza', d = G(id + '-m', '#f2f5f8', '#9aa6b4', true), c = S(100, 180, 70, 9);
    c += '<g transform="translate(100 120) rotate(-18)">' +
      '<path d="M-74 -22 L74 -22 Q84 0 74 22 L-74 22 Q-84 0 -74 -22Z" fill="url(#' + id + '-m)" stroke="#6e7a88" stroke-width="3"/>';
    for (var i = -60; i <= 60; i += 15) c += '<path d="M' + i + ' -21 Q' + (i + 4) + ' 0 ' + i + ' 21" stroke="#c0c8d2" stroke-width="2" fill="none"/>';
    c += '<path d="M-60 -12 L60 -12" stroke="#ffffff" stroke-width="5" opacity=".8"/>' +
      '<ellipse cx="-76" cy="0" rx="8" ry="22" fill="#c9d1da" stroke="#6e7a88" stroke-width="3"/><ellipse cx="76" cy="0" rx="8" ry="22" fill="#dfe5ec" stroke="#6e7a88" stroke-width="3"/>' +
      '<path d="M-20 22 L-20 -22 M20 22 L20 -22" stroke="#d64545" stroke-width="5"/></g>' +
      '<path d="M28 62 Q20 72 26 84 M16 56 Q4 72 12 92 M172 140 Q182 150 176 162 M184 132 Q198 150 188 170" stroke="#f2a33a" stroke-width="4" fill="none"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // mocho (banquinho de couro tocado com baquetas)
  (function () {
    var id = 'mocho', d = G(id + '-c', '#f4dcae', '#d8b076') + G(id + '-m', '#c98a4b', '#8a5a2b'), c = S(100, 188, 66);
    c += '<path d="M54 120 L40 186 M146 120 L160 186 M80 124 L76 186 M120 124 L124 186" stroke="#6b4220" stroke-width="11"/>' +
      '<path d="M54 120 L40 186 M146 120 L160 186 M80 124 L76 186 M120 124 L124 186" stroke="#b97a44" stroke-width="7"/>' +
      '<path d="M50 160 L150 160" stroke="#8a5a2b" stroke-width="5"/>' +
      '<path d="M34 104 L166 104 L166 124 Q100 134 34 124Z" fill="url(#' + id + '-m)" stroke="#6b4220" stroke-width="3"/>' +
      '<ellipse cx="100" cy="102" rx="68" ry="18" fill="url(#' + id + '-c)" stroke="#a87a44" stroke-width="3"/>' +
      '<ellipse cx="100" cy="100" rx="50" ry="11" fill="none" stroke="#fff3d6" stroke-width="3" opacity=".7"/>';
    for (var i = 0; i < 12; i++) { var x = 40 + i * 11; c += '<path d="M' + x + ' 110 L' + (x + 5) + ' 122" stroke="#5e3a1a" stroke-width="2"/>'; }
    c += '<path d="M60 40 L104 96" stroke="#7a4a22" stroke-width="6"/><path d="M146 46 L106 94" stroke="#7a4a22" stroke-width="6"/>' +
      '<circle cx="58" cy="38" r="6" fill="#a86a3c" stroke="#6b4220" stroke-width="2"/><circle cx="148" cy="44" r="6" fill="#a86a3c" stroke="#6b4220" stroke-width="2"/>' +
      '<path d="M84 70 Q76 62 80 54 M124 70 Q132 62 128 54" stroke="#f2a33a" stroke-width="3.5" fill="none"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // dança: siriri
  (function () {
    var c = '';
    c += pessoa(44, 188, 0.98, { pele: '#f1c7a5', cabelo: '#6b3a1e', penteado: 'coque', roupa: '#ff6fa3', saia: true, largura: 36, babado: '#ffd84a', flores: ['#fff', '#ffe066', '#7ad4ff'], bracos: 'palmas', chapeu: 'flor', corflor: '#ffe066', semente: 3 });
    c += pessoa(100, 186, 1.02, { pele: '#8d5a3b', cabelo: '#1f140e', penteado: 'curto', blusa: '#f4f0e4', calca: '#c98a4b', bracos: 'palmas', chapeu: 'palha', fita: '#2f80c8', lenco: '#d64545' });
    c += pessoa(156, 188, 0.98, { pele: '#c68a5e', cabelo: '#2a1a12', penteado: 'tranca', roupa: '#33b5a5', saia: true, largura: 36, babado: '#ff8a3d', flores: ['#ffe066', '#ff6fa3', '#fff'], bracos: 'palmas', chapeu: 'flor', corflor: '#ff6fa3', semente: 9 });
    c += '<path d="M78 70 l-6 -6 M74 76 l-8 -1 M122 70 l6 -6 M126 76 l8 -1" stroke="#f2a33a" stroke-width="2.5"/>';
    BR_ARTE['danca_siriri'] = svg('', c);
  })();

  // dança: cururu (cantadores com viola de cocho e ganzá)
  (function () {
    var c = '';
    var ganzaMao = '<g transform="translate(10 -72) rotate(-20)"><rect x="-14" y="-5" width="28" height="10" rx="5" fill="#cfd6de" stroke="#6e7a88" stroke-width="1.5"/></g>';
    c += pessoa(42, 188, 0.95, { pele: '#a8734c', cabelo: '#2a1a12', blusa: '#e9e2cf', calca: '#5b6b4a', bracos: 'tocar', chapeu: 'palha', fita: '#6b4220', extra: violaMini() });
    c += pessoa(100, 186, 1.02, { pele: '#e8bc96', cabelo: '#5a4030', blusa: '#9cc3e0', calca: '#3f4f6e', maos: [[-10, -72], [10, -72]], chapeu: 'palha', fita: '#2f80c8', extra: ganzaMao + '<path d="M-6 -95 Q0 -90 6 -95" fill="#8a3a2a"/>' });
    c += pessoa(158, 188, 0.95, { pele: '#6e4630', cabelo: '#1a120c', blusa: '#f2e6c8', calca: '#6b4f3a', bracos: 'tocar', chapeu: 'palha', fita: '#c0392b', extra: violaMini('#b97a44') });
    // notinhas musicais
    function nota(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="4.5" ry="3.5" fill="#7a4a22" transform="rotate(-20 ' + x + ' ' + y + ')"/><path d="M' + (x + 4) + ' ' + y + ' L' + (x + 4) + ' ' + (y - 16) + ' Q' + (x + 10) + ' ' + (y - 12) + ' ' + (x + 11) + ' ' + (y - 6) + '" stroke="#7a4a22" stroke-width="2.2" fill="none"/>'; }
    c += nota(70, 34) + nota(128, 28) + nota(176, 44);
    BR_ARTE['danca_cururu'] = svg('', c);
  })();

  /* ================= SUDESTE ================= */

  // serra de Mata Atlântica, cidade pequena ao longe e mar à direita
  (function () {
    var id = 'fundo_sudeste', d = '', c = '';
    d += G(id + '-ceu', '#6fc0ee', '#eaf6ff', true) + R(id + '-sol', 'rgba(255,240,170,.9)', 'rgba(255,240,170,0)') +
      G(id + '-m1', '#a9cbd8', '#8fb8c4', true) + G(id + '-m2', '#7fb27a', '#5f9a5e', true) + G(id + '-chao', '#9fd468', '#6dbb4a', true) + G(id + '-mar', '#6fd0e6', '#3aa6c8', true);
    c += '<rect width="1200" height="640" fill="url(#' + id + '-ceu)"/>' + sol(1060, 90, 44, id + '-sol');
    c += nuvem(180, 80, 1) + nuvem(520, 120, 0.7, 0.9) + nuvem(820, 70, 0.9);
    // mar à direita
    c += '<path d="M880 296 L1200 280 L1200 330 L880 330Z" fill="url(#' + id + '-mar)"/><path d="M960 296 L1040 293 M1090 290 L1160 288" stroke="#e6fcff" stroke-width="3"/>';
    // serra distante
    c += '<path d="M0 300 Q60 200 130 230 Q190 140 270 200 Q340 120 420 190 Q480 150 540 210 Q620 170 700 230 Q780 190 860 260 Q900 280 940 300Z" fill="url(#' + id + '-m1)"/>';
    // cidadezinha ao longe
    var r = rnd(21), cid = '';
    for (var i = 0; i < 16; i++) { var x = 440 + i * 16, h = 18 + r() * 46; cid += '<rect x="' + x + '" y="' + (292 - h) + '" width="13" height="' + h + '" rx="1.5" fill="' + (i % 2 ? '#c5d6e4' : '#b3c7d8') + '"/>'; }
    c += '<g opacity=".95">' + cid + '</g>';
    // morros verdes
    c += '<path d="M0 330 Q90 240 200 270 Q300 210 400 290 Q440 300 470 310 L0 330Z" fill="url(#' + id + '-m2)"/>' +
      '<path d="M700 316 Q800 230 920 280 Q980 300 1020 316Z" fill="url(#' + id + '-m2)"/>';
    // copas da mata
    var mt = '';
    for (var j = 0; j < 26; j++) { var xx = r() * 460, yy = 262 + Math.abs(xx - 200) * 0.12 + r() * 40; mt += '<circle cx="' + xx.toFixed(0) + '" cy="' + yy.toFixed(0) + '" r="' + (10 + r() * 10).toFixed(0) + '"/>'; }
    for (var k = 0; k < 12; k++) { var x2 = 740 + r() * 260, y2 = 276 + r() * 30; mt += '<circle cx="' + x2.toFixed(0) + '" cy="' + y2.toFixed(0) + '" r="' + (9 + r() * 8).toFixed(0) + '"/>'; }
    c += '<g fill="#4f8f4a" opacity=".8">' + mt + '</g>';
    c += '<path d="M0 340 Q300 300 600 322 Q900 300 1200 326 L1200 640 L0 640Z" fill="url(#' + id + '-chao)"/>' +
      '<path d="M0 470 Q300 430 620 460 Q900 490 1200 450 L1200 640 L0 640Z" fill="#8fd15f" opacity=".6"/>';
    for (var q = 0; q < 50; q++) { var gx = r() * 1200, gy = 350 + r() * 280; c += '<path d="M' + gx.toFixed(0) + ' ' + gy.toFixed(0) + ' q-3 -10 -6 -13 M' + gx.toFixed(0) + ' ' + gy.toFixed(0) + ' q1 -12 3 -15 M' + gx.toFixed(0) + ' ' + gy.toFixed(0) + ' q5 -8 9 -10" stroke="#4e9e3a" stroke-width="2.5" fill="none" opacity=".6"/>'; }
    // árvores nas bordas
    function arv(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cx="0" cy="0" rx="30" ry="6" fill="#3a2414" opacity=".15"/><path d="M-5 0 L-3 -40 L3 -40 L5 0Z" fill="#7a5034"/><g stroke="#3e7a2e" stroke-width="2.5"><circle cx="0" cy="-58" r="28" fill="#5fa84a"/><circle cx="-18" cy="-44" r="18" fill="#58a046"/><circle cx="18" cy="-44" r="18" fill="#66b04e"/></g><circle cx="8" cy="-68" r="9" fill="#8fd15f"/></g>'; }
    c += arv(60, 640, 1.6) + arv(1150, 640, 1.8) + arv(300, 330, 0.5) + arv(980, 322, 0.45);
    BR_ARTE[id] = svg(d, c, '0 0 1200 640');
  })();

  // mico-leão-dourado
  (function () {
    var id = 'mico', d = R(id + '-j', '#ffc85a', '#e07a1a') + G(id + '-c', '#ffb43a', '#d9681a'), c = S(100, 189, 66);
    // galho
    c += '<path d="M14 176 Q100 166 190 172" stroke="#6b4220" stroke-width="14" fill="none"/><path d="M14 176 Q100 166 190 172" stroke="#9a6a3c" stroke-width="8" fill="none"/>' +
      '<ellipse cx="44" cy="162" rx="10" ry="5" fill="#6dbb4a" transform="rotate(-30 44 162)"/><ellipse cx="170" cy="160" rx="10" ry="5" fill="#6dbb4a" transform="rotate(30 170 160)"/>';
    // cauda
    c += '<path d="M128 164 Q170 170 176 130 Q182 96 164 80" stroke="#c45e12" stroke-width="13" fill="none"/><path d="M128 164 Q170 170 176 130 Q182 96 164 80" stroke="#f59a2a" stroke-width="8" fill="none"/>';
    // corpo
    c += '<path d="M66 168 Q60 110 100 104 Q140 110 134 168Z" fill="url(#' + id + '-c)" stroke="#b8560e" stroke-width="3"/>' +
      '<path d="M70 168 Q66 150 78 140 M130 168 Q134 150 122 140" stroke="#b8560e" stroke-width="2" fill="none"/>' +
      '<ellipse cx="78" cy="168" rx="11" ry="6" fill="#8a4a20"/><ellipse cx="122" cy="168" rx="11" ry="6" fill="#8a4a20"/>' +
      '<path d="M84 140 Q92 152 100 148" stroke="#8a4a20" stroke-width="6" fill="none"/><circle cx="101" cy="148" r="5" fill="#8a4a20"/>';
    // juba
    var j = '';
    for (var i = 0; i < 16; i++) { var a = i / 16 * Math.PI * 2, x = 100 + Math.cos(a) * 44, y = 70 + Math.sin(a) * 40; j += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="16"/>'; }
    c += '<g fill="url(#' + id + '-j)" stroke="#c45e12" stroke-width="2.5">' + j + '</g><circle cx="100" cy="70" r="44" fill="url(#' + id + '-j)"/>';
    for (var k = 0; k < 10; k++) { var a2 = (k / 10) * Math.PI * 2; c += '<path d="M' + (100 + Math.cos(a2) * 30).toFixed(1) + ' ' + (70 + Math.sin(a2) * 28).toFixed(1) + ' L' + (100 + Math.cos(a2) * 46).toFixed(1) + ' ' + (70 + Math.sin(a2) * 42).toFixed(1) + '" stroke="#ffd88a" stroke-width="2.5" opacity=".7"/>'; }
    // rosto
    c += '<path d="M76 72 Q74 46 100 46 Q126 46 124 72 Q124 98 100 98 Q76 98 76 72Z" fill="#8a4a2a" stroke="#5e2e18" stroke-width="2.5"/>' +
      '<ellipse cx="100" cy="84" rx="13" ry="10" fill="#a8603a"/>' +
      O(89, 68, 8, '#8a5a20') + O(111, 68, 8, '#8a5a20') +
      '<path d="M96 82 Q100 80 104 82" stroke="#3a1a0e" stroke-width="2.5" fill="none"/><path d="M93 89 Q100 94 107 89" stroke="#3a1a0e" stroke-width="2" fill="none"/>' + bochecha(82, 82, 4) + bochecha(118, 82, 4);
    BR_ARTE[id] = svg(d, c);
  })();

  // sabiá-laranjeira
  (function () {
    var id = 'sabia', d = G(id + '-c', '#a3927a', '#76664f') + R(id + '-b', '#ffb066', '#e0742a'), c = S(100, 190, 50);
    c += '<path d="M10 176 Q100 168 192 178" stroke="#6b4220" stroke-width="12" fill="none"/><path d="M10 176 Q100 168 192 178" stroke="#9a6a3c" stroke-width="6" fill="none"/>' +
      '<path d="M150 172 Q160 150 172 146" stroke="#6b4220" stroke-width="5" fill="none"/><ellipse cx="174" cy="142" rx="12" ry="6" fill="#6dbb4a" stroke="#4e9e3a" stroke-width="2" transform="rotate(-30 174 142)"/>' +
      '<path d="M86 156 L80 172 M106 158 L106 172" stroke="#c9a070" stroke-width="5"/><path d="M74 172 L86 172 M100 172 L112 172" stroke="#c9a070" stroke-width="4"/>' +
      // cauda
      '<path d="M128 130 L178 158 L172 168 L124 148Z" fill="#76664f" stroke="#544634" stroke-width="2.5"/>' +
      // corpo
      '<path d="M50 96 Q50 60 86 58 Q118 58 134 100 Q142 140 110 158 Q80 168 62 146 Q46 126 50 96Z" fill="url(#' + id + '-c)" stroke="#544634" stroke-width="3"/>' +
      '<path d="M56 110 Q58 152 92 158 Q118 156 120 132 Q100 140 80 124 Q64 112 56 110Z" fill="url(#' + id + '-b)" stroke="#c0601e" stroke-width="2"/>' +
      '<path d="M92 92 Q120 96 132 124 Q110 120 96 108Z" fill="#8a7a62" stroke="#544634" stroke-width="2.5"/>' +
      '<path d="M100 104 Q114 110 122 120" stroke="#544634" stroke-width="1.5" fill="none"/>' +
      '<path d="M60 92 Q66 98 60 108 M66 96 Q72 102 66 110" stroke="#f2e6d0" stroke-width="1.5" fill="none"/>' +
      // bico e olho
      '<path d="M52 78 L30 84 L52 88Z" fill="#e8b23a" stroke="#b8821a" stroke-width="2"/>' +
      O(68, 76, 7, '#5a3a20') + '<circle cx="68" cy="76" r="8.5" fill="none" stroke="#f2b84a" stroke-width="1.5"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // quati
  (function () {
    var id = 'quati', d = G(id + '-c', '#c99560', '#8a5a33'), c = S(100, 189, 72);
    // cauda anelada em pé
    var cauda = 'M150 140 Q178 110 170 60 Q166 30 176 16';
    c += '<path d="' + cauda + '" stroke="#6e4527" stroke-width="20" fill="none"/><path d="' + cauda + '" stroke="#c99560" stroke-width="15" fill="none"/>' +
      '<path d="' + cauda + '" stroke="#5a3a22" stroke-width="15" fill="none" stroke-dasharray="9 9"/>';
    c += '<path d="M66 156 L62 186 M90 160 L90 186 M128 160 L130 186 M150 152 L156 186" stroke="#3a2414" stroke-width="10"/>' +
      '<path d="M50 130 Q58 100 102 100 Q150 102 160 132 Q160 162 120 164 Q80 166 62 158 Q46 150 50 130Z" fill="url(#' + id + '-c)" stroke="#6e4527" stroke-width="3"/>' +
      '<path d="M70 156 Q100 162 140 156" stroke="#e8c79a" stroke-width="6" fill="none" opacity=".8"/>' +
      // cabeça com focinho comprido
      '<path d="M72 116 Q60 96 40 104 Q20 112 8 124 Q12 132 22 132 Q46 138 68 136Z" fill="url(#' + id + '-c)" stroke="#6e4527" stroke-width="3"/>' +
      '<path d="M40 106 Q30 116 20 124 Q36 126 52 120Z" fill="#f2e2c4" opacity=".9"/>' +
      '<ellipse cx="8" cy="124" rx="5" ry="4" fill="#3a2414"/>' +
      '<path d="M54 98 Q58 86 66 90 Q66 100 60 104Z" fill="#a87545" stroke="#6e4527" stroke-width="2"/>' +
      '<path d="M36 112 Q46 106 58 112" stroke="#3a2414" stroke-width="8" fill="none" opacity=".75"/>' + O(48, 111, 5.5) +
      '<path d="M20 132 Q30 136 40 132" stroke="#4a2c18" stroke-width="2" fill="none"/>' + bochecha(52, 124, 5);
    BR_ARTE[id] = svg(d, c);
  })();

  // lobo-guará
  (function () {
    var id = 'loboguara', d = G(id + '-c', '#f2a24a', '#c9661e'), c = S(100, 190, 66);
    c += '<path d="M66 118 L60 186 M84 120 L86 186 M136 118 L134 186 M152 112 L160 186" stroke="#241812" stroke-width="9"/>' +
      '<path d="M54 186 L64 186 M82 186 L92 186 M128 186 L138 186 M156 186 L166 186" stroke="#241812" stroke-width="6"/>' +
      // cauda
      '<path d="M158 96 Q186 104 186 140 Q184 154 176 150 Q178 120 154 112Z" fill="#e08a3a" stroke="#a8501a" stroke-width="2.5"/>' +
      '<path d="M182 132 Q186 150 176 150 Q176 140 180 132Z" fill="#fff8ec"/>' +
      // corpo
      '<path d="M54 98 Q60 76 106 78 Q152 78 162 98 Q166 124 140 128 L70 128 Q52 122 54 98Z" fill="url(#' + id + '-c)" stroke="#a8501a" stroke-width="3"/>' +
      '<path d="M60 84 Q84 76 110 82" stroke="#241812" stroke-width="9" fill="none"/>' +
      // pescoço e cabeça
      '<path d="M50 104 Q40 80 46 60 L72 60 Q70 84 78 100Z" fill="url(#' + id + '-c)" stroke="#a8501a" stroke-width="3"/>' +
      '<path d="M48 64 Q42 84 52 102" stroke="#241812" stroke-width="8" fill="none"/>' +
      '<path d="M34 22 L30 2 L48 18Z M60 20 L70 0 L72 24Z" fill="#e08a3a" stroke="#a8501a" stroke-width="2.5"/>' +
      '<path d="M36 18 L34 8 L44 17Z M62 19 L68 8 L68 22Z" fill="#fff2e0"/>' +
      '<path d="M30 36 Q30 18 52 18 Q74 18 74 40 Q74 58 58 62 L30 66 Q10 70 8 58 Q10 48 30 36Z" fill="url(#' + id + '-c)" stroke="#a8501a" stroke-width="3"/>' +
      '<path d="M8 58 Q12 66 30 64 L28 54 Q16 52 8 58Z" fill="#3a2a20"/>' +
      '<ellipse cx="9" cy="56" rx="4" ry="3" fill="#1a120c"/>' +
      '<path d="M46 50 Q52 58 62 56" fill="#fff8ec" stroke="none"/><path d="M40 52 Q54 62 68 50 Q66 62 54 64 Q42 62 40 52Z" fill="#fff4e4"/>' +
      O(50, 36, 6, '#b8821a') + bochecha(38, 48, 5);
    BR_ARTE[id] = svg(d, c);
  })();

  // cafeeiro com frutos maduros e verdes
  (function () {
    var id = 'cafeeiro', d = G(id + '-f', '#5fae4a', '#2f7a36') + R(id + '-v', '#ff7a6a', '#c0261e'), c = S(100, 189, 66);
    c += '<path d="M84 188 Q80 166 92 150 L106 150 Q118 166 116 188Z" fill="#8a5a3a"/>' +
      '<path d="M100 188 L100 30 M100 140 Q70 120 40 116 M100 140 Q130 120 160 116 M100 104 Q74 88 50 80 M100 104 Q126 88 150 80 M100 70 Q82 56 66 48 M100 70 Q118 56 134 48" stroke="#7a5034" stroke-width="4" fill="none"/>';
    function folha(x, y, a, s) { return '<path transform="translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + (s || 1) + ')" d="M0 0 Q12 -10 28 0 Q12 10 0 0Z" fill="url(#' + id + '-f)" stroke="#245e2a" stroke-width="1.6"/>'; }
    var fs = [[100, 30, -90], [66, 48, -150], [134, 48, -30], [50, 80, -170], [150, 80, -10], [40, 116, 180], [160, 116, 0], [80, 60, -120], [120, 60, -60], [70, 94, 150], [130, 94, 30], [60, 126, 160], [140, 126, 20], [86, 120, 120], [114, 120, 60], [100, 86, -100], [84, 40, -110], [116, 40, -70]];
    fs.forEach(function (f) { c += folha(f[0], f[1], f[2], 1.25); });
    function cacho(x, y) { var s = ''; [[0, 0, 1], [6, 2, 0], [-5, 4, 1], [3, 7, 1], [-2, -5, 0]].forEach(function (q) { s += '<circle cx="' + (x + q[0]) + '" cy="' + (y + q[1]) + '" r="4.5" fill="' + (q[2] ? 'url(#' + id + '-v)' : '#9ccc5a') + '" stroke="' + (q[2] ? '#8a1a14' : '#5f8a2a') + '" stroke-width="1.3"/>'; }); return s; }
    c += cacho(76, 124) + cacho(124, 124) + cacho(80, 92) + cacho(120, 92) + cacho(88, 64) + cacho(112, 64) + cacho(56, 116) + cacho(144, 116);
    BR_ARTE[id] = svg(d, c);
  })();

  // jabuticabeira (frutos no tronco)
  (function () {
    var id = 'jabuticabeira', d = G(id + '-t', '#c9b49a', '#8a7660') + R(id + '-f', '#8a6ab0', '#2a1438') + R(id + '-c', '#8ccc5a', '#4a8f3a'), c = S(100, 189, 70);
    c += '<ellipse cx="100" cy="48" rx="80" ry="36" fill="url(#' + id + '-c)" stroke="#3e7a2e" stroke-width="2.5"/>' +
      '<ellipse cx="60" cy="40" rx="30" ry="20" fill="#7cc04e"/><ellipse cx="140" cy="38" rx="30" ry="20" fill="#7cc04e"/><ellipse cx="104" cy="26" rx="30" ry="16" fill="#9ad868"/>' +
      '<path d="M84 188 Q88 140 66 100 Q56 82 40 70 L50 64 Q70 80 82 96 Q86 70 80 50 L92 48 Q96 76 98 100 Q108 70 126 54 L134 62 Q114 84 110 110 Q132 90 156 76 L162 86 Q130 104 116 134 Q112 160 118 188Z" fill="url(#' + id + '-t)" stroke="#6e5a44" stroke-width="2.5"/>' +
      '<path d="M92 150 Q90 166 94 182 M104 130 L108 146" stroke="#f2e6d0" stroke-width="2" opacity=".7" fill="none"/>';
    var fr = [[90, 176], [104, 172], [96, 162], [110, 160], [88, 148], [102, 148], [112, 140], [90, 134], [84, 122], [98, 120], [76, 108], [70, 96], [60, 84], [106, 116], [118, 118], [126, 106], [138, 96], [148, 86], [88, 88], [86, 72], [114, 84], [120, 72], [116, 126], [80, 160], [108, 186], [92, 108], [130, 116]];
    fr.forEach(function (p) { c += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6.5" fill="url(#' + id + '-f)" stroke="#1a0c24" stroke-width="1.2"/><circle cx="' + (p[0] + 2) + '" cy="' + (p[1] - 2.5) + '" r="1.8" fill="#e8d8ff" opacity=".9"/>'; });
    BR_ARTE[id] = svg(d, c);
  })();

  // manacá-da-serra (flores roxas, rosas e brancas)
  (function () {
    var id = 'manaca', d = R(id + '-c', '#8ccc5a', '#4a8f3a') + G(id + '-t', '#9a7050', '#64442a'), c = S(100, 189, 56);
    c += '<path d="M92 188 Q96 150 92 120 Q88 106 72 96 L78 90 Q94 100 100 112 Q108 98 124 90 L128 96 Q110 108 108 124 Q106 156 110 188Z" fill="url(#' + id + '-t)" stroke="#4a2c18" stroke-width="2.5"/>';
    [[100, 62, 58, 46], [56, 82, 30, 24], [146, 80, 30, 24], [100, 26, 34, 22]].forEach(function (b) { c += '<ellipse cx="' + b[0] + '" cy="' + b[1] + '" rx="' + b[2] + '" ry="' + b[3] + '" fill="url(#' + id + '-c)" stroke="#3e7a2e" stroke-width="2.5"/>'; });
    var r = rnd(17), cores = ['#7a3fb0', '#c86ad8', '#ff9ad0', '#ffffff', '#a45ad0'];
    for (var i = 0; i < 52; i++) {
      var a = r() * Math.PI * 2, dd = Math.sqrt(r()), x = 100 + Math.cos(a) * dd * 70, y = 62 + Math.sin(a) * dd * 44;
      c += flor(x.toFixed(1), y.toFixed(1), 3.8, cores[i % 5], '#ffe066');
    }
    BR_ARTE[id] = svg(d, c);
  })();

  // trem maria-fumaça com um vagão
  (function () {
    var id = 'trem', d = G(id + '-p', '#4a4f5a', '#1f232a', true) + G(id + '-v', '#ffcf4a', '#e09a1a', true), c = S(100, 188, 92, 7);
    c += '<path d="M4 182 L196 182" stroke="#8a5a2b" stroke-width="5"/>';
    for (var t = 8; t < 196; t += 16) c += '<path d="M' + t + ' 178 L' + (t + 8) + ' 186" stroke="#a86a3c" stroke-width="4"/>';
    // fumaça
    c += '<g fill="#ffffff" stroke="#c8d4e0" stroke-width="2"><circle cx="40" cy="58" r="12"/><circle cx="54" cy="40" r="16"/><circle cx="76" cy="26" r="18"/><circle cx="100" cy="18" r="14"/></g>';
    // vagão
    c += '<path d="M130 120 L194 120 L194 166 L130 166Z" fill="url(#' + id + '-v)" stroke="#b8701e" stroke-width="3"/>' +
      '<path d="M126 114 L198 114 L194 122 L130 122Z" fill="#c0392b" stroke="#8a1f16" stroke-width="2.5"/>' +
      '<path d="M138 128 L156 128 L156 146 L138 146Z M168 128 L186 128 L186 146 L168 146Z" fill="#bfe8f8" stroke="#b8701e" stroke-width="2.5"/>' +
      '<path d="M132 156 L192 156" stroke="#b8701e" stroke-width="2"/>' +
      '<path d="M120 160 L132 160" stroke="#3a3f48" stroke-width="5"/>';
    // locomotiva
    c += '<path d="M18 112 L92 112 L92 160 L18 160Z" fill="url(#' + id + '-p)" stroke="#111" stroke-width="2.5" rx="8"/>' +
      '<path d="M14 112 Q54 98 96 112" fill="none" stroke="#111" stroke-width="0"/>' +
      '<path d="M18 112 L92 112 L92 124 L18 124Z" fill="#5a606c" opacity=".7"/>' +
      '<path d="M26 120 L26 160 M50 120 L50 160 M74 120 L74 160" stroke="#d4a020" stroke-width="3"/>' +
      '<path d="M34 112 L32 70 L50 70 L48 112Z" fill="#2f333b" stroke="#111" stroke-width="2.5"/><path d="M28 64 L54 64 L50 72 L32 72Z" fill="#d4a020" stroke="#8a6a10" stroke-width="2"/>' +
      '<path d="M62 112 Q62 98 70 98 Q78 98 78 112Z" fill="#d4a020" stroke="#8a6a10" stroke-width="2"/>' +
      // cabine
      '<path d="M88 84 L126 84 L126 160 L88 160Z" fill="#d64545" stroke="#8a1f16" stroke-width="3"/>' +
      '<path d="M82 78 L132 78 L128 88 L86 88Z" fill="#2f333b" stroke="#111" stroke-width="2.5"/>' +
      '<path d="M96 96 L118 96 L118 118 L96 118Z" fill="#bfe8f8" stroke="#8a1f16" stroke-width="2.5"/>' +
      // farol e limpa-trilhos
      '<circle cx="14" cy="122" r="7" fill="#ffe27a" stroke="#b8901a" stroke-width="2"/>' +
      '<path d="M18 150 L4 172 L22 172Z" fill="#c0392b" stroke="#8a1f16" stroke-width="2"/>';
    // rodas
    [[38, 166, 14], [72, 166, 14], [110, 168, 11], [146, 170, 9], [180, 170, 9]].forEach(function (w) {
      c += '<circle cx="' + w[0] + '" cy="' + w[1] + '" r="' + w[2] + '" fill="#d64545" stroke="#5a1410" stroke-width="3"/><circle cx="' + w[0] + '" cy="' + w[1] + '" r="' + (w[2] * 0.3) + '" fill="#2f333b"/>' +
        '<path d="M' + (w[0] - w[2] * 0.8) + ' ' + w[1] + ' L' + (w[0] + w[2] * 0.8) + ' ' + w[1] + ' M' + w[0] + ' ' + (w[1] - w[2] * 0.8) + ' L' + w[0] + ' ' + (w[1] + w[2] * 0.8) + '" stroke="#5a1410" stroke-width="2"/>';
    });
    c += '<path d="M38 166 L110 168" stroke="#c9ced6" stroke-width="4"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // casario colonial na encosta, com igreja de duas torres
  (function () {
    var id = 'casario', d = G(id + '-m', '#9fd468', '#5fa84a', true), c = S(100, 190, 90, 8);
    c += '<path d="M2 188 Q40 120 100 92 Q160 70 198 70 L198 190 L2 190Z" fill="url(#' + id + '-m)" stroke="#4e9e3a" stroke-width="2.5"/>';
    function casa(x, y, w, h, jan) {
      return '<path d="M' + x + ' ' + y + ' L' + (x + w) + ' ' + y + ' L' + (x + w) + ' ' + (y - h) + ' L' + x + ' ' + (y - h) + 'Z" fill="#fbf7ee" stroke="#c7bca6" stroke-width="2"/>' +
        '<path d="M' + (x - 4) + ' ' + (y - h) + ' L' + (x + w / 2) + ' ' + (y - h - 14) + ' L' + (x + w + 4) + ' ' + (y - h) + 'Z" fill="#d9683a" stroke="#9a3f1e" stroke-width="2"/>' +
        '<path d="M' + (x + 5) + ' ' + (y - h + 6) + ' l8 0 l0 10 l-8 0Z M' + (x + w - 13) + ' ' + (y - h + 6) + ' l8 0 l0 10 l-8 0Z" fill="#bfe8f8" stroke="' + jan + '" stroke-width="2.5"/>' +
        '<path d="M' + (x + w / 2 - 4) + ' ' + y + ' l0 -12 l8 0 l0 12" fill="' + jan + '" stroke="' + E(jan) + '" stroke-width="1.5"/>';
    }
    c += casa(10, 186, 34, 28, '#2f80c8') + casa(48, 172, 32, 28, '#f2b534') + casa(84, 156, 32, 28, '#3aa357');
    // igreja no alto
    c += '<path d="M126 136 L184 136 L184 84 L126 84Z" fill="#fbf7ee" stroke="#c7bca6" stroke-width="2"/>' +
      '<path d="M140 84 L155 66 L170 84Z" fill="#fbf7ee" stroke="#c7bca6" stroke-width="2"/>' +
      '<path d="M120 136 L138 136 L138 60 L120 60Z M172 136 L190 136 L190 60 L172 60Z" fill="#fbf7ee" stroke="#c7bca6" stroke-width="2"/>' +
      '<path d="M118 60 L129 42 L140 60Z M170 60 L181 42 L192 60Z" fill="#2f80c8" stroke="#1f5a9a" stroke-width="2"/>' +
      '<path d="M129 42 L129 34 M181 42 L181 34 M126 37 L132 37 M178 37 L184 37 M155 66 L155 58 M152 61 L158 61" stroke="#d4a020" stroke-width="2"/>' +
      '<path d="M124 70 l10 0 l0 10 l-10 0Z M176 70 l10 0 l0 10 l-10 0Z" fill="#6b4220"/>' +
      '<path d="M147 136 L147 112 Q155 102 163 112 L163 136Z" fill="#2f80c8" stroke="#1f5a9a" stroke-width="2"/>' +
      '<circle cx="155" cy="94" r="5" fill="#bfe8f8" stroke="#2f80c8" stroke-width="2"/>' +
      '<path d="M120 60 L138 60 M172 60 L190 60 M126 84 L184 84" stroke="#2f80c8" stroke-width="2.5"/>';
    // caminho de pedra
    c += '<path d="M60 190 Q100 168 140 140" stroke="#e8dcc4" stroke-width="8" fill="none" stroke-dasharray="6 3"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // cidade grande do Sudeste
  (function () {
    var id = 'cidade_se', c = S(100, 190, 90, 7), d = '';
    var pr = [[8, 120, 28, '#9fb8d0'], [34, 60, 30, '#c9d6e4'], [62, 30, 26, '#8fa8c4'], [86, 80, 28, '#e2c9a0'], [112, 14, 30, '#a8c0d8'], [140, 70, 26, '#d6b8c8'], [164, 104, 28, '#b8cfa0']];
    pr.forEach(function (p, i) {
      var x = p[0], y = p[1], w = p[2], cor = p[3];
      d += G('cidade_se-g' + i, E(cor, 1.25), cor);
      c += '<path d="M' + x + ' 186 L' + x + ' ' + y + ' L' + (x + w) + ' ' + y + ' L' + (x + w) + ' 186Z" fill="url(#cidade_se-g' + i + ')" stroke="' + E(cor, 0.7) + '" stroke-width="2.5"/>';
      for (var yy = y + 8; yy < 176; yy += 11) for (var xx = x + 5; xx < x + w - 6; xx += 8) c += '<rect x="' + xx + '" y="' + yy + '" width="4.5" height="6" rx="1" fill="' + ((xx + yy) % 3 ? '#e8f6ff' : '#ffe9a0') + '"/>';
      if (i === 4) c += '<path d="M' + (x + w / 2) + ' ' + y + ' L' + (x + w / 2) + ' ' + (y - 10) + '" stroke="#6e7a88" stroke-width="2.5"/><circle cx="' + (x + w / 2) + '" cy="' + (y - 11) + '" r="2.5" fill="#e74c3c"/>';
    });
    c += '<g fill="#6fae4a" stroke="#4e8a36" stroke-width="2"><circle cx="30" cy="182" r="9"/><circle cx="84" cy="182" r="9"/><circle cx="136" cy="182" r="9"/><circle cx="190" cy="182" r="8"/></g>';
    BR_ARTE[id] = svg(d, c);
  })();

  // cesta de pão de queijo
  (function () {
    var id = 'paodequeijo', d = R(id + '-p', '#ffe08a', '#e0a030') + G(id + '-c', '#d6a060', '#9a6430', true), c = S(100, 188, 84, 12);
    var pa = [[52, 108], [80, 98], [112, 96], [142, 104], [66, 124], [98, 118], [130, 122], [84, 84], [118, 82]];
    c += '<path d="M14 112 Q100 96 186 112 L170 176 Q100 192 30 176Z" fill="url(#' + id + '-c)" stroke="#7a4a1e" stroke-width="3"/>';
    pa.sort(function (a, b) { return a[1] - b[1]; }).forEach(function (p) {
      c += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="19" fill="url(#' + id + '-p)" stroke="#c08020" stroke-width="2.5"/>' +
        '<path d="M' + (p[0] - 8) + ' ' + (p[1] - 6) + ' l5 3 l4 -4 l5 3" stroke="#f8f0c0" stroke-width="2" fill="none"/><circle cx="' + (p[0] + 6) + '" cy="' + (p[1] - 7) + '" r="3.5" fill="#fff6c8" opacity=".8"/>';
    });
    c += '<path d="M12 120 Q100 104 188 120 L184 134 Q100 120 16 134Z" fill="#c98a4b" stroke="#7a4a1e" stroke-width="2.5"/>';
    for (var y = 142; y < 180; y += 10) c += '<path d="M' + (24 + (y - 142) * 0.3) + ' ' + y + ' Q100 ' + (y - 8) + ' ' + (176 - (y - 142) * 0.3) + ' ' + y + '" stroke="#7a4a1e" stroke-width="1.8" fill="none" opacity=".7"/>';
    for (var x = 32; x < 172; x += 12) c += '<path d="M' + x + ' 136 L' + (x + (100 - x) * 0.08) + ' 180" stroke="#7a4a1e" stroke-width="1.5" opacity=".5"/>';
    c += '<path d="M24 128 Q20 166 34 172" stroke="#f0d0a0" stroke-width="2" fill="none" opacity=".6"/>' +
      '<path d="M40 182 Q100 172 162 182" stroke="#fff3d0" stroke-width="0"/>' +
      '<path d="M120 132 L152 128 L156 150 L124 154Z" fill="#fff" opacity="0"/>';
    // paninho xadrez na borda
    c += '<path d="M150 126 L182 120 L176 150 Q164 146 152 152Z" fill="#e74c3c" stroke="#a8261c" stroke-width="2"/><path d="M158 124 L156 150 M168 122 L166 148 M152 136 L180 132" stroke="#fff" stroke-width="2.5" opacity=".85"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // ingrediente: polvilho (tigela com pó branco)
  (function () {
    var id = 'ing_polvilho', d = G(id + '-t', '#e0a868', '#9a6430') + R(id + '-p', '#ffffff', '#e2e6ee'), c = S(100, 186, 80, 11);
    c += '<path d="M18 112 Q100 98 182 112 Q176 170 100 176 Q24 170 18 112Z" fill="url(#' + id + '-t)" stroke="#6b4220" stroke-width="3"/>' +
      '<path d="M18 112 Q100 96 182 112" stroke="#4a2c14" stroke-width="3" fill="#8a5a2b"/>' +
      '<path d="M26 114 Q60 70 100 62 Q140 70 174 114 Q100 126 26 114Z" fill="url(#' + id + '-p)" stroke="#b8c0cc" stroke-width="2.5"/>' +
      '<path d="M70 84 Q92 72 116 80" stroke="#fff" stroke-width="5" fill="none"/><circle cx="76" cy="100" r="2" fill="#cfd6de"/><circle cx="120" cy="96" r="2" fill="#cfd6de"/><circle cx="98" cy="108" r="2" fill="#cfd6de"/>' +
      '<path d="M18 112 Q100 128 182 112" stroke="#6b4220" stroke-width="3.5" fill="none"/>' +
      '<path d="M40 130 Q100 146 160 130" stroke="#f2c890" stroke-width="3" fill="none" opacity=".6"/>' +
      // colher
      '<path d="M140 92 L190 40" stroke="#c98a4b" stroke-width="7"/><path d="M140 92 L190 40" stroke="#e0a868" stroke-width="3.5"/><ellipse cx="134" cy="98" rx="14" ry="9" fill="#e0a868" stroke="#8a5a2b" stroke-width="2.5" transform="rotate(-45 134 98)"/><ellipse cx="134" cy="98" rx="8" ry="5" fill="#fff" transform="rotate(-45 134 98)"/>' +
      '<g fill="#fff" stroke="#d8dde6" stroke-width="1"><circle cx="40" cy="184" r="3"/><circle cx="52" cy="182" r="2"/><circle cx="160" cy="184" r="2.5"/></g>';
    BR_ARTE[id] = svg(d, c);
  })();

  // ingrediente: queijo minas
  (function () {
    var id = 'ing_queijominas', d = G(id + '-l', '#fffef6', '#e6e0c8', true) + G(id + '-t', '#ffffff', '#f2eedc'), c = S(100, 186, 84, 12);
    c += '<path d="M16 96 L16 150 Q100 190 184 150 L184 96Z" fill="url(#' + id + '-l)" stroke="#c8be98" stroke-width="3"/>';
    for (var x = 24; x < 182; x += 10) c += '<path d="M' + x + ' ' + (100 + Math.sin((x - 16) / 168 * Math.PI) * 26) + ' L' + x + ' ' + (148 + Math.sin((x - 16) / 168 * Math.PI) * 24) + '" stroke="#e0d8b6" stroke-width="2"/>';
    for (var y = 108; y < 150; y += 12) c += '<path d="M18 ' + y + ' Q100 ' + (y + 38) + ' 182 ' + y + '" stroke="#e0d8b6" stroke-width="1.5" fill="none"/>';
    c += '<ellipse cx="100" cy="96" rx="84" ry="32" fill="url(#' + id + '-t)" stroke="#c8be98" stroke-width="3"/>' +
      // fatia cortada
      '<path d="M100 96 L180 86 Q186 100 170 112Z" fill="#f6f1de" stroke="#c8be98" stroke-width="2.5"/>' +
      '<path d="M100 96 L170 112 L170 150 L100 134Z" fill="#fbf8ea" stroke="#c8be98" stroke-width="2.5"/>' +
      '<path d="M50 88 Q80 78 116 80" stroke="#fff" stroke-width="5" fill="none" opacity=".9"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // ingrediente: leite (garrafa de vidro e copo)
  (function () {
    var id = 'ing_leite', d = G(id + '-v', '#ffffff', '#e8eef6'), c = S(96, 188, 70);
    c += '<path d="M60 40 L60 24 L96 24 L96 40 Q120 60 120 92 L120 176 Q120 186 108 186 L48 186 Q36 186 36 176 L36 92 Q36 60 60 40Z" fill="url(#' + id + '-v)" stroke="#9fb3c8" stroke-width="3"/>' +
      '<path d="M56 18 L100 18 L100 30 L56 30Z" fill="#2f80c8" stroke="#1f5a9a" stroke-width="2.5"/>' +
      '<path d="M44 120 L112 120 L112 160 L44 160Z" fill="#5aa0d8" opacity=".9"/>' +
      '<path d="M60 132 Q78 124 96 132 Q90 150 78 150 Q66 150 60 132Z" fill="#fff" opacity=".9"/>' +
      '<path d="M100 70 Q110 90 108 170" stroke="#fff" stroke-width="6" opacity=".9" fill="none"/>' +
      // copo
      '<path d="M128 120 L180 120 L174 186 L134 186Z" fill="#f2f8ff" stroke="#9fb3c8" stroke-width="3" opacity=".95"/>' +
      '<path d="M130 134 L178 134 L174 184 L134 184Z" fill="#ffffff" stroke="none"/>' +
      '<ellipse cx="154" cy="134" rx="24" ry="5" fill="#f4f6f8" stroke="#d8e0ea" stroke-width="2"/>' +
      '<path d="M170 140 L166 180" stroke="#e8eef6" stroke-width="4"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // ingrediente: ovos
  (function () {
    var id = 'ing_ovo', d = R(id + '-a', '#fffaf0', '#e8dcc4') + R(id + '-b', '#f4cfa0', '#c99060'), c = S(100, 186, 76, 11);
    c += '<path d="M60 184 Q24 184 24 140 Q24 76 62 74 Q100 76 100 140 Q100 184 60 184Z" fill="url(#' + id + '-a)" stroke="#c8b898" stroke-width="3"/>' +
      '<path d="M140 186 Q100 186 100 142 Q102 62 142 60 Q182 62 182 142 Q182 186 140 186Z" fill="url(#' + id + '-b)" stroke="#a8703e" stroke-width="3"/>' +
      '<ellipse cx="74" cy="104" rx="8" ry="14" fill="#fff" opacity=".85" transform="rotate(20 74 104)"/><ellipse cx="156" cy="94" rx="8" ry="15" fill="#fff4e4" opacity=".8" transform="rotate(20 156 94)"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // pandeiro
  (function () {
    var id = 'pandeiro', d = R(id + '-p', '#fff8e8', '#ead8b4') + G(id + '-m', '#d69a5a', '#8a5a2b', true), c = S(100, 184, 76, 11);
    c += '<path d="M14 100 L14 128 Q100 182 186 128 L186 100Z" fill="url(#' + id + '-m)" stroke="#6b4220" stroke-width="3"/>' +
      '<ellipse cx="100" cy="100" rx="86" ry="44" fill="url(#' + id + '-p)" stroke="#6b4220" stroke-width="3"/>' +
      '<ellipse cx="100" cy="100" rx="78" ry="38" fill="none" stroke="#e2cfa6" stroke-width="2"/>' +
      '<path d="M60 84 Q90 70 130 76" stroke="#fff" stroke-width="5" fill="none" opacity=".8"/>';
    [[-0.95, 0], [-0.62, 0.78], [0, 1], [0.62, 0.78], [0.95, 0]].forEach(function (p) {
      var x = 100 + p[0] * 86, y = 116 + p[1] * 40;
      c += '<path d="M' + (x - 9) + ' ' + (y - 6) + ' L' + (x + 9) + ' ' + (y - 6) + ' L' + (x + 9) + ' ' + (y + 6) + ' L' + (x - 9) + ' ' + (y + 6) + 'Z" fill="#4a2e1a"/>' +
        '<ellipse cx="' + (x - 3) + '" cy="' + y + '" rx="7" ry="4.5" fill="#e8ecf0" stroke="#8a96a4" stroke-width="1.5"/><ellipse cx="' + (x + 3) + '" cy="' + y + '" rx="7" ry="4.5" fill="#f6f8fa" stroke="#8a96a4" stroke-width="1.5"/>';
    });
    c += '<path d="M24 52 Q16 64 22 76 M176 52 Q184 64 178 76" stroke="#f2a33a" stroke-width="3.5" fill="none"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // surdo
  (function () {
    var id = 'surdo', d = G(id + '-m', '#f2f5f8', '#8a96a4') + R(id + '-p', '#ffffff', '#e8e4da'), c = S(96, 188, 76, 10);
    c += '<path d="M24 52 L24 160 Q96 200 168 160 L168 52Z" fill="url(#' + id + '-m)" stroke="#5e6a78" stroke-width="3"/>' +
      '<path d="M30 70 L30 150" stroke="#ffffff" stroke-width="0"/><path d="M140 64 L140 168" stroke="#ffffff" stroke-width="7" opacity=".7"/>';
    for (var i = 0; i < 6; i++) { var x = 34 + i * 25, yb = 160 + Math.sin((x - 24) / 144 * Math.PI) * 22; c += '<path d="M' + x + ' ' + (58 + Math.sin((x - 24) / 144 * Math.PI) * 22) + ' L' + x + ' ' + yb + '" stroke="#4a5462" stroke-width="3.5"/>'; }
    c += '<path d="M24 160 Q96 200 168 160" stroke="#2f80c8" stroke-width="8" fill="none"/>' +
      '<ellipse cx="96" cy="52" rx="72" ry="26" fill="#2f80c8" stroke="#1f5a9a" stroke-width="3"/>' +
      '<ellipse cx="96" cy="50" rx="64" ry="21" fill="url(#' + id + '-p)" stroke="#c8c0aa" stroke-width="2"/>' +
      // baqueta
      '<path d="M132 46 L190 100" stroke="#8a5a2b" stroke-width="6"/><circle cx="128" cy="42" r="12" fill="#f4f0e4" stroke="#b8ae94" stroke-width="2.5"/>' +
      '<path d="M60 22 Q52 12 58 4 M96 18 L96 4" stroke="#f2a33a" stroke-width="3.5" fill="none"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // cuíca
  (function () {
    var id = 'cuica', d = G(id + '-m', '#ffe07a', '#e09a1a', true) + R(id + '-p', '#fffaf0', '#e8dcc0'), c = S(100, 186, 70, 10);
    c += '<g transform="translate(100 112) rotate(-12)">' +
      '<path d="M-70 -42 L50 -42 L50 42 L-70 42Z" fill="url(#' + id + '-m)" stroke="#a8701a" stroke-width="3"/>' +
      '<path d="M-60 -30 L40 -30" stroke="#fff6c8" stroke-width="5" opacity=".8"/>';
    for (var i = -56; i < 46; i += 20) c += '<path d="M' + i + ' -40 L' + (i + 4) + ' 40" stroke="#a8701a" stroke-width="3" opacity=".7"/>';
    c += '<path d="M-70 30 L50 30 L50 42 L-70 42Z" fill="#d64545" opacity=".9"/>' +
      '<ellipse cx="-70" cy="0" rx="14" ry="42" fill="#c9861a" stroke="#a8701a" stroke-width="3"/>' +
      '<ellipse cx="50" cy="0" rx="16" ry="44" fill="#d64545" stroke="#8a1f16" stroke-width="3"/>' +
      '<ellipse cx="50" cy="0" rx="11" ry="38" fill="url(#' + id + '-p)" stroke="#c8b894" stroke-width="2"/>' +
      '<path d="M50 0 L-20 0" stroke="#c98a4b" stroke-width="4" opacity=".5"/>' +
      '<circle cx="50" cy="0" r="3" fill="#8a5a2b"/>' +
      // alça
      '<path d="M-50 -42 Q-10 -78 30 -42" stroke="#6b4220" stroke-width="4" fill="none"/></g>' +
      '<path d="M166 66 q8 -2 10 -10 M176 80 q10 0 14 -6" stroke="#f2a33a" stroke-width="3.5" fill="none"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // dança: samba (passista de vestido rodado e tocador de pandeiro)
  (function () {
    var pand = '<g transform="translate(26 -78) rotate(-20)"><ellipse cx="0" cy="0" rx="15" ry="13" fill="#fff4dc" stroke="#8a5a2b" stroke-width="3"/><circle cx="-14" cy="2" r="2.5" fill="#cfd6de"/><circle cx="14" cy="2" r="2.5" fill="#cfd6de"/><circle cx="0" cy="13" r="2.5" fill="#cfd6de"/></g>';
    var c = '';
    c += pessoa(150, 188, 1.0, { pele: '#7a4a30', cabelo: '#1a120c', blusa: '#ffffff', calca: '#ffffff', sapato: '#ffffff', maos: [[-10, -70], [24, -82]], chapeu: 'palha', fita: '#2f80c8', lenco: '#2f80c8', extra: pand });
    c += pessoa(72, 186, 1.08, {
      pele: '#b57a52', cabelo: '#2a1a12', penteado: 'cacheado', roupa: '#ffcf2e', saia: true, largura: 44, babado: '#3aa357',
      flores: ['#ff5c8a', '#2f80c8', '#ffffff'], bracos: 'cima', chapeu: 'flor', corflor: '#ff5c8a', semente: 4, sapato: '#d4a020',
      extra: '<path d="M-44 -8 Q-58 -20 -50 -36 M44 -8 Q58 -20 50 -36" stroke="#3aa357" stroke-width="3" fill="none"/>'
    });
    c += '<path d="M112 40 l6 -6 M118 52 l9 -2 M30 42 l-6 -6 M24 56 l-9 -1" stroke="#f2a33a" stroke-width="3"/>';
    BR_ARTE['danca_samba'] = svg('', c);
  })();

  // dança: congada (roupas brancas, fitas coloridas, coroas e tambor)
  (function () {
    var tambor = '<g transform="translate(0 -60)"><path d="M-16 -12 L-16 14 Q0 22 16 14 L16 -12Z" fill="#c0392b" stroke="#7a1f16" stroke-width="2"/><path d="M-14 -8 L14 14 M14 -8 L-14 14" stroke="#f4c430" stroke-width="2"/><ellipse cx="0" cy="-12" rx="16" ry="6" fill="#f4ecd8" stroke="#b8a888" stroke-width="2"/><path d="M-12 -12 L-14 -32 M14 -40 L10 -14" stroke="#8a5a2b" stroke-width="3"/></g>';
    var c = '';
    c += pessoa(42, 188, 0.96, { pele: '#5e3a26', cabelo: '#140c08', blusa: '#ffffff', calca: '#ffffff', sapato: '#6b4220', faixa: '#2f80c8', bracos: 'cima', chapeu: 'coroa', fitas: ['#d64545', '#2f80c8'] });
    c += pessoa(100, 186, 1.04, { pele: '#8a5a3c', cabelo: '#1a120c', blusa: '#ffffff', calca: '#ffffff', sapato: '#6b4220', faixa: '#d64545', maos: [[-14, -74], [14, -74]], chapeu: 'coroa', fitas: ['#3aa357', '#f4c430'], extra: tambor });
    c += pessoa(158, 188, 0.96, { pele: '#3e2618', cabelo: '#140c08', penteado: 'coque', roupa: '#ffffff', saia: true, largura: 34, babado: '#f4c430', sapato: '#6b4220', faixa: '#3aa357', bracos: 'cima', chapeu: 'coroa', fitas: ['#2f80c8', '#ff7ab0'] });
    c += '<path d="M20 186 Q30 176 26 166 M178 184 Q170 174 176 164" stroke="#ff7ab0" stroke-width="3" fill="none"/>';
    BR_ARTE['danca_congada'] = svg('', c);
  })();

  /* ================= SUL ================= */

  // pampa verde, araucárias ao longe e serra com neblina
  (function () {
    var id = 'fundo_sul', d = '', c = '';
    d += G(id + '-ceu', '#9cc6ea', '#eef4f6', true) + R(id + '-sol', 'rgba(255,248,210,.85)', 'rgba(255,248,210,0)') +
      G(id + '-s1', '#b8cbd8', '#a6bccb', true) + G(id + '-s2', '#9ab8a8', '#86a894', true) + G(id + '-chao', '#a4d670', '#6fb650', true);
    c += '<rect width="1200" height="640" fill="url(#' + id + '-ceu)"/>' + sol(1050, 100, 40, id + '-sol');
    c += nuvem(240, 100, 1.1) + nuvem(620, 70, 0.9, 0.95) + nuvem(900, 150, 0.7, 0.9) + nuvem(420, 180, 0.5, 0.8);
    c += '<path d="M0 290 Q120 190 260 230 Q380 160 520 220 Q660 170 800 220 Q940 180 1060 230 Q1140 240 1200 220 L1200 310 L0 310Z" fill="url(#' + id + '-s1)"/>' +
      '<path d="M0 300 Q200 240 380 270 Q560 230 760 272 Q960 240 1200 270 L1200 320 L0 320Z" fill="url(#' + id + '-s2)"/>' +
      '<rect y="250" width="1200" height="60" fill="#ffffff" opacity=".35"/>';
    // araucárias ao longe
    function arau(x, y, s, cor) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + cor + '" stroke="' + cor + '" stroke-width="6" stroke-linecap="round">' +
        '<path d="M0 0 L0 -96" fill="none"/><path d="M0 -60 Q-24 -70 -34 -88 M0 -60 Q24 -70 34 -88 M0 -76 Q-14 -84 -20 -98 M0 -76 Q14 -84 20 -98" fill="none" stroke-width="4"/>' +
        '<path d="M-52 -92 Q-34 -104 -16 -92 Z M16 -92 Q34 -104 52 -92 Z M-30 -100 Q0 -118 30 -100 Z" stroke-width="5"/></g>';
    }
    var r = rnd(31);
    for (var i = 0; i < 14; i++) c += arau((40 + i * 85 + r() * 30).toFixed(0), (312 + r() * 6).toFixed(0), (0.42 + r() * 0.22).toFixed(2), '#4f7a5a');
    c += '<path d="M0 316 Q300 296 600 312 Q900 296 1200 314 L1200 640 L0 640Z" fill="url(#' + id + '-chao)"/>' +
      '<path d="M0 400 Q260 370 560 396 Q860 420 1200 384 L1200 640 L0 640Z" fill="#8fd15f" opacity=".55"/>' +
      '<path d="M0 520 Q300 490 640 516 Q920 540 1200 506 L1200 640 L0 640Z" fill="#6dbb4a" opacity=".45"/>';
    for (var q = 0; q < 50; q++) { var gx = r() * 1200, gy = 330 + r() * 300; c += '<path d="M' + gx.toFixed(0) + ' ' + gy.toFixed(0) + ' q-3 -10 -6 -13 M' + gx.toFixed(0) + ' ' + gy.toFixed(0) + ' q1 -12 3 -15 M' + gx.toFixed(0) + ' ' + gy.toFixed(0) + ' q5 -8 9 -10" stroke="#4e9e3a" stroke-width="2.5" fill="none" opacity=".6"/>'; }
    for (var f = 0; f < 24; f++) c += '<circle cx="' + (r() * 1200).toFixed(0) + '" cy="' + (360 + r() * 260).toFixed(0) + '" r="3.5" fill="' + (f % 2 ? '#fff6c8' : '#ffd84a') + '"/>';
    c += arau(70, 650, 1.6, '#3f6e4a') + arau(1140, 650, 1.8, '#3f6e4a');
    BR_ARTE[id] = svg(d, c, '0 0 1200 640');
  })();

  // gralha-azul com pinhão no bico
  (function () {
    var id = 'gralha', d = G(id + '-c', '#4fb4ff', '#1f6ed0') + G(id + '-p', '#c98a4b', '#8a4a1e'), c = S(100, 190, 52);
    c += '<path d="M8 176 Q100 166 192 176" stroke="#6b4220" stroke-width="12" fill="none"/><path d="M8 176 Q100 166 192 176" stroke="#9a6a3c" stroke-width="6" fill="none"/>' +
      '<path d="M86 156 L82 172 M104 158 L104 172" stroke="#2a2a30" stroke-width="5"/>' +
      '<path d="M128 126 L182 150 L174 164 L122 146Z" fill="#1f6ed0" stroke="#164f9a" stroke-width="2.5"/>' +
      '<path d="M52 92 Q54 58 88 56 Q122 58 136 100 Q142 142 108 158 Q78 166 62 144 Q48 122 52 92Z" fill="url(#' + id + '-c)" stroke="#164f9a" stroke-width="3"/>' +
      '<path d="M92 92 Q122 98 134 126 Q112 122 98 108Z" fill="#2f86e8" stroke="#164f9a" stroke-width="2.5"/>' +
      '<path d="M100 104 L124 120 M104 112 L120 122" stroke="#9ad4ff" stroke-width="1.5"/>' +
      // cabeça e peito pretos
      '<path d="M52 96 Q50 56 84 54 Q104 54 110 76 Q96 96 84 120 Q66 124 58 114 Q52 106 52 96Z" fill="#26262c" stroke="#111" stroke-width="2.5"/>' +
      '<path d="M88 56 Q98 50 102 60" stroke="#26262c" stroke-width="5" fill="none"/>' +
      '<path d="M54 76 L32 80 L54 88Z" fill="#33333a" stroke="#111" stroke-width="2"/>' +
      // pinhão
      '<path d="M18 80 Q22 72 34 72 L40 84 Q28 92 18 80Z" fill="url(#' + id + '-p)" stroke="#6b3216" stroke-width="2"/><path d="M22 80 L34 76" stroke="#e8b47a" stroke-width="1.5"/>' +
      '<ellipse cx="74" cy="72" rx="8" ry="8" fill="#26262c"/>' + O(72, 72, 6.5, '#5a3a20') +
      '<path d="M66 66 Q70 62 78 64" stroke="#9ad4ff" stroke-width="2" fill="none"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // quero-quero
  (function () {
    var id = 'queroquero', d = G(id + '-c', '#c8ccd0', '#8a9098'), c = S(100, 190, 46);
    c += '<path d="M90 140 L84 186 M108 140 L114 186" stroke="#f08aa0" stroke-width="5"/><path d="M76 186 L88 186 M110 186 L122 186" stroke="#f08aa0" stroke-width="4"/>' +
      '<path d="M120 96 L176 118 L170 130 L118 118Z" fill="#26262c" stroke="#111" stroke-width="2"/>' +
      '<path d="M56 80 Q60 56 90 56 Q128 60 138 100 Q140 134 106 144 Q72 148 62 120 Q52 100 56 80Z" fill="url(#' + id + '-c)" stroke="#6e747c" stroke-width="3"/>' +
      '<path d="M62 110 Q70 146 104 144 Q128 140 132 120 Q100 128 80 112Z" fill="#ffffff" stroke="#c8ccd0" stroke-width="1.5"/>' +
      '<path d="M60 92 Q70 112 100 112 Q118 110 124 100 Q120 116 100 120 Q74 122 62 110Z" fill="#26262c"/>' +
      '<path d="M96 76 Q124 80 136 104 Q114 104 100 94Z" fill="#7a8a6a" stroke="#5a6650" stroke-width="2"/><path d="M106 84 Q120 92 126 100" stroke="#b07ac0" stroke-width="2" opacity=".7"/>' +
      // cabeça com penacho
      '<circle cx="72" cy="56" r="20" fill="url(#' + id + '-c)" stroke="#6e747c" stroke-width="3"/>' +
      '<path d="M72 40 Q84 34 98 30 Q88 42 78 44Z" fill="#26262c" stroke="#111" stroke-width="1.5"/>' +
      '<path d="M54 52 Q72 44 88 52 Q74 50 60 58Z" fill="#26262c" opacity=".8"/>' +
      '<path d="M56 68 Q66 76 80 72" stroke="#ffffff" stroke-width="5" fill="none"/>' +
      '<path d="M54 56 L30 60 L54 64Z" fill="#e8607a" stroke="#a83a50" stroke-width="2"/><path d="M38 60 L30 60" stroke="#26262c" stroke-width="3"/>' +
      '<circle cx="66" cy="55" r="7.5" fill="#e8455a"/>' + O(66, 55, 5.5, '#c0262e');
    BR_ARTE[id] = svg(d, c);
  })();

  // ovelha
  (function () {
    var id = 'ovelha', d = R(id + '-l', '#ffffff', '#e2e0da'), c = S(104, 189, 66);
    c += '<path d="M66 150 L64 186 M88 154 L88 186 M124 154 L126 186 M146 150 L150 186" stroke="#3a3238" stroke-width="9"/>';
    var l = '';
    [[60, 110, 22], [84, 92, 24], [112, 88, 26], [140, 98, 24], [156, 122, 22], [140, 146, 22], [112, 152, 24], [82, 150, 22], [60, 134, 22], [104, 120, 34]].forEach(function (b) { l += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '"/>'; });
    c += '<g fill="url(#' + id + '-l)" stroke="#c4c0b6" stroke-width="3">' + l + '</g>' + '<circle cx="104" cy="120" r="40" fill="url(#' + id + '-l)"/>' +
      '<path d="M90 108 q6 -6 12 0 M118 128 q6 -6 12 0 M110 100 q5 -5 10 0 M128 108 q5 -5 10 0" stroke="#d4d0c6" stroke-width="2.5" fill="none"/>' +
      // cabeça
      '<ellipse cx="28" cy="92" rx="14" ry="7" fill="#4a4048" stroke="#2a2228" stroke-width="2" transform="rotate(-25 28 92)"/>' +
      '<ellipse cx="72" cy="92" rx="14" ry="7" fill="#4a4048" stroke="#2a2228" stroke-width="2" transform="rotate(25 72 92)"/>' +
      '<path d="M32 100 Q30 76 50 76 Q70 76 68 100 Q66 130 50 132 Q34 130 32 100Z" fill="#4a4048" stroke="#2a2228" stroke-width="2.5"/>' +
      '<g fill="url(#' + id + '-l)" stroke="#c4c0b6" stroke-width="2"><circle cx="42" cy="76" r="9"/><circle cx="52" cy="72" r="10"/><circle cx="62" cy="78" r="8"/></g>' +
      O(42, 98, 6) + O(58, 98, 6) + '<path d="M45 118 Q50 122 55 118" stroke="#f0c8c8" stroke-width="2" fill="none"/>' + bochecha(38, 110, 4) + bochecha(62, 110, 4);
    BR_ARTE[id] = svg(d, c);
  })();

  // pinguim-de-magalhães
  (function () {
    var id = 'pinguim', d = G(id + '-c', '#3a3e48', '#16181e') + R(id + '-b', '#ffffff', '#e6eaf0'), c = S(100, 190, 48);
    c += '<ellipse cx="82" cy="186" rx="15" ry="6" fill="#f0a0a0" stroke="#c07070" stroke-width="2"/><ellipse cx="118" cy="186" rx="15" ry="6" fill="#f0a0a0" stroke="#c07070" stroke-width="2"/>' +
      '<path d="M100 22 Q148 24 152 96 Q156 160 126 184 L74 184 Q44 160 48 96 Q52 24 100 22Z" fill="url(#' + id + '-c)" stroke="#0e0f12" stroke-width="3"/>' +
      '<path d="M100 74 Q138 78 138 130 Q136 172 100 180 Q64 172 62 130 Q62 78 100 74Z" fill="url(#' + id + '-b)"/>' +
      // faixas pretas do peito
      '<path d="M66 108 Q100 128 134 108 L136 118 Q100 140 64 118Z" fill="#1c1e24"/>' +
      '<g fill="#3a3a44"><circle cx="86" cy="150" r="2"/><circle cx="110" cy="142" r="2"/><circle cx="118" cy="160" r="2"/></g>' +
      // listra branca do rosto (sobrancelha que desce até a garganta)
      '<path d="M78 56 Q100 40 122 56 Q134 72 124 94" stroke="#ffffff" stroke-width="7" fill="none"/><path d="M78 56 Q66 72 76 94" stroke="#ffffff" stroke-width="7" fill="none"/>' +
      '<path d="M86 76 Q90 70 96 72 L96 80 Q90 82 86 76Z" fill="#f2a0a8"/>' +
      O(92, 70, 5) + O(110, 70, 5) +
      '<path d="M96 80 L112 82 L98 88Z" fill="#3a3a40" stroke="#16181e" stroke-width="1.5"/>' + bochecha(84, 84, 4) + bochecha(118, 84, 4) +
      // asas
      '<path d="M50 100 Q30 130 40 158 Q54 140 58 118Z" fill="#26282e" stroke="#0e0f12" stroke-width="2.5"/><path d="M150 100 Q170 130 160 158 Q146 140 142 118Z" fill="#26282e" stroke="#0e0f12" stroke-width="2.5"/>' +
      '<path d="M120 36 Q136 46 140 70" stroke="#5a5e6a" stroke-width="4" fill="none" opacity=".7"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // araucária com pinha e pinhões
  (function () {
    var id = 'araucaria', d = G(id + '-f', '#5aa05a', '#2f6e3e') + G(id + '-t', '#9a6a46', '#5e3c22') + R(id + '-p', '#c98a4b', '#7a4520'), c = S(96, 189, 54);
    c += '<path d="M93 188 L95 40 L101 40 L103 188Z" fill="url(#' + id + '-t)" stroke="#4a2c18" stroke-width="2"/>';
    for (var y = 60; y < 186; y += 12) c += '<path d="M94 ' + y + ' L102 ' + (y + 4) + '" stroke="#4a2c18" stroke-width="1.5" opacity=".6"/>';
    function galho(x0, y0, x1, y1) { return '<path d="M' + x0 + ' ' + y0 + ' Q' + ((x0 + x1) / 2) + ' ' + (y0 + 4) + ' ' + x1 + ' ' + y1 + '" stroke="#6b4220" stroke-width="5" fill="none"/>'; }
    function tufo(x, y, w) { return '<path d="M' + (x - w) + ' ' + y + ' Q' + (x - w * 0.6) + ' ' + (y - 16) + ' ' + x + ' ' + (y - 18) + ' Q' + (x + w * 0.6) + ' ' + (y - 16) + ' ' + (x + w) + ' ' + y + ' Q' + x + ' ' + (y + 6) + ' ' + (x - w) + ' ' + y + 'Z" fill="url(#' + id + '-f)" stroke="#245a30" stroke-width="2.5"/><path d="M' + (x - w * 0.6) + ' ' + (y - 6) + ' Q' + x + ' ' + (y - 14) + ' ' + (x + w * 0.6) + ' ' + (y - 8) + '" stroke="#8fd17a" stroke-width="2" fill="none"/>'; }
    c += galho(98, 96, 30, 54) + galho(98, 96, 166, 54) + galho(98, 74, 52, 40) + galho(98, 74, 146, 40) + galho(98, 110, 60, 74) + galho(98, 110, 136, 74);
    c += tufo(28, 56, 26) + tufo(168, 56, 26) + tufo(56, 76, 22) + tufo(140, 76, 22) + tufo(50, 42, 24) + tufo(148, 42, 24) + tufo(98, 34, 34);
    // pinha e pinhões no chão
    c += '<circle cx="146" cy="172" r="16" fill="url(#' + id + '-p)" stroke="#5e3216" stroke-width="2.5"/>' +
      '<path d="M134 164 L158 180 M134 180 L158 164 M146 156 L146 188 M130 172 L162 172" stroke="#5e3216" stroke-width="1.5" opacity=".6"/>';
    [[52, 182, -20], [66, 186, 15], [40, 188, 40]].forEach(function (p) { c += '<path transform="translate(' + p[0] + ' ' + p[1] + ') rotate(' + p[2] + ')" d="M-9 0 Q-6 -6 4 -5 L9 0 L4 5 Q-6 6 -9 0Z" fill="#a8582a" stroke="#6b3216" stroke-width="1.5"/>'; });
    BR_ARTE[id] = svg(d, c);
  })();

  // erva-mate: ramo e cuia com erva
  (function () {
    var id = 'ervamate', d = G(id + '-f', '#6fc05a', '#2f7a36') + G(id + '-c', '#c9a060', '#7a5a2a') + R(id + '-e', '#9ad05a', '#5a9a30'), c = S(110, 188, 66);
    // ramo
    c += '<path d="M20 150 Q50 100 70 30" stroke="#7a5034" stroke-width="4" fill="none"/>';
    [[70, 30, -60], [58, 60, -150], [64, 64, -20], [44, 96, -160], [52, 100, -10], [32, 128, -170], [40, 130, 0]].forEach(function (f) {
      c += '<path transform="translate(' + f[0] + ' ' + f[1] + ') rotate(' + f[2] + ')" d="M0 0 Q14 -12 34 0 Q14 12 0 0Z" fill="url(#' + id + '-f)" stroke="#245e2a" stroke-width="1.6"/><path transform="translate(' + f[0] + ' ' + f[1] + ') rotate(' + f[2] + ')" d="M2 0 L30 0" stroke="#a5e08a" stroke-width="1.2"/>';
    });
    // cuia com bomba
    c += '<path d="M136 120 L170 24" stroke="#b8c0ca" stroke-width="6"/><path d="M136 120 L170 24" stroke="#eef2f6" stroke-width="2.5"/><path d="M166 26 L176 22" stroke="#d4a020" stroke-width="5"/>' +
      '<path d="M78 110 Q78 186 124 186 Q170 186 170 110Z" fill="url(#' + id + '-c)" stroke="#5e4220" stroke-width="3"/>' +
      '<ellipse cx="124" cy="110" rx="46" ry="12" fill="url(#' + id + '-e)" stroke="#5e4220" stroke-width="3"/>' +
      '<path d="M78 118 Q124 132 170 118 L170 126 Q124 140 78 126Z" fill="#d4a020" stroke="#8a6a10" stroke-width="1.5"/>' +
      '<path d="M150 136 Q156 160 140 176" stroke="#e8c88a" stroke-width="3" fill="none" opacity=".7"/>' +
      '<g fill="#4a8a28"><circle cx="110" cy="108" r="2"/><circle cx="124" cy="112" r="2"/><circle cx="140" cy="108" r="2"/></g>';
    BR_ARTE[id] = svg(d, c);
  })();

  // videira com cachos de uva na latada
  (function () {
    var id = 'videira', d = R(id + '-u', '#a86ad8', '#4a1a6e') + G(id + '-f', '#8ccc5a', '#3f8a36') + G(id + '-m', '#c98a4b', '#8a5a2b'), c = S(100, 190, 86, 8);
    c += '<path d="M24 188 L24 42 M176 188 L176 42" stroke="#6b4220" stroke-width="10"/><path d="M24 188 L24 42 M176 188 L176 42" stroke="#b97a44" stroke-width="6"/>' +
      '<path d="M12 46 L188 46" stroke="#6b4220" stroke-width="9"/><path d="M12 46 L188 46" stroke="#c98a4b" stroke-width="5"/>' +
      '<path d="M100 188 Q92 140 104 110 Q114 80 100 50" stroke="#7a5034" stroke-width="8" fill="none"/>' +
      '<path d="M100 60 Q60 40 30 50 M100 56 Q140 40 172 52 M104 110 Q130 100 150 104" stroke="#7a5034" stroke-width="3.5" fill="none"/>' +
      '<path d="M40 50 q-6 10 2 14 M160 52 q8 8 0 14" stroke="#6dbb4a" stroke-width="2" fill="none"/>';
    function folha(x, y, s) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0 -16 Q8 -20 10 -12 Q18 -12 16 -2 Q20 6 10 8 Q6 16 0 10 Q-6 16 -10 8 Q-20 6 -16 -2 Q-18 -12 -10 -12 Q-8 -20 0 -16Z" fill="url(#' + id + '-f)" stroke="#2f6e2a" stroke-width="1.8"/>'; }
    [[30, 40], [56, 36], [80, 40], [118, 38], [146, 36], [172, 40], [44, 54], [132, 54], [100, 44], [150, 102], [66, 56]].forEach(function (f, i) { c += folha(f[0], f[1], i % 2 ? 1.1 : 1.3); });
    function cacho(x, y, s) {
      var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 -12 L0 -2" stroke="#6b4220" stroke-width="2.5"/>';
      [[-8, 0], [0, 0], [8, 0], [-12, 9], [-4, 9], [4, 9], [12, 9], [-8, 18], [0, 18], [8, 18], [-4, 27], [4, 27], [0, 35]].forEach(function (b) {
        g += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="5.8" fill="url(#' + id + '-u)" stroke="#3a1052" stroke-width="1.2"/><circle cx="' + (b[0] + 2) + '" cy="' + (b[1] - 2) + '" r="1.5" fill="#e4ccff" opacity=".8"/>';
      });
      return g + '</g>';
    }
    c += cacho(50, 64, 1.1) + cacho(86, 60, 1) + cacho(126, 64, 1.15) + cacho(160, 62, 1) + cacho(144, 116, 0.95);
    BR_ARTE[id] = svg(d, c);
  })();

  // cataratas em semicírculo com arco-íris
  (function () {
    var id = 'cataratas', d = G(id + '-a', '#f2fdff', '#8fdcec', true) + G(id + '-l', '#7fd6e6', '#2ba7b8', true) + G(id + '-v', '#7cc45a', '#3f8a36', true), c = '';
    c += '<path d="M2 120 Q100 70 198 120 L198 150 Q100 110 2 150Z" fill="#8a6a4a"/>';
    // quedas
    var qs = [[6, 30], [40, 26], [76, 22], [116, 22], [150, 26], [178, 18]];
    qs.forEach(function (q, i) {
      var x = q[0], w = q[1], top = 104 + Math.abs(x + w / 2 - 100) * 0.3 - (i % 2) * 2, bot = 166;
      c += '<path d="M' + x + ' ' + top + ' L' + (x + w) + ' ' + top + ' L' + (x + w + 2) + ' ' + bot + ' L' + (x - 2) + ' ' + bot + 'Z" fill="url(#' + id + '-a)" stroke="#5fc5d8" stroke-width="2"/>' +
        '<path d="M' + (x + w * 0.3) + ' ' + (top + 4) + ' L' + (x + w * 0.3) + ' ' + (bot - 4) + ' M' + (x + w * 0.7) + ' ' + (top + 4) + ' L' + (x + w * 0.72) + ' ' + (bot - 4) + '" stroke="#fff" stroke-width="3" opacity=".9"/>';
    });
    // mata no alto
    var r = rnd(13), m = '';
    for (var i = 0; i < 22; i++) { var x = 4 + i * 9, y = 98 + Math.abs(x - 100) * 0.3 - 16 - r() * 18; m += '<circle cx="' + x + '" cy="' + y.toFixed(0) + '" r="' + (11 + r() * 8).toFixed(0) + '"/>'; }
    c += '<g fill="url(#' + id + '-v)" stroke="#2f6e2a" stroke-width="2">' + m + '</g>';
    for (var k = 0; k < 10; k++) c += '<circle cx="' + (10 + k * 19) + '" cy="' + (82 + Math.abs(10 + k * 19 - 100) * 0.3 - 18 - r() * 6).toFixed(0) + '" r="5" fill="#a5e07a" opacity=".8"/>';
    // arco-íris
    var cores = ['#ff6b6b', '#ffb84a', '#ffe066', '#6fd36f', '#5ab0ff', '#9a7aff'];
    cores.forEach(function (cr, j) { var rr = 70 - j * 5; c += '<path d="M' + (100 - rr) + ' 160 A' + rr + ' ' + rr + ' 0 0 1 ' + (100 + rr) + ' 160" stroke="' + cr + '" stroke-width="5" fill="none" opacity=".55"/>'; });
    // rio e espuma
    c += '<path d="M0 166 Q100 156 200 166 L200 196 Q100 200 0 196Z" fill="url(#' + id + '-l)" stroke="#2ba7b8" stroke-width="2"/>' +
      '<g fill="#ffffff" opacity=".95"><ellipse cx="20" cy="166" rx="18" ry="7"/><ellipse cx="56" cy="166" rx="18" ry="7"/><ellipse cx="96" cy="166" rx="22" ry="8"/><ellipse cx="136" cy="166" rx="20" ry="7"/><ellipse cx="174" cy="166" rx="20" ry="7"/></g>' +
      '<path d="M30 182 Q50 178 70 182 M120 186 Q140 182 160 186" stroke="#dffbff" stroke-width="3" fill="none"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // casa enxaimel
  (function () {
    var id = 'enxaimel', d = G(id + '-t', '#e0663a', '#a8401e'), c = S(100, 189, 84, 8);
    var mad = '#5e3a22';
    c += '<path d="M28 186 L172 186 L172 98 L28 98Z" fill="#fdfaf2" stroke="#c8bca4" stroke-width="2.5"/>' +
      '<path d="M28 98 L100 98 L100 98" />' +
      // estrutura de madeira
      '<path d="M28 98 L172 98 M28 142 L172 142 M28 186 L172 186 M28 98 L28 186 M64 98 L64 186 M100 98 L100 186 M136 98 L136 186 M172 98 L172 186 M28 142 L64 98 M64 142 L28 98 M136 142 L172 98 M172 142 L136 98 M100 142 L136 186 M64 186 L100 142" stroke="' + mad + '" stroke-width="5"/>' +
      // telhado íngreme com empena
      '<path d="M16 102 L100 20 L184 102Z" fill="url(#' + id + '-t)" stroke="#7a2e14" stroke-width="3"/>' +
      '<path d="M48 98 L100 46 L152 98Z" fill="#fdfaf2" stroke="' + mad + '" stroke-width="5"/>' +
      '<path d="M100 46 L100 98 M74 72 L126 72 M74 72 L100 98 M126 72 L100 98" stroke="' + mad + '" stroke-width="4"/>' +
      '<path d="M30 92 L100 26 M50 98 L100 50 M170 92 L100 26" stroke="#c05a30" stroke-width="2" opacity=".6"/>' +
      '<path d="M88 76 l24 0 l0 14 l-24 0Z" fill="#bfe8f8" stroke="' + mad + '" stroke-width="2.5"/>' +
      // janelas com floreiras
      '<path d="M38 108 l18 0 l0 22 l-18 0Z M144 108 l18 0 l0 22 l-18 0Z" fill="#bfe8f8" stroke="#2f7a3a" stroke-width="3"/>' +
      '<path d="M47 108 L47 130 M153 108 L153 130" stroke="#2f7a3a" stroke-width="2"/>' +
      '<path d="M34 130 l26 0 l-2 8 l-22 0Z M140 130 l26 0 l-2 8 l-22 0Z" fill="#c98a4b" stroke="#8a5a2b" stroke-width="2"/>' +
      flor(40, 128, 2.6, '#e74c3c') + flor(48, 127, 2.6, '#ff7ab0') + flor(56, 128, 2.6, '#e74c3c') + flor(146, 128, 2.6, '#e74c3c') + flor(154, 127, 2.6, '#ff7ab0') + flor(162, 128, 2.6, '#e74c3c') +
      // porta
      '<path d="M108 186 L108 156 Q118 148 128 156 L128 186Z" fill="#3aa357" stroke="#256e3a" stroke-width="2.5"/><circle cx="124" cy="172" r="1.8" fill="#f4c430"/>' +
      '<path d="M72 152 l20 0 l0 20 l-20 0Z" fill="#bfe8f8" stroke="#2f7a3a" stroke-width="3"/>' +
      '<path d="M140 40 L140 20 L154 20 L154 54" fill="#c05a30" stroke="#7a2e14" stroke-width="2.5"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // cidade do Sul com parque e lago
  (function () {
    var id = 'cidade_su', d = G(id + '-l', '#8fe0ee', '#47b6cc', true) + G(id + '-g', '#9fd86a', '#6dbb4a', true), c = '';
    var pr = [[14, 70, 30, '#c8d6e6'], [46, 40, 28, '#e6cfa8'], [76, 20, 30, '#a8c4dc'], [108, 54, 26, '#d8c0d0'], [136, 30, 28, '#b8d4b4'], [166, 80, 26, '#e8d8b0']];
    pr.forEach(function (p, i) {
      d += G(id + '-p' + i, E(p[3], 1.25), p[3]);
      c += '<path d="M' + p[0] + ' 150 L' + p[0] + ' ' + p[1] + ' L' + (p[0] + p[2]) + ' ' + p[1] + ' L' + (p[0] + p[2]) + ' 150Z" fill="url(#' + id + '-p' + i + ')" stroke="' + E(p[3], 0.7) + '" stroke-width="2.5"/>';
      for (var yy = p[1] + 8; yy < 144; yy += 11) for (var xx = p[0] + 5; xx < p[0] + p[2] - 6; xx += 8) c += '<rect x="' + xx + '" y="' + yy + '" width="4.5" height="6" rx="1" fill="#eef8ff"/>';
    });
    c += '<path d="M0 148 Q100 136 200 148 L200 192 Q100 198 0 192Z" fill="url(#' + id + '-g)" stroke="#4e9e3a" stroke-width="2.5"/>' +
      '<path d="M50 172 Q100 156 152 170 Q160 184 100 188 Q40 186 50 172Z" fill="url(#' + id + '-l)" stroke="#2ba7b8" stroke-width="2.5"/>' +
      '<path d="M78 172 L100 170 M110 178 L130 176" stroke="#e6fcff" stroke-width="2.5"/>' +
      // ponte/pérgola de madeira e árvores do parque
      '<path d="M120 168 Q134 152 148 168" stroke="#c98a4b" stroke-width="4" fill="none"/>';
    [[20, 170, 14], [40, 160, 11], [176, 170, 14], [160, 158, 10]].forEach(function (t) { c += '<path d="M' + t[0] + ' ' + (t[1] + 14) + ' L' + t[0] + ' ' + t[1] + '" stroke="#7a5034" stroke-width="4"/><circle cx="' + t[0] + '" cy="' + (t[1] - t[2] * 0.6) + '" r="' + t[2] + '" fill="#5fa84a" stroke="#3e7a2e" stroke-width="2"/><circle cx="' + (t[0] + 4) + '" cy="' + (t[1] - t[2]) + '" r="' + (t[2] * 0.35) + '" fill="#8fd15f"/>'; });
    c += flor(70, 186, 2.5, '#ff7ab0') + flor(130, 188, 2.5, '#ffe066') + flor(96, 160, 2.5, '#ffffff');
    BR_ARTE[id] = svg(d, c);
  })();

  // cuca com farofa, banana e uva
  (function () {
    var id = 'cuca', d = G(id + '-m', '#f2c27a', '#d08a3a'), c = S(100, 186, 86, 10);
    c += '<path d="M8 168 L192 168 L180 184 L20 184Z" fill="#c98a4b" stroke="#8a5a2b" stroke-width="2.5"/>' +
      // bolo
      '<path d="M16 96 L140 84 L140 150 L16 162Z" fill="url(#' + id + '-m)" stroke="#a8641e" stroke-width="3"/>' +
      '<path d="M140 84 L180 100 L180 160 L140 150Z" fill="#fff0c8" stroke="#a8641e" stroke-width="3"/>' +
      // recheio visível no corte
      '<ellipse cx="152" cy="126" rx="6" ry="5" fill="#fff6b0" stroke="#e0c050" stroke-width="1.5"/><ellipse cx="168" cy="132" rx="6" ry="5" fill="#fff6b0" stroke="#e0c050" stroke-width="1.5"/><ellipse cx="158" cy="142" rx="6" ry="5" fill="#fff6b0" stroke="#e0c050" stroke-width="1.5"/>' +
      '<circle cx="166" cy="116" r="4" fill="#7a3a9a"/><circle cx="150" cy="110" r="4" fill="#7a3a9a"/><circle cx="172" cy="146" r="4" fill="#7a3a9a"/>' +
      // topo com farofa
      '<path d="M16 96 L140 84 L180 100 L58 114Z" fill="#f8dca0" stroke="#a8641e" stroke-width="3"/>';
    var r = rnd(23);
    for (var i = 0; i < 70; i++) { var u = r(), v = r(), x = 16 + u * 124 + v * 42, y = 96 - u * 12 + v * 16 - 3; c += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (2.5 + r() * 2.5).toFixed(1) + '" fill="' + (i % 3 ? '#fff2cc' : '#e8b86a') + '" stroke="#c8904a" stroke-width=".8"/>'; }
    c += '<path d="M16 162 L16 96 M140 150 L180 160" stroke="#a8641e" stroke-width="1"/>' +
      '<path d="M24 130 Q80 120 132 116" stroke="#ffe0a0" stroke-width="3" fill="none" opacity=".6"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // ingrediente: farinha de trigo (saco com ramo de trigo desenhado)
  (function () {
    var id = 'ing_farinha', d = G(id + '-s', '#fffdf6', '#e6dcc4'), c = S(100, 188, 74);
    c += '<path d="M46 186 Q34 120 48 50 L152 50 Q166 120 154 186Z" fill="url(#' + id + '-s)" stroke="#c4b48e" stroke-width="3"/>' +
      '<path d="M48 50 Q60 34 76 46 Q90 30 104 46 Q118 30 132 46 Q144 34 152 50" fill="#f6f0e0" stroke="#c4b48e" stroke-width="3"/>' +
      '<path d="M70 70 Q66 120 74 172" stroke="#fff" stroke-width="5" fill="none" opacity=".8"/>' +
      // ramo de trigo
      '<path d="M100 170 Q100 130 104 88" stroke="#d4a020" stroke-width="3" fill="none"/>';
    for (var i = 0; i < 5; i++) { var y = 96 + i * 12; c += '<ellipse cx="96" cy="' + y + '" rx="4" ry="8" fill="#f2c94c" stroke="#c09020" stroke-width="1.5" transform="rotate(-30 96 ' + y + ')"/><ellipse cx="108" cy="' + (y - 2) + '" rx="4" ry="8" fill="#f2c94c" stroke="#c09020" stroke-width="1.5" transform="rotate(30 108 ' + (y - 2) + ')"/>'; }
    c += '<ellipse cx="104" cy="86" rx="4" ry="8" fill="#f2c94c" stroke="#c09020" stroke-width="1.5"/>' +
      '<path d="M60 150 L140 150 M60 160 L140 160" stroke="#e8a33a" stroke-width="4" opacity=".7"/>' +
      // farinha derramada
      '<path d="M140 186 Q160 166 186 186Z" fill="#ffffff" stroke="#d8d0bc" stroke-width="2"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // ingrediente: açúcar (açucareiro)
  (function () {
    var id = 'ing_acucar', d = G(id + '-p', '#bfe4ff', '#5aa0d8'), c = S(100, 188, 70);
    c += '<path d="M44 96 Q40 176 100 182 Q160 176 156 96Z" fill="url(#' + id + '-p)" stroke="#2f6ea8" stroke-width="3"/>' +
      '<path d="M44 100 Q22 100 24 126 Q28 146 50 144" stroke="#2f6ea8" stroke-width="7" fill="none"/><path d="M156 100 Q178 100 176 126 Q172 146 150 144" stroke="#2f6ea8" stroke-width="7" fill="none"/>' +
      flor(80, 134, 6, '#ffffff', '#ffe066') + flor(120, 136, 6, '#ffffff', '#ffe066') + flor(100, 156, 4, '#ffffff', '#ff8ab0') +
      '<path d="M54 116 Q100 128 146 116" stroke="#ffffff" stroke-width="3" fill="none" opacity=".7"/>' +
      '<ellipse cx="100" cy="96" rx="56" ry="14" fill="#2f6ea8"/>' +
      '<path d="M50 96 Q100 64 150 96 Q100 108 50 96Z" fill="#ffffff" stroke="#d8dde6" stroke-width="2"/>' +
      '<g fill="#ffffff" stroke="#c8d0dc" stroke-width="1.5"><rect x="78" y="74" width="14" height="14" rx="2" transform="rotate(-12 85 81)"/><rect x="104" y="70" width="14" height="14" rx="2" transform="rotate(14 111 77)"/></g>' +
      // colher
      '<path d="M128 86 L176 30" stroke="#b8c0ca" stroke-width="6"/><path d="M128 86 L176 30" stroke="#eef2f6" stroke-width="2.5"/><ellipse cx="124" cy="90" rx="11" ry="7" fill="#dfe5ec" stroke="#8a96a4" stroke-width="2" transform="rotate(-50 124 90)"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // ingrediente: cacho de bananas
  (function () {
    var id = 'ing_banana', d = G(id + '-b', '#fff08a', '#f2b81c'), c = S(100, 186, 78, 11);
    c += '<path d="M100 40 L104 24 L112 26 L108 44Z" fill="#7a9a3a" stroke="#4a6a20" stroke-width="2"/>';
    function banana(x, y, a) {
      return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')"><path d="M0 0 Q40 60 116 26 Q124 20 118 14 Q50 36 6 -10Z" fill="url(#' + id + '-b)" stroke="#b8801a" stroke-width="2.5"/>' +
        '<path d="M10 4 Q46 44 108 22" stroke="#fff6c0" stroke-width="3" fill="none" opacity=".8"/><path d="M116 24 L122 16" stroke="#5a3a1a" stroke-width="4"/><path d="M2 -4 L-6 -10" stroke="#7a9a3a" stroke-width="7"/></g>';
    }
    c += '<path d="M30 64 Q22 44 30 28" stroke="#7a9a3a" stroke-width="10" fill="none"/><path d="M30 64 Q22 44 30 28" stroke="#9ab84a" stroke-width="5" fill="none"/>';
    c += banana(38, 74, -28) + banana(34, 80, -8) + banana(34, 88, 10) + banana(36, 96, 26);
    BR_ARTE[id] = svg(d, c);
  })();

  // gaita (acordeão vermelho com teclas brancas)
  (function () {
    var id = 'gaita', d = G(id + '-c', '#ff6a5a', '#b8221c') + G(id + '-f', '#3a3e48', '#16181e', true), c = S(100, 186, 84, 10);
    // fole
    c += '<path d="M58 44 L142 44 L142 172 L58 172Z" fill="#7a1a16"/>';
    for (var i = 0; i < 9; i++) { var x = 60 + i * 9.4; c += '<path d="M' + x + ' 44 L' + (x + 4.7) + ' 52 L' + (x + 4.7) + ' 164 L' + x + ' 172 L' + (x + 9.4) + ' 172 L' + (x + 4.7) + ' 164 L' + (x + 4.7) + ' 52 L' + (x + 9.4) + ' 44Z" fill="' + (i % 2 ? '#d63a30' : '#a8241c') + '" stroke="#5a0e0a" stroke-width="1.2"/>'; }
    c += '<path d="M58 44 L142 44 M58 172 L142 172" stroke="#f4f0e4" stroke-width="3"/>';
    // caixa esquerda (baixos)
    c += '<path d="M14 40 L60 40 L60 176 L14 176Z" fill="url(#' + id + '-c)" stroke="#7a1a16" stroke-width="3" rx="6"/>' +
      '<path d="M14 40 L60 40 L60 48 L14 48Z M14 168 L60 168 L60 176 L14 176Z" fill="#dfe5ec" stroke="#8a96a4" stroke-width="1.5"/>';
    for (var r2 = 0; r2 < 6; r2++) for (var k = 0; k < 3; k++) c += '<circle cx="' + (26 + k * 11 + (r2 % 2) * 4) + '" cy="' + (64 + r2 * 18) + '" r="4" fill="#f8f4ea" stroke="#a89880" stroke-width="1.2"/>';
    // caixa direita (teclado)
    c += '<path d="M140 40 L186 40 L186 176 L140 176Z" fill="url(#' + id + '-c)" stroke="#7a1a16" stroke-width="3"/>' +
      '<path d="M140 40 L186 40 L186 48 L140 48Z M140 168 L186 168 L186 176 L140 176Z" fill="#dfe5ec" stroke="#8a96a4" stroke-width="1.5"/>' +
      '<path d="M150 52 L178 52 L178 164 L150 164Z" fill="#ffffff" stroke="#8a8478" stroke-width="2"/>';
    for (var t = 0; t < 10; t++) c += '<path d="M150 ' + (52 + t * 11.2) + ' L178 ' + (52 + t * 11.2) + '" stroke="#bdb6a8" stroke-width="1.2"/>';
    for (var p = 0; p < 9; p++) if (p % 7 !== 2 && p % 7 !== 6) c += '<rect x="150" y="' + (58 + p * 11.2) + '" width="16" height="6" rx="1" fill="#26262c"/>';
    c += '<path d="M24 52 Q20 110 26 160" stroke="#ffb0a8" stroke-width="3" fill="none" opacity=".6"/>' +
      '<path d="M100 44 L100 30 M80 30 L120 30" stroke="#6b4220" stroke-width="4"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // violão
  (function () {
    var id = 'violao', d = G(id + '-m', '#f2be7a', '#c07a3a'), c = S(98, 190, 50);
    c += '<g transform="translate(100 104) rotate(18)">' +
      '<path d="M-7 -96 L7 -96 L8 -70 L-8 -70Z" fill="#6b4220" stroke="#3a2210" stroke-width="2"/>' +
      '<g fill="#e8e0d0" stroke="#8a7a60" stroke-width="1.2"><circle cx="-10" cy="-92" r="3"/><circle cx="-10" cy="-84" r="3"/><circle cx="-10" cy="-76" r="3"/><circle cx="10" cy="-92" r="3"/><circle cx="10" cy="-84" r="3"/><circle cx="10" cy="-76" r="3"/></g>' +
      '<path d="M-6 -70 L6 -70 L6 -20 L-6 -20Z" fill="#8a5a2b" stroke="#4a2c14" stroke-width="2"/>';
    for (var f = -64; f < -20; f += 8) c += '<path d="M-6 ' + f + ' L6 ' + f + '" stroke="#d8d0c0" stroke-width="1"/>';
    c += '<path d="M0 -26 Q-30 -28 -30 -4 Q-30 8 -22 14 Q-42 26 -40 54 Q-36 84 0 84 Q36 84 40 54 Q42 26 22 14 Q30 8 30 -4 Q30 -28 0 -26Z" fill="url(#' + id + '-m)" stroke="#7a4a1e" stroke-width="3"/>' +
      '<path d="M0 -24 Q-27 -25 -27 -4 Q-27 7 -19 13 Q-38 26 -37 54 Q-33 81 0 81" stroke="#5e3416" stroke-width="2" fill="none" opacity=".5"/>' +
      '<circle cx="0" cy="18" r="11" fill="#3a2210"/><circle cx="0" cy="18" r="14" fill="none" stroke="#d6a060" stroke-width="2.5"/>' +
      '<path d="M-12 54 L12 54 L12 60 L-12 60Z" fill="#4a2c14"/>' +
      '<path d="M-4 -94 L-4 57 M-2.4 -94 L-2.4 57 M-0.8 -94 L-0.8 57 M0.8 -94 L0.8 57 M2.4 -94 L2.4 57 M4 -94 L4 57" stroke="#f4f0e4" stroke-width=".9"/>' +
      '<path d="M20 30 Q30 50 22 70" stroke="#ffe0b0" stroke-width="3" fill="none" opacity=".6"/></g>';
    BR_ARTE[id] = svg(d, c);
  })();

  // bumbo leguero (tambor de madeira com pele de pelo)
  (function () {
    var id = 'bumbo', d = G(id + '-m', '#d69a5a', '#8a5226'), c = S(96, 188, 74, 10);
    c += '<path d="M30 56 L30 160 Q96 192 162 160 L162 56Z" fill="url(#' + id + '-m)" stroke="#5e3416" stroke-width="3"/>' +
      '<path d="M44 70 Q46 120 44 166 M140 66 Q142 120 140 170" stroke="#b07440" stroke-width="2" opacity=".7" fill="none"/>';
    // cordas em zigue-zague
    var z = 'M32 74';
    for (var i = 0; i < 8; i++) { var x = 32 + (i + 0.5) * 16.25, xx = 32 + (i + 1) * 16.25; z += ' L' + x.toFixed(1) + ' ' + (152 + Math.sin((x - 30) / 132 * Math.PI) * 14).toFixed(1) + ' L' + xx.toFixed(1) + ' ' + (74 + Math.sin((xx - 30) / 132 * Math.PI) * 14).toFixed(1); }
    c += '<path d="' + z + '" stroke="#f2e6c8" stroke-width="3" fill="none"/>';
    // aro inferior com pelo
    c += '<path d="M28 158 Q96 194 164 158" stroke="#3a2a20" stroke-width="7" fill="none"/>';
    for (var k = 0; k < 18; k++) { var px = 32 + k * 7.5, py = 160 + Math.sin((px - 30) / 132 * Math.PI) * 16; c += '<path d="M' + px.toFixed(0) + ' ' + py.toFixed(0) + ' l-2 9" stroke="#e8dcc0" stroke-width="3"/>'; }
    // topo de pele com pelo nas bordas
    c += '<ellipse cx="96" cy="56" rx="70" ry="22" fill="#3a2a20"/>';
    for (var j = 0; j < 30; j++) { var a = j / 30 * Math.PI * 2, ex = 96 + Math.cos(a) * 72, ey = 56 + Math.sin(a) * 23; c += '<path d="M' + ex.toFixed(1) + ' ' + ey.toFixed(1) + ' l' + (Math.cos(a) * 6).toFixed(1) + ' ' + (Math.sin(a) * 4 + 3).toFixed(1) + '" stroke="#e8dcc0" stroke-width="3.5"/>'; }
    c += '<ellipse cx="96" cy="54" rx="62" ry="18" fill="#f2e6cc" stroke="#c8b890" stroke-width="2"/>' +
      '<path d="M66 50 Q96 42 126 48" stroke="#fffaf0" stroke-width="4" fill="none" opacity=".8"/>' +
      // baqueta
      '<path d="M130 40 L192 10" stroke="#8a5a2b" stroke-width="6"/><circle cx="126" cy="42" r="9" fill="#5e3416" stroke="#3a2010" stroke-width="2"/>';
    BR_ARTE[id] = svg(d, c);
  })();

  // dança: Pezinho (prenda e peão apontando o pé)
  (function () {
    var c = '';
    c += pessoa(62, 188, 1.05, { pele: '#f2cba8', cabelo: '#8a5a2a', penteado: 'tranca', roupa: '#7ab8e8', saia: true, largura: 42, babado: '#ffffff', bracos: 'quadril', chapeu: 'flor', corflor: '#ff5c8a', pe: true, semente: 2, sapato: '#2a1a12',
      extra: '<path d="M-36 -26 Q0 -18 36 -26" stroke="#ffffff" stroke-width="3" fill="none"/>' });
    c += pessoa(140, 188, 1.05, { pele: '#9a6644', cabelo: '#1a120c', blusa: '#ffffff', calca: '#4a3a32', bombacha: true, botas: true, pe: false, lenco: '#d64545', bracos: 'quadril', chapeu: 'gaucho',
      extra: '<path d="M-13 -60 L13 -60 L13 -52 L-13 -52Z" fill="#8a5a2b"/><circle cx="0" cy="-56" r="2.5" fill="#d4a020"/><path d="M5 -10 L26 -4" stroke="#4a2e1e" stroke-width="7"/><path d="M22 -8 L32 -2 Q30 2 22 0Z" fill="#4a2e1e"/>' });
    c += '<path d="M96 60 l4 -8 M104 66 l8 -4" stroke="#f2a33a" stroke-width="3"/>';
    BR_ARTE['danca_pezinho'] = svg('', c);
  })();

  // dança: fandango (fileira de mãos dadas, homens de tamanco)
  (function () {
    var c = '';
    c += '<path d="M10 186 L190 186" stroke="#c98a4b" stroke-width="6"/>';
    c += pessoa(30, 182, 0.82, { pele: '#d8a47c', cabelo: '#5a3a20', blusa: '#ffffff', calca: '#4a5a7a', tamanco: true, bracos: 'segura', chapeu: 'palha', fita: '#2f80c8' });
    c += pessoa(76, 182, 0.82, { pele: '#7a4a30', cabelo: '#1a120c', penteado: 'coque', roupa: '#e74c3c', blusa: '#ffffff', saia: true, largura: 32, babado: '#ffffff', bracos: 'segura', chapeu: 'flor', corflor: '#ffe066' });
    c += pessoa(124, 182, 0.82, { pele: '#b57a52', cabelo: '#2a1a12', blusa: '#e8f0ff', calca: '#5a4a3a', tamanco: true, bracos: 'segura', chapeu: 'palha', fita: '#c0392b' });
    c += pessoa(170, 182, 0.82, { pele: '#f2cba8', cabelo: '#c08a3a', penteado: 'longo', roupa: '#3aa357', blusa: '#ffffff', saia: true, largura: 32, babado: '#ffe066', bracos: 'segura', chapeu: 'flor', corflor: '#ff5c8a' });
    c += '<path d="M20 190 l-6 4 M40 190 l6 4 M114 190 l-6 4 M134 190 l6 4" stroke="#8a5a2b" stroke-width="2.5"/>';
    BR_ARTE['danca_fandango'] = svg('', c);
  })();
})();
