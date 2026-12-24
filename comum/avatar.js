/* Mundo Encantado: o personagem (avatar) da criança, desenhado em SVG com volume.
   Luz do alto à direita (guia de arte): brilho em cima/direita, sombra embaixo/esquerda,
   contorno na cor mais escura de cada parte (nada de preto grosso).
   Mundo.avatarSVG(av, opt)  devolve o texto do SVG.
     av  = { pele, cabelo, corCabelo, olhos, roupa, enfeite }
     opt = { rosto:true } só a cabeça · { busto:true } cabeça e tronco · { rotulo:'…' }
   Mundo.AVATAR_OPCOES  lista as escolhas (para o editor do passaporte). */
(function () {
  'use strict';
  var M = window.Mundo || (window.Mundo = {});
  // cada cor: [luz, base, sombra, contorno]
  var OP = {
    pele: [['#FFEADB', '#FFDCC4', '#F2BE9E', '#D99A78'], ['#FBDCC0', '#F5C8A2', '#E2A57C', '#C4825A'], ['#EFC199', '#E2A97C', '#C98A5D', '#A86B42'],
           ['#D9A274', '#C68B5E', '#A86F45', '#8A5632'], ['#B07A52', '#9A6440', '#7D4E30', '#633B22'], ['#8A5A3A', '#6E4429', '#55331E', '#3F2414']],
    cabelo: ['curtinho', 'cacheado', 'chiquinhas', 'comprido', 'black', 'tranca'],
    corCabelo: [['#6A4630', '#3B2416', '#24150C', '#1A0E07'], ['#9A6034', '#6B3E1F', '#4A2A13', '#36200E'], ['#E0A15A', '#B8742E', '#8E5520', '#6E4016'],
                ['#FFE08A', '#F2C25C', '#D19A2E', '#A97817'], ['#F38A5C', '#D9542C', '#A93C1C', '#842C12'], ['#4A4A66', '#1F1F30', '#0D0D18', '#05050C']],
    olhos: ['abertos', 'sorrindo', 'piscando'],
    roupa: [['#FF8AAB', '#EE4F7B', '#C93762', '#A42650'], ['#FFC75A', '#F7A823', '#D8870C', '#B06A06'], ['#7CD06C', '#3FA535', '#2C8226', '#1F6A1B'],
            ['#6CBDF2', '#2490D6', '#176FAA', '#0F5686'], ['#B58AE6', '#8752C8', '#6A3BA6', '#532C85'], ['#5FD3DD', '#16A3B0', '#0E7F8A', '#0A646D']],
    enfeite: ['nada', 'laco', 'chapeu', 'flores', 'oculos', 'asas', 'capa', 'coroa']
  };
  var NOMES = {
    cabelo: { curtinho: 'Curtinho', cacheado: 'Cacheado', chiquinhas: 'Maria-chiquinha', comprido: 'Comprido', black: 'Black power', tranca: 'Trança' },
    olhos: { abertos: 'Olhos abertos', sorrindo: 'Sorrindo', piscando: 'Piscando' },
    enfeite: { nada: 'Sem enfeite', laco: 'Laço', chapeu: 'Chapéu de explorador', flores: 'Coroa de flores', oculos: 'Óculos', asas: 'Asas de fada', capa: 'Capa de herói', coroa: 'Coroa' }
  };
  M.AVATAR_OPCOES = OP; M.AVATAR_NOMES = NOMES;
  M.avatarPadrao = function () { return { pele: 1, cabelo: 'cacheado', corCabelo: 1, olhos: 'sorrindo', roupa: 3, enfeite: 'nada' }; };
  var uid = 0;
  function lg(id, c, x1, y1, x2, y2) { return '<linearGradient id="' + id + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".55" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></linearGradient>'; }
  function rg(id, c, cx, cy) { return '<radialGradient id="' + id + '" cx="' + cx + '" cy="' + cy + '" r=".75"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".6" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></radialGradient>'; }

  M.avatarSVG = function (av, opt) {
    av = av || M.avatarPadrao(); opt = opt || {};
    var id = 'av' + (++uid);
    var P = OP.pele[av.pele] || OP.pele[1], H = OP.corCabelo[av.corCabelo] || OP.corCabelo[1], R = OP.roupa[av.roupa] || OP.roupa[3];
    var c = av.cabelo || 'curtinho', e = av.enfeite || 'nada', o = av.olhos || 'abertos';
    var u = function (n) { return 'url(#' + id + n + ')'; };
    var s = '<defs>' + rg(id + 'p', P, '.62', '.32') + lg(id + 'h', H, '.8', '0', '.2', '1') + lg(id + 'r', R, '.85', '0', '.15', '1')
      + lg(id + 'jeans', ['#7FA6E0', '#4E78C2', '#365C9E'], '.8', '0', '.2', '1')
      + '<radialGradient id="' + id + 'sb" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#1B2A5E" stop-opacity=".34"/><stop offset="1" stop-color="#1B2A5E" stop-opacity="0"/></radialGradient>'
      + '<radialGradient id="' + id + 'bc" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FF7FA3" stop-opacity=".7"/><stop offset="1" stop-color="#FF7FA3" stop-opacity="0"/></radialGradient>'
      + '<linearGradient id="' + id + 'asa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F2FBFF" stop-opacity=".95"/><stop offset=".6" stop-color="#C9ECFF" stop-opacity=".85"/><stop offset="1" stop-color="#D9C6FF" stop-opacity=".8"/></linearGradient>'
      + '<linearGradient id="' + id + 'ouro" x1=".8" y1="0" x2=".2" y2="1"><stop offset="0" stop-color="#FFF2A8"/><stop offset=".5" stop-color="#FFD25A"/><stop offset="1" stop-color="#E0A92A"/></linearGradient>'
      + '</defs>';
    var hs = 'fill="' + u('h') + '" stroke="' + H[3] + '" stroke-width="2.2" stroke-linejoin="round"';
    // sombra de contato (elipse borrada) e sombra projetada para a esquerda
    s += '<ellipse cx="92" cy="233" rx="70" ry="9" fill="' + u('sb') + '"/><ellipse cx="100" cy="232" rx="44" ry="5" fill="#1B2A5E" opacity=".16"/>';

    /* ---------- atrás do corpo ---------- */
    if (e === 'asas') s += '<g class="me-asas"><path d="M82 134C54 92 16 90 14 122C12 146 46 160 82 148z" fill="' + u('asa') + '" stroke="#86C9EC" stroke-width="2"/><path d="M80 152C54 158 34 186 48 200C60 210 78 190 84 160z" fill="' + u('asa') + '" stroke="#B394F0" stroke-width="2"/>'
      + '<path d="M78 138C58 120 36 112 24 122M76 156C62 166 52 182 52 194" fill="none" stroke="#fff" stroke-width="2" opacity=".8" stroke-linecap="round"/>'
      + '<path d="M118 134C146 92 184 90 186 122C188 146 154 160 118 148z" fill="' + u('asa') + '" stroke="#86C9EC" stroke-width="2"/><path d="M120 152C146 158 166 186 152 200C140 210 122 190 116 160z" fill="' + u('asa') + '" stroke="#B394F0" stroke-width="2"/>'
      + '<path d="M122 138C142 120 164 112 176 122M124 156C138 166 148 182 148 194" fill="none" stroke="#fff" stroke-width="2" opacity=".8" stroke-linecap="round"/>'
      + '<g fill="#fff"><path d="M34 110l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z"/><path d="M166 112l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z"/><circle cx="58" cy="186" r="2"/><circle cx="144" cy="188" r="2"/></g></g>';
    if (e === 'capa') s += '<path d="M72 130Q100 122 128 130Q142 170 152 222Q126 232 100 230Q74 232 48 222Q58 170 72 130z" fill="#E23B4E" stroke="#9E1F33" stroke-width="2.2" stroke-linejoin="round"/><path d="M60 210Q80 220 100 220M120 150Q130 186 136 214" fill="none" stroke="#B8283D" stroke-width="2.5" stroke-linecap="round" opacity=".7"/><path d="M118 138Q126 170 132 196" fill="none" stroke="#FF8A96" stroke-width="3" stroke-linecap="round" opacity=".6"/>';
    if (c === 'comprido') s += '<path d="M52 84Q48 38 100 32Q152 38 148 84L154 150Q146 164 128 158Q118 150 112 152L88 152Q82 150 72 158Q54 164 46 150z" ' + hs + '/><path d="M60 100Q58 128 62 150M140 100Q142 128 138 150M70 96Q68 124 74 146M130 96Q132 124 126 146" fill="none" stroke="' + H[2] + '" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>';
    if (c === 'black') s += '<path d="M100 10C72 8 50 22 44 46C30 54 28 80 40 94C42 116 64 128 100 128C136 128 158 116 160 94C172 80 170 54 156 46C150 22 128 8 100 10z" ' + hs + '/>'
      + '<g fill="none" stroke="' + H[0] + '" stroke-width="2" stroke-linecap="round" opacity=".55"><path d="M70 24q6-4 12 0"/><path d="M112 18q6-4 12 0"/><path d="M140 40q6-2 8 4"/><path d="M46 62q2-6 8-6"/><path d="M150 76q4 2 4 8"/><path d="M52 98q-2 6 2 10"/></g>'
      + '<g fill="' + H[2] + '" opacity=".35"><circle cx="58" cy="44" r="3"/><circle cx="96" cy="20" r="3"/><circle cx="148" cy="62" r="3"/><circle cx="46" cy="84" r="2.5"/></g>';
    if (c === 'chiquinhas') s += '<path d="M54 64C28 52 14 74 20 98C24 116 42 120 52 106C58 94 60 76 54 64z" ' + hs + '/><path d="M146 64C172 52 186 74 180 98C176 116 158 120 148 106C142 94 140 76 146 64z" ' + hs + '/>'
      + '<path d="M30 78q-4 14 2 26M170 78q4 14-2 26M40 70q-4 18 2 34M160 70q4 18-2 34" fill="none" stroke="' + H[2] + '" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>'
      + '<g><circle cx="52" cy="66" r="6.5" fill="#EE4F7B" stroke="#A42650" stroke-width="1.8"/><circle cx="54" cy="64" r="2" fill="#FFB3C8"/><circle cx="148" cy="66" r="6.5" fill="#EE4F7B" stroke="#A42650" stroke-width="1.8"/><circle cx="150" cy="64" r="2" fill="#FFB3C8"/></g>';
    if (c === 'tranca') s += '<g>' + [0, 1, 2, 3, 4].map(function (i) { var y = 96 + i * 18, x = 142 + (i % 2 ? 6 : 0) - i * 1.4; return '<path d="M' + (x - 9) + ' ' + y + 'q9-6 18 0q-2 12-9 16q-7-4-9-16z" ' + hs + '/><path d="M' + (x - 4) + ' ' + (y + 2) + 'q4 4 8 0" fill="none" stroke="' + H[0] + '" stroke-width="1.6" opacity=".7" stroke-linecap="round"/>'; }).join('')
      + '<path d="M137 184q4-4 10 0l-2 8h-6z" fill="#F7A823" stroke="#B06A06" stroke-width="1.6"/><path d="M138 192q-4 8 0 12M146 192q4 8 0 12" fill="none" stroke="' + H[1] + '" stroke-width="3" stroke-linecap="round"/></g>';

    /* ---------- pernas e sapatos ---------- */
    s += '<path d="M76 200Q76 216 78 222L96 222Q98 210 100 204Q102 210 104 222L122 222Q124 216 124 200z" fill="' + u('jeans') + '" stroke="#2C4B84" stroke-width="2" stroke-linejoin="round"/>'
      + '<path d="M100 206v-6M82 214h12M106 214h12" stroke="#2C4B84" stroke-width="1.2" stroke-dasharray="2.5 2" fill="none" opacity=".8"/>'
      + '<path d="M70 230Q70 220 82 220L96 220Q100 224 99 230z" fill="#F4F4F8" stroke="#8A90A8" stroke-width="1.8" stroke-linejoin="round"/><path d="M70 230h29" stroke="' + R[2] + '" stroke-width="3.2" stroke-linecap="round"/><path d="M80 222l6 3M85 221l6 3" stroke="' + R[1] + '" stroke-width="1.6" stroke-linecap="round"/>'
      + '<path d="M130 230Q130 220 118 220L104 220Q100 224 101 230z" fill="#F4F4F8" stroke="#8A90A8" stroke-width="1.8" stroke-linejoin="round"/><path d="M101 230h29" stroke="' + R[2] + '" stroke-width="3.2" stroke-linecap="round"/><path d="M112 222l6 3M117 221l6 3" stroke="' + R[1] + '" stroke-width="1.6" stroke-linecap="round"/>';

    /* ---------- tronco: camiseta com volume, gola, dobras e estampa ---------- */
    s += '<path d="M66 148Q68 132 100 128Q132 132 134 148L130 204Q100 212 70 204z" fill="' + u('r') + '" stroke="' + R[3] + '" stroke-width="2.2" stroke-linejoin="round"/>'
      + '<path d="M72 196Q100 204 128 196l1 8Q100 212 71 204z" fill="' + R[2] + '" opacity=".75"/>'
      + '<path d="M120 140Q128 160 126 192" fill="none" stroke="' + R[0] + '" stroke-width="4" stroke-linecap="round" opacity=".6"/>'
      + '<path d="M76 160Q80 176 78 190M90 186q6 4 10 2" fill="none" stroke="' + R[2] + '" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>'
      + '<path d="M86 130Q100 144 114 130Q112 138 100 142Q88 138 86 130z" fill="#fff" stroke="' + R[3] + '" stroke-width="1.6" stroke-linejoin="round"/>'
      + '<g transform="translate(101 170)"><circle r="12" fill="#fff" opacity=".9"/><path d="M0-8.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L0 4.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" fill="' + u('ouro') + '" stroke="#C78A12" stroke-width="1.2" stroke-linejoin="round"/><path d="M-2-4q1-2 2-3" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round"/></g>';
    /* braços: manga com punho e mão (esquerdo para baixo, direito acenando) */
    s += '<path d="M68 146Q52 160 50 188" fill="none" stroke="' + R[3] + '" stroke-width="17" stroke-linecap="round"/><path d="M68 146Q52 160 50 188" fill="none" stroke="' + u('r') + '" stroke-width="13" stroke-linecap="round"/>'
      + '<path d="M44 186q6 4 12 2" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".9"/>'
      + '<path d="M44 192Q42 204 50 206Q58 206 58 196Q58 190 52 189Q46 189 44 192z" fill="' + u('p') + '" stroke="' + P[3] + '" stroke-width="1.6"/><path d="M47 201q2 2 5 2" stroke="' + P[3] + '" stroke-width="1.2" fill="none" stroke-linecap="round"/>'
      + '<path d="M132 146Q150 154 156 130" fill="none" stroke="' + R[3] + '" stroke-width="17" stroke-linecap="round"/><path d="M132 146Q150 154 156 130" fill="none" stroke="' + u('r') + '" stroke-width="13" stroke-linecap="round"/>'
      + '<path d="M150 128q6-2 12 2" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".9"/>'
      + '<path d="M150 124Q148 110 156 108Q158 104 162 106Q166 104 168 110Q170 118 166 124Q160 128 150 124z" fill="' + u('p') + '" stroke="' + P[3] + '" stroke-width="1.6" stroke-linejoin="round"/><path d="M158 109v8M163 108v9" stroke="' + P[3] + '" stroke-width="1.1" stroke-linecap="round" opacity=".7"/>';

    /* ---------- cabeça ---------- */
    s += '<path d="M90 116h20v14q-10 7-20 0z" fill="' + P[2] + '"/>';
    s += '<ellipse cx="53" cy="86" rx="8" ry="11" fill="' + u('p') + '" stroke="' + P[3] + '" stroke-width="1.6"/><path d="M53 80q-4 6 0 12" stroke="' + P[3] + '" stroke-width="1.6" fill="none" opacity=".7"/>'
      + '<ellipse cx="147" cy="86" rx="8" ry="11" fill="' + u('p') + '" stroke="' + P[3] + '" stroke-width="1.6"/><path d="M147 80q4 6 0 12" stroke="' + P[3] + '" stroke-width="1.6" fill="none" opacity=".7"/>';
    s += '<path d="M100 34C131 34 148 56 148 84C148 110 128 126 100 126C72 126 52 110 52 84C52 56 69 34 100 34z" fill="' + u('p') + '" stroke="' + P[3] + '" stroke-width="2"/>';
    s += '<path d="M60 96Q70 120 100 124Q82 116 70 102z" fill="' + P[2] + '" opacity=".45"/>';
    // olhos com íris, dois brilhos e cílios
    var olho = function (x, iris) { return '<ellipse cx="' + x + '" cy="87" rx="8" ry="9.5" fill="#fff" stroke="' + P[3] + '" stroke-width="1"/><ellipse cx="' + x + '" cy="88" rx="6.4" ry="7.6" fill="' + iris + '"/><ellipse cx="' + x + '" cy="89" rx="3.6" ry="4.4" fill="#1F2A44"/><circle cx="' + (x + 2.6) + '" cy="84.6" r="2.4" fill="#fff"/><circle cx="' + (x - 2.4) + '" cy="91.6" r="1.1" fill="#fff"/><path d="M' + (x - 8.5) + ' 82Q' + x + ' 75 ' + (x + 8.5) + ' 82" fill="none" stroke="#1F2A44" stroke-width="2.4" stroke-linecap="round"/>'; };
    var iris = ['#7A4A26', '#6B3E1F', '#5A7A3A', '#3D6FA8', '#5A3A22', '#3A2418'][av.pele] || '#6B3E1F';
    var fecha = function (x) { return '<path d="M' + (x - 8) + ' 89q8-9 16 0" fill="none" stroke="#1F2A44" stroke-width="3.6" stroke-linecap="round"/><path d="M' + (x - 9) + ' 88l-3-2M' + (x + 9) + ' 88l3-2" stroke="#1F2A44" stroke-width="1.8" stroke-linecap="round"/>'; };
    if (o === 'sorrindo') s += fecha(81) + fecha(119);
    else if (o === 'piscando') s += olho(81, iris) + fecha(119);
    else s += olho(81, iris) + olho(119, iris);
    s += '<path d="M72 72q9-6 17-2M111 70q8-4 17 2" fill="none" stroke="' + H[2] + '" stroke-width="3" stroke-linecap="round"/>';
    s += '<ellipse cx="68" cy="102" rx="10" ry="6.5" fill="' + u('bc') + '"/><ellipse cx="132" cy="102" rx="10" ry="6.5" fill="' + u('bc') + '"/>';
    s += '<path d="M97 96q3 4 6 0" fill="none" stroke="' + P[3] + '" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="101.5" cy="94" rx="2" ry="1.2" fill="#fff" opacity=".6"/>';
    s += '<path d="M87 105Q100 119 113 105Q100 110 87 105z" fill="#B42A55" stroke="#8E1C40" stroke-width="2" stroke-linejoin="round"/><path d="M92 109q8-5 16 0q-8 6-16 0z" fill="#FF8FB0"/><path d="M90 106q10 3 20 0" stroke="#fff" stroke-width="1.6" fill="none" opacity=".85"/>';
    s += '<path d="M126 52Q140 62 142 80" fill="none" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/>';

    /* ---------- cabelo da frente, com mechas e brilho ---------- */
    var brilho = '<path d="M112 44Q128 46 138 60" fill="none" stroke="' + H[0] + '" stroke-width="4" stroke-linecap="round" opacity=".75"/>';
    if (c === 'curtinho') s += '<path d="M52 82C46 44 76 28 102 30C132 30 154 50 148 82C142 66 132 58 118 56C120 62 120 68 116 72C104 60 86 58 74 62C64 66 56 72 52 82z" ' + hs + '/><path d="M74 62Q84 50 98 52M100 56Q108 48 118 50" fill="none" stroke="' + H[2] + '" stroke-width="1.8" stroke-linecap="round"/>' + brilho;
    if (c === 'cacheado') s += '<path d="M50 86C38 72 46 52 60 48C58 32 78 24 92 30C100 18 124 20 130 32C146 28 160 44 154 58C166 66 162 84 150 88C146 76 138 68 128 66C120 74 108 72 102 66C94 74 80 72 76 66C64 68 56 76 50 86z" ' + hs + '/>'
      + '<g fill="none" stroke="' + H[2] + '" stroke-width="1.8" stroke-linecap="round"><path d="M62 60q8-6 14 2"/><path d="M84 40q8-6 14 2"/><path d="M112 36q8-6 14 2"/><path d="M134 52q8-4 12 4"/><path d="M90 62q6-6 12 0"/></g>'
      + '<g fill="none" stroke="' + H[0] + '" stroke-width="2.6" stroke-linecap="round" opacity=".75"><path d="M116 32q6-2 10 2"/><path d="M138 44q6 0 8 6"/><path d="M96 34q4-3 8-1"/></g>';
    if (c === 'chiquinhas' || c === 'comprido' || c === 'tranca') s += '<path d="M52 86C46 50 72 30 100 30C130 30 154 50 148 86C140 70 128 62 112 60C104 66 92 66 86 60C72 62 58 72 52 86z" ' + hs + '/><path d="M100 32q-4 14 2 26M86 60Q74 66 66 78M112 60Q126 64 136 76" fill="none" stroke="' + H[2] + '" stroke-width="1.8" stroke-linecap="round"/>' + brilho;
    if (c === 'black') s += '<path d="M56 78C60 60 78 52 100 52C122 52 140 60 144 78C132 68 116 64 100 64C84 64 68 68 56 78z" fill="' + H[2] + '" opacity=".6"/>';

    /* ---------- enfeites da frente ---------- */
    if (e === 'laco') s += '<g transform="translate(130 46) rotate(18)"><path d="M0 0C-20-16-30 2-16 12C-9 15-3 7 0 0z" fill="#EE4F7B" stroke="#A42650" stroke-width="2"/><path d="M0 0C20-16 30 2 16 12C9 15 3 7 0 0z" fill="#EE4F7B" stroke="#A42650" stroke-width="2"/><path d="M-14 2q6-6 10-2M14 2q-6-6-10-2" stroke="#FFB3C8" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-3 4l-6 14M3 4l6 14" stroke="#C93762" stroke-width="4" stroke-linecap="round"/><ellipse rx="6" ry="5.5" fill="#F79AB8" stroke="#A42650" stroke-width="2"/><circle cx="1.5" cy="-1.5" r="1.6" fill="#fff"/></g>';
    if (e === 'chapeu') s += '<path d="M36 62Q100 36 164 62Q156 74 100 70Q44 74 36 62z" fill="#C98A4B" stroke="#7A4C22" stroke-width="2.2"/><path d="M60 62Q62 24 100 22Q138 24 140 62Q100 54 60 62z" fill="#E6B26A" stroke="#7A4C22" stroke-width="2.2"/><path d="M62 54Q100 46 138 54L139 60Q100 52 61 60z" fill="#3FA535" stroke="#1F6A1B" stroke-width="1.6"/><path d="M110 28Q128 32 134 48" fill="none" stroke="#FFE3B0" stroke-width="3" stroke-linecap="round"/><path d="M80 36Q100 30 120 36" fill="none" stroke="#A86A3C" stroke-width="1.4"/><g transform="translate(128 54)"><path d="M0-6l1.8 3.7 4 .6-2.9 2.8.7 4L0 3.2l-3.6 1.9.7-4L-5.8-1.7l4-.6z" fill="' + u('ouro') + '" stroke="#C78A12" stroke-width="1"/></g>';
    if (e === 'flores') { var fl = [[62, 56, '#EE4F7B', '#A42650'], [80, 42, '#F7A823', '#B06A06'], [100, 36, '#FFFFFF', '#B9AE95'], [120, 42, '#8752C8', '#532C85'], [138, 56, '#2490D6', '#0F5686']]; s += '<path d="M58 62Q100 24 142 62" fill="none" stroke="#2C8226" stroke-width="4"/><path d="M70 50q-6-4-10 0q4 6 10 0zM130 50q6-4 10 0q-4 6-10 0z" fill="#3FA535"/>'; fl.forEach(function (f) { s += '<g transform="translate(' + f[0] + ' ' + f[1] + ')">' + [0, 72, 144, 216, 288].map(function (a) { return '<ellipse rx="5.2" ry="7.6" transform="rotate(' + a + ') translate(0 -6.4)" fill="' + f[2] + '" stroke="' + f[3] + '" stroke-width="1.2"/>'; }).join('') + '<circle r="3.8" fill="#FFD25A" stroke="#C78A12" stroke-width="1"/><circle cx="1" cy="-1" r="1.2" fill="#fff"/></g>'; }); }
    if (e === 'oculos') s += '<g stroke="#6A3BA6" stroke-width="3.6"><path d="M66 80Q66 76 70 76H92Q96 76 96 80Q96 98 81 99Q66 98 66 80z" fill="#ffffff40"/><path d="M104 80Q104 76 108 76H130Q134 76 134 80Q134 98 119 99Q104 98 104 80z" fill="#ffffff40"/></g><path d="M96 82q4-4 8 0M66 80l-12-4M134 80l12-4" stroke="#6A3BA6" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M72 80l6 8M110 80l6 8" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>';
    if (e === 'capa') s += '<path d="M78 130q22 12 44 0" fill="none" stroke="#9E1F33" stroke-width="5" stroke-linecap="round"/><g transform="translate(100 137)"><circle r="6.5" fill="' + u('ouro') + '" stroke="#C78A12" stroke-width="1.4"/><path d="M0-3.5l1 2 2.3.4-1.7 1.6.4 2.3L0 1.7l-2 1 .4-2.3-1.7-1.6 2.3-.4z" fill="#fff"/></g>';
    if (e === 'coroa') s += '<path d="M68 54L62 20L82 38L100 12L118 38L138 20L132 54Q100 46 68 54z" fill="' + u('ouro') + '" stroke="#C78A12" stroke-width="2.2" stroke-linejoin="round"/><path d="M68 50Q100 42 132 50" fill="none" stroke="#C78A12" stroke-width="1.6"/><circle cx="62" cy="20" r="3.5" fill="' + u('ouro') + '" stroke="#C78A12" stroke-width="1.2"/><circle cx="100" cy="12" r="3.5" fill="' + u('ouro') + '" stroke="#C78A12" stroke-width="1.2"/><circle cx="138" cy="20" r="3.5" fill="' + u('ouro') + '" stroke="#C78A12" stroke-width="1.2"/><path d="M100 30l5 7-5 7-5-7z" fill="#EE4F7B" stroke="#A42650" stroke-width="1.2"/><circle cx="80" cy="44" r="3.4" fill="#2490D6" stroke="#0F5686" stroke-width="1"/><circle cx="120" cy="44" r="3.4" fill="#3FA535" stroke="#1F6A1B" stroke-width="1"/><path d="M112 28l8 12" stroke="#FFF7C8" stroke-width="2" stroke-linecap="round"/>';

    var vb = opt.rosto ? '40 6 120 130' : opt.busto ? '14 4 172 172' : '6 2 188 240';
    return '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + (opt.rotulo || 'Personagem') + '">' + s + '</svg>';
  };
})();
