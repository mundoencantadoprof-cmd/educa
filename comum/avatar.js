/* Mundo Encantado: o personagem (avatar) da criança, em ilustração de livro (pintura digital).
   Cada personagem é uma figura ilustrada (comum/criancas/<id>.webp) e uma camada só com a camiseta
   (<id>-camisa.webp), recolorida por um filtro SVG para a cor escolhida.
   Mundo.avatarSVG(av, opt)  devolve o texto de um SVG com a ilustração.
     av  = { figura, roupa }      (perfis antigos, com pele/cabelo/..., viram a figura parecida)
     opt = { rosto:true } só a cabeça · { busto:true } cabeça e tronco · { rotulo:'…' }
   opt.pose = criança inteira numa pose, com a mesma roupa (quem não tem a pose aparece acenando, com um balanço leve):
     bracos-abertos, acenando, apontando, voando, pulando, joinha, pensando, livro, estrela, apresentando
   Mundo.AVATAR_FIGURAS · Mundo.avatarRoupas(figura) · Mundo.AVATAR_OPCOES.figura */
(function () {
  'use strict';
  var M = window.Mundo || (window.Mundo = {});
  var BASE = '/comum/criancas/';
  var POSES = ['bracos-abertos', 'acenando', 'apontando', 'voando', 'pulando', 'joinha', 'pensando', 'livro', 'estrela', 'apresentando'];
  /* roupas: a primeira é a cor original da ilustração; as outras saem dela girando a cor */
  var R = function (nome, cor, giro, sat, luz) { return { nome: nome, cor: cor, giro: giro, sat: sat, luz: luz }; };
  /* w,h = tamanho da ilustração; rosto e busto = recortes [x, y, largura, altura] */
  var FIGURAS = [
    { id: 'menino-1', nome: 'Menino', w: 1024, h: 1536, rosto: [237, 0, 550, 550], busto: [112, 0, 800, 1000],
      roupas: [R('Azul', '#2490D6', 0, 1, 1), R('Vermelha', '#E23B4E', 145, 1.2, 1), R('Verde', '#3FA535', -95, 0.85, 0.95),
               R('Rosa', '#EE4F7B', 125, 0.9, 1.15), R('Roxa', '#8752C8', 50, 0.9, 1), R('Laranja', '#FF7A1F', 170, 1.2, 1.3)] },
    { id: 'menina-1', nome: 'Menina', w: 1024, h: 1536, rosto: [212, 10, 600, 600], busto: [112, 0, 800, 1000],
      roupas: [R('Amarela', '#F7C51E', 0, 1, 1), R('Laranja', '#FF9A1F', -22, 1.1, 1), R('Verde', '#3FA535', 60, 0.9, 0.8),
               R('Azul', '#2490D6', 175, 1.3, 0.72), R('Roxa', '#A35BD6', -125, 0.9, 0.8), R('Rosa', '#F27BB5', -75, 1, 0.95)] },
    { id: 'menina-trancas-1', nome: 'Menina de tranças', w: 560, h: 1004, rosto: [60,  0,  448,  448], busto: [0,  0,  560,  700],
      roupas: [R('Amarela', '#fbb81a', 0, 1, 1.0), R('Azul', '#2b8daa', 161, 1.1, 0.67), R('Vermelha', '#e07766', -49, 1.35, 0.88), R('Verde', '#1daf2e', 72, 1.1, 0.72), R('Rosa', '#e07289', -59, 1.35, 0.88), R('Roxa', '#8d518d', -135, 1.1, 0.55)] },
    { id: 'menino-crespo-1', nome: 'Menino de cabelo crespo', w: 522, h: 1004, rosto: [73,  0,  417,  417], busto: [0,  0,  522,  652],
      roupas: [R('Azul', '#3b94d0', 0, 1, 1.0), R('Vermelha', '#e05457', 149, 1.35, 0.88), R('Verde', '#34a833', -90, 1.1, 1.01), R('Rosa', '#d8566d', 139, 1.1, 0.87), R('Roxa', '#8055b9', 63, 1.1, 0.76), R('Laranja', '#e87e37', -180, 1.1, 1.08)] },
    { id: 'menina-loira-1', nome: 'Menina loira', w: 550, h: 998, rosto: [63,  0,  440,  440], busto: [0,  0,  550,  687],
      roupas: [R('Roxa', '#c08dcf', 0, 1, 1.0), R('Azul', '#358ec1', -83, 2.0, 0.81), R('Vermelha', '#e06c74', 66, 2.0, 0.88), R('Verde', '#3ea639', -172, 2.0, 0.87), R('Rosa', '#e06985', 57, 2.0, 0.88), R('Laranja', '#e27f41', 98, 2.0, 0.92)] },
    { id: 'menino-indigena-1', nome: 'Menino indígena', w: 530, h: 1024, rosto: [81,  0,  424,  424], busto: [0,  0,  530,  662],
      roupas: [R('Verde', '#4d8d3c', 0, 1, 1.0), R('Azul', '#2d89c1', 97, 1.37, 1.0), R('Vermelha', '#c55157', -114, 1.37, 0.88), R('Rosa', '#cf536c', -124, 1.37, 0.92), R('Roxa', '#7a53b3', 160, 1.37, 0.81), R('Laranja', '#e17838', -83, 1.37, 1.14)] },
    { id: 'menina-ruiva-1', nome: 'Menina ruiva de óculos', w: 588, h: 1026, rosto: [52,  0,  470,  470], busto: [0,  0,  588,  735],
      roupas: [R('Coral', '#f6706d', 0, 1, 1.0), R('Azul', '#1698d8', -157, 1.36, 0.92), R('Verde', '#2ab319', 114, 1.36, 0.99), R('Rosa', '#d85078', -17, 1.36, 0.85), R('Roxa', '#7f55bc', -94, 1.36, 0.74), R('Laranja', '#ff792c', 24, 1.36, 1.05)] },
    { id: 'menino-cadeira-1', nome: 'Menino na cadeira de rodas', w: 626, h: 1036, rosto: [89,  0,  500,  500], busto: [0,  0,  626,  782],
      roupas: [R('Laranja', '#f77110', 0, 1, 1.0), R('Azul', '#089cf8', 179, 1.1, 0.98), R('Vermelha', '#e04644', -31, 1.35, 0.88), R('Verde', '#03c30e', 91, 1.1, 1.05), R('Rosa', '#e54b6a', -41, 1.1, 0.9), R('Roxa', '#9a4fc9', -117, 1.1, 0.79)] }
  ];
  var TAM = {"menina-1":{"acenando":[238,414],"apontando":[279,416],"apresentando":[282,431],"bracos-abertos":[320,411],"estrela":[224,469],"joinha":[218,424],"livro":[229,425],"pensando":[220,431],"pulando":[280,331],"voando":[347,340]},"menino-1":{"acenando":[228,412],"apontando":[239,410],"apresentando":[232,431],"bracos-abertos":[319,414],"estrela":[160,467],"joinha":[195,434],"livro":[199,454],"pensando":[187,433],"pulando":[277,330],"voando":[345,336]}};
  M.AVATAR_FIGURAS = FIGURAS; M.AVATAR_POSES = POSES;
  M.AVATAR_OPCOES = { figura: FIGURAS.map(function (f) { return f.id; }) };
  M.avatarPadrao = function () { return { figura: FIGURAS[0].id, roupa: 0 }; };

  var MENINA = { chiquinhas: 1, comprido: 1, tranca: 1 };
  function figuraDe(av) {
    av = av || {};
    for (var i = 0; i < FIGURAS.length; i++) if (FIGURAS[i].id === av.figura) return FIGURAS[i];
    return av.cabelo && MENINA[av.cabelo] ? FIGURAS[1] : FIGURAS[0];
  }
  M.avatarFigura = figuraDe;
  M.avatarRoupas = function (id) { return figuraDe({ figura: id }).roupas; };

  var uid = 0;
  /* opt.pose = uma das POSES: a criança inteira nessa pose, com a mesma cor de roupa */
  M.avatarSVG = function (av, opt) {
    av = av || M.avatarPadrao(); opt = opt || {};
    var f = figuraDe(av), r = f.roupas[av.figura === f.id ? av.roupa : 0] || f.roupas[0], id = 'meav' + (++uid);
    var t = opt.pose && TAM[f.id] && TAM[f.id][opt.pose], nome = t ? 'poses/' + f.id + '-' + opt.pose : f.id, w = t ? t[0] : f.w, hh = t ? t[1] : f.h;
    var vb = t ? [0, 0, w, hh] : opt.rosto ? f.rosto : opt.busto ? f.busto : [0, 0, f.w, f.h];
    var img = function (src, extra) { return '<image href="' + BASE + src + '" x="0" y="0" width="' + w + '" height="' + hh + '" preserveAspectRatio="none"' + (extra || '') + '/>'; };
    var filtro = r.giro === 0 && r.sat === 1 && r.luz === 1 ? '' :
      '<filter id="' + id + '" color-interpolation-filters="sRGB"><feColorMatrix type="hueRotate" values="' + r.giro + '"/><feColorMatrix type="saturate" values="' + r.sat + '"/>'
      + '<feComponentTransfer><feFuncR type="linear" slope="' + r.luz + '"/><feFuncG type="linear" slope="' + r.luz + '"/><feFuncB type="linear" slope="' + r.luz + '"/></feComponentTransfer></filter>';
    var anima = opt.pose && !t ? (opt.pose === 'pulando' || opt.pose === 'voando' ? ' me-pula' : ' me-acena') : '';
    return '<svg class="me-avatar' + anima + '" viewBox="' + vb.join(' ') + '" preserveAspectRatio="xMidYMid ' + (!t && (opt.rosto || opt.busto) ? 'slice' : 'meet') + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + (opt.rotulo || 'Personagem') + '">'
      + (filtro ? '<defs>' + filtro + '</defs>' : '') + img(nome + '.webp') + img(nome + '-camisa.webp', filtro ? ' filter="url(#' + id + ')"' : '') + '</svg>';
  };
})();
