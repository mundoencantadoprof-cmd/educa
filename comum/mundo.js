/* Mundo Encantado: base comum de todos os mundos.
   Guarda, SÓ NESTE APARELHO (localStorage), as estrelas, figurinhas, medalhas e a última
   atividade de cada criança, a escolha Pré I / Pré II e as opções de sensibilidade
   (menos movimento e sem som). Nada sai do aparelho: o site não guarda dado da criança.
   Sem ranking, sem vidas, sem punição: aqui só se ganha, nunca se perde.
   Como usar: veja /comum/LEIA-ME.md (ou padrao-dos-mundos.md). */
(function () {
  'use strict';
  var CHAVE = 'me:passaporte', VERSAO = 1;

  /* ---------- os 30 mundos (5 mapas) ---------- */
  var MAPAS = [
    { id: 'descobertas', nome: 'Reino das Descobertas', emoji: '🏰', cor: '#2490D6' },
    { id: 'natureza', nome: 'Planeta Natureza', emoji: '🌳', cor: '#3FA535' },
    { id: 'eu', nome: 'Eu e o Meu Mundo', emoji: '❤️', cor: '#EE4F7B' },
    { id: 'brasil', nome: 'Brasil Encantado', emoji: '🎭', cor: '#F7A823' },
    { id: 'aventuras', nome: 'Aventuras e Imaginação', emoji: '🚀', cor: '#8752C8' }
  ];
  // id = nome da pasta do mundo no site (/numeros/, /natureza/...). guia = personagem do mundo.
  var MUNDOS = [
    ['letras', 'Brincando com as Letras', '🔤', 'descobertas', 'Lola, a corujinha leitora'],
    ['numeros', 'O Reino dos Números', '🔢', 'descobertas', 'Nino, o coelhinho curioso'],
    ['cores', 'O Vale das Cores', '🎨', 'descobertas', 'Pingo, o camaleão artista'],
    ['formas', 'A Cidade das Formas', '🔷', 'descobertas', ''],
    ['desafios', 'A Ilha dos Desafios', '🧩', 'descobertas', 'Tico, o robozinho inventor'],
    ['historias', 'A Floresta das Histórias', '📚', 'descobertas', ''],
    ['natureza', 'Guardiões Mirins da Natureza', '🌱', 'natureza', 'Tuca, a tartaruguinha protetora'],
    ['animais', 'O Reino dos Animais', '🦁', 'natureza', ''],
    ['jardim', 'O Jardim das Descobertas', '🌻', 'natureza', 'Bibi, a abelhinha jardineira'],
    ['mar', 'O Fundo do Mar', '🐠', 'natureza', 'Dudi, o golfinho aventureiro'],
    ['gotinha', 'A Aventura da Gotinha', '💧', 'natureza', 'Guti, a gotinha viajante'],
    ['laboratorio', 'O Laboratório dos Pequenos Cientistas', '🔬', 'natureza', 'Fifi, a raposinha investigadora'],
    ['emocoes', 'O Jardim das Emoções', '🌷', 'eu', 'Bento, o ursinho acolhedor'],
    ['bem-estar', 'Turminha do Bem-Estar', '🍎', 'eu', ''],
    ['corpo', 'A Ilha do Corpo Humano', '🧒', 'eu', ''],
    ['casa', 'Minha Casa, Minha Família', '🏡', 'eu', ''],
    ['amizade', 'A Vila da Amizade', '🤝', 'eu', 'Dengo, o elefantinho gentil'],
    ['todas-as-cores', 'O Mundo de Todas as Cores', '🌈', 'eu', ''],
    ['tradicoes', 'Baú das Tradições', '🎁', 'brasil', ''],
    ['brasil', 'Viajando pelo Brasil', '🇧🇷', 'brasil', 'Lelé, a ararinha viajante'],
    ['afro', 'Tesouros Afro-Brasileiros', '🪘', 'brasil', ''],
    ['indigenas', 'Saberes dos Povos Indígenas', '🌿', 'brasil', ''],
    ['quintal', 'O Quintal das Brincadeiras', '🪁', 'brasil', 'Kiko, o macaquinho brincalhão'],
    ['calendario', 'O Calendário Encantado', '🎉', 'brasil', ''],
    ['galaxia', 'A Galáxia Encantada', '🚀', 'aventuras', 'Zizi, a pequena astronauta'],
    ['cidade', 'A Cidade em Movimento', '🚦', 'aventuras', ''],
    ['profissoes', 'A Vila das Profissões', '👩‍🚒', 'aventuras', ''],
    ['sons', 'A Floresta dos Sons', '🎵', 'aventuras', ''],
    ['atelie', 'O Ateliê dos Pequenos Artistas', '🖌️', 'aventuras', ''],
    ['tempo', 'A Máquina do Tempo', '⏰', 'aventuras', '']
  ].map(function (m) { return { id: m[0], nome: m[1], emoji: m[2], mapa: m[3], guia: m[4], url: '/' + m[0] + '/' }; });
  MUNDOS[0].url = '/letras/';

  /* ---------- medalhas: ganhas sozinhas pelo que a criança fez ----------
     quando(c) recebe o perfil da criança e devolve true. Um mundo também pode dar
     uma medalha direto com Mundo.medalha('id'). */
  function figs(c, ids) { var n = 0; ids.forEach(function (i) { var m = c.mundos[i]; if (m) n += Object.keys(m.figurinhas || {}).length; }); return n; }
  function feitas(c, ids) { var n = 0; ids.forEach(function (i) { var m = c.mundos[i]; if (m) n += Object.keys(m.feitas || {}).length; }); return n; }
  var MEDALHAS = [
    { id: 'explorador-letras', nome: 'Explorador das Letras', emoji: '🔤', cor: '#EE4F7B', como: 'Ganhar figurinhas em 3 trilhas das letras.',
      quando: function (c) { return (c.letras || []).filter(function (t) { return t.feitas > 0; }).length >= 3; } },
    { id: 'amigo-numeros', nome: 'Amigo dos Números', emoji: '🔢', cor: '#2490D6', como: 'Brincar em 3 desafios dos números.',
      quando: function (c) { return feitas(c, ['numeros']) >= 3; } },
    { id: 'guardiao-natureza', nome: 'Guardião da Natureza', emoji: '🌱', cor: '#3FA535', como: 'Fazer 3 missões da natureza.',
      quando: function (c) { return feitas(c, ['natureza', 'animais', 'jardim', 'mar', 'gotinha']) >= 3; } },
    { id: 'pequeno-cientista', nome: 'Pequeno Cientista', emoji: '🔬', cor: '#16A3B0', como: 'Fazer 3 experiências no laboratório.',
      quando: function (c) { return feitas(c, ['laboratorio']) >= 3; } },
    { id: 'viajante-brasil', nome: 'Viajante do Brasil', emoji: '🇧🇷', cor: '#F7A823', como: 'Visitar as cinco regiões do Brasil.',
      quando: function (c) { var m = c.mundos.brasil; if (!m) return false; var r = {}; Object.keys(m.figurinhas || {}).forEach(function (k) { var g = m.figurinhas[k].grupo; if (g) r[g] = 1; }); return Object.keys(r).length >= 5; } },
    { id: 'mestre-gentileza', nome: 'Mestre da Gentileza', emoji: '💗', cor: '#E0457B', como: 'Brincar em 3 atividades de convivência.',
      quando: function (c) { return feitas(c, ['emocoes', 'amizade', 'todas-as-cores', 'casa']) >= 3; } },
    { id: 'artista-encantado', nome: 'Artista Encantado', emoji: '🎨', cor: '#8752C8', como: 'Fazer 3 criações artísticas.',
      quando: function (c) { return feitas(c, ['atelie', 'cores']) >= 3; } },
    { id: 'explorador-mapas', nome: 'Explorador dos Mapas', emoji: '🗺️', cor: '#1B6FB0', como: 'Visitar mundos de 3 mapas diferentes.',
      quando: function (c) { var r = {}; Object.keys(c.mundos).forEach(function (i) { var m = mundo(i); if (m && c.mundos[i].visitas) r[m.mapa] = 1; }); if ((c.letras || []).some(function (t) { return t.feitas; })) r.descobertas = 1; return Object.keys(r).length >= 3; } },
    { id: 'colecionador', nome: 'Colecionador de Figurinhas', emoji: '🌟', cor: '#F2B33D', como: 'Juntar 20 figurinhas no álbum.',
      quando: function (c) { return totalFigs(c) >= 20; } }
  ];

  /* ---------- progresso que o Brincando com as Letras já guarda (bcl:prog*) ----------
     Não é copiado nem apagado: o passaporte só LÊ, para ninguém perder nada. */
  var LETRAS = [["trilha","Trilha do Meu Nome","prog",[["cracha","🦊"],["inicial","🐼"],["pintar","🦜"],["montar","🐧"],["amigos","🐵"],["igual","🦉"],["pescaria","🐙"],["bingo","🦁"],["caixa","🐢"],["caca","🦋"],["alfabeto","🐨"],["imagem","🦄"],["historia","🐳"]]],["familia","Minha Família","progF",[["quem","🐶"],["minha","🐱"],["palavra","🦊"],["primeira","🐼"],["caca","🦋"],["igual","🐵"],["completa","🐧"],["monta","🦉"],["perdidas","🐢"],["iguais","🐙"],["tamanho","🦒"],["nomes","🦁"],["letras","🦄"],["album","🐨"],["historia","🐳"]]],["escola","Minha Escola","progE",[["caminho","🐞"],["mochila","🐻"],["chamada","🦊"],["rotina","🐼"],["etiquetas","🐰"],["estojo","🦜"],["palmas","🐵"],["rimas","🦉"],["quadro","🐧"],["giz","🐢"],["calendario","🦁"],["lista","🐨"],["combinados","🐬"],["biblioteca","🦄"],["historia","🐳"],["carteirinha","🦋"]]],["bichos","Bichos do Jardim","progB",[["quem","🐞"],["som","🐸"],["adivinha","🐌"],["flor","🦋"],["igual","🐱"],["memoria","🐶"],["pulos","🦗"],["rima","🐦"],["fila","🐜"],["voou","🪱"],["rastro","🐛"],["ficha","🕷️"],["verso","🐥"],["historia","🐝"],["meubicho","🐔"]]],["comidas","Da Feira para Casa","progC",[["caminho","sacola"],["feira","maca"],["adivinha","banana"],["onde","vaca"],["cesta","cesta"],["lista","tomate"],["igual","bolo"],["massa","pao"],["rima","pipoca"],["rotulos","mel"],["sopa","sopa"],["farinha","ovo"],["receita","laranja"],["cardapio","salada"],["historia","panela"],["pizza","queijo"]]],["festa","Festa de Aniversário","progA",[["caminho","presente"],["salao","bolof"],["adivinha","vela"],["mesa","suco"],["baloes","balao"],["lista","bala"],["palmas","apito"],["rima","chapeu"],["igual","brigadeiro"],["presentes","urso"],["varal","convite"],["glace","granulado"],["convite","chapeu"],["cartao","livro"],["historia","balao"],["meubolo","bolof"]]],["brincar","Brincadeira Preferida","progP",[["caminho","bola"],["parque","gangorra"],["adivinha","piao"],["esconde","urso"],["amarelinha","dado"],["caixa","carro"],["corda","peteca"],["rima","martelo"],["igual","balde"],["etiquetas","boneca"],["massinha","castelo"],["areia","castelo"],["cantiga","tambor"],["bilhete","bola"],["historia","🌳"],["preferida","amarelinha"]]],["parlendas","Parlendas","progL",[["caminho","lenco"],["cena","cipo"],["qual","chuva"],["uni","🌷"],["caca","lenco"],["dedo","coracao"],["rima","🪱"],["comeco","🐔"],["trocada","coruja"],["cade","boi"],["falta","boi"],["memoria","agua"],["siga","sorvete"],["ler","pipoca"],["historia","lenco"],["invente","livro"]]],["contos","Contos","progT",[["caminho","varinha"],["quemdisse","chapeu"],["erauma","fafa"],["porquinhos","tijolo"],["pegadas","lobo"],["capas","cachinhos"],["chapeu","cesta"],["cesta","vovo"],["orelhas","🐦"],["cachinhos","mingau"],["placas","castelo"],["nomes","ursobebe"],["varinha","fafa"],["reconto","cesta"],["ese","🪁"],["meuconto","livro"]]],["roda","Cantigas de Roda","progR",[["caminho","chocalho"],["escute","flauta"],["sombra","bilboque"],["roda","boneca"],["xilofone","sino"],["prateleira","carro"],["girar","tambor"],["rimapar","boneca"],["comprida","boi"],["portas","dado"],["blocos","cavalinho"],["fita","peteca"],["cartaz","pandeiro"],["versos","roda"],["historia","roda"],["minhacantiga","chocalho"]]]]
;
  var FIGLETRA = { agua: '💧', amarelinha: '🔢', apito: '📯', bala: '🍬', balao: '🎈', balde: '🪣', banana: '🍌', bilboque: '🪀', boi: '🐂', bola: '⚽', bolo: '🍰', bolof: '🎂', boneca: '🪆', brigadeiro: '🍫', cachinhos: '👧', carro: '🚗', castelo: '🏰', cavalinho: '🐴', cesta: '🧺', chapeu: '🥳', chocalho: '🪇', chuva: '🌧️', cipo: '🌿', convite: '💌', coracao: '❤️', coruja: '🦉', dado: '🎲', fafa: '🧚', flauta: '🪈', gangorra: '🛝', granulado: '🧁', laranja: '🍊', lenco: '🧣', livro: '📖', lobo: '🐺', maca: '🍎', martelo: '🔨', mel: '🍯', mingau: '🥣', ovo: '🥚', pandeiro: '🪘', panela: '🍲', pao: '🍞', peteca: '🏸', piao: '🌀', pipoca: '🍿', presente: '🎁', queijo: '🧀', roda: '🎠', sacola: '🛍️', salada: '🥗', sino: '🔔', sopa: '🍜', sorvete: '🍦', suco: '🧃', tambor: '🥁', tijolo: '🧱', tomate: '🍅', urso: '🧸', ursobebe: '🐻', vaca: '🐄', varinha: '🪄', vela: '🕯️', vovo: '👵' };
  function lerBcl(k, d) { try { var v = localStorage.getItem('bcl:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function gravarBcl(k, v) { try { localStorage.setItem('bcl:' + k, JSON.stringify(v)); } catch (e) {} }
  function letrasDe(nome) {
    return LETRAS.map(function (t) {
      var all = lerBcl(t[2], {}) || {}, p = all[nome] || {}, s = p.s || {};
      var fs = t[3].filter(function (g) { return s[g[0]]; }).map(function (g) { return { id: t[0] + ':' + g[0], emoji: FIGLETRA[g[1]] || g[1] }; });
      return { id: t[0], nome: t[1], url: '/letras/' + t[0] + '.html', total: t[3].length, feitas: fs.length, estrelas: p.t || 0, figurinhas: fs };
    });
  }
  function nomesLetras() { var n = {}; LETRAS.forEach(function (t) { Object.keys(lerBcl(t[2], {}) || {}).forEach(function (k) { if (k) n[k] = 1; }); }); return Object.keys(n); }

  /* ---------- armazenamento ---------- */
  function ler() { try { var d = JSON.parse(localStorage.getItem(CHAVE) || 'null'); if (d && d.v === VERSAO && d.criancas) return d; } catch (e) {} return { v: VERSAO, criancas: {}, ajustes: {} }; }
  function gravar(d) { try { localStorage.setItem(CHAVE, JSON.stringify(d)); } catch (e) {} }
  var VISITANTE = '_';
  function nomeAtual() { var n = lerBcl('nome', ''); return (typeof n === 'string' && n.trim()) ? n.trim() : VISITANTE; }
  function novoPerfil() { return { avatar: null, nivel: null, mundos: {}, medalhas: {}, favoritas: [], descobertas: [], ultima: null, criado: Date.now() }; }
  function perfil(d, nome) { nome = nome || nomeAtual(); if (!d.criancas[nome]) d.criancas[nome] = novoPerfil(); return d.criancas[nome]; }
  function mundoDo(p, id) { if (!p.mundos[id]) p.mundos[id] = { visitas: 0, estrelas: 0, figurinhas: {}, feitas: {}, ultima: null }; return p.mundos[id]; }
  function mundo(id) { for (var i = 0; i < MUNDOS.length; i++) if (MUNDOS[i].id === id) return MUNDOS[i]; return null; }
  function totalFigs(c) { var n = 0; Object.keys(c.mundos).forEach(function (i) { n += Object.keys(c.mundos[i].figurinhas || {}).length; }); (c.letras || []).forEach(function (t) { n += t.feitas; }); return n; }

  var atual = null; // id do mundo aberto nesta página
  function avisar(tipo, dados) { try { window.dispatchEvent(new CustomEvent('mundo:mudou', { detail: { tipo: tipo, dados: dados || null } })); } catch (e) {} }
  function mexer(fn) { var d = ler(), p = perfil(d); var r = fn(p, d); conferirMedalhas(p); gravar(d); return r; }
  function conferirMedalhas(p) {
    var c = { mundos: p.mundos, letras: p === null ? [] : letrasDe(nomeDoPerfil(p)) }, novas = [];
    MEDALHAS.forEach(function (m) { if (!p.medalhas[m.id] && m.quando(c)) { p.medalhas[m.id] = Date.now(); novas.push(m); } });
    novas.forEach(function (m) { setTimeout(function () { avisar('medalha', m); }, 0); });
    return novas;
  }
  var _nomes = new WeakMap();
  function nomeDoPerfil(p) { return _nomes.get(p) || nomeAtual(); }

  /* ---------- sensibilidade: menos movimento e som ----------
     Guardados nos mesmos lugares que as Letras já usam (bcl:acc.calmo e bcl:som),
     então ligar num mundo liga em todos. */
  function calmo() { var a = lerBcl('acc', null); if (a && typeof a.calmo === 'boolean') return a.calmo; try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  function som() { return lerBcl('som', true) !== false; }
  function ajuste(k, d) { var a = ler().ajustes || {}; return k in a ? a[k] : d; }
  function baixo() { return !!ajuste('baixo', false); }
  function volume() { var v = Number(ajuste('volume', 0.8)); return isNaN(v) ? 0.8 : Math.max(0, Math.min(1, v)); }
  function aplicar() {
    var h = document.documentElement; if (!h) return;
    h.classList.toggle('me-calmo', calmo() || baixo());
    h.classList.toggle('me-baixo', baixo());
    h.classList.toggle('me-sem-som', !som());
    h.setAttribute('data-nivel', nivel());
  }
  function nivel() { var d = ler(), p = d.criancas[nomeAtual()]; return (p && p.nivel) || (d.ajustes && d.ajustes.nivel) || 'pre1'; }

  /* fala da Lumi (voz do aparelho, em português). Respeita o botão de som. */
  var vozPt = null;
  /* A Lumi é uma fada: a fala usa sempre uma voz feminina em português (Francisca ou Maria no Windows,
     Luciana no iPhone, Google português no Android). Se o aparelho só tiver voz masculina, o tom sobe. */
  var VOZ_FEM = /francisca|thalita|maria|luciana|leila|yara|vit[oó]ria|brenda|elza|fernanda|giovanna|manuela|let[ií]cia|raquel|camila|joana|google portugu[eê]s|female|feminin|mulher/i,
      VOZ_MASC = /daniel|ant[oô]nio|felipe|val[eé]rio|humberto|donato|f[aá]bio|julio|nicolau|male|masculin|homem/i,
      PREF = ['francisca', 'thalita', 'google', 'luciana', 'maria'];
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
  var vozFem = false;
  try { acharVoz(); speechSynthesis.addEventListener('voiceschanged', acharVoz); } catch (e) {}
  var ultimaFala = '';
  function falar(texto, guardar) {
    if (guardar !== false && texto) ultimaFala = texto;
    if (!som() || !texto || volume() === 0) return;
    try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(texto); u.lang = 'pt-BR'; if (vozPt) u.voice = vozPt; u.volume = volume(); u.rate = lerBcl('vel', 0.95) || 0.95; u.pitch = vozFem ? 1.15 : 1.35; speechSynthesis.speak(u); } catch (e) {}
  }

  /* ---------- o que os mundos chamam ---------- */
  var Mundo = {
    MAPAS: MAPAS, MUNDOS: MUNDOS, MEDALHAS: MEDALHAS,
    mundo: mundo,

    /* Chame uma vez ao abrir o mundo. Conta a visita e aplica as opções de sensibilidade.
       o.selo = endereço do carimbo do mundo para o passaporte (ex.: '/numeros/selo.svg'). */
    iniciar: function (id, o) {
      atual = id; o = o || {};
      mexer(function (p) { var m = mundoDo(p, id); m.visitas++; m.vistoEm = Date.now(); if (o.selo) m.selo = o.selo; });
      aplicar(); return Mundo.crianca();
    },
    crianca: function () {
      var n = nomeAtual(), d = ler(), p = d.criancas[n] || novoPerfil();
      return { nome: n === VISITANTE ? '' : n, avatar: p.avatar, nivel: nivel() };
    },
    nivel: nivel,
    pre2: function () { return nivel() === 'pre2'; },
    calmo: function () { return calmo() || baixo(); },
    som: som,
    volume: function () { return som() ? volume() : 0; },   // 0 a 1: multiplique o volume dos seus sons por isto
    baixoEstimulo: baixo,                                     // true: sem música de fundo, sem brilhos, cores calmas
    musica: function () { return som() && !baixo() && volume() > 0; },
    falar: falar,
    /* Orientação narrada da atividade: fala e guarda para o botão "ouvir de novo". */
    orientar: function (texto) { falar(texto); avisar('orientacao', texto); },
    repetir: function () { falar(ultimaFala, false); },
    calar: function () { try { speechSynthesis.cancel(); } catch (e) {} },

    /* +n estrelas no mundo atual (um acerto = 1 estrela). */
    estrela: function (n) { n = n || 1; return mexer(function (p) { mundoDo(p, atual).estrelas += n; }); },

    /* Figurinha nova no álbum. Devolve true se é nova, false se a criança já tinha.
       info = { img:'/mar/figurinhas/peixe.webp' (ou svg:'<svg…>'), nome:'Peixe-palhaço',
       grupo:'norte' (opcional, p.ex. região), emoji:'🐠' (só reserva, se não houver desenho) } */
    figurinha: function (id, info) {
      info = info || {}; var nova = false;
      mexer(function (p) { var f = mundoDo(p, atual).figurinhas; if (!f[id]) { nova = true; f[id] = { emoji: info.emoji || '', img: info.img || '', svg: info.svg || '', nome: info.nome || '', grupo: info.grupo || '', em: Date.now() }; } });
      if (nova) avisar('figurinha', { mundo: atual, id: id, info: info });
      return nova;
    },

    /* A criança terminou uma atividade. Junta tudo numa chamada:
       Mundo.terminei('pescaria', { titulo:'Pescaria Encantada', estrelas:3,
         figurinha:{ id:'peixe', emoji:'🐟', nome:'Peixinho' }, descoberta:'Contei 5 peixinhos!' }) */
    terminei: function (atividade, o) {
      o = o || {}; var nova = false;
      mexer(function (p) {
        var m = mundoDo(p, atual); m.feitas[atividade] = (m.feitas[atividade] || 0) + 1;
        if (o.estrelas) m.estrelas += o.estrelas;
        if (o.descoberta) { p.descobertas.unshift({ mundo: atual, texto: o.descoberta, em: Date.now() }); p.descobertas = p.descobertas.slice(0, 60); }
      });
      if (o.figurinha) nova = Mundo.figurinha(o.figurinha.id || atividade, o.figurinha);
      Mundo.parei(atividade, o);
      return nova;
    },

    /* Lembra onde a criança parou (botão "Continuar de onde parei" do passaporte). */
    parei: function (atividade, o) {
      o = o || {}; var url = o.url || (location.pathname + location.search + (atividade ? '#' + atividade : ''));
      mexer(function (p) { var u = { mundo: atual, atividade: atividade, titulo: o.titulo || '', url: url, em: Date.now() }; mundoDo(p, atual).ultima = u; p.ultima = u; });
    },

    /* Dá uma medalha direto (as do catálogo também chegam sozinhas). */
    medalha: function (id) { var nova = false; mexer(function (p) { if (!p.medalhas[id]) { p.medalhas[id] = Date.now(); nova = true; } }); if (nova) avisar('medalha', MEDALHAS.filter(function (m) { return m.id === id; })[0] || { id: id }); return nova; },

    /* Coração de atividade favorita. ligar = true/false (sem valor: inverte). Devolve o estado. */
    favorita: function (atividade, o, ligar) {
      o = o || {}; var key = atual + ':' + atividade, on;
      mexer(function (p) {
        var i = -1; p.favoritas.forEach(function (f, j) { if (f.id === key) i = j; });
        on = typeof ligar === 'boolean' ? ligar : i < 0;
        if (on && i < 0) p.favoritas.unshift({ id: key, mundo: atual, titulo: o.titulo || atividade, emoji: o.emoji || '', url: o.url || location.pathname + '#' + atividade, em: Date.now() });
        if (!on && i >= 0) p.favoritas.splice(i, 1);
      });
      return on;
    },
    eFavorita: function (atividade) { var p = ler().criancas[nomeAtual()]; return !!(p && p.favoritas.some(function (f) { return f.id === atual + ':' + atividade; })); },

    /* Quanto a criança já fez no mundo atual (para desenhar o mapa do mundo). */
    progresso: function (id) { var p = ler().criancas[nomeAtual()], m = p && p.mundos[id || atual]; return m ? JSON.parse(JSON.stringify(m)) : { visitas: 0, estrelas: 0, figurinhas: {}, feitas: {}, ultima: null }; },

    /* ----- usado pelo passaporte ----- */
    _ler: ler, _gravar: gravar, _perfil: perfil, _nomeAtual: nomeAtual, _letras: letrasDe, _VISITANTE: VISITANTE,
    criancas: function () { var d = ler(), n = {}; Object.keys(d.criancas).forEach(function (k) { if (k !== VISITANTE) n[k] = 1; }); nomesLetras().forEach(function (k) { n[k] = 1; }); var c = lerBcl('nome', ''); if (c) n[c] = 1; return Object.keys(n).sort(function (a, b) { return a.localeCompare(b, 'pt'); }); },
    escolherCrianca: function (nome) {
      nome = (nome || '').trim(); if (!nome) return;
      var d = ler();
      if (d.criancas[VISITANTE] && !d.criancas[nome]) { d.criancas[nome] = d.criancas[VISITANTE]; delete d.criancas[VISITANTE]; gravar(d); } // o que fez sem nome passa para a criança
      gravarBcl('nome', nome); aplicar(); avisar('crianca', nome);
    },
    resumo: function (nome) {
      nome = nome || nomeAtual(); var d = ler(), p = perfil(d, nome); _nomes.set(p, nome);
      var letras = letrasDe(nome), novas = conferirMedalhas(p); if (novas.length) gravar(d);
      var est = 0, figsT = 0; Object.keys(p.mundos).forEach(function (i) { est += p.mundos[i].estrelas || 0; figsT += Object.keys(p.mundos[i].figurinhas || {}).length; });
      letras.forEach(function (t) { est += t.estrelas; figsT += t.feitas; });
      var ultima = p.ultima, lu = null;
      LETRAS.forEach(function () {}); // as Letras não guardam a hora: usamos a última do passaporte se houver
      return { nome: nome === VISITANTE ? '' : nome, perfil: JSON.parse(JSON.stringify(p)), letras: letras, estrelas: est, figurinhas: figsT, ultima: ultima || lu, novasMedalhas: novas };
    },
    salvarPerfil: function (nome, fn) { var d = ler(), p = perfil(d, nome); fn(p); gravar(d); avisar('perfil', nome); },
    ajustar: function (o) {
      if ('calmo' in o) { var a = lerBcl('acc', {}) || {}; a.calmo = !!o.calmo; gravarBcl('acc', a); }
      if ('som' in o) gravarBcl('som', !!o.som);
      if ('nivel' in o) { var d = ler(), p = perfil(d); p.nivel = o.nivel; gravar(d); }
      if ('volume' in o || 'baixo' in o) { var d2 = ler(); d2.ajustes = d2.ajustes || {}; if ('volume' in o) d2.ajustes.volume = Math.max(0, Math.min(1, Number(o.volume) || 0)); if ('baixo' in o) d2.ajustes.baixo = !!o.baixo; gravar(d2); }
      aplicar(); avisar('ajustes', o);
    },
    aplicar: aplicar
  };
  window.Mundo = Mundo;
  window.addEventListener('storage', function (e) { if (!e.key || e.key === CHAVE || /^bcl:(acc|som|nome)$/.test(e.key)) { aplicar(); avisar('fora'); } });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', aplicar); else aplicar();
})();
