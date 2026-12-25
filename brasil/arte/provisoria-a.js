// Desenhos provisórios — grupos Comum, Norte e Nordeste (Viajando pelo Brasil)
// Arte provisória: luz vinda do alto à direita, sombra de contato embaixo, contorno no tom escuro da própria cor.
window.BR_ARTE = window.BR_ARTE || {};
(function (A) {
  // ---------- peças auxiliares ----------
  // degradê linear: claro no alto/direita, médio embaixo/esquerda
  function lg(id, c1, c2, x1, y1, x2, y2) {
    return '<linearGradient id="' + id + '" x1="' + (x1 == null ? 0.8 : x1) + '" y1="' + (y1 == null ? 0 : y1) +
      '" x2="' + (x2 == null ? 0.2 : x2) + '" y2="' + (y2 == null ? 1 : y2) + '"><stop offset="0" stop-color="' + c1 +
      '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>';
  }
  // degradê radial com brilho no alto à direita
  function rg(id, c1, c2, fx, fy) {
    return '<radialGradient id="' + id + '" cx="' + (fx || 0.62) + '" cy="' + (fy || 0.32) + '" r="0.75"><stop offset="0" stop-color="' + c1 +
      '"/><stop offset="1" stop-color="' + c2 + '"/></radialGradient>';
  }
  // sombra de contato (elipse dupla, suave)
  function sombra(cx, cy, rx, ry) {
    ry = ry || rx * 0.16;
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#1B2A5E" opacity=".12"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (rx * 0.68) + '" ry="' + (ry * 0.7) + '" fill="#1B2A5E" opacity=".14"/>';
  }
  // olho expressivo com dois brilhos
  function olho(x, y, r, cor) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (cor || '#1B2A5E') + '"/>' +
      '<circle cx="' + (x + r * 0.35) + '" cy="' + (y - r * 0.38) + '" r="' + (r * 0.38) + '" fill="#fff"/>' +
      '<circle cx="' + (x - r * 0.35) + '" cy="' + (y + r * 0.35) + '" r="' + (r * 0.16) + '" fill="#fff"/>';
  }
  function svg(defs, corpo) {
    return '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><defs>' + defs +
      '</defs><g stroke-linejoin="round" stroke-linecap="round">' + corpo + '</g></svg>';
  }
  function fundo(defs, corpo) {
    return '<svg viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs>' + defs +
      '</defs><g stroke-linejoin="round" stroke-linecap="round">' + corpo + '</g></svg>';
  }
  // cabeça de pessoa simples e simpática
  function cabeca(x, y, r, pele, cabelo, tipo) {
    var c = '';
    var esc = 'stroke="' + escurece(pele) + '" stroke-width="1.6"';
    if (tipo === 'longo') c += '<path d="M' + (x - r * 1.05) + ' ' + y + ' Q' + (x - r * 1.2) + ' ' + (y + r * 1.9) + ' ' + (x - r * 0.2) + ' ' + (y + r * 1.6) + ' L' + (x + r * 0.6) + ' ' + (y + r * 1.5) + ' Q' + (x + r * 1.25) + ' ' + (y + r * 1.4) + ' ' + (x + r * 1.05) + ' ' + y + ' Z" fill="' + cabelo + '"/>';
    c += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + pele + '" ' + esc + '/>';
    if (tipo === 'coque') c += '<circle cx="' + (x - r * 0.2) + '" cy="' + (y - r * 1.15) + '" r="' + (r * 0.5) + '" fill="' + cabelo + '"/>';
    if (tipo === 'crespo') c += '<path d="M' + (x - r * 1.1) + ' ' + (y + r * 0.1) + ' Q' + (x - r * 1.4) + ' ' + (y - r * 1.4) + ' ' + x + ' ' + (y - r * 1.35) + ' Q' + (x + r * 1.4) + ' ' + (y - r * 1.4) + ' ' + (x + r * 1.1) + ' ' + (y + r * 0.1) + ' Q' + (x + r * 0.6) + ' ' + (y - r * 0.55) + ' ' + x + ' ' + (y - r * 0.6) + ' Q' + (x - r * 0.6) + ' ' + (y - r * 0.55) + ' ' + (x - r * 1.1) + ' ' + (y + r * 0.1) + 'Z" fill="' + cabelo + '"/>';
    else c += '<path d="M' + (x - r * 1.02) + ' ' + (y + r * 0.05) + ' Q' + (x - r) + ' ' + (y - r * 1.1) + ' ' + x + ' ' + (y - r * 1.05) + ' Q' + (x + r) + ' ' + (y - r * 1.1) + ' ' + (x + r * 1.02) + ' ' + (y + r * 0.05) + ' Q' + (x + r * 0.5) + ' ' + (y - r * 0.5) + ' ' + (x - r * 0.1) + ' ' + (y - r * 0.45) + ' Q' + (x - r * 0.7) + ' ' + (y - r * 0.4) + ' ' + (x - r * 1.02) + ' ' + (y + r * 0.05) + 'Z" fill="' + cabelo + '"/>';
    c += '<circle cx="' + (x - r * 0.35) + '" cy="' + (y + r * 0.1) + '" r="' + (r * 0.13) + '" fill="#2B1A12"/><circle cx="' + (x + r * 0.35) + '" cy="' + (y + r * 0.1) + '" r="' + (r * 0.13) + '" fill="#2B1A12"/>';
    c += '<circle cx="' + (x - r * 0.55) + '" cy="' + (y + r * 0.45) + '" r="' + (r * 0.17) + '" fill="#F27A8A" opacity=".45"/><circle cx="' + (x + r * 0.55) + '" cy="' + (y + r * 0.45) + '" r="' + (r * 0.17) + '" fill="#F27A8A" opacity=".45"/>';
    c += '<path d="M' + (x - r * 0.3) + ' ' + (y + r * 0.45) + ' Q' + x + ' ' + (y + r * 0.75) + ' ' + (x + r * 0.3) + ' ' + (y + r * 0.45) + '" fill="none" stroke="#8A3B2B" stroke-width="' + (r * 0.12) + '"/>';
    return c;
  }
  // escurece uma cor #rrggbb (para contornos no tom da própria cor)
  function escurece(h, f) {
    f = f || 0.62;
    var n = parseInt(h.slice(1), 16);
    var r = Math.round(((n >> 16) & 255) * f), g = Math.round(((n >> 8) & 255) * f), b = Math.round((n & 255) * f);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  // nuvem fofinha para os fundos
  function nuvem(x, y, s, op) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" opacity="' + (op || 1) + '"><path d="M-60 20 Q-70 -5 -40 -8 Q-35 -35 -5 -28 Q10 -50 35 -30 Q65 -32 62 -5 Q80 5 65 20 Z" fill="#fff"/><path d="M-60 20 Q-20 28 65 20 Q60 12 50 14 Q-10 20 -55 12 Z" fill="#D9ECFB"/></g>';
  }

  // =================== COMUM ===================

  // Lelé — ararinha-azul guia (asas e olhos em grupos para animar)
  A['lele'] = svg(
    rg('lele-corpo', '#6FB4F7', '#1F5FB5') + rg('lele-cab', '#B5D9F8', '#5C97D6', 0.62, 0.3) +
    lg('lele-asa', '#4C8FE0', '#163F8C') + lg('lele-cauda', '#2E6FC6', '#123A7E', 0.5, 0, 0.5, 1) +
    lg('lele-bico', '#5A5F6E', '#1E2029'),
    sombra(100, 189, 46, 7) +
    // cauda longa
    '<path d="M86 150 Q78 172 82 190 Q92 194 100 190 Q106 172 112 150 Z" fill="url(#lele-cauda)" stroke="#123A7E" stroke-width="2.4"/>' +
    '<path d="M97 154 L93 188" stroke="#5C97D6" stroke-width="2" fill="none" opacity=".7"/>' +
    // pés
    '<path d="M84 166 q-6 8 -10 10 M84 166 q-1 9 -3 12 M84 166 q4 8 4 12 M116 166 q6 8 10 10 M116 166 q1 9 3 12 M116 166 q-4 8 -4 12" stroke="#6B6F7D" stroke-width="5" fill="none"/>' +
    // corpo
    '<ellipse cx="100" cy="122" rx="40" ry="47" fill="url(#lele-corpo)" stroke="#1B4C99" stroke-width="2.6"/>' +
    '<ellipse cx="104" cy="132" rx="23" ry="30" fill="#9CCFFA" opacity=".55"/>' +
    '<path d="M92 120 q6 4 12 0 M94 132 q6 4 12 0 M96 144 q6 4 12 0" stroke="#4F8FD8" stroke-width="2" fill="none" opacity=".7"/>' +
    // asa esquerda
    '<g class="asa asa-e"><path d="M70 96 Q44 116 50 158 Q56 170 66 162 Q70 168 76 158 Q86 128 80 98 Z" fill="url(#lele-asa)" stroke="#163F8C" stroke-width="2.4"/>' +
    '<path d="M62 122 Q58 140 60 156 M70 118 Q68 138 70 156" stroke="#7FB5EE" stroke-width="2" fill="none" opacity=".7"/></g>' +
    // asa direita
    '<g class="asa asa-d"><path d="M130 96 Q156 116 150 158 Q144 170 134 162 Q130 168 124 158 Q114 128 120 98 Z" fill="url(#lele-asa)" stroke="#163F8C" stroke-width="2.4"/>' +
    '<path d="M138 122 Q142 140 140 156 M130 118 Q132 138 130 156" stroke="#7FB5EE" stroke-width="2" fill="none" opacity=".7"/></g>' +
    // topete
    '<path d="M92 38 Q86 18 100 24 Q104 12 112 24 Q122 20 114 38 Z" fill="#8FC3F2" stroke="#5C97D6" stroke-width="2.2"/>' +
    // cabeça
    '<circle cx="100" cy="70" r="37" fill="url(#lele-cab)" stroke="#4A80C2" stroke-width="2.6"/>' +
    '<circle cx="76" cy="86" r="6" fill="#F58BA8" opacity=".5"/><circle cx="124" cy="86" r="6" fill="#F58BA8" opacity=".5"/>' +
    // olhos com aro amarelo
    '<g class="olhos">' +
    '<ellipse cx="84" cy="66" rx="12" ry="14" fill="#fff" stroke="#F5C430" stroke-width="4.5"/>' +
    '<ellipse cx="116" cy="66" rx="12" ry="14" fill="#fff" stroke="#F5C430" stroke-width="4.5"/>' +
    olho(86, 68, 7.5, '#1B2A5E') + olho(118, 68, 7.5, '#1B2A5E') + '</g>' +
    // bico curvo escuro
    '<path d="M89 82 Q100 74 111 82 Q114 96 102 106 Q100 100 96 96 Q90 92 89 82 Z" fill="url(#lele-bico)" stroke="#16181F" stroke-width="2"/>' +
    '<path d="M97 98 Q102 104 106 98 Q104 92 98 94 Z" fill="#2A2C35"/>' +
    '<path d="M102 80 Q108 81 109 86" stroke="#9AA0B0" stroke-width="2" fill="none"/>'
  );

  // Peteca — base de palha e penas coloridas
  (function () {
    var cores = [['#E8463C', '#A82A22'], ['#F7C42F', '#B88A10'], ['#FFFFFF', '#B9C2D0'], ['#2E8BD8', '#185A99'], ['#3FA535', '#25701F']];
    var ang = [-34, -16, 0, 16, 34], p = '';
    for (var i = 0; i < 5; i++) {
      p += '<g transform="rotate(' + ang[i] + ' 100 140)"><path d="M100 140 Q80 90 100 26 Q120 90 100 140Z" fill="' + cores[i][0] + '" stroke="' + cores[i][1] + '" stroke-width="2.2"/>' +
        '<path d="M100 136 L100 40" stroke="' + cores[i][1] + '" stroke-width="1.6" opacity=".7"/>' +
        '<path d="M100 60 l-8 -6 M100 76 l-10 -6 M100 60 l8 -6 M100 76 l10 -6" stroke="' + cores[i][1] + '" stroke-width="1.2" opacity=".5"/></g>';
    }
    A['brinquedo_peteca'] = svg(
      lg('brinquedo_peteca-palha', '#F4DC9B', '#C99A4E'),
      sombra(100, 189, 40, 7) + p +
      '<path d="M72 146 Q72 138 100 138 Q128 138 128 146 L124 180 Q100 192 76 180 Z" fill="url(#brinquedo_peteca-palha)" stroke="#9C7233" stroke-width="2.4"/>' +
      '<path d="M74 156 Q100 164 126 156 M75 168 Q100 176 125 168" stroke="#A67B38" stroke-width="2" fill="none"/>' +
      '<path d="M86 141 L84 182 M100 141 L100 186 M114 141 L116 182" stroke="#B88B45" stroke-width="1.4" opacity=".6"/>' +
      '<ellipse cx="100" cy="143" rx="28" ry="6" fill="#F8E5B0" stroke="#9C7233" stroke-width="2"/>'
    );
  })();

  // Pião de madeira com fieira
  A['brinquedo_piao'] = svg(
    lg('brinquedo_piao-m', '#E9B477', '#A8692F') + lg('brinquedo_piao-p', '#E6E9EF', '#8E95A3'),
    sombra(104, 189, 34, 6) +
    // fieira (cordão) enrolada no chão
    '<path d="M110 186 Q150 190 160 176 Q170 160 150 160 Q134 162 144 174 Q156 182 172 170 Q186 158 182 140" fill="none" stroke="#E9DFC6" stroke-width="4"/>' +
    '<path d="M110 186 Q150 190 160 176 Q170 160 150 160 Q134 162 144 174 Q156 182 172 170 Q186 158 182 140" fill="none" stroke="#B9A988" stroke-width="1.2" stroke-dasharray="3 3"/>' +
    '<g transform="rotate(10 100 180)">' +
    '<path d="M100 182 L96 168 L104 168 Z" fill="url(#brinquedo_piao-p)" stroke="#6B7280" stroke-width="2"/>' +
    '<path d="M100 170 L66 112 Q56 88 76 74 Q100 64 124 74 Q144 88 134 112 Z" fill="url(#brinquedo_piao-m)" stroke="#86501F" stroke-width="2.6"/>' +
    '<path d="M62 100 Q100 112 138 100 L136 110 Q100 122 64 110 Z" fill="#E8463C" opacity=".9"/>' +
    '<path d="M72 128 Q100 138 128 128 L124 136 Q100 146 76 136 Z" fill="#2E8BD8" opacity=".9"/>' +
    '<path d="M86 154 Q100 160 114 154 L110 160 Q100 165 90 160 Z" fill="#F7C42F"/>' +
    '<path d="M118 80 Q130 88 130 104" stroke="#FFF2DC" stroke-width="4" fill="none" opacity=".6"/>' +
    '<rect x="91" y="50" width="18" height="24" rx="7" fill="url(#brinquedo_piao-m)" stroke="#86501F" stroke-width="2.4"/>' +
    '<ellipse cx="100" cy="51" rx="9" ry="3.5" fill="#F2CC97" stroke="#86501F" stroke-width="1.8"/>' +
    '</g>'
  );

  // Bolinhas de gude de vidro
  (function () {
    var bolas = [[64, 156, 28, '#3FA0E8', '#1D5FA8', '#F7C42F'], [118, 160, 30, '#EE4F7B', '#A3264B', '#FFFFFF'], [162, 170, 18, '#3FA535', '#1F6B1A', '#F7A823'], [92, 108, 24, '#F7A823', '#B86A0E', '#2E8BD8']];
    var d = '', c = '';
    bolas.forEach(function (b, i) {
      var id = 'brinquedo_gude-g' + i;
      d += rg(id, '#FFFFFF', b[3], 0.65, 0.3).replace('stop-color="' + b[3] + '"', 'stop-color="' + b[4] + '"').replace('<stop offset="0" stop-color="#FFFFFF"/>', '<stop offset="0" stop-color="#FFFFFF"/><stop offset=".35" stop-color="' + b[3] + '"/>');
      c += sombra(b[0] - 2, b[1] + b[2] - 1, b[2] * 0.9, b[2] * 0.18) +
        '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="' + b[2] + '" fill="url(#' + id + ')" stroke="' + b[4] + '" stroke-width="2.2"/>' +
        '<path d="M' + (b[0] - b[2] * 0.6) + ' ' + (b[1] + b[2] * 0.2) + ' Q' + (b[0] - b[2] * 0.1) + ' ' + (b[1] - b[2] * 0.7) + ' ' + (b[0] + b[2] * 0.2) + ' ' + (b[1]) + ' Q' + (b[0] + b[2] * 0.5) + ' ' + (b[1] + b[2] * 0.6) + ' ' + (b[0] + b[2] * 0.6) + ' ' + (b[1] - b[2] * 0.2) + '" fill="none" stroke="' + b[5] + '" stroke-width="' + (b[2] * 0.22) + '" opacity=".85"/>' +
        '<ellipse cx="' + (b[0] + b[2] * 0.35) + '" cy="' + (b[1] - b[2] * 0.45) + '" rx="' + (b[2] * 0.28) + '" ry="' + (b[2] * 0.16) + '" transform="rotate(-30 ' + (b[0] + b[2] * 0.35) + ' ' + (b[1] - b[2] * 0.45) + ')" fill="#fff" opacity=".9"/>';
    });
    A['brinquedo_gude'] = svg(d, c);
  })();

  // Pipa com rabiola
  (function () {
    var laços = '';
    var pts = [[92, 152], [80, 166], [74, 180]];
    pts.forEach(function (p, i) {
      var cor = ['#F7C42F', '#EE4F7B', '#3FA535'][i];
      laços += '<path d="M' + p[0] + ' ' + p[1] + ' l-9 -6 l0 12 Z M' + p[0] + ' ' + p[1] + ' l9 -6 l0 12 Z" fill="' + cor + '" stroke="' + escurece(cor) + '" stroke-width="1.6"/>';
    });
    A['brinquedo_pipa'] = svg(
      lg('brinquedo_pipa-a', '#FF7A6B', '#D93A2E') + lg('brinquedo_pipa-b', '#5BB4F2', '#1E6FC0'),
      '<path d="M118 82 Q160 140 196 196" fill="none" stroke="#8A7B66" stroke-width="1.6"/>' +
      '<path d="M100 140 Q104 156 90 160 Q72 166 82 178 Q90 188 72 196" fill="none" stroke="#7A6A55" stroke-width="1.6"/>' + laços +
      '<path d="M100 14 L148 70 L100 70 Z" fill="url(#brinquedo_pipa-a)"/>' +
      '<path d="M100 14 L52 70 L100 70 Z" fill="url(#brinquedo_pipa-b)"/>' +
      '<path d="M52 70 L100 142 L100 70 Z" fill="#F7C42F"/>' +
      '<path d="M148 70 L100 142 L100 70 Z" fill="#3FA535"/>' +
      '<path d="M100 14 L148 70 L100 142 L52 70 Z" fill="none" stroke="#6B3E1E" stroke-width="2.6"/>' +
      '<path d="M100 14 L100 142 M52 70 L148 70" stroke="#8A5A2B" stroke-width="3"/>' +
      '<circle cx="100" cy="70" r="4" fill="#8A5A2B"/>' +
      '<path d="M108 28 L136 62" stroke="#fff" stroke-width="3" opacity=".5"/>'
    );
  })();

  // Perna de pau — dois bastões altos com apoios para os pés
  (function () {
    function perna(x1, x2, lado) {
      var bx = x2 + lado * 2;
      return '<path d="M' + (x1 - 5) + ' 18 L' + (x2 - 6) + ' 184 L' + (x2 + 6) + ' 184 L' + (x1 + 5) + ' 18 Z" fill="url(#brinquedo_pernadepau-m)" stroke="#7A4A1E" stroke-width="2.4"/>' +
        '<path d="M' + (x1 + 2) + ' 24 L' + (x2 + 3) + ' 178" stroke="#E7B57E" stroke-width="2" opacity=".7"/>' +
        '<rect x="' + (x1 - 7) + '" y="12" width="14" height="12" rx="5" fill="#E8463C" stroke="#A82A22" stroke-width="2"/>' +
        // apoio do pé
        '<path d="M' + (bx - lado * 4) + ' 112 L' + (bx - lado * 30) + ' 112 L' + (bx - lado * 30) + ' 122 L' + (bx - lado * 4) + ' 132 Z" fill="#B57A3E" stroke="#7A4A1E" stroke-width="2.2"/>' +
        '<path d="M' + (bx - lado * 6) + ' 104 Q' + (bx - lado * 18) + ' 96 ' + (bx - lado * 28) + ' 110" fill="none" stroke="#2E8BD8" stroke-width="4"/>';
    }
    A['brinquedo_pernadepau'] = svg(
      lg('brinquedo_pernadepau-m', '#E2A866', '#A86A33'),
      sombra(66, 186, 18, 4) + sombra(136, 186, 18, 4) +
      perna(70, 64, -1) + perna(130, 136, 1)
    );
  })();

  // Bilboque de madeira
  A['brinquedo_bilboque'] = svg(
    lg('brinquedo_bilboque-m', '#EDBB80', '#A86A33') + rg('brinquedo_bilboque-b', '#F5C890', '#A9682C'),
    sombra(100, 189, 22, 5) + sombra(152, 189, 18, 4) +
    // cordão
    '<path d="M100 132 Q132 176 150 140" fill="none" stroke="#E8463C" stroke-width="2.4"/>' +
    // cabo
    '<path d="M93 112 L95 184 Q100 190 105 184 L107 112 Z" fill="url(#brinquedo_bilboque-m)" stroke="#7A4A1E" stroke-width="2.4"/>' +
    '<path d="M93 140 L107 140 M93 150 L107 150" stroke="#E8463C" stroke-width="3"/>' +
    // copinho
    '<path d="M70 70 Q72 112 100 116 Q128 112 130 70 Z" fill="url(#brinquedo_bilboque-m)" stroke="#7A4A1E" stroke-width="2.6"/>' +
    '<ellipse cx="100" cy="70" rx="30" ry="9" fill="#7A4A1E" stroke="#7A4A1E" stroke-width="2"/>' +
    '<ellipse cx="100" cy="72" rx="25" ry="6" fill="#5E3814"/>' +
    '<path d="M118 82 Q124 94 118 104" stroke="#FFE7C4" stroke-width="3" fill="none" opacity=".6"/>' +
    // bola
    '<circle cx="152" cy="146" r="22" fill="url(#brinquedo_bilboque-b)" stroke="#7A4A1E" stroke-width="2.4"/>' +
    '<ellipse cx="148" cy="134" rx="6" ry="3" fill="#5E3814"/>' +
    '<path d="M134 152 Q152 162 170 150" stroke="#2E8BD8" stroke-width="4" fill="none"/>' +
    '<circle cx="160" cy="138" r="4" fill="#fff" opacity=".5"/>'
  );

  // Carimbos do passaporte — tinta de uma cor, borda gasta
  function carimbo(id, cor, icone, giro) {
    return svg(
      '<filter id="' + id + '-f" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="' + (id.length * 7) + '" result="n"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="n" scale="3" result="d"/>' +
      '<feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -10 7.1" result="m"/>' +
      '<feComposite in="d" in2="m" operator="in"/></filter>',
      '<g filter="url(#' + id + '-f)" transform="rotate(' + (giro || -8) + ' 100 100)" fill="' + cor + '" stroke="' + cor + '" opacity=".92">' +
      '<circle cx="100" cy="100" r="84" fill="none" stroke-width="8"/>' +
      '<circle cx="100" cy="100" r="70" fill="none" stroke-width="3"/>' +
      '<circle cx="100" cy="23" r="3.5" stroke="none"/><circle cx="100" cy="177" r="3.5" stroke="none"/><circle cx="23" cy="100" r="3.5" stroke="none"/><circle cx="177" cy="100" r="3.5" stroke="none"/>' +
      icone + '</g>'
    );
  }
  A['carimbo_norte'] = carimbo('carimbo_norte', '#2E9A3A',
    // boto saltando sobre o rio
    '<path d="M58 112 Q66 74 108 68 Q126 66 136 74 L158 76 Q152 84 138 86 Q120 84 106 92 Q88 102 80 122 Z" stroke="none"/>' +
    '<path d="M98 72 Q102 58 112 62 Q106 66 108 70 Z" stroke="none"/>' +
    '<path d="M62 112 L42 104 L52 118 L46 132 Z" stroke="none"/>' +
    '<circle cx="128" cy="76" r="2.5" fill="#fff" stroke="none"/>' +
    '<path d="M44 140 q14 -8 28 0 t28 0 t28 0 t28 0" fill="none" stroke-width="5"/>' +
    '<path d="M56 154 q12 -7 24 0 t24 0 t24 0 t24 0" fill="none" stroke-width="4"/>', -8);
  A['carimbo_nordeste'] = carimbo('carimbo_nordeste', '#E8761E',
    // mandacaru e sol
    '<circle cx="130" cy="68" r="14" stroke="none"/>' +
    '<path d="M130 44 v-8 M130 92 v8 M106 68 h-8 M154 68 h8 M113 51 l-6 -6 M147 51 l6 -6 M113 85 l-6 6 M147 85 l6 6" fill="none" stroke-width="4"/>' +
    '<path d="M88 150 V64" fill="none" stroke-width="16"/>' +
    '<path d="M88 118 H70 V84 M88 104 H108 V80" fill="none" stroke-width="11"/>' +
    '<path d="M44 152 Q100 140 156 152" fill="none" stroke-width="5"/>', 7);
  A['carimbo_centrooeste'] = carimbo('carimbo_centrooeste', '#B88A12',
    // tuiuiú
    '<ellipse cx="90" cy="100" rx="30" ry="18" transform="rotate(-15 90 100)" stroke="none"/>' +
    '<path d="M112 92 Q118 70 112 56" fill="none" stroke-width="9"/>' +
    '<circle cx="112" cy="52" r="9" stroke="none"/>' +
    '<path d="M118 48 L150 60 L118 56 Z" stroke-width="2"/>' +
    '<path d="M62 102 L46 112 L66 110 Z" stroke="none"/>' +
    '<path d="M84 116 L78 154 M96 116 L100 154 M70 154 H86 M92 154 H108" fill="none" stroke-width="4"/>', -10);
  A['carimbo_sudeste'] = carimbo('carimbo_sudeste', '#2369C8',
    // ramo de café
    '<path d="M52 140 Q96 116 150 60" fill="none" stroke-width="5"/>' +
    '<ellipse cx="76" cy="112" rx="18" ry="8" transform="rotate(-50 76 112)" stroke="none"/>' +
    '<ellipse cx="92" cy="140" rx="18" ry="8" transform="rotate(20 92 140)" stroke="none"/>' +
    '<ellipse cx="110" cy="80" rx="18" ry="8" transform="rotate(-60 110 80)" stroke="none"/>' +
    '<ellipse cx="136" cy="104" rx="18" ry="8" transform="rotate(10 136 104)" stroke="none"/>' +
    '<circle cx="100" cy="112" r="7" stroke="none"/><circle cx="112" cy="106" r="7" stroke="none"/><circle cx="106" cy="120" r="6" stroke="none"/>' +
    '<circle cx="128" cy="80" r="6" stroke="none"/><circle cx="138" cy="74" r="6" stroke="none"/>', 6);
  A['carimbo_sul'] = carimbo('carimbo_sul', '#7B45BE',
    // araucária (copa em forma de taça)
    '<path d="M100 154 V70" fill="none" stroke-width="7"/>' +
    '<path d="M100 76 Q74 76 54 58 Q76 66 100 66 Q124 66 146 58 Q126 76 100 76 Z" stroke-width="4"/>' +
    '<path d="M100 96 Q72 96 50 78 Q74 88 100 88 Q126 88 150 78 Q128 96 100 96 Z" stroke-width="4"/>' +
    '<path d="M100 116 Q78 116 60 102 Q80 108 100 108 Q120 108 140 102 Q122 116 100 116 Z" stroke-width="4"/>' +
    '<path d="M50 156 Q100 146 150 156" fill="none" stroke-width="5"/>', -5);

  // =================== NORTE ===================

  // Fundo: Amazônia — céu, copa da floresta ao longe e rio largo
  (function () {
    var copa1 = 'M0 300', copa2 = 'M0 320', x;
    for (x = 0; x <= 1200; x += 60) copa1 += ' Q' + (x + 30) + ' ' + (232 + ((x * 7) % 40)) + ' ' + (x + 60) + ' ' + (262 + ((x * 13) % 30));
    for (x = 0; x <= 1200; x += 44) copa2 += ' Q' + (x + 22) + ' ' + (270 + ((x * 11) % 34)) + ' ' + (x + 44) + ' ' + (292 + ((x * 3) % 20));
    copa1 += ' L1200 340 L0 340 Z'; copa2 += ' L1200 350 L0 350 Z';
    var brilhos = '';
    for (var i = 0; i < 14; i++) {
      var bx = (i * 173) % 1150 + 30, by = 380 + (i * 61) % 240, bw = 30 + (i * 17) % 50;
      brilhos += '<path d="M' + bx + ' ' + by + ' q' + (bw / 2) + ' -6 ' + bw + ' 0" stroke="#E8FAF0" stroke-width="4" fill="none" opacity=".6"/>';
    }
    A['fundo_norte'] = fundo(
      lg('fundo_norte-ceu', '#4FAEF0', '#FFF4D6', 0.5, 0, 0.5, 1) +
      lg('fundo_norte-rio', '#9CB08A', '#5E7A52', 0.5, 0, 0.5, 1) +
      '<radialGradient id="fundo_norte-sol" cx=".85" cy=".12" r=".35"><stop offset="0" stop-color="#FFF6C8" stop-opacity=".9"/><stop offset="1" stop-color="#FFF6C8" stop-opacity="0"/></radialGradient>',
      '<rect width="1200" height="340" fill="url(#fundo_norte-ceu)"/>' +
      '<rect width="1200" height="340" fill="url(#fundo_norte-sol)"/>' +
      '<circle cx="1030" cy="80" r="44" fill="#FFE98A"/>' +
      nuvem(220, 90, 1.3) + nuvem(640, 60, 1) + nuvem(900, 150, 0.8, 0.9) +
      '<path d="' + copa1 + '" fill="#8FBFA0"/>' +
      '<path d="M120 250 q10 -40 20 0 M480 244 q12 -46 24 0 M860 248 q10 -40 20 0" fill="#7FB392"/>' +
      '<path d="' + copa2 + '" fill="#4F9A5C"/>' +
      '<path d="M0 330 Q300 316 600 330 T1200 326 L1200 350 L0 350 Z" fill="#3F7F4A"/>' +
      '<rect y="338" width="1200" height="302" fill="url(#fundo_norte-rio)"/>' +
      '<path d="M0 338 Q300 350 600 340 T1200 342 L1200 352 Q900 360 600 350 T0 350 Z" fill="#2F5F3A" opacity=".5"/>' +
      '<path d="M0 345 Q600 360 1200 345 L1200 370 Q600 380 0 370 Z" fill="#9BBF9A" opacity=".35"/>' + brilhos
    );
  })();

  // Boto-cor-de-rosa saltando
  A['boto'] = svg(
    lg('boto-c', '#FFC6D6', '#E97A9C') + lg('boto-a', '#9FDDE6', '#3E9FB2', 0.5, 0, 0.5, 1),
    '<ellipse cx="100" cy="176" rx="86" ry="16" fill="url(#boto-a)" stroke="#2E8797" stroke-width="2"/>' +
    '<path d="M34 172 q8 -14 14 0 M150 170 q6 -12 12 0 M160 178 q5 -10 10 0" fill="#DFFBFF" stroke="#5FBFD0" stroke-width="1.6"/>' +
    // corpo em arco
    '<path d="M44 168 Q48 110 92 86 Q112 74 126 80 Q136 62 150 66 Q162 70 164 80 L188 88 Q186 96 170 96 Q160 104 148 104 Q120 104 100 122 Q80 142 76 172 Z" fill="url(#boto-c)" stroke="#C25478" stroke-width="2.6"/>' +
    // barbatana dorsal baixa (corcova)
    '<path d="M96 92 Q100 80 112 80 Q108 88 110 94 Z" fill="#E98AA6" stroke="#C25478" stroke-width="2"/>' +
    // nadadeira peitoral
    '<path d="M118 106 Q112 126 98 132 Q108 116 108 106 Z" fill="#E98AA6" stroke="#C25478" stroke-width="2"/>' +
    // cauda
    '<path d="M50 160 Q30 156 20 164 Q34 166 40 176 Q48 170 58 170 Z" fill="#E98AA6" stroke="#C25478" stroke-width="2.2"/>' +
    '<path d="M100 104 Q130 96 150 100" stroke="#FFE2EA" stroke-width="4" fill="none" opacity=".7"/>' +
    olho(152, 80, 4.5) + '<path d="M170 92 Q176 94 182 91" stroke="#C25478" stroke-width="1.8" fill="none"/>' +
    '<circle cx="160" cy="88" r="4" fill="#F5779A" opacity=".5"/>'
  );

  // Preguiça pendurada no galho
  A['preguica'] = svg(
    rg('preguica-p', '#C7A47E', '#7E5C3B') + lg('preguica-g', '#9E7246', '#5E3E1E', 0.5, 0, 0.5, 1),
    '<path d="M4 38 Q100 28 196 44" stroke="#5E3E1E" stroke-width="16" fill="none"/>' +
    '<path d="M4 34 Q100 24 196 40" stroke="#9E7246" stroke-width="8" fill="none"/>' +
    '<path d="M150 42 q8 -14 22 -12 q-6 10 -18 14 Z M40 36 q-6 -14 -20 -14 q4 10 18 16 Z" fill="#6DBB4A" stroke="#3E7E2A" stroke-width="1.6"/>' +
    // braços e pernas agarrados
    '<path d="M70 122 Q56 80 64 40" stroke="#8C6844" stroke-width="16" fill="none"/>' +
    '<path d="M130 122 Q144 80 136 40" stroke="#8C6844" stroke-width="16" fill="none"/>' +
    '<path d="M60 36 q4 -8 10 -2 M132 36 q4 -8 10 -2" stroke="#3A2A1A" stroke-width="3" fill="none"/>' +
    // corpo
    '<ellipse cx="100" cy="128" rx="46" ry="40" fill="url(#preguica-p)" stroke="#5E4026" stroke-width="2.6"/>' +
    '<path d="M70 108 q6 6 2 12 M126 110 q-4 6 0 12 M86 150 q4 6 0 10 M116 152 q-4 4 0 10" stroke="#6E4E30" stroke-width="2" fill="none" opacity=".7"/>' +
    // cabeça
    '<circle cx="100" cy="150" r="28" fill="#A88460" stroke="#5E4026" stroke-width="2.4"/>' +
    '<ellipse cx="100" cy="152" rx="22" ry="18" fill="#F1DDC0"/>' +
    '<path d="M80 146 Q86 140 94 148 Q90 156 82 152 Z M120 146 Q114 140 106 148 Q110 156 118 152 Z" fill="#5A3A22"/>' +
    olho(88, 148, 4) + olho(112, 148, 4) +
    '<ellipse cx="100" cy="158" rx="5" ry="3.5" fill="#3A2A1A"/>' +
    '<path d="M93 164 Q100 170 107 164" stroke="#3A2A1A" stroke-width="2" fill="none"/>'
  );

  // Tucano no galho
  A['tucano'] = svg(
    rg('tucano-c', '#4A4F63', '#14161F') + lg('tucano-b', '#FFD34A', '#F07A18', 1, 0, 0, 0.6),
    sombra(96, 190, 50, 6) +
    '<path d="M30 168 Q100 158 176 170" stroke="#7A4A1E" stroke-width="12" fill="none"/>' +
    '<path d="M30 165 Q100 155 176 167" stroke="#B57A3E" stroke-width="4" fill="none"/>' +
    // cauda
    '<path d="M70 150 Q56 176 58 194 Q70 194 80 168 Z" fill="#1E2030" stroke="#0E0F16" stroke-width="2"/>' +
    // corpo
    '<path d="M60 92 Q52 140 72 162 Q96 172 104 150 Q110 110 96 84 Q78 70 60 92 Z" fill="url(#tucano-c)" stroke="#0E0F16" stroke-width="2.4"/>' +
    // papo branco-amarelado
    '<path d="M86 78 Q104 82 106 104 Q100 116 88 110 Q78 96 86 78 Z" fill="#FFF1B8" stroke="#D9B84A" stroke-width="1.6"/>' +
    '<path d="M90 114 Q100 118 104 126 Q94 128 88 120 Z" fill="#E8463C"/>' +
    // cabeça
    '<circle cx="86" cy="70" r="22" fill="url(#tucano-c)" stroke="#0E0F16" stroke-width="2.4"/>' +
    // bicão
    '<path d="M100 58 Q150 50 184 72 Q176 82 160 84 Q130 88 102 84 Z" fill="url(#tucano-b)" stroke="#B85A0E" stroke-width="2.4"/>' +
    '<path d="M102 74 Q140 76 172 78" stroke="#B85A0E" stroke-width="1.8" fill="none"/>' +
    '<path d="M174 70 Q184 72 184 72 Q178 80 166 83 Q172 76 174 70 Z" fill="#1E2030"/>' +
    '<path d="M110 60 Q140 56 166 64" stroke="#FFF2B0" stroke-width="3" fill="none" opacity=".8"/>' +
    '<circle cx="90" cy="66" r="8" fill="#5FB8F0" stroke="#2E7FC0" stroke-width="1.6"/>' + olho(91, 66, 4.5, '#14161F') +
    '<path d="M86 162 l-4 8 M98 160 l2 8" stroke="#5FB8F0" stroke-width="4"/>'
  );

  // Peixe-boi
  A['peixeboi'] = svg(
    rg('peixeboi-c', '#C2CBD6', '#6E7B8E') + lg('peixeboi-a', '#9FDDE6', '#4FB0C2', 0.5, 0, 0.5, 1),
    '<ellipse cx="100" cy="176" rx="90" ry="16" fill="url(#peixeboi-a)" opacity=".8"/>' +
    '<path d="M24 174 q10 -8 20 0 M150 178 q8 -6 16 0" stroke="#DFFBFF" stroke-width="2.4" fill="none"/>' +
    // cauda em remo
    '<path d="M40 130 Q14 112 10 138 Q12 162 38 150 Z" fill="#8792A4" stroke="#4E5A6C" stroke-width="2.4"/>' +
    // corpo
    '<path d="M36 140 Q40 96 96 88 Q150 82 172 116 Q182 140 166 158 Q130 176 80 170 Q40 166 36 140 Z" fill="url(#peixeboi-c)" stroke="#4E5A6C" stroke-width="2.6"/>' +
    '<path d="M80 100 Q120 92 150 104" stroke="#E4EAF0" stroke-width="4" fill="none" opacity=".6"/>' +
    // nadadeira
    '<path d="M118 150 Q112 174 94 178 Q104 160 104 150 Z" fill="#8792A4" stroke="#4E5A6C" stroke-width="2"/>' +
    // focinho
    '<ellipse cx="168" cy="140" rx="18" ry="15" fill="#AEB8C6" stroke="#4E5A6C" stroke-width="2"/>' +
    '<circle cx="174" cy="134" r="2" fill="#4E5A6C"/><circle cx="164" cy="136" r="2" fill="#4E5A6C"/>' +
    '<path d="M160 148 q2 2 4 0 M168 150 q2 2 4 0 M176 148 q2 2 4 0" stroke="#4E5A6C" stroke-width="1.6" fill="none"/>' +
    olho(150, 120, 4.5) + '<circle cx="154" cy="132" r="5" fill="#F2A0B0" opacity=".45"/>'
  );

  // Vitória-régia com borda levantada e flor
  (function () {
    var veios = '';
    for (var a = 0; a < 360; a += 30) {
      var r = a * Math.PI / 180;
      veios += '<path d="M100 150 L' + (100 + Math.cos(r) * 74).toFixed(1) + ' ' + (150 + Math.sin(r) * 22).toFixed(1) + '" stroke="#4E9E3A" stroke-width="1.8" opacity=".6"/>';
    }
    A['vitoria'] = svg(
      rg('vitoria-f', '#9EDB6A', '#4E9E3A', 0.6, 0.3) + lg('vitoria-b', '#E0566A', '#8E2A3C', 0.5, 0, 0.5, 1) +
      lg('vitoria-a', '#7FDCE6', '#3EA8B8', 0.5, 0, 0.5, 1) + lg('vitoria-p', '#FFFFFF', '#F7B6CC', 0.7, 0, 0.3, 1),
      '<ellipse cx="100" cy="164" rx="96" ry="26" fill="url(#vitoria-a)" opacity=".75"/>' +
      // borda levantada
      '<ellipse cx="100" cy="158" rx="88" ry="30" fill="url(#vitoria-b)" stroke="#7A1F30" stroke-width="2.4"/>' +
      '<ellipse cx="100" cy="150" rx="82" ry="25" fill="url(#vitoria-f)" stroke="#3E7E2A" stroke-width="2"/>' + veios +
      '<path d="M100 150 L120 126" stroke="#3E7E2A" stroke-width="2" opacity=".6"/>' +
      '<path d="M120 132 Q150 132 166 144" stroke="#D4F2A8" stroke-width="3" fill="none" opacity=".6"/>' +
      // flor
      '<g transform="translate(138 110)">' +
      '<path d="M0 22 Q-30 8 -26 -4 Q-10 -2 0 14 Z" fill="url(#vitoria-p)" stroke="#D0789A" stroke-width="1.8"/>' +
      '<path d="M0 22 Q30 8 26 -4 Q10 -2 0 14 Z" fill="url(#vitoria-p)" stroke="#D0789A" stroke-width="1.8"/>' +
      '<path d="M0 20 Q-18 -6 -10 -24 Q0 -10 0 20 Z" fill="url(#vitoria-p)" stroke="#D0789A" stroke-width="1.8"/>' +
      '<path d="M0 20 Q18 -6 10 -24 Q0 -10 0 20 Z" fill="url(#vitoria-p)" stroke="#D0789A" stroke-width="1.8"/>' +
      '<path d="M0 20 Q-6 -10 0 -30 Q6 -10 0 20 Z" fill="#fff" stroke="#D0789A" stroke-width="1.8"/>' +
      '<ellipse cx="0" cy="20" rx="12" ry="5" fill="#F7C42F" stroke="#C49416" stroke-width="1.4"/></g>' +
      '<path d="M18 128 q8 -6 14 0" stroke="#DFFBFF" stroke-width="2.4" fill="none"/>'
    );
  })();

  // Açaizeiro — palmeira fina com cachos roxos
  (function () {
    function palmeira(x, topo, base, s) {
      var f = '', ang = [-150, -120, -80, -40, -10, -170, -60];
      ang.forEach(function (a, i) {
        var r = a * Math.PI / 180, ex = x + Math.cos(r) * 46 * s, ey = topo + Math.sin(r) * 24 * s + 30 * s;
        f += '<path d="M' + x + ' ' + topo + ' Q' + ((x + ex) / 2) + ' ' + (topo - 22 * s + (i % 2) * 6) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1) + '" stroke="#3E8E3A" stroke-width="' + (5 * s) + '" fill="none"/>' +
          '<path d="M' + x + ' ' + topo + ' Q' + ((x + ex) / 2) + ' ' + (topo - 22 * s + (i % 2) * 6) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1) + '" stroke="#7FCB5A" stroke-width="' + (11 * s) + '" fill="none" stroke-dasharray="2 4" opacity=".9"/>';
      });
      var cachos = '';
      [[-10, 18], [8, 22], [-2, 30]].forEach(function (c) {
        for (var k = 0; k < 7; k++) cachos += '<circle cx="' + (x + c[0] * s + (k % 3 - 1) * 4 * s) + '" cy="' + (topo + c[1] * s + Math.floor(k / 3) * 4 * s) + '" r="' + (3 * s) + '" fill="#5A2A6E" stroke="#2E1238" stroke-width="0.8"/>';
      });
      return '<path d="M' + (x - 3) + ' ' + base + ' Q' + (x - 8) + ' ' + ((base + topo) / 2) + ' ' + x + ' ' + topo + '" stroke="#8A6A4A" stroke-width="' + (6 * s) + '" fill="none"/>' +
        '<path d="M' + (x - 3) + ' ' + base + ' Q' + (x - 8) + ' ' + ((base + topo) / 2) + ' ' + x + ' ' + topo + '" stroke="#C4A27A" stroke-width="' + (6 * s) + '" stroke-dasharray="1.5 10" fill="none"/>' +
        '<path d="M' + x + ' ' + (topo + 4) + ' l0 -18" stroke="#6E8E3A" stroke-width="' + (7 * s) + '"/>' + cachos + f;
    }
    A['acaizeiro'] = svg('', sombra(100, 190, 60, 7) + palmeira(70, 58, 190, 0.85) + palmeira(122, 32, 190, 1) +
      '<path d="M60 190 q10 -16 20 0 M110 190 q8 -14 18 0 Z" fill="#4E9E3A"/>');
  })();

  // Castanheira — árvore alta e ouriços no chão
  A['castanheira'] = svg(
    lg('castanheira-t', '#B68858', '#6E4A28') + rg('castanheira-c', '#8FD15F', '#3E8A34', 0.65, 0.25) + rg('castanheira-o', '#A8743E', '#5E3A16'),
    sombra(100, 190, 66, 8) +
    '<path d="M92 190 Q96 120 94 70 L106 70 Q104 120 110 190 Z" fill="url(#castanheira-t)" stroke="#5A3A1C" stroke-width="2.4"/>' +
    '<path d="M86 190 Q92 182 94 170 M114 190 Q108 182 106 170" stroke="#5A3A1C" stroke-width="3" fill="none"/>' +
    '<path d="M100 90 Q80 70 60 66 M100 84 Q120 66 142 62" stroke="#6E4A28" stroke-width="6" fill="none"/>' +
    // copa larga
    '<path d="M18 74 Q14 46 44 42 Q52 18 84 22 Q100 6 122 20 Q154 14 162 40 Q192 44 184 72 Q178 88 150 84 Q130 96 100 86 Q70 96 50 86 Q22 90 18 74 Z" fill="url(#castanheira-c)" stroke="#2E6E28" stroke-width="2.6"/>' +
    '<path d="M120 30 Q144 28 156 44 M60 36 Q78 30 90 34" stroke="#C4EE96" stroke-width="4" fill="none" opacity=".6"/>' +
    '<path d="M40 70 q10 6 20 0 M110 72 q10 6 20 0 M80 50 q10 6 20 0" stroke="#2E6E28" stroke-width="2" fill="none" opacity=".5"/>' +
    // ouriços (frutos)
    '<circle cx="54" cy="178" r="12" fill="url(#castanheira-o)" stroke="#4A2C10" stroke-width="2"/><circle cx="54" cy="174" r="3" fill="#4A2C10"/>' +
    '<circle cx="146" cy="180" r="10" fill="url(#castanheira-o)" stroke="#4A2C10" stroke-width="2"/><circle cx="148" cy="176" r="2.5" fill="#4A2C10"/>' +
    '<path d="M158 186 q4 -8 10 -6 q-2 6 -10 6 Z M164 188 q6 -6 10 -2 q-4 4 -10 2 Z" fill="#8A5A2B"/>'
  );

  // Canoa de madeira com remo
  A['canoa'] = svg(
    lg('canoa-m', '#D69A5A', '#8A5A2B', 0.5, 0, 0.5, 1) + lg('canoa-a', '#8FC7B0', '#4E8A72', 0.5, 0, 0.5, 1),
    '<ellipse cx="100" cy="170" rx="96" ry="18" fill="url(#canoa-a)" opacity=".7"/>' +
    // remo
    '<path d="M132 52 L100 160" stroke="#A86A33" stroke-width="6"/>' +
    '<path d="M96 150 Q86 176 96 190 Q110 186 108 160 Z" fill="#C98A4B" stroke="#7A4A1E" stroke-width="2.2"/>' +
    '<path d="M128 50 l10 4" stroke="#7A4A1E" stroke-width="8"/>' +
    // casco
    '<path d="M8 124 Q30 132 100 132 Q170 132 192 124 Q184 160 150 168 Q100 176 50 168 Q16 160 8 124 Z" fill="url(#canoa-m)" stroke="#6B3E1E" stroke-width="2.6"/>' +
    '<path d="M8 124 Q30 132 100 132 Q170 132 192 124 Q170 140 100 140 Q30 140 8 124 Z" fill="#5E3814"/>' +
    '<path d="M30 152 Q100 162 170 152" stroke="#A86A3C" stroke-width="2" fill="none"/>' +
    '<path d="M110 146 Q150 146 176 138" stroke="#F2C590" stroke-width="3" fill="none" opacity=".7"/>' +
    '<path d="M60 134 L60 140 M140 134 L140 140" stroke="#8A5A2B" stroke-width="5"/>' +
    '<path d="M22 178 q10 -6 20 0 M150 180 q10 -6 20 0" stroke="#DFFBFF" stroke-width="2.4" fill="none"/>'
  );

  // Palafita — casa de madeira sobre estacas na água
  A['palafita'] = svg(
    lg('palafita-m', '#D9A46A', '#9A6A3A') + lg('palafita-t', '#E8763C', '#A8452A') + lg('palafita-a', '#8FC7B0', '#4E8A72', 0.5, 0, 0.5, 1),
    '<rect x="0" y="150" width="200" height="44" rx="20" fill="url(#palafita-a)" opacity=".8"/>' +
    // estacas
    '<path d="M44 120 V186 M76 120 V188 M124 120 V188 M156 120 V186" stroke="#7A4A1E" stroke-width="7"/>' +
    '<path d="M44 160 l32 -30 M156 160 l-32 -30" stroke="#8A5A2B" stroke-width="3"/>' +
    // deck
    '<rect x="26" y="114" width="148" height="10" rx="3" fill="#B57A3E" stroke="#6B3E1E" stroke-width="2"/>' +
    // escada
    '<path d="M168 122 L184 170 M178 122 L194 170 M171 134 h11 M175 146 h11 M179 158 h11" stroke="#7A4A1E" stroke-width="3"/>' +
    // casa
    '<rect x="42" y="62" width="116" height="54" fill="url(#palafita-m)" stroke="#6B3E1E" stroke-width="2.4"/>' +
    '<path d="M42 76 H158 M42 90 H158 M42 104 H158" stroke="#A86A3C" stroke-width="1.6" opacity=".7"/>' +
    '<path d="M30 66 L100 22 L170 66 Z" fill="url(#palafita-t)" stroke="#7A2E18" stroke-width="2.6"/>' +
    '<path d="M110 30 L160 62" stroke="#FFB08A" stroke-width="3" opacity=".6"/>' +
    '<rect x="88" y="78" width="24" height="38" rx="3" fill="#2E8BD8" stroke="#1B5A99" stroke-width="2"/>' +
    '<circle cx="107" cy="98" r="2" fill="#F7C42F"/>' +
    '<rect x="54" y="76" width="22" height="18" rx="2" fill="#FFE9A8" stroke="#6B3E1E" stroke-width="2"/><path d="M65 76 V94" stroke="#6B3E1E" stroke-width="2"/>' +
    '<rect x="126" y="76" width="22" height="18" rx="2" fill="#FFE9A8" stroke="#6B3E1E" stroke-width="2"/><path d="M137 76 V94" stroke="#6B3E1E" stroke-width="2"/>' +
    '<path d="M14 182 q10 -6 20 0 M100 190 q10 -6 20 0" stroke="#DFFBFF" stroke-width="2.4" fill="none"/>'
  );

  // Cidade do Norte — prédios modernos e o mercado à beira do rio
  (function () {
    var p = '', predios = [[20, 70, 30, '#B9D4EA'], [52, 40, 28, '#E2E8F0'], [82, 58, 26, '#C8E6D8'], [110, 30, 30, '#D4DDF2'], [142, 62, 30, '#F2E2C8']];
    predios.forEach(function (b, i) {
      p += '<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + (140 - b[1]) + '" rx="2" fill="' + b[3] + '" stroke="' + escurece(b[3], 0.6) + '" stroke-width="2"/>';
      for (var y = b[1] + 8; y < 128; y += 12) for (var x = b[0] + 5; x < b[0] + b[2] - 6; x += 9)
        p += '<rect x="' + x + '" y="' + y + '" width="5" height="6" fill="#5B86B8" opacity=".75"/>';
    });
    A['cidade_no'] = svg(
      lg('cidade_no-a', '#8FC7B0', '#4E8A72', 0.5, 0, 0.5, 1) + lg('cidade_no-t', '#7FA0C8', '#3E5E8A'),
      '<rect x="0" y="168" width="200" height="26" rx="12" fill="url(#cidade_no-a)"/>' + p +
      // mercado: corpo e telhado de ferro com torrinhas
      '<rect x="10" y="134" width="180" height="34" fill="#F2DDB0" stroke="#A8804A" stroke-width="2.2"/>' +
      '<path d="M22 142 h16 v22 h-16 Z M50 142 h16 v22 h-16 Z M78 142 h16 v22 h-16 Z M106 142 h16 v22 h-16 Z M134 142 h16 v22 h-16 Z M162 142 h16 v22 h-16 Z" fill="#7FA0C8" stroke="#3E5E8A" stroke-width="1.6"/>' +
      '<path d="M4 136 L20 120 H180 L196 136 Z" fill="url(#cidade_no-t)" stroke="#2E4A72" stroke-width="2.2"/>' +
      '<path d="M14 122 V104 L20 94 L26 104 V122 M174 122 V104 L180 94 L186 104 V122 M94 122 V100 L100 88 L106 100 V122" fill="#9FB8D8" stroke="#2E4A72" stroke-width="2"/>' +
      '<path d="M16 180 q10 -6 20 0 M120 184 q10 -6 20 0" stroke="#DFFBFF" stroke-width="2.4" fill="none"/>'
    );
  })();

  // Tacacá na cuia (com apoio de palha)
  A['tacaca'] = svg(
    rg('tacaca-c', '#5A3A28', '#1E120C', 0.7, 0.2) + rg('tacaca-k', '#FFE066', '#E8A81E', 0.6, 0.4),
    sombra(100, 188, 60, 7) +
    // apoio de palha
    '<path d="M62 168 Q100 196 138 168 L130 186 Q100 196 70 186 Z" fill="#D9B06A" stroke="#9C7233" stroke-width="2"/>' +
    '<path d="M74 180 l6 -8 M90 186 l4 -10 M106 186 l-2 -10 M122 182 l-4 -9" stroke="#9C7233" stroke-width="1.6"/>' +
    // cuia
    '<path d="M28 104 Q30 176 100 178 Q170 176 172 104 Z" fill="url(#tacaca-c)" stroke="#120A06" stroke-width="2.6"/>' +
    '<path d="M140 120 Q154 140 144 160" stroke="#9A7258" stroke-width="4" fill="none" opacity=".6"/>' +
    '<path d="M48 140 q8 4 14 -2 M70 156 q8 4 14 -2" stroke="#E8A81E" stroke-width="2" fill="none" opacity=".5"/>' +
    // caldo amarelo
    '<ellipse cx="100" cy="104" rx="72" ry="18" fill="url(#tacaca-k)" stroke="#120A06" stroke-width="2.4"/>' +
    '<ellipse cx="96" cy="106" rx="26" ry="6" fill="#F5F2E8" opacity=".7"/>' +
    // folhas de jambu
    '<path d="M54 100 Q60 86 76 94 Q66 106 54 100 Z M80 108 Q86 94 100 100 Q92 112 80 108 Z M120 98 Q130 88 140 98 Q130 106 120 98 Z" fill="#4E9E3A" stroke="#2E6E28" stroke-width="1.6"/>' +
    '<circle cx="70" cy="96" r="2.5" fill="#F7C42F"/><circle cx="130" cy="96" r="2.5" fill="#F7C42F"/>' +
    // camarões
    '<path d="M104 96 Q110 84 122 90 Q118 96 112 94 Q110 100 104 96 Z" fill="#F58A5A" stroke="#B8502A" stroke-width="1.6"/>' +
    '<path d="M132 108 Q140 96 152 102 Q148 108 142 106 Q140 112 132 108 Z" fill="#F58A5A" stroke="#B8502A" stroke-width="1.6"/>' +
    // vapor
    '<path d="M80 80 q-8 -10 0 -20 t0 -20 M110 74 q-8 -10 0 -20 t0 -20" stroke="#C9D6E8" stroke-width="3" fill="none" opacity=".6"/>'
  );

  // Tucupi — garrafa de caldo amarelo
  A['ing_tucupi'] = svg(
    lg('ing_tucupi-v', '#FFF4C0', '#F2C230', 0.9, 0, 0.1, 0.4) + lg('ing_tucupi-l', '#FFD640', '#E09A10'),
    sombra(100, 188, 44, 6) +
    '<path d="M86 30 H114 V58 Q140 72 140 104 V178 Q140 188 128 188 H72 Q60 188 60 178 V104 Q60 72 86 58 Z" fill="#EAF6F8" fill-opacity=".55" stroke="#8FB8C2" stroke-width="2.6"/>' +
    '<path d="M64 108 H136 V178 Q136 184 128 184 H72 Q64 184 64 178 Z" fill="url(#ing_tucupi-l)" stroke="#C48A10" stroke-width="1.6"/>' +
    '<ellipse cx="100" cy="108" rx="36" ry="5" fill="#FFE680"/>' +
    '<path d="M122 80 Q132 92 132 120 M126 132 V170" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/>' +
    '<rect x="82" y="18" width="36" height="18" rx="5" fill="#C98A4B" stroke="#7A4A1E" stroke-width="2.2"/>' +
    '<path d="M70 130 H130 V156 H70 Z" fill="#F7F0DC" stroke="#B8A880" stroke-width="1.6"/>' +
    '<path d="M86 144 Q100 132 114 144 Q100 152 86 144 Z" fill="#4E9E3A"/>'
  );

  // Jambu — maço de folhas com botões amarelos
  (function () {
    var f = '', folhas = [[70, 70, -30], [100, 52, 0], [128, 68, 30], [82, 98, -20], [118, 96, 20], [100, 84, 0]];
    folhas.forEach(function (l) {
      f += '<path d="M100 150 Q' + ((100 + l[0]) / 2) + ' ' + ((150 + l[1]) / 2 + 10) + ' ' + l[0] + ' ' + (l[1] + 14) + '" stroke="#5E9E3A" stroke-width="3" fill="none"/>' +
        '<path d="M0 -16 Q14 -6 0 18 Q-14 -6 0 -16 Z" transform="translate(' + l[0] + ' ' + l[1] + ') rotate(' + l[2] + ') scale(1.2)" fill="#5FB548" stroke="#2E6E28" stroke-width="1.6"/>';
    });
    var b = '';
    [[62, 52], [96, 34], [138, 50], [76, 80], [124, 78], [108, 62]].forEach(function (p) {
      b += '<path d="M' + p[0] + ' ' + (p[1] + 10) + ' V' + (p[1] + 4) + '" stroke="#5E9E3A" stroke-width="2"/><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="5" ry="6" fill="#F7C42F" stroke="#B88A10" stroke-width="1.4"/><circle cx="' + (p[0] + 1.5) + '" cy="' + (p[1] - 2) + '" r="1.5" fill="#FFF2A8"/>';
    });
    A['ing_jambu'] = svg('', sombra(100, 188, 34, 5) +
      '<path d="M94 150 L90 186 M100 150 L100 188 M106 150 L110 186" stroke="#5E9E3A" stroke-width="4"/>' + f + b +
      '<path d="M88 150 Q100 160 112 150 L114 162 Q100 170 86 162 Z" fill="#C98A4B" stroke="#7A4A1E" stroke-width="2"/>');
  })();

  // Goma de tapioca — tigela com goma branca
  A['ing_goma'] = svg(
    lg('ing_goma-t', '#7FC7E8', '#2E7FB8') + rg('ing_goma-g', '#FFFFFF', '#D8E2EC', 0.6, 0.3),
    sombra(100, 186, 66, 7) +
    '<ellipse cx="100" cy="104" rx="72" ry="12" fill="#1E5A88"/>' +
    '<path d="M36 106 Q44 88 62 86 Q70 70 90 72 Q102 60 118 72 Q136 70 142 88 Q160 92 164 106 Z" fill="url(#ing_goma-g)" stroke="#A8B8C8" stroke-width="2.2"/>' +
    '<circle cx="76" cy="96" r="1.6" fill="#C8D4E0"/><circle cx="104" cy="84" r="1.6" fill="#C8D4E0"/><circle cx="130" cy="96" r="1.6" fill="#C8D4E0"/><circle cx="92" cy="100" r="1.6" fill="#C8D4E0"/>' +
    '<path d="M70 90 q10 -10 22 -4 M110 82 q12 -4 20 6" stroke="#fff" stroke-width="4" fill="none"/>' +
    '<path d="M62 100 q4 -4 8 0 M120 98 q4 -4 8 0" stroke="#B8C6D4" stroke-width="2" fill="none"/>' +
    '<path d="M28 104 Q30 174 100 178 Q170 174 172 104 Z" fill="url(#ing_goma-t)" stroke="#1E5A88" stroke-width="2.6"/>' +
    '<path d="M28 104 Q100 124 172 104" fill="none" stroke="#1E5A88" stroke-width="2.6"/>' +
    '<path d="M46 132 Q100 150 154 132" stroke="#F7C42F" stroke-width="5" fill="none"/>' +
    '<path d="M140 118 Q152 136 142 158" stroke="#CFEFFF" stroke-width="4" fill="none" opacity=".7"/>'
  );

  // Camarões secos
  (function () {
    function cam(x, y, s, g) {
      return '<g transform="translate(' + x + ' ' + y + ') rotate(' + g + ') scale(' + s + ')">' +
        '<path d="M-30 -6 Q-28 -30 0 -30 Q28 -28 30 0 Q30 22 10 26 Q14 14 10 6 Q4 -6 -10 -4 Z" fill="url(#ing_camarao-c)" stroke="#A84420" stroke-width="2.2"/>' +
        '<path d="M-14 -24 Q-10 -10 -18 -4 M2 -28 Q4 -12 -4 -4 M18 -20 Q14 -6 6 2 M26 -4 Q18 4 12 10" stroke="#C4582A" stroke-width="1.8" fill="none"/>' +
        '<path d="M10 26 L2 34 L18 32 Z" fill="#E8763C" stroke="#A84420" stroke-width="1.6"/>' +
        '<path d="M-30 -6 Q-46 -10 -54 -22 M-30 -4 Q-48 -2 -58 -10" stroke="#A84420" stroke-width="1.4" fill="none"/>' +
        '<circle cx="-24" cy="-12" r="3" fill="#2B1A12"/><path d="M-6 -22 Q8 -26 18 -16" stroke="#FFD0B0" stroke-width="3" fill="none" opacity=".7"/></g>';
    }
    A['ing_camarao'] = svg(lg('ing_camarao-c', '#FFA06A', '#D85A2A'),
      sombra(100, 186, 70, 7) + cam(70, 150, 1, -10) + cam(140, 156, 0.9, 15) + cam(108, 96, 0.85, 5));
  })();

  // Curimbó — tambor comprido de tronco
  A['curimbo'] = svg(
    lg('curimbo-m', '#C98A4B', '#7A4A1E', 0.5, 0, 0.5, 1) + rg('curimbo-p', '#FBEFD6', '#D9BE8E'),
    sombra(100, 186, 84, 8) +
    // corpo deitado e um pouco inclinado
    '<g transform="rotate(-12 100 140)">' +
    '<path d="M24 122 L160 112 L164 172 L28 178 Z" fill="url(#curimbo-m)" stroke="#5E3814" stroke-width="2.6"/>' +
    '<path d="M60 120 L62 176 M100 117 L102 175 M134 114 L136 173" stroke="#E8463C" stroke-width="4"/>' +
    '<path d="M44 140 L150 132 M44 158 L150 152" stroke="#F7C42F" stroke-width="3" stroke-dasharray="6 6"/>' +
    '<path d="M40 130 L150 120" stroke="#E6B37A" stroke-width="3" opacity=".7"/>' +
    '<ellipse cx="162" cy="142" rx="12" ry="30" fill="url(#curimbo-p)" stroke="#8A6A3A" stroke-width="2.4"/>' +
    '<ellipse cx="26" cy="150" rx="9" ry="28" fill="#6B3E1E" stroke="#5E3814" stroke-width="2"/>' +
    '</g>' +
    ''
  );

  // Maracás (par)
  (function () {
    function mar(x, y, g, cor) {
      return '<g transform="rotate(' + g + ' ' + x + ' ' + y + ')">' +
        '<rect x="' + (x - 5) + '" y="' + (y + 28) + '" width="10" height="58" rx="5" fill="#C98A4B" stroke="#7A4A1E" stroke-width="2.2"/>' +
        '<ellipse cx="' + x + '" cy="' + y + '" rx="30" ry="36" fill="url(#maraca-' + cor + ')" stroke="' + (cor === 'a' ? '#A8452A' : '#6B4A10') + '" stroke-width="2.6"/>' +
        '<path d="M' + (x - 28) + ' ' + (y + 4) + ' Q' + x + ' ' + (y + 18) + ' ' + (x + 28) + ' ' + (y + 4) + '" stroke="#1B2A5E" stroke-width="4" fill="none"/>' +
        '<path d="M' + (x - 20) + ' ' + (y - 14) + ' l8 -8 l8 8 l8 -8 l8 8 l8 -8" stroke="#fff" stroke-width="3" fill="none"/>' +
        '<ellipse cx="' + (x + 12) + '" cy="' + (y - 16) + '" rx="6" ry="10" fill="#fff" opacity=".35"/></g>';
    }
    A['maraca'] = svg(rg('maraca-a', '#FF9A5A', '#D8502A') + rg('maraca-b', '#F7D26A', '#B8860E'),
      sombra(100, 188, 60, 6) + mar(72, 72, -18, 'a') + mar(130, 76, 16, 'b'));
  })();

  // Banjo
  A['banjo'] = svg(
    rg('banjo-p', '#FFFDF4', '#E2D6B8') + lg('banjo-m', '#B57A3E', '#6B3E1E'),
    sombra(78, 190, 52, 6) +
    '<g transform="rotate(32 100 100)">' +
    '<rect x="92" y="2" width="16" height="104" rx="3" fill="url(#banjo-m)" stroke="#4A2A10" stroke-width="2.2"/>' +
    '<path d="M90 0 h20 v-14 q-10 -6 -20 0 Z" transform="translate(0 8)" fill="#6B3E1E" stroke="#4A2A10" stroke-width="2"/>' +
    '<circle cx="88" cy="0" r="3.5" fill="#E6E9EF" stroke="#6B7280"/><circle cx="112" cy="0" r="3.5" fill="#E6E9EF" stroke="#6B7280"/><circle cx="88" cy="-8" r="3.5" fill="#E6E9EF" stroke="#6B7280"/><circle cx="112" cy="-8" r="3.5" fill="#E6E9EF" stroke="#6B7280"/>' +
    '<path d="M92 30 h16 M92 50 h16 M92 68 h16 M92 84 h16" stroke="#D8C8A0" stroke-width="1.6"/>' +
    '<circle cx="100" cy="148" r="48" fill="#B8BCC6" stroke="#5E6470" stroke-width="3"/>' +
    '<circle cx="100" cy="148" r="41" fill="url(#banjo-p)" stroke="#8E95A3" stroke-width="2"/>' +
    '<rect x="90" y="168" width="20" height="6" rx="2" fill="#6B3E1E"/>' +
    '<path d="M96 4 V172 M100 4 V172 M104 4 V172" stroke="#9AA0B0" stroke-width="1"/>' +
    '<rect x="94" y="140" width="12" height="4" fill="#8A5A2B"/>' +
    '</g>'
  );

  // Dança do carimbó — casal: saia rodada florida e rapaz de branco com chapéu
  (function () {
    var flores = '';
    [[26, 150, '#EE4F7B'], [46, 168, '#F7C42F'], [72, 176, '#FFFFFF'], [96, 170, '#EE4F7B'], [112, 154, '#F7C42F'], [40, 146, '#FFFFFF'], [60, 158, '#2E8BD8'], [88, 152, '#FFFFFF']].forEach(function (f) {
      flores += '<g transform="translate(' + f[0] + ' ' + f[1] + ')"><circle r="3.6" cx="0" cy="-4" fill="' + f[2] + '"/><circle r="3.6" cx="4" cy="0" fill="' + f[2] + '"/><circle r="3.6" cx="0" cy="4" fill="' + f[2] + '"/><circle r="3.6" cx="-4" cy="0" fill="' + f[2] + '"/><circle r="2.4" fill="#F7A823"/></g>';
    });
    A['danca_carimbo'] = svg(
      lg('danca_carimbo-s', '#F25A4A', '#B8282A', 0.6, 0, 0.4, 1) + lg('danca_carimbo-c', '#FFFFFF', '#D8DEE8'),
      sombra(66, 189, 56, 6) + sombra(150, 189, 26, 4) +
      // moça — saia rodada girando
      '<path d="M70 118 Q30 120 8 150 Q10 176 40 180 Q70 190 100 178 Q126 168 128 146 Q104 120 70 118 Z" fill="url(#danca_carimbo-s)" stroke="#8E1E20" stroke-width="2.4"/>' +
      '<path d="M8 150 Q40 166 68 160 Q100 170 128 146" stroke="#F7C42F" stroke-width="4" fill="none"/>' + flores +
      '<path d="M60 178 L58 188 M76 180 L78 188" stroke="#8A5A3C" stroke-width="5"/>' +
      '<path d="M60 84 Q56 104 62 122 L80 122 Q84 104 78 84 Z" fill="#FFFFFF" stroke="#B8C0CC" stroke-width="2"/>' +
      '<path d="M62 90 Q46 74 40 56 M78 90 Q96 80 110 88" stroke="#8A5A3C" stroke-width="5" fill="none"/>' +
      cabeca(70, 70, 13, '#A86E4A', '#2B1A12', 'longo') +
      '<circle cx="80" cy="60" r="5" fill="#EE4F7B"/><circle cx="84" cy="64" r="3" fill="#F7C42F"/>' +
      // rapaz — camisa branca, calça dobrada, chapéu de palha
      '<path d="M140 124 L132 176 M156 124 L164 176" stroke="#F2F2EE" stroke-width="12"/>' +
      '<path d="M140 124 L132 176 M156 124 L164 176" stroke="#D8DEE8" stroke-width="12" stroke-dasharray="0 40 10 100" opacity=".9"/>' +
      '<path d="M128 176 h10 v5 h-10 Z M160 176 h10 v5 h-10 Z" fill="#E0D2B0"/>' +
      '<path d="M128 184 h10 M162 184 h10" stroke="#C48A62" stroke-width="5"/>' +
      '<path d="M136 80 Q132 104 138 126 L160 126 Q166 104 160 80 Z" fill="url(#danca_carimbo-c)" stroke="#A8B0BC" stroke-width="2"/>' +
      '<path d="M138 86 Q120 92 110 88 M160 86 Q172 70 168 54" stroke="#C48A62" stroke-width="5" fill="none"/>' +
      '<path d="M140 126 Q150 130 158 126" stroke="#E8463C" stroke-width="4" fill="none"/>' +
      cabeca(148, 66, 13, '#C48A62', '#3A2418') +
      '<ellipse cx="148" cy="54" rx="22" ry="5" fill="#E8C878" stroke="#A8864A" stroke-width="1.8"/>' +
      '<path d="M136 54 Q138 40 148 40 Q158 40 160 54 Z" fill="#F2D68A" stroke="#A8864A" stroke-width="1.8"/>' +
      '<path d="M137 50 H159" stroke="#E8463C" stroke-width="2.4"/>'
    );
  })();

  // Boi-bumbá de Parintins — boi enfeitado e brincante ao lado
  (function () {
    var franja = '';
    for (var x = 22; x <= 140; x += 8) franja += '<path d="M' + x + ' 160 L' + (x + 4) + ' 176 L' + (x + 8) + ' 160" fill="' + ['#F7C42F', '#EE4F7B', '#2E8BD8', '#3FA535'][(x / 8) % 4 | 0] + '" stroke="none"/>';
    var lant = '';
    [[40, 128], [64, 124], [88, 124], [112, 126], [130, 132]].forEach(function (p, i) {
      lant += '<path d="M' + p[0] + ' ' + p[1] + ' l6 -8 l6 8 l-6 8 Z" fill="' + ['#F7C42F', '#fff', '#F7C42F', '#fff', '#F7C42F'][i] + '" opacity=".9"/>';
    });
    A['danca_boibumba'] = svg(
      lg('danca_boibumba-s', '#3A6FD8', '#1B2A9E', 0.5, 0, 0.5, 1) + lg('danca_boibumba-c', '#2B2B33', '#0E0E14'),
      sombra(70, 189, 66, 7) + sombra(172, 189, 20, 4) + '<g transform="translate(-16 8) scale(.94)">' +
      // pernas do brincante por baixo do boi
      '<path d="M70 174 L68 188 M96 174 L98 188" stroke="#7A4A30" stroke-width="6"/>' +
      // saia de pano do boi
      '<path d="M20 120 Q24 104 50 102 L130 102 Q148 104 148 124 L142 162 Q84 170 26 162 Z" fill="url(#danca_boibumba-s)" stroke="#0F1A6A" stroke-width="2.4"/>' +
      franja + lant +
      '<path d="M30 114 Q84 104 140 114" stroke="#F7C42F" stroke-width="4" fill="none"/>' +
      // corpo (lombo) preto com estrela
      '<path d="M28 110 Q40 84 84 84 Q126 84 142 108 Q84 118 28 110 Z" fill="url(#danca_boibumba-c)" stroke="#000" stroke-width="2"/>' +
      '<path d="M84 90 l3 6 l7 1 l-5 5 l1 7 l-6 -3 l-6 3 l1 -7 l-5 -5 l7 -1 Z" fill="#F7C42F"/>' +
      // rabo
      '<path d="M28 106 Q12 112 14 132" stroke="#2B2B33" stroke-width="4" fill="none"/><circle cx="14" cy="134" r="5" fill="#EE4F7B"/>' +
      // cabeça
      '<path d="M134 84 Q150 70 166 80 Q172 100 160 112 Q146 116 138 104 Z" fill="url(#danca_boibumba-c)" stroke="#000" stroke-width="2"/>' +
      '<path d="M140 78 Q130 58 142 50 M160 76 Q170 56 160 48" stroke="#F2E6C8" stroke-width="5" fill="none"/>' +
      '<path d="M150 84 l2 4 l4 0 l-3 3 l1 4 l-4 -2 l-4 2 l1 -4 l-3 -3 l4 0 Z" fill="#fff"/>' +
      olho(146, 94, 3.5, '#fff') + olho(160, 94, 3.5, '#fff') +
      '<ellipse cx="156" cy="108" rx="7" ry="4" fill="#EE4F7B"/>' +
      '<path d="M144 112 Q150 126 140 132 M154 114 Q160 128 156 136" stroke="#F7C42F" stroke-width="3" fill="none"/></g>' +
      // brincante ao lado (dançarino com cocar de penas)
      '<g transform="translate(4 0)"><path d="M166 136 L160 186 M174 136 L180 186" stroke="#5A3A22" stroke-width="6"/>' +
      '<path d="M158 136 L184 136 L188 160 L154 160 Z" fill="#EE4F7B" stroke="#A82A55" stroke-width="2"/>' +
      '<path d="M160 102 Q156 120 160 138 L182 138 Q186 120 180 102 Z" fill="#3A6FD8" stroke="#1B2A9E" stroke-width="2"/>' +
      '<path d="M162 108 Q150 96 152 82 M180 108 Q194 98 190 82" stroke="#7A4A30" stroke-width="4.5" fill="none"/>' +
      cabeca(170, 88, 10, '#7A4A30', '#1A0F0A') +
      '<path d="M158 82 Q152 60 160 56 Q164 70 164 80 M166 78 Q164 54 172 50 Q174 66 170 78 M176 80 Q180 58 188 60 Q184 72 178 82" fill="#F7C42F" stroke="#B8860E" stroke-width="1.4"/>' +
      '<path d="M158 82 Q170 76 182 82" stroke="#E8463C" stroke-width="4" fill="none"/></g>'
    );
  })();

  // =================== NORDESTE ===================

  // Fundo: sol forte, mar com praia e dunas de um lado, caatinga do outro
  (function () {
    var arbustos = '';
    for (var i = 0; i < 9; i++) {
      var x = 700 + i * 58, y = 300 + (i % 3) * 3;
      arbustos += '<path d="M' + x + ' ' + y + ' q6 -22 18 -16 q8 -12 16 2 q10 -2 8 14 Z" fill="#B8A86A" opacity=".8"/>';
    }
    var brilhos = '';
    for (i = 0; i < 8; i++) brilhos += '<path d="M' + (40 + i * 60) + ' ' + (300 + (i % 3) * 8) + ' h30" stroke="#DFFBFF" stroke-width="3" opacity=".7"/>';
    A['fundo_nordeste'] = fundo(
      lg('fundo_nordeste-ceu', '#3FA8F0', '#FFF1CC', 0.5, 0, 0.5, 1) +
      lg('fundo_nordeste-mar', '#3CC4DC', '#1A8EB8', 0.5, 0, 0.5, 1) +
      lg('fundo_nordeste-areia', '#FBE6B4', '#EDC98A', 0.5, 0, 0.5, 1) +
      lg('fundo_nordeste-caat', '#E8C27A', '#C99A4E', 0.5, 0, 0.5, 1) +
      '<radialGradient id="fundo_nordeste-sol" cx=".82" cy=".14" r=".4"><stop offset="0" stop-color="#FFF8C8"/><stop offset="1" stop-color="#FFF8C8" stop-opacity="0"/></radialGradient>',
      '<rect width="1200" height="340" fill="url(#fundo_nordeste-ceu)"/>' +
      '<rect width="1200" height="340" fill="url(#fundo_nordeste-sol)"/>' +
      '<circle cx="980" cy="90" r="58" fill="#FFE066"/><circle cx="980" cy="90" r="44" fill="#FFF2A0"/>' +
      nuvem(200, 80, 1.1) + nuvem(560, 120, 0.8, 0.9) +
      // mar à esquerda
      '<path d="M0 290 H560 Q520 330 420 360 Q240 400 0 420 Z" fill="url(#fundo_nordeste-mar)"/>' + brilhos +
      '<path d="M0 420 Q240 400 420 360 Q520 330 560 290 L590 290 Q560 340 440 380 Q260 430 0 450 Z" fill="#FFFFFF" opacity=".8"/>' +
      // caatinga ao longe (serra baixa)
      '<path d="M560 296 Q680 250 800 280 Q900 240 1010 276 Q1100 256 1200 270 V310 H560 Z" fill="#D8B882"/>' + arbustos +
      // areia e chão seco
      '<path d="M0 450 Q260 430 440 380 Q560 340 590 296 L1200 300 V640 H0 Z" fill="url(#fundo_nordeste-caat)"/>' +
      '<path d="M0 450 Q260 430 440 380 Q560 340 590 296 Q700 300 720 330 Q640 420 420 500 Q220 580 0 600 Z" fill="url(#fundo_nordeste-areia)"/>' +
      // dunas
      '<path d="M380 400 Q470 330 590 320 Q660 330 700 360 Q560 360 380 400 Z" fill="#FFF3D2"/>' +
      '<path d="M120 470 Q260 400 380 410 Q300 440 120 470 Z" fill="#FFF3D2" opacity=".9"/>' +
      '<path d="M820 420 q20 -6 40 0 M960 500 q24 -6 48 0 M760 560 q20 -6 40 0" stroke="#B88A40" stroke-width="3" fill="none" opacity=".5"/>'
    );
  })();

  // Tatu-bola — tatu-de-três-faixas (pode virar bolinha)
  A['tatubola'] = svg(
    rg('tatubola-c', '#E8C890', '#9A7040', 0.6, 0.25),
    sombra(100, 186, 70, 7) +
    // patinhas
    '<path d="M60 160 v22 M78 166 v18 M124 166 v18 M142 160 v22" stroke="#8A6A44" stroke-width="10"/>' +
    '<path d="M54 184 h12 M72 186 h12 M118 186 h12 M136 184 h12" stroke="#5E4426" stroke-width="3"/>' +
    // casco
    '<path d="M36 156 Q36 74 104 74 Q166 76 166 156 Z" fill="url(#tatubola-c)" stroke="#6E4E26" stroke-width="2.6"/>' +
    '<path d="M84 78 Q76 116 80 156 M104 74 Q102 116 104 156 M124 78 Q130 116 128 156" stroke="#6E4E26" stroke-width="3" fill="none"/>' +
    // escamas (pontinhos de textura)
    '<path d="M50 120 l6 -4 l6 4 M54 140 l6 -4 l6 4 M144 120 l6 -4 l6 4 M140 140 l6 -4 l6 4 M88 100 l6 -4 l6 4 M108 120 l6 -4 l6 4 M88 136 l6 -4 l6 4 M108 98 l6 -4 l6 4" stroke="#8A6A3A" stroke-width="1.6" fill="none" opacity=".7"/>' +
    '<path d="M130 90 Q150 100 156 124" stroke="#FFF0CC" stroke-width="5" fill="none" opacity=".55"/>' +
    // rabinho curto
    '<path d="M38 150 Q26 152 22 142" stroke="#9A7040" stroke-width="7" fill="none"/>' +
    // cabeça com escudo
    '<path d="M158 118 Q184 114 192 146 Q184 160 168 158 Q152 150 158 118 Z" fill="#D8B478" stroke="#6E4E26" stroke-width="2.4"/>' +
    '<path d="M160 120 Q172 110 182 124 Q172 128 160 120 Z" fill="#B8925A" stroke="#6E4E26" stroke-width="1.8"/>' +
    '<path d="M156 114 l-4 -12 l10 8 M168 112 l2 -12 l6 12" fill="#D8B478" stroke="#6E4E26" stroke-width="2"/>' +
    olho(174, 134, 4) + '<circle cx="190" cy="148" r="3" fill="#5E4426"/>' +
    '<circle cx="178" cy="146" r="4" fill="#F2A0A0" opacity=".5"/>'
  );

  // Carcará pousado num mourão
  A['carcara'] = svg(
    lg('carcara-c', '#9A7650', '#4E3420') + rg('carcara-p', '#FFF6E0', '#E8D4AE'),
    sombra(100, 190, 34, 6) +
    '<path d="M86 160 L84 190 H116 L114 160 Z" fill="#A86A33" stroke="#6B3E1E" stroke-width="2.2"/>' +
    '<ellipse cx="100" cy="160" rx="16" ry="4" fill="#C98A4B" stroke="#6B3E1E" stroke-width="2"/>' +
    // cauda
    '<path d="M86 140 Q70 170 76 180 Q90 182 100 150 Z" fill="#E8D8B8" stroke="#6E5A40" stroke-width="2"/>' +
    '<path d="M78 166 h16 M80 174 h14" stroke="#4E3420" stroke-width="2.4"/>' +
    // corpo
    '<path d="M70 84 Q58 120 78 152 Q102 166 118 148 Q132 116 116 84 Q94 70 70 84 Z" fill="url(#carcara-c)" stroke="#3A2414" stroke-width="2.4"/>' +
    // peito claro barrado
    '<path d="M92 82 Q118 84 118 110 Q112 120 98 116 Q86 100 92 82 Z" fill="url(#carcara-p)" stroke="#B8A080" stroke-width="1.4"/>' +
    '<path d="M98 96 h12 M98 104 h14 M100 110 h10" stroke="#8A6A44" stroke-width="1.6"/>' +
    // asa
    '<path d="M72 92 Q60 124 80 150 Q92 130 92 100 Z" fill="#5E4026" stroke="#3A2414" stroke-width="2"/>' +
    '<path d="M74 120 l10 0 M76 132 l10 0" stroke="#E8D4AE" stroke-width="2"/>' +
    // patas amarelas
    '<path d="M94 152 v10 M108 150 v12" stroke="#F2C230" stroke-width="5"/>' +
    // cabeça: boné escuro, face clara e pele alaranjada
    '<circle cx="104" cy="60" r="24" fill="url(#carcara-p)" stroke="#8A7050" stroke-width="2.2"/>' +
    '<path d="M80 58 Q78 32 104 34 Q128 34 128 52 Q118 46 104 48 Q90 50 80 58 Z" fill="#2E2018"/>' +
    '<path d="M86 40 Q80 26 92 30" stroke="#2E2018" stroke-width="5" fill="none"/>' +
    '<path d="M112 58 Q126 56 128 66 Q122 72 112 68 Z" fill="#F08A3A" stroke="#B85A1A" stroke-width="1.6"/>' +
    '<path d="M124 60 Q140 62 138 76 Q132 72 126 72 Z" fill="#8FA8C8" stroke="#4E6688" stroke-width="2"/>' +
    olho(110, 58, 4.5, '#3A2414')
  );

  // Asa-branca (pombão) com mancha branca na asa
  A['asabranca'] = svg(
    rg('asabranca-c', '#B8A8A8', '#6E5E62', 0.6, 0.3) + lg('asabranca-a', '#8E7E80', '#4E4246'),
    sombra(100, 188, 46, 6) +
    '<path d="M30 140 Q10 150 6 170 Q26 170 46 152 Z" fill="#5E5256" stroke="#3A3034" stroke-width="2"/>' +
    '<path d="M40 148 Q50 110 96 104 Q140 98 150 126 Q150 160 110 168 Q60 172 40 148 Z" fill="url(#asabranca-c)" stroke="#4E4246" stroke-width="2.6"/>' +
    '<path d="M108 112 Q136 112 144 130" stroke="#E8DCDC" stroke-width="4" fill="none" opacity=".6"/>' +
    // asa com faixa branca
    '<path d="M46 132 Q76 104 116 120 Q100 150 56 150 Z" fill="url(#asabranca-a)" stroke="#3A3034" stroke-width="2.2"/>' +
    '<path d="M70 124 Q90 116 108 122 Q96 132 72 134 Z" fill="#FFFFFF" stroke="#C8C0C0" stroke-width="1.4"/>' +
    '<path d="M54 144 Q78 146 96 140" stroke="#3A3034" stroke-width="1.6" fill="none"/>' +
    // pescoço e cabeça
    '<path d="M126 112 Q130 80 148 72 Q168 70 170 92 Q166 112 150 124 Z" fill="#9C8486" stroke="#4E4246" stroke-width="2.4"/>' +
    '<path d="M134 104 Q142 96 152 100" stroke="#C8A0B0" stroke-width="4" fill="none" opacity=".6"/>' +
    '<path d="M168 84 L184 88 L168 92 Z" fill="#2E2628" stroke="#1E1618" stroke-width="1.6"/>' +
    '<circle cx="156" cy="84" r="6.5" fill="#E8463C"/>' + olho(156, 84, 4, '#1E1618') +
    '<path d="M96 166 v16 M112 164 v18" stroke="#E87A8A" stroke-width="4"/>' +
    '<path d="M90 184 h12 M106 184 h12" stroke="#C85A6A" stroke-width="3"/>'
  );

  // Tartaruga-marinha
  A['tartaruga'] = svg(
    rg('tartaruga-c', '#A8C870', '#4E7A30', 0.6, 0.3) + lg('tartaruga-p', '#C8D89A', '#7E9A5A'),
    sombra(100, 184, 78, 9) +
    // nadadeiras
    '<path d="M60 112 Q20 90 8 110 Q30 132 64 132 Z" fill="url(#tartaruga-p)" stroke="#4E6A30" stroke-width="2.2"/>' +
    '<path d="M140 112 Q180 90 192 110 Q170 132 136 132 Z" fill="url(#tartaruga-p)" stroke="#4E6A30" stroke-width="2.2"/>' +
    '<path d="M66 160 Q40 176 34 166 Q44 150 68 148 Z M134 160 Q160 176 166 166 Q156 150 132 148 Z" fill="url(#tartaruga-p)" stroke="#4E6A30" stroke-width="2"/>' +
    // cabeça
    '<ellipse cx="100" cy="66" rx="20" ry="22" fill="url(#tartaruga-p)" stroke="#4E6A30" stroke-width="2.4"/>' +
    olho(90, 62, 4.5) + olho(110, 62, 4.5) +
    '<path d="M92 76 Q100 82 108 76" stroke="#3E5A20" stroke-width="2" fill="none"/>' +
    '<circle cx="84" cy="72" r="4" fill="#F2A0A0" opacity=".5"/><circle cx="116" cy="72" r="4" fill="#F2A0A0" opacity=".5"/>' +
    // casco visto de cima
    '<ellipse cx="100" cy="132" rx="52" ry="48" fill="url(#tartaruga-c)" stroke="#3E5A20" stroke-width="2.8"/>' +
    '<path d="M100 98 L118 112 L112 134 L88 134 L82 112 Z" fill="#8AAE58" stroke="#3E5A20" stroke-width="2"/>' +
    '<path d="M82 112 L56 110 M118 112 L144 110 M88 134 L66 158 M112 134 L134 158 M100 98 L100 86 M100 150 L100 178 M88 134 Q100 150 112 134" stroke="#3E5A20" stroke-width="2" fill="none"/>' +
    '<path d="M120 94 Q142 104 146 124" stroke="#D8EAA8" stroke-width="4" fill="none" opacity=".6"/>'
  );

  // Mandacaru com flor branca
  (function () {
    function braco(d, w) {
      return '<path d="' + d + '" stroke="#3E7E3A" stroke-width="' + (w + 5) + '" fill="none"/>' +
        '<path d="' + d + '" stroke="url(#mandacaru-c)" stroke-width="' + w + '" fill="none"/>' +
        '<path d="' + d + '" stroke="#2E6E2A" stroke-width="1.6" fill="none" opacity=".6" transform="translate(-' + (w / 4) + ' 0)"/>' +
        '<path d="' + d + '" stroke="#B8E88A" stroke-width="2" fill="none" opacity=".7" transform="translate(' + (w / 4) + ' 0)"/>';
    }
    A['mandacaru'] = svg(
      lg('mandacaru-c', '#8ED46A', '#4E9E3A', 1, 0, 0, 0),
      sombra(100, 188, 54, 7) +
      '<path d="M70 188 Q80 176 92 186 M108 186 Q122 174 132 188" fill="#C99A4E" stroke="#9C7233" stroke-width="2"/>' +
      braco('M100 186 V30', 30) +
      braco('M90 130 H60 Q52 130 52 120 V66', 20) +
      braco('M110 110 H140 Q150 110 150 100 V54', 20) +
      '<path d="M94 50 l-6 -2 M106 70 l6 -2 M94 90 l-6 -2 M106 120 l6 -2 M94 150 l-6 -2 M52 90 l-6 -1 M150 76 l6 -1" stroke="#F2EED8" stroke-width="1.6"/>' +
      // flor
      '<g transform="translate(150 50)"><path d="M0 0 Q-14 -8 -12 -18 Q-2 -16 0 -6 Q2 -16 12 -18 Q14 -8 0 0 Z" fill="#FFFFFF" stroke="#C8C8B8" stroke-width="1.6"/>' +
      '<path d="M0 -4 Q-6 -22 0 -26 Q6 -22 0 -4" fill="#FFFFFF" stroke="#C8C8B8" stroke-width="1.6"/><circle cx="0" cy="-8" r="3" fill="#F7C42F"/></g>' +
      '<path d="M100 32 q-6 -8 0 -12 q6 4 0 12" fill="#EE4F7B"/>'
    );
  })();

  // Cajueiro com cajus vermelhos e amarelos
  (function () {
    function caju(x, y, cor) {
      return '<path d="M' + x + ' ' + (y - 4) + ' v-6" stroke="#6E4A28" stroke-width="2"/>' +
        '<path d="M' + (x - 8) + ' ' + y + ' Q' + x + ' ' + (y - 6) + ' ' + (x + 8) + ' ' + y + ' Q' + (x + 9) + ' ' + (y + 16) + ' ' + x + ' ' + (y + 18) + ' Q' + (x - 9) + ' ' + (y + 16) + ' ' + (x - 8) + ' ' + y + ' Z" fill="' + cor + '" stroke="' + escurece(cor) + '" stroke-width="1.6"/>' +
        '<path d="M' + (x - 4) + ' ' + (y + 17) + ' Q' + (x - 6) + ' ' + (y + 26) + ' ' + (x + 2) + ' ' + (y + 26) + ' Q' + (x + 4) + ' ' + (y + 22) + ' ' + (x + 1) + ' ' + (y + 18) + ' Z" fill="#9A8A7A" stroke="#5E5040" stroke-width="1.4"/>' +
        '<circle cx="' + (x + 3) + '" cy="' + (y + 3) + '" r="2" fill="#fff" opacity=".6"/>';
    }
    A['cajueiro'] = svg(
      lg('cajueiro-t', '#A87A50', '#5E3E22') + rg('cajueiro-c', '#8ED45A', '#3E8A34', 0.65, 0.25),
      sombra(100, 190, 70, 8) +
      '<path d="M84 190 Q90 160 76 138 Q70 124 60 118 L70 112 Q84 124 92 134 Q100 120 118 110 L124 118 Q106 132 108 160 Q110 176 120 190 Z" fill="url(#cajueiro-t)" stroke="#4A2C14" stroke-width="2.4"/>' +
      '<path d="M8 96 Q4 60 40 58 Q50 30 90 34 Q118 22 140 40 Q182 38 190 74 Q198 106 166 116 Q140 128 110 118 Q80 130 52 120 Q14 124 8 96 Z" fill="url(#cajueiro-c)" stroke="#2E6E28" stroke-width="2.6"/>' +
      '<path d="M130 46 Q162 46 176 68 M50 66 Q70 52 92 56" stroke="#C8EE96" stroke-width="4" fill="none" opacity=".6"/>' +
      caju(40, 96, '#E8463C') + caju(76, 104, '#F7C42F') + caju(112, 98, '#E8463C') + caju(150, 100, '#F7A823') + caju(130, 70, '#E8463C') + caju(64, 72, '#F7A823') +
      caju(150, 172, '#E8463C')
    );
  })();

  // Coqueiro com cocos
  (function () {
    var f = '';
    [[-160, 1], [-120, 1.1], [-70, 1.05], [-30, 1], [10, 0.95], [170, 0.95], [-95, 0.9]].forEach(function (a) {
      var r = a[0] * Math.PI / 180, L = 74 * a[1];
      var ex = 112 + Math.cos(r) * L, ey = 46 + Math.sin(r) * L * 0.5 + 34;
      var mx = 112 + Math.cos(r) * L * 0.5, my = 46 + Math.sin(r) * L * 0.5 - 14;
      f += '<path d="M112 46 Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1) + '" stroke="#3E8E3A" stroke-width="12" fill="none"/>' +
        '<path d="M112 46 Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1) + '" stroke="#8ED45A" stroke-width="7" fill="none" stroke-dasharray="6 3"/>';
    });
    A['coqueiro'] = svg(
      lg('coqueiro-t', '#C8A070', '#7E5A34') + rg('coqueiro-k', '#8E6A40', '#4A2E14'),
      sombra(92, 190, 44, 6) +
      '<path d="M76 190 Q78 120 106 50 L118 52 Q94 120 98 190 Z" fill="url(#coqueiro-t)" stroke="#5E3E1E" stroke-width="2.4"/>' +
      '<path d="M80 172 h18 M82 150 h18 M86 128 h17 M92 106 h16 M98 86 h15 M104 68 h14" stroke="#7E5A34" stroke-width="2"/>' + f +
      '<circle cx="104" cy="58" r="9" fill="url(#coqueiro-k)" stroke="#3A2210" stroke-width="1.8"/>' +
      '<circle cx="120" cy="58" r="9" fill="url(#coqueiro-k)" stroke="#3A2210" stroke-width="1.8"/>' +
      '<circle cx="112" cy="66" r="9" fill="#6E9E3A" stroke="#3E6E20" stroke-width="1.8"/>'
    );
  })();

  // Jangada com vela triangular
  A['jangada'] = svg(
    lg('jangada-v', '#FFFFFF', '#E2E6EE', 1, 0, 0, 1) + lg('jangada-m', '#D9A46A', '#8A5A2B', 0.5, 0, 0.5, 1) + lg('jangada-a', '#5FD3E0', '#2BA7B8', 0.5, 0, 0.5, 1),
    '<ellipse cx="100" cy="176" rx="96" ry="16" fill="url(#jangada-a)"/>' +
    // mastro
    '<path d="M96 160 L100 14" stroke="#7A4A1E" stroke-width="5"/>' +
    // vela triangular grande
    '<path d="M102 16 Q150 70 172 150 L104 150 Z" fill="url(#jangada-v)" stroke="#8E95A3" stroke-width="2.4"/>' +
    '<path d="M104 104 Q140 104 160 114 L166 130 Q130 122 104 124 Z" fill="#E8463C"/>' +
    '<path d="M104 128 Q140 126 168 136 L170 144 Q134 138 104 140 Z" fill="#2E8BD8"/>' +
    '<path d="M110 30 Q140 64 156 110" stroke="#fff" stroke-width="3" fill="none"/>' +
    '<path d="M98 150 L40 140 L96 44" stroke="#8A7B66" stroke-width="1.4" fill="none"/>' +
    // toras do casco
    '<path d="M22 154 H178 Q180 166 170 170 H30 Q20 166 22 154 Z" fill="url(#jangada-m)" stroke="#5E3814" stroke-width="2.4"/>' +
    '<path d="M24 160 H176 M28 166 H172" stroke="#6B3E1E" stroke-width="1.6"/>' +
    '<path d="M58 150 L66 154 M140 150 L148 154" stroke="#5E3814" stroke-width="3"/>' +
    '<rect x="44" y="140" width="26" height="14" rx="2" fill="#C98A4B" stroke="#6B3E1E" stroke-width="2"/>' +
    '<path d="M16 184 q10 -6 20 0 M150 186 q10 -6 20 0 M80 190 q10 -6 20 0" stroke="#DFFBFF" stroke-width="2.4" fill="none"/>'
  );

  // Cordel — folhetos pendurados num barbante (capas de xilogravura, sem letras)
  (function () {
    function folheto(x, y, g, cor, desenho) {
      return '<g transform="rotate(' + g + ' ' + x + ' ' + y + ')">' +
        '<rect x="' + (x - 22) + '" y="' + (y + 2) + '" width="44" height="62" rx="2" fill="' + cor + '" stroke="' + escurece(cor, 0.75) + '" stroke-width="2"/>' +
        '<rect x="' + (x - 17) + '" y="' + (y + 8) + '" width="34" height="40" fill="#F8F2E2" stroke="#2B1A12" stroke-width="1.4"/>' +
        '<g transform="translate(' + x + ' ' + (y + 28) + ')" fill="#2B1A12" stroke="#2B1A12">' + desenho + '</g>' +
        '<path d="M' + (x - 14) + ' ' + (y + 54) + ' h28 M' + (x - 10) + ' ' + (y + 59) + ' h20" stroke="#2B1A12" stroke-width="1.6" opacity=".6"/>' +
        '<path d="M' + (x - 4) + ' ' + (y - 6) + ' h8 v12 h-8 Z" fill="#C98A4B" stroke="#7A4A1E" stroke-width="1.4"/></g>';
    }
    A['cordel'] = svg('',
      '<path d="M10 40 L190 40" stroke="#8A6A44" stroke-width="2"/>' +
      '<path d="M10 30 V190 M190 30 V190" stroke="#8A5A2B" stroke-width="5"/>' + sombra(10, 190, 10, 3) + sombra(190, 190, 10, 3) +
      // vaqueiro a cavalo (silhueta)
      folheto(46, 42, -4, '#F7E1A8', '<path d="M-12 8 Q-10 0 0 0 Q8 0 10 -4 L14 -2 L10 4 Q10 8 8 12 M-8 8 v8 M6 12 v6" stroke-width="2.4" fill="none"/><circle cx="-2" cy="-8" r="3.5" stroke="none"/><path d="M-8 -11 h12" stroke-width="2"/>') +
      // sol e casinha
      folheto(100, 42, 3, '#F5C6CF', '<circle cx="8" cy="-10" r="5" stroke="none"/><path d="M-12 14 V2 L-4 -6 L4 2 V14 Z" fill="none" stroke-width="2"/><path d="M-6 14 v-6 h4 v6" fill="none" stroke-width="1.6"/><path d="M-16 14 H16" stroke-width="2"/>') +
      // pássaro
      folheto(154, 42, -3, '#C8E0F2', '<path d="M-12 4 Q-2 -12 10 -4 L16 -6 L12 0 Q4 10 -12 4 Z" stroke="none"/><path d="M-4 -2 Q-10 -14 2 -12 Z" fill="#F8F2E2" stroke-width="1.4"/><path d="M-2 8 v6 M4 6 v8" stroke-width="1.6"/>')
    );
  })();

  // Cidade do Nordeste — casario colonial colorido e prédios modernos
  (function () {
    var cores = ['#F2B84A', '#4FB0E0', '#EE6F8A', '#7FCB5A', '#B98AE0', '#F28A4A'];
    var casas = '', x = 8;
    cores.forEach(function (c, i) {
      var w = 30, h = 54 + (i % 2) * 10, y = 186 - h;
      casas += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '" stroke="' + escurece(c) + '" stroke-width="2"/>' +
        '<path d="M' + (x - 2) + ' ' + (y + 2) + ' H' + (x + w + 2) + ' V' + (y - 4) + ' H' + (x - 2) + ' Z" fill="#FFFFFF" stroke="' + escurece(c) + '" stroke-width="1.6"/>' +
        '<path d="M' + (x + 4) + ' ' + (y + 12) + ' h8 v12 h-8 Z M' + (x + 18) + ' ' + (y + 12) + ' h8 v12 h-8 Z" fill="#3E6A8A" stroke="#FFFFFF" stroke-width="1.6"/>' +
        '<path d="M' + (x + 9) + ' 186 V' + (y + h - 22) + ' Q' + (x + 15) + ' ' + (y + h - 28) + ' ' + (x + 21) + ' ' + (y + h - 22) + ' V186" fill="#7A4A1E" stroke="#FFFFFF" stroke-width="1.6"/>';
      x += w + 1;
    });
    A['cidade_ne'] = svg('',
      sombra(100, 188, 96, 6) +
      // prédios modernos ao fundo
      '<rect x="40" y="22" width="34" height="110" rx="2" fill="#CFE0EE" stroke="#7E98B0" stroke-width="2"/>' +
      '<rect x="120" y="12" width="40" height="120" rx="2" fill="#E2E8F0" stroke="#8E9EB0" stroke-width="2"/>' +
      '<path d="M46 30 V128 M54 30 V128 M62 30 V128 M68 30 V128" stroke="#7FA8D0" stroke-width="3" opacity=".7"/>' +
      '<path d="M126 22 H154 M126 34 H154 M126 46 H154 M126 58 H154 M126 70 H154 M126 82 H154 M126 94 H154 M126 106 H154 M126 118 H154" stroke="#7FA8D0" stroke-width="5" opacity=".7"/>' +
      // igrejinha
      '<path d="M84 76 V120 H112 V76 L98 60 Z" fill="#FFF6E0" stroke="#B8A080" stroke-width="2"/>' +
      '<path d="M98 50 v12 M93 55 h10" stroke="#B8A080" stroke-width="2"/><circle cx="98" cy="86" r="5" fill="#F2B84A"/>' +
      casas
    );
  })();

  // Baião de dois — arroz com feijão-verde, queijo coalho e coentro
  (function () {
    var graos = '';
    for (var i = 0; i < 34; i++) {
      var x = 50 + (i * 37) % 100, y = 108 + (i * 23) % 34;
      graos += i % 3 ? '<ellipse cx="' + x + '" cy="' + y + '" rx="3" ry="1.6" fill="#FFFFFF" transform="rotate(' + (i * 40) + ' ' + x + ' ' + y + ')"/>' :
        '<ellipse cx="' + x + '" cy="' + y + '" rx="3.4" ry="2.4" fill="#7A9A3A" stroke="#4E6A20" stroke-width=".8"/>';
    }
    var queijo = '';
    [[70, 112], [112, 106], [132, 124], [88, 130]].forEach(function (q) {
      queijo += '<path d="M' + q[0] + ' ' + q[1] + ' l12 -4 l10 4 v10 l-10 4 l-12 -4 Z" fill="#F7D98A" stroke="#C49A40" stroke-width="1.6"/>' +
        '<path d="M' + q[0] + ' ' + q[1] + ' l12 -4 l10 4 l-10 4 Z" fill="#E8A840" opacity=".7"/>';
    });
    var coentro = '';
    [[60, 100], [100, 98], [124, 110], [146, 104]].forEach(function (c) {
      coentro += '<path d="M' + c[0] + ' ' + c[1] + ' q-6 -6 -2 -10 q4 2 2 10 q6 -6 10 -2 q-2 4 -10 2 Z" fill="#3FA535" stroke="#25701F" stroke-width="1"/>';
    });
    A['baiao'] = svg(
      rg('baiao-p', '#FFFFFF', '#D8DEE8', 0.6, 0.3) + rg('baiao-a', '#E8D8B0', '#C4A870', 0.6, 0.3),
      sombra(100, 182, 84, 9) +
      '<ellipse cx="100" cy="134" rx="90" ry="40" fill="url(#baiao-p)" stroke="#8E95A3" stroke-width="2.4"/>' +
      '<ellipse cx="100" cy="128" rx="70" ry="28" fill="none" stroke="#C8D0DA" stroke-width="2"/>' +
      '<path d="M38 128 Q44 96 100 92 Q156 96 162 128 Q140 150 100 150 Q60 150 38 128 Z" fill="url(#baiao-a)" stroke="#9A7E48" stroke-width="2"/>' +
      graos + queijo + coentro
    );
  })();

  // Arroz branco na tigela
  (function () {
    var g = '';
    for (var i = 0; i < 26; i++) {
      var x = 50 + (i * 41) % 100, y = 78 + (i * 17) % 26;
      g += '<ellipse cx="' + x + '" cy="' + y + '" rx="4" ry="2" fill="#FFFFFF" stroke="#D8DCE4" stroke-width=".8" transform="rotate(' + (i * 33) + ' ' + x + ' ' + y + ')"/>';
    }
    A['ing_arroz'] = svg(
      lg('ing_arroz-t', '#F28A4A', '#C0501E') + rg('ing_arroz-r', '#FFFFFF', '#E6E8EE', 0.6, 0.3),
      sombra(100, 186, 66, 7) +
      '<ellipse cx="100" cy="104" rx="72" ry="12" fill="#8A3A14"/>' +
      '<path d="M34 106 Q44 70 100 62 Q156 70 166 106 Z" fill="url(#ing_arroz-r)" stroke="#B8C0CC" stroke-width="2"/>' + g +
      '<path d="M28 104 Q30 174 100 178 Q170 174 172 104 Q100 124 28 104 Z" fill="url(#ing_arroz-t)" stroke="#8A3A14" stroke-width="2.6"/>' +
      '<path d="M44 136 Q100 154 156 136" stroke="#FFF2DC" stroke-width="4" fill="none" stroke-dasharray="2 10"/>' +
      '<path d="M142 120 Q154 138 144 158" stroke="#FFC8A0" stroke-width="4" fill="none" opacity=".7"/>'
    );
  })();

  // Feijão-verde — vagens frescas (uma aberta mostrando os grãos)
  (function () {
    function vagem(x, y, g, aberta) {
      var s = '<g transform="translate(' + x + ' ' + y + ') rotate(' + g + ')">' +
        '<path d="M-56 0 Q-40 -16 0 -14 Q40 -16 58 -4 Q40 12 0 12 Q-40 12 -56 0 Z" fill="url(#ing_feijaoverde-v)" stroke="#3E7E2A" stroke-width="2.2"/>' +
        '<path d="M58 -4 q8 -2 12 -10" stroke="#3E7E2A" stroke-width="2.4" fill="none"/>';
      if (aberta) s += '<path d="M-44 0 Q0 -10 46 -2 Q0 6 -44 0 Z" fill="#E8F2C8"/>' +
        [-30, -12, 6, 24, 40].map(function (bx) { return '<ellipse cx="' + bx + '" cy="-1" rx="7" ry="5" fill="#9CC85A" stroke="#5E8A2A" stroke-width="1.2"/>'; }).join('');
      else s += '<path d="M-40 -6 Q0 -12 40 -6" stroke="#C8EE96" stroke-width="3" fill="none" opacity=".7"/>';
      return s + '</g>';
    }
    A['ing_feijaoverde'] = svg(lg('ing_feijaoverde-v', '#9ED46A', '#4E9E3A', 0.5, 0, 0.5, 1),
      sombra(100, 184, 76, 7) + vagem(96, 80, -14, false) + vagem(104, 124, 8, false) + vagem(100, 164, -4, true));
  })();

  // Queijo coalho assado no espeto
  A['ing_queijocoalho'] = svg(
    lg('ing_queijocoalho-q', '#FFF0C0', '#E8C070'),
    sombra(100, 188, 40, 6) +
    '<path d="M100 10 L100 190" stroke="#C98A4B" stroke-width="6"/>' +
    '<path d="M100 150 L100 190" stroke="#8A5A2B" stroke-width="6"/>' +
    '<rect x="72" y="26" width="56" height="118" rx="8" fill="url(#ing_queijocoalho-q)" stroke="#B8862A" stroke-width="2.6"/>' +
    '<path d="M74 52 L126 40 M74 76 L126 64 M74 100 L126 88 M74 124 L126 112" stroke="#A8641E" stroke-width="5" opacity=".85"/>' +
    '<path d="M76 36 Q88 30 120 32 Q100 38 76 44 Z" fill="#F2B040" opacity=".6"/>' +
    '<path d="M118 36 V136" stroke="#FFFBEA" stroke-width="4" opacity=".6"/>'
  );

  // Coentro — maço de folhas recortadas
  (function () {
    var f = '';
    [[60, 60, -30], [96, 34, -5], [134, 52, 25], [76, 92, -20], [120, 84, 18], [100, 66, 0]].forEach(function (l) {
      f += '<path d="M100 150 Q' + ((100 + l[0]) / 2) + ' ' + ((150 + l[1]) / 2) + ' ' + l[0] + ' ' + (l[1] + 10) + '" stroke="#5E9E3A" stroke-width="2.6" fill="none"/>' +
        '<g transform="translate(' + l[0] + ' ' + l[1] + ') rotate(' + l[2] + ')">' +
        '<path d="M0 12 Q-20 8 -18 -6 Q-12 -4 -10 -10 Q-4 -6 0 -16 Q4 -6 10 -10 Q12 -4 18 -6 Q20 8 0 12 Z" fill="#4FB043" stroke="#2E6E28" stroke-width="1.6"/>' +
        '<path d="M0 10 V-8 M0 4 L-10 -4 M0 4 L10 -4" stroke="#2E6E28" stroke-width="1.2" opacity=".7"/></g>';
    });
    A['ing_coentro'] = svg('', sombra(100, 188, 32, 5) +
      '<path d="M94 150 L90 186 M100 150 L100 188 M106 150 L110 186" stroke="#5E9E3A" stroke-width="4"/>' + f +
      '<path d="M88 150 Q100 160 112 150 L114 162 Q100 170 86 162 Z" fill="#EE4F7B" stroke="#A82A55" stroke-width="2"/>');
  })();

  // Sanfona (acordeão)
  (function () {
    var fole = '';
    for (var i = 0; i < 7; i++) {
      var x = 70 + i * 9;
      fole += '<path d="M' + x + ' 54 L' + (x + 4.5) + ' 50 L' + (x + 9) + ' 54 V150 L' + (x + 4.5) + ' 154 L' + x + ' 150 Z" fill="' + (i % 2 ? '#C83A3A' : '#E8584A') + '" stroke="#7A1E1E" stroke-width="1.4"/>' +
        '<path d="M' + (x + 4.5) + ' 50 V154" stroke="#F7C42F" stroke-width="1.2"/>';
    }
    var teclas = '';
    for (i = 0; i < 9; i++) teclas += '<rect x="138" y="' + (58 + i * 10) + '" width="22" height="8" rx="1.5" fill="#FFFFFF" stroke="#8E95A3" stroke-width="1"/>' + (i % 3 !== 2 ? '<rect x="138" y="' + (63 + i * 10) + '" width="12" height="5" rx="1" fill="#1E2030"/>' : '');
    var botoes = '';
    for (i = 0; i < 12; i++) botoes += '<circle cx="' + (40 + (i % 3) * 8) + '" cy="' + (66 + Math.floor(i / 3) * 18 + (i % 3) * 4) + '" r="3" fill="#FFF6E0" stroke="#8A6A3A" stroke-width="1"/>';
    A['sanfona'] = svg(
      lg('sanfona-c', '#3A4A8A', '#1B2A5E'),
      sombra(100, 184, 76, 7) + fole +
      '<rect x="30" y="46" width="42" height="114" rx="8" fill="url(#sanfona-c)" stroke="#0E1638" stroke-width="2.4"/>' + botoes +
      '<path d="M38 140 h26 M38 148 h26" stroke="#F7C42F" stroke-width="2"/>' +
      '<rect x="132" y="46" width="40" height="114" rx="8" fill="url(#sanfona-c)" stroke="#0E1638" stroke-width="2.4"/>' + teclas +
      '<path d="M164 50 V156" stroke="#7F9AE0" stroke-width="3" opacity=".6"/>' +
      '<path d="M48 46 Q50 30 64 32 M150 46 Q152 30 140 30" stroke="#6B3E1E" stroke-width="5" fill="none"/>'
    );
  })();

  // Zabumba com baqueta
  A['zabumba'] = svg(
    lg('zabumba-c', '#F7A823', '#C0701A', 0.5, 0, 0.5, 1) + rg('zabumba-p', '#FFFDF2', '#E2D4B0', 0.4, 0.3),
    sombra(100, 188, 70, 8) +
    // corpo cilíndrico (visto de lado e um pouco de frente)
    '<path d="M44 70 V150 Q44 178 100 180 Q156 178 156 150 V70 Z" fill="url(#zabumba-c)" stroke="#8A4A10" stroke-width="2.6"/>' +
    '<path d="M44 76 L66 176 L88 78 L110 178 L132 78 L152 168" stroke="#FFF2DC" stroke-width="2.4" fill="none"/>' +
    '<path d="M44 150 Q44 178 100 180 Q156 178 156 150" stroke="#C83A3A" stroke-width="8" fill="none"/>' +
    '<path d="M136 86 Q148 110 146 150" stroke="#FFD890" stroke-width="4" fill="none" opacity=".6"/>' +
    // pele de cima
    '<ellipse cx="100" cy="70" rx="56" ry="20" fill="#C83A3A" stroke="#7A1E1E" stroke-width="2.4"/>' +
    '<ellipse cx="100" cy="68" rx="50" ry="16" fill="url(#zabumba-p)" stroke="#B8A880" stroke-width="1.6"/>' +
    // baqueta
    '<path d="M150 20 L112 60" stroke="#A86A33" stroke-width="5"/>' +
    '<circle cx="110" cy="62" r="9" fill="#FFF6E0" stroke="#8A6A3A" stroke-width="2"/>' +
    '<path d="M60 78 Q40 90 34 120" stroke="#6B3E1E" stroke-width="3" fill="none"/>'
  );

  // Triângulo com batedor
  A['triangulo'] = svg(
    lg('triangulo-m', '#F2F4F8', '#8E95A3', 1, 0, 0, 1),
    sombra(96, 188, 50, 6) +
    '<path d="M100 20 V40" stroke="#E8463C" stroke-width="3"/>' +
    '<path d="M100 20 q-6 -10 0 -12 q6 2 0 12" stroke="#E8463C" stroke-width="3" fill="none"/>' +
    '<path d="M92 50 L38 160 H158 L112 64" stroke="#5E6470" stroke-width="12" fill="none"/>' +
    '<path d="M92 50 L38 160 H158 L112 64" stroke="url(#triangulo-m)" stroke-width="8" fill="none"/>' +
    '<path d="M100 40 L94 48 M100 40 L108 50" stroke="#5E6470" stroke-width="2.4"/>' +
    // batedor
    '<path d="M166 66 L112 136" stroke="#5E6470" stroke-width="7"/>' +
    '<path d="M166 66 L112 136" stroke="#D8DCE4" stroke-width="3"/>' +
    '<rect x="160" y="54" width="12" height="20" rx="4" transform="rotate(38 166 64)" fill="#2E8BD8" stroke="#1B5A99" stroke-width="2"/>' +
    '<path d="M44 176 q-6 -6 -4 -12 M156 176 q6 -6 4 -12" stroke="#F7C42F" stroke-width="2.4" fill="none" opacity=".8"/>'
  );

  // Frevo — passista saltando com sombrinha colorida
  (function () {
    var gomos = '', cores = ['#E8463C', '#F7C42F', '#3FA535', '#2E8BD8', '#8752C8', '#EE4F7B'];
    for (var i = 0; i < 6; i++) {
      var a1 = Math.PI + i * Math.PI / 6, a2 = Math.PI + (i + 1) * Math.PI / 6;
      gomos += '<path d="M0 0 L' + (Math.cos(a1) * 34).toFixed(1) + ' ' + (Math.sin(a1) * 22).toFixed(1) + ' Q' + (Math.cos((a1 + a2) / 2) * 38).toFixed(1) + ' ' + (Math.sin((a1 + a2) / 2) * 26).toFixed(1) + ' ' + (Math.cos(a2) * 34).toFixed(1) + ' ' + (Math.sin(a2) * 22).toFixed(1) + ' Z" fill="' + cores[i] + '" stroke="' + escurece(cores[i]) + '" stroke-width="1.4"/>';
    }
    A['danca_frevo'] = svg(
      lg('danca_frevo-r', '#FFE066', '#F2A81E'),
      sombra(96, 190, 34, 5) +
      // sombrinha erguida
      '<path d="M140 58 L132 92" stroke="#5E6470" stroke-width="2.4"/>' +
      '<g transform="translate(142 46) rotate(18)">' + gomos + '<circle cx="0" cy="-4" r="2.5" fill="#5E6470"/></g>' +
      // pernas abertas no salto
      '<path d="M90 120 Q70 132 56 150 L48 148" stroke="#3FA535" stroke-width="11" fill="none"/>' +
      '<path d="M104 120 Q118 140 132 150" stroke="#3FA535" stroke-width="11" fill="none"/>' +
      '<path d="M44 144 l-6 10 l12 2 Z M132 146 l10 8 l-12 4 Z" fill="#FFFFFF" stroke="#8E95A3" stroke-width="1.6"/>' +
      // roupa colorida
      '<path d="M84 76 Q80 100 86 124 L110 124 Q116 100 110 76 Z" fill="url(#danca_frevo-r)" stroke="#B8780E" stroke-width="2"/>' +
      '<path d="M84 90 L112 84 M84 104 L112 98 M86 118 L112 112" stroke="#E8463C" stroke-width="3"/>' +
      '<path d="M82 80 L88 70 L96 80 L104 70 L112 80" fill="none" stroke="#2E8BD8" stroke-width="3"/>' +
      // braços
      '<path d="M108 82 Q122 84 132 92" stroke="#6E4A30" stroke-width="6" fill="none"/>' +
      '<path d="M86 82 Q70 74 60 60" stroke="#6E4A30" stroke-width="6" fill="none"/>' +
      '<path d="M86 120 Q98 128 110 120" stroke="#E8463C" stroke-width="5" fill="none"/>' +
      cabeca(98, 58, 14, '#6E4A30', '#1A0F0A', 'crespo') +
      '<path d="M84 46 Q98 36 112 46" stroke="#F7C42F" stroke-width="4" fill="none"/>'
    );
  })();

  // Forró — casal dançando juntinho
  A['danca_forro'] = svg(
    '<pattern id="danca_forro-x" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#FFFFFF"/><rect width="5" height="10" fill="#E8463C" opacity=".75"/><rect width="10" height="5" fill="#E8463C" opacity=".45"/></pattern>' +
    lg('danca_forro-v', '#5BB4F2', '#1E6FC0'),
    sombra(100, 189, 58, 6) +
    // rapaz (esquerda) — camisa xadrez, calça e chapéu de couro
    '<path d="M74 120 L68 182 M88 120 L92 182" stroke="#3A4A6E" stroke-width="12"/>' +
    '<path d="M62 184 h12 M88 184 h12" stroke="#5E3814" stroke-width="6"/>' +
    '<path d="M64 70 Q60 96 66 124 L94 124 Q98 96 94 70 Z" fill="url(#danca_forro-x)" stroke="#A82A22" stroke-width="2"/>' +
    '<path d="M66 124 H94" stroke="#6B3E1E" stroke-width="4"/>' +
    cabeca(78, 54, 14, '#E0B08A', '#5A3A22') +
    '<path d="M60 46 Q78 32 96 46 Q90 40 78 40 Q66 40 60 46 Z" fill="#9A6A3A" stroke="#5E3814" stroke-width="1.8"/>' +
    '<path d="M64 44 Q66 28 78 30 Q90 28 92 44 Z" fill="#B57A3E" stroke="#5E3814" stroke-width="1.8"/>' +
    // moça (direita) — vestido rodado azul com bolinhas
    '<path d="M118 176 L116 186 M130 176 L132 186" stroke="#5A3A22" stroke-width="5"/>' +
    '<path d="M110 76 Q104 104 108 120 Q94 160 100 178 Q124 186 150 176 Q148 150 136 120 Q140 100 132 76 Z" fill="url(#danca_forro-v)" stroke="#164E8A" stroke-width="2"/>' +
    '<circle cx="112" cy="150" r="2.5" fill="#fff"/><circle cx="130" cy="160" r="2.5" fill="#fff"/><circle cx="138" cy="140" r="2.5" fill="#fff"/><circle cx="118" cy="132" r="2.5" fill="#fff"/><circle cx="122" cy="96" r="2.5" fill="#fff"/>' +
    '<path d="M100 176 Q124 184 150 174" stroke="#F7C42F" stroke-width="4" fill="none"/>' +
    cabeca(122, 58, 13, '#7A4A30', '#1A0F0A', 'coque') +
    '<circle cx="132" cy="50" r="4" fill="#F7C42F"/>' +
    // braços entrelaçados
    '<path d="M92 82 Q108 92 124 86" stroke="#E0B08A" stroke-width="6" fill="none"/>' +
    '<path d="M112 84 Q96 76 84 80" stroke="#7A4A30" stroke-width="5" fill="none"/>' +
    '<path d="M134 82 Q150 74 150 60 M66 80 Q54 92 56 100" stroke-width="5.5" fill="none" stroke="#7A4A30"/>' +
    '<path d="M66 80 Q54 92 56 100" stroke="#E0B08A" stroke-width="6" fill="none"/>' +
    '<circle cx="150" cy="58" r="4" fill="#7A4A30"/>'
  );

})(window.BR_ARTE);
