/* Mundo Encantado: o personagem (avatar) da criança, desenhado em SVG.
   Mundo.avatarSVG(av)  devolve o texto do SVG.  av = { pele, cabelo, corCabelo, olhos, roupa, enfeite }
   Mundo.AVATAR_OPCOES  lista as escolhas (para o editor do passaporte).
   Pode ser usado por qualquer mundo para mostrar a criança na cena. */
(function () {
  'use strict';
  var M = window.Mundo || (window.Mundo = {});
  var OP = {
    pele: [['#FFE0C7', '#F2C3A0'], ['#F7CBA4', '#E3A87F'], ['#E4AE82', '#C98D60'], ['#C68B5E', '#A86F45'], ['#9A6440', '#7D4E30'], ['#6E4429', '#55331E']],
    cabelo: ['curtinho', 'cacheado', 'chiquinhas', 'comprido', 'black', 'tranca'],
    corCabelo: [['#3B2416', '#24150C'], ['#6B3E1F', '#4A2A13'], ['#B8742E', '#8E5520'], ['#F2C25C', '#D19A2E'], ['#D9542C', '#A93C1C'], ['#1B1B2A', '#0D0D18']],
    olhos: ['abertos', 'sorrindo', 'piscando'],
    roupa: [['#EE4F7B', '#C93762'], ['#F7A823', '#D8870C'], ['#3FA535', '#2C8226'], ['#2490D6', '#176FAA'], ['#8752C8', '#6A3BA6'], ['#16A3B0', '#0E7F8A']],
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
  M.avatarSVG = function (av, opt) {
    av = av || M.avatarPadrao(); opt = opt || {};
    var id = 'av' + (++uid);
    var p = OP.pele[av.pele] || OP.pele[1], h = OP.corCabelo[av.corCabelo] || OP.corCabelo[1], r = OP.roupa[av.roupa] || OP.roupa[3];
    var c = av.cabelo || 'curtinho', e = av.enfeite || 'nada', o = av.olhos || 'abertos';
    var s = '';
    s += '<defs>'
      + '<radialGradient id="' + id + 'p" cx="58%" cy="38%" r="70%"><stop offset="0" stop-color="' + p[0] + '"/><stop offset="1" stop-color="' + p[1] + '"/></radialGradient>'
      + '<linearGradient id="' + id + 'h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + h[0] + '"/><stop offset="1" stop-color="' + h[1] + '"/></linearGradient>'
      + '<linearGradient id="' + id + 'r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + r[0] + '"/><stop offset="1" stop-color="' + r[1] + '"/></linearGradient>'
      + '</defs>';
    // sombra de contato
    s += '<ellipse cx="100" cy="232" rx="58" ry="9" fill="#1B2A5E" opacity=".18"/>';
    // asas e capa ficam atrás
    if (e === 'asas') s += '<g opacity=".92"><path d="M84 132C48 92 14 108 26 140C34 162 64 160 84 146z" fill="#D7F1FF" stroke="#7FCBEF" stroke-width="2.5"/><path d="M84 150C58 160 44 192 62 196C76 198 84 176 86 156z" fill="#EBDDFF" stroke="#B394F0" stroke-width="2.5"/><path d="M116 132C152 92 186 108 174 140C166 162 136 160 116 146z" fill="#D7F1FF" stroke="#7FCBEF" stroke-width="2.5"/><path d="M116 150C142 160 156 192 138 196C124 198 116 176 114 156z" fill="#EBDDFF" stroke="#B394F0" stroke-width="2.5"/><circle cx="44" cy="128" r="3" fill="#fff"/><circle cx="156" cy="128" r="3" fill="#fff"/></g>';
    if (e === 'capa') s += '<path d="M70 132Q100 124 130 132L150 220Q100 232 50 220z" fill="#E23B4E" stroke="#A8243A" stroke-width="2.5" stroke-linejoin="round"/>';
    // cabelo de trás (comprido, chiquinhas, black, trança)
    if (c === 'comprido') s += '<path d="M54 82Q52 40 100 34Q148 40 146 82L150 150Q132 160 120 150L80 150Q68 160 50 150z" fill="url(#' + id + 'h)" stroke="' + h[1] + '" stroke-width="2.5" stroke-linejoin="round"/>';
    if (c === 'black') s += '<path d="M100 14C70 12 46 30 44 56C30 66 32 92 46 100C52 118 70 124 100 124C130 124 148 118 154 100C168 92 170 66 156 56C154 30 130 12 100 14z" fill="url(#' + id + 'h)" stroke="' + h[1] + '" stroke-width="2.5"/>';
    if (c === 'chiquinhas') s += '<path d="M52 66C30 58 20 78 26 98C30 112 44 116 52 104C58 92 58 76 52 66z" fill="url(#' + id + 'h)" stroke="' + h[1] + '" stroke-width="2.5"/><path d="M148 66C170 58 180 78 174 98C170 112 156 116 148 104C142 92 142 76 148 66z" fill="url(#' + id + 'h)" stroke="' + h[1] + '" stroke-width="2.5"/><path d="M50 66q6 6 4 12M150 66q-6 6-4 12" stroke="#EE4F7B" stroke-width="5" stroke-linecap="round" fill="none"/>';
    if (c === 'tranca') s += '<path d="M140 88q16 14 8 34q12 12 2 30q8 14-4 26" fill="none" stroke="' + h[1] + '" stroke-width="15" stroke-linecap="round"/><path d="M140 88q16 14 8 34q12 12 2 30q8 14-4 26" fill="none" stroke="' + h[0] + '" stroke-width="10" stroke-linecap="round" stroke-dasharray="10 5"/><circle cx="146" cy="180" r="5" fill="#F7A823"/>';
    // corpo (camiseta com gola e mangas)
    s += '<path d="M64 150Q66 132 100 128Q134 132 136 150L142 214Q100 226 58 214z" fill="url(#' + id + 'r)" stroke="' + r[1] + '" stroke-width="2.5" stroke-linejoin="round"/>';
    s += '<path d="M86 130Q100 142 114 130" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/>';
    s += '<path d="M88 176q12 6 24 0" fill="none" stroke="#fff" stroke-width="2" opacity=".5" stroke-linecap="round"/><circle cx="100" cy="194" r="7" fill="#FFD25A" stroke="#E0A92A" stroke-width="1.5"/><path d="M100 189.5l1.5 3 3.3.4-2.4 2.3.6 3.3-3-1.6-3 1.6.6-3.3-2.4-2.3 3.3-.4z" fill="#fff"/>';
    // braços
    s += '<path d="M66 150Q50 170 54 196" fill="none" stroke="' + r[1] + '" stroke-width="16" stroke-linecap="round"/><path d="M66 150Q50 170 54 196" fill="none" stroke="' + r[0] + '" stroke-width="12" stroke-linecap="round"/><ellipse cx="55" cy="202" rx="8" ry="8.5" fill="url(#' + id + 'p)" stroke="' + p[1] + '" stroke-width="1.5"/>';
    s += '<path d="M134 150Q154 162 158 136" fill="none" stroke="' + r[1] + '" stroke-width="16" stroke-linecap="round"/><path d="M134 150Q154 162 158 136" fill="none" stroke="' + r[0] + '" stroke-width="12" stroke-linecap="round"/><ellipse cx="159" cy="129" rx="8.5" ry="8" fill="url(#' + id + 'p)" stroke="' + p[1] + '" stroke-width="1.5"/>';
    // pernas e sapatos
    s += '<path d="M84 214v10M116 214v10" stroke="' + p[1] + '" stroke-width="10" stroke-linecap="round"/><path d="M72 228q12-8 22 0z" fill="#1B2A5E"/><path d="M106 228q12-8 22 0z" fill="#1B2A5E"/>';
    // pescoço e cabeça (rosto levemente oval, queixo macio)
    s += '<path d="M90 118h20v14q-10 6-20 0z" fill="' + p[1] + '"/>';
    s += '<path d="M100 36C130 36 146 58 146 84C146 110 126 126 100 126C74 126 54 110 54 84C54 58 70 36 100 36z" fill="url(#' + id + 'p)" stroke="' + p[1] + '" stroke-width="2"/>';
    s += '<ellipse cx="54" cy="88" rx="7" ry="10" fill="' + p[1] + '"/><ellipse cx="146" cy="88" rx="7" ry="10" fill="' + p[1] + '"/>';
    // olhos
    if (o === 'sorrindo') s += '<g fill="none" stroke="#1F2A44" stroke-width="4.5" stroke-linecap="round"><path d="M74 86q8-9 16 0"/><path d="M110 86q8-9 16 0"/></g>';
    else if (o === 'piscando') s += '<ellipse cx="82" cy="86" rx="7" ry="8.5" fill="#1F2A44"/><circle cx="84.5" cy="83" r="2.6" fill="#fff"/><circle cx="79.5" cy="89" r="1.2" fill="#fff"/><path d="M110 87q8-7 16 0" fill="none" stroke="#1F2A44" stroke-width="4.5" stroke-linecap="round"/>';
    else s += '<ellipse cx="82" cy="86" rx="7" ry="8.5" fill="#1F2A44"/><ellipse cx="118" cy="86" rx="7" ry="8.5" fill="#1F2A44"/><circle cx="84.5" cy="83" r="2.6" fill="#fff"/><circle cx="120.5" cy="83" r="2.6" fill="#fff"/><circle cx="79.5" cy="89" r="1.2" fill="#fff"/><circle cx="115.5" cy="89" r="1.2" fill="#fff"/>';
    s += '<path d="M74 74q8-5 15-2M111 72q7-3 15 2" fill="none" stroke="' + h[1] + '" stroke-width="3" stroke-linecap="round"/>';
    s += '<ellipse cx="70" cy="100" rx="8" ry="5" fill="#F58FB0" opacity=".55"/><ellipse cx="130" cy="100" rx="8" ry="5" fill="#F58FB0" opacity=".55"/>';
    s += '<path d="M88 104Q100 116 112 104Q100 110 88 104z" fill="#C2185B" stroke="#C2185B" stroke-width="3" stroke-linejoin="round"/><path d="M93 108q7 4 14 0" fill="#F58FB0"/>';
    s += '<path d="M98 94q2 3 4 0" fill="none" stroke="' + p[1] + '" stroke-width="2.5" stroke-linecap="round"/>';
    // cabelo da frente
    var hf = 'fill="url(#' + id + 'h)" stroke="' + h[1] + '" stroke-width="2.5" stroke-linejoin="round"';
    if (c === 'curtinho') s += '<path d="M54 80C50 46 76 30 102 32C130 32 150 50 146 80C140 66 130 58 116 58C120 64 120 68 118 70C104 60 86 60 74 64C66 66 58 72 54 80z" ' + hf + '/>';
    if (c === 'cacheado') s += '<path d="M52 84C42 70 50 52 62 50C62 36 80 28 92 34C100 24 120 26 126 36C140 34 152 48 148 60C158 68 154 84 146 86C142 74 134 66 126 64C120 72 108 70 102 64C94 72 80 70 76 64C66 66 58 74 52 84z" ' + hf + '/><g fill="none" stroke="' + h[0] + '" stroke-width="2" opacity=".7"><path d="M66 52q6-4 10 2"/><path d="M98 38q6-4 10 2"/><path d="M130 46q6-2 8 4"/></g>';
    if (c === 'chiquinhas' || c === 'comprido' || c === 'tranca') s += '<path d="M54 84C50 50 74 32 100 32C128 32 150 50 146 84C138 70 126 62 112 60C104 66 92 66 86 60C72 62 60 70 54 84z" ' + hf + '/><path d="M100 34q-4 14 2 26" fill="none" stroke="' + h[1] + '" stroke-width="2"/>';
    if (c === 'black') s += '<path d="M56 78C60 62 76 54 100 54C124 54 140 62 144 78C132 70 116 66 100 66C84 66 68 70 56 78z" fill="' + h[1] + '" opacity=".55"/>';
    // enfeites da frente
    if (e === 'laco') s += '<g transform="translate(128 46) rotate(18)"><path d="M0 0C-18-14-26 2-14 10C-8 13-2 6 0 0z" fill="#EE4F7B" stroke="#C93762" stroke-width="2"/><path d="M0 0C18-14 26 2 14 10C8 13 2 6 0 0z" fill="#EE4F7B" stroke="#C93762" stroke-width="2"/><circle r="5" fill="#F79AB8" stroke="#C93762" stroke-width="2"/></g>';
    if (e === 'chapeu') s += '<path d="M40 62Q100 40 160 62Q150 70 100 66Q50 70 40 62z" fill="#C98A4B" stroke="#8A5A2B" stroke-width="2.5"/><path d="M64 60Q66 26 100 24Q134 26 136 60Q100 52 64 60z" fill="#E0A962" stroke="#8A5A2B" stroke-width="2.5"/><path d="M66 54Q100 46 134 54" fill="none" stroke="#3FA535" stroke-width="6"/>';
    if (e === 'flores') { var fl = [[64, 54, '#EE4F7B'], [82, 40, '#F7A823'], [100, 35, '#fff'], [118, 40, '#8752C8'], [136, 54, '#2490D6']]; s += '<path d="M60 60Q100 26 140 60" fill="none" stroke="#3FA535" stroke-width="4"/>'; fl.forEach(function (f) { s += '<g transform="translate(' + f[0] + ' ' + f[1] + ')">' + [0, 72, 144, 216, 288].map(function (a) { return '<ellipse rx="5" ry="7.5" transform="rotate(' + a + ') translate(0 -6)" fill="' + f[2] + '" stroke="#00000022"/>'; }).join('') + '<circle r="3.6" fill="#FFD25A"/></g>'; }); }
    if (e === 'oculos') s += '<g fill="#ffffff55" stroke="#8752C8" stroke-width="4"><path d="M66 78h30q2 16-14 18q-16-2-16-18z"/><path d="M104 78h30q0 16-16 18q-16-2-14-18z"/></g><path d="M96 82q4-3 8 0" stroke="#8752C8" stroke-width="4" fill="none"/>';
    if (e === 'capa') s += '<path d="M80 130q20 10 40 0" fill="none" stroke="#A8243A" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="136" r="5" fill="#FFD25A"/>';
    if (e === 'coroa') s += '<path d="M70 52L66 22L84 38L100 16L116 38L134 22L130 52Q100 44 70 52z" fill="#FFD25A" stroke="#D19A2E" stroke-width="2.5" stroke-linejoin="round"/><circle cx="100" cy="38" r="5" fill="#EE4F7B"/><circle cx="80" cy="44" r="3.5" fill="#2490D6"/><circle cx="120" cy="44" r="3.5" fill="#3FA535"/>';
    var vb = opt.rosto ? '40 6 120 130' : opt.busto ? '14 4 172 172' : '10 4 180 236';
    return '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + (opt.rotulo || 'Personagem') + '">' + s + '</svg>';
  };
})();
