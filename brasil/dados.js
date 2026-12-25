/* Viajando pelo Brasil: conteúdo pedagógico (nomes, adivinhas, fatos, receitas, sons).
   Todo texto é original. A criança ouve tudo (voz do aparelho); o texto escrito para ela vai em MAIÚSCULAS.
   Os exemplos de cada região mostram parte da diversidade do lugar; nenhum deles "é" a região inteira. */
window.BR_DADOS = (function () {
  var R = {};

  R.norte = {
    nome: 'Norte', cor: '#2E9E5B', cor2: '#C9EFD6', grupo: 'norte',
    estados: 'Acre, Amapá, Amazonas, Pará, Rondônia, Roraima e Tocantins',
    chegada: 'Chegamos ao Norte! Aqui tem a Floresta Amazônica e rios enormes. E tem cidades grandes também, como Belém e Manaus.',
    animais: [
      { id: 'boto', nome: 'Boto-cor-de-rosa', dicas: ['Eu moro no rio.', 'Sou cor-de-rosa.', 'Nado e subo para respirar.'], fato: 'O boto-cor-de-rosa nada nos rios da Amazônia.' },
      { id: 'preguica', nome: 'Preguiça', dicas: ['Eu sou bem devagar.', 'Fico pendurada nos galhos.', 'Durmo bastante.'], fato: 'A preguiça passa quase a vida toda em cima das árvores.' },
      { id: 'tucano', nome: 'Tucano', dicas: ['Eu sou uma ave.', 'Tenho um bico enorme e colorido.', 'Adoro frutinhas.'], fato: 'O tucano usa o bico grandão para pegar frutas.' },
      { id: 'peixeboi', nome: 'Peixe-boi', dicas: ['Sou grandão e calmo.', 'Moro na água.', 'Como plantinhas do rio.'], fato: 'O peixe-boi-da-amazônia come plantas que ficam na água.' }
    ],
    plantas: [
      { id: 'vitoria', nome: 'Vitória-régia', fato: 'A vitória-régia é uma folha enorme que boia no rio.', dica: 'Ela é redonda e boia na água.' },
      { id: 'acaizeiro', nome: 'Açaizeiro', fato: 'Do açaizeiro vem o açaí, uma frutinha roxa.', dica: 'É uma palmeira com cachos de frutinhas roxas.' },
      { id: 'castanheira', nome: 'Castanheira', fato: 'A castanheira é uma árvore altíssima que dá a castanha-do-pará.', dica: 'É uma árvore bem alta, com frutos redondos e duros.' }
    ],
    lugares: [
      { id: 'palafita', nome: 'Palafita', fato: 'A palafita é uma casa de pés altos. A água do rio passa por baixo.' },
      { id: 'canoa', nome: 'Canoa', fato: 'Na Amazônia muita gente viaja de barco pelos rios.' },
      { id: 'cidade_no', nome: 'Cidade', fato: 'No Norte tem cidades grandes, como Belém e Manaus.' }
    ],
    prato: { id: 'tacaca', nome: 'Tacacá', fato: 'O tacacá é servido quentinho numa cuia, no Pará e no Amazonas.',
      ing: [{ id: 'ing_tucupi', nome: 'Tucupi' }, { id: 'ing_jambu', nome: 'Jambu' }, { id: 'ing_goma', nome: 'Goma de tapioca' }, { id: 'ing_camarao', nome: 'Camarão' }] },
    instrumentos: [
      { id: 'curimbo', nome: 'Curimbó', som: 'tambor', fala: 'O curimbó é um tambor comprido. O tocador senta em cima dele!' },
      { id: 'maraca', nome: 'Maracá', som: 'chocalho', fala: 'O maracá é um chocalho. Chec, chec, chec!' },
      { id: 'banjo', nome: 'Banjo', som: 'banjo', fala: 'O banjo tem cordas. A gente belisca as cordas para tocar.' }
    ],
    dancas: [
      { id: 'danca_carimbo', nome: 'Carimbó', onde: 'no Pará', dica: 'As dançarinas giram saias rodadas e floridas.', fala: 'O carimbó é dançado no Pará. As saias rodadas giram ao som do tambor curimbó.' },
      { id: 'danca_boibumba', nome: 'Boi-bumbá', onde: 'em Parintins, no Amazonas', dica: 'Tem um boi enfeitado dançando.', fala: 'Em Parintins, no Amazonas, tem a grande festa do boi-bumbá, com bois enfeitados que dançam.' }
    ],
    brincadeira: 'peteca'
  };

  R.nordeste = {
    nome: 'Nordeste', cor: '#F08A24', cor2: '#FFE2C2', grupo: 'nordeste',
    estados: 'Alagoas, Bahia, Ceará, Maranhão, Paraíba, Pernambuco, Piauí, Rio Grande do Norte e Sergipe',
    chegada: 'Chegamos ao Nordeste! Aqui tem praias, a Caatinga e o sertão. E tem cidades grandes, como Salvador, Recife e Fortaleza.',
    animais: [
      { id: 'tatubola', nome: 'Tatu-bola', dicas: ['Tenho uma casca dura.', 'Moro na Caatinga.', 'Quando tenho medo, viro uma bola!'], fato: 'O tatu-bola se fecha como uma bolinha para se proteger.' },
      { id: 'carcara', nome: 'Carcará', dicas: ['Sou uma ave.', 'Tenho um topete na cabeça.', 'Meu bico é curvo.'], fato: 'O carcará voa alto e enxerga longe.' },
      { id: 'asabranca', nome: 'Asa-branca', dicas: ['Sou uma pomba.', 'Tenho uma mancha branca na asa.', 'Meu nome fala da minha asa.'], fato: 'A asa-branca é uma pomba que tem uma faixa branca na asa.' },
      { id: 'tartaruga', nome: 'Tartaruga-marinha', dicas: ['Eu nado no mar.', 'Tenho casco.', 'Boto meus ovos na areia da praia.'], fato: 'Nas praias do Nordeste, as tartarugas-marinhas botam ovos na areia.' }
    ],
    plantas: [
      { id: 'mandacaru', nome: 'Mandacaru', fato: 'O mandacaru é um cacto. Ele guarda água e aguenta o calor.', dica: 'É um cacto alto, com braços para cima.' },
      { id: 'cajueiro', nome: 'Cajueiro', fato: 'O cajueiro dá o caju. A castanha fica pendurada embaixo da fruta.', dica: 'É uma árvore com frutas vermelhas e amarelas.' },
      { id: 'coqueiro', nome: 'Coqueiro', fato: 'O coqueiro dá coco e cresce perto da praia.', dica: 'É uma palmeira alta que dá coco.' }
    ],
    lugares: [
      { id: 'jangada', nome: 'Jangada', fato: 'A jangada é um barco de pescador com uma vela grande.' },
      { id: 'cordel', nome: 'Cordel', fato: 'O cordel é um livrinho de poesia pendurado num barbante, como num varal.' },
      { id: 'cidade_ne', nome: 'Cidade', fato: 'No Nordeste tem casas antigas coloridas e prédios bem altos.' }
    ],
    prato: { id: 'baiao', nome: 'Baião de dois', fato: 'O baião de dois mistura arroz e feijão na mesma panela.',
      ing: [{ id: 'ing_arroz', nome: 'Arroz' }, { id: 'ing_feijaoverde', nome: 'Feijão-verde' }, { id: 'ing_queijocoalho', nome: 'Queijo coalho' }, { id: 'ing_coentro', nome: 'Coentro' }] },
    instrumentos: [
      { id: 'sanfona', nome: 'Sanfona', som: 'sanfona', fala: 'A sanfona abre e fecha, e o som sai lá de dentro.' },
      { id: 'zabumba', nome: 'Zabumba', som: 'zabumba', fala: 'A zabumba é um tambor grandão. Tum, tum!' },
      { id: 'triangulo', nome: 'Triângulo', som: 'triangulo', fala: 'O triângulo é de metal. Tlim, tlim, tlim!' }
    ],
    dancas: [
      { id: 'danca_frevo', nome: 'Frevo', onde: 'em Pernambuco', dica: 'Quem dança pula e segura uma sombrinha colorida.', fala: 'O frevo é de Pernambuco. Quem dança pula, gira e segura uma sombrinha colorida.' },
      { id: 'danca_forro', nome: 'Forró', onde: 'no Nordeste e em muitos lugares', dica: 'É dançado em par, juntinho.', fala: 'O forró é dançado em par, ao som da sanfona, da zabumba e do triângulo.' }
    ],
    brincadeira: 'piao'
  };

  R.centrooeste = {
    nome: 'Centro-Oeste', cor: '#D9A21B', cor2: '#FFF0C2', grupo: 'centro-oeste',
    estados: 'Goiás, Mato Grosso, Mato Grosso do Sul e o Distrito Federal',
    chegada: 'Chegamos ao Centro-Oeste! Aqui tem o Pantanal, o Cerrado e chapadas com cachoeiras. E aqui fica Brasília, a capital do Brasil.',
    animais: [
      { id: 'tuiuiu', nome: 'Tuiuiú', dicas: ['Sou uma ave bem alta.', 'Meu pescoço é preto.', 'Tenho um colar vermelho.'], fato: 'O tuiuiú é a ave símbolo do Pantanal.' },
      { id: 'onca', nome: 'Onça-pintada', dicas: ['Sou um felino grande.', 'Tenho manchas pelo corpo.', 'Sei nadar muito bem.'], fato: 'A onça-pintada é o maior felino das Américas.' },
      { id: 'capivara', nome: 'Capivara', dicas: ['Sou um roedor grandão.', 'Adoro ficar na água.', 'Ando em família.'], fato: 'A capivara é o maior roedor do mundo.' },
      { id: 'jacare', nome: 'Jacaré', dicas: ['Minha pele é dura.', 'Tenho dentes e um rabo comprido.', 'Tomo sol na beira da água.'], fato: 'O jacaré gosta de tomar sol para se esquentar.' }
    ],
    plantas: [
      { id: 'ipe', nome: 'Ipê-amarelo', fato: 'O ipê-amarelo fica todo coberto de flores amarelas.', dica: 'É uma árvore cheia de flores amarelas.' },
      { id: 'pequizeiro', nome: 'Pequizeiro', fato: 'O pequizeiro dá o pequi, uma fruta do Cerrado. Dentro tem espinhos: só se rói, sem morder!', dica: 'É uma árvore de frutos verdes e redondos.' },
      { id: 'buriti', nome: 'Buriti', fato: 'O buriti é uma palmeira que gosta de lugares com água.', dica: 'É uma palmeira de folhas abertas como um leque.' }
    ],
    lugares: [
      { id: 'chalana', nome: 'Chalana', fato: 'A chalana é um barco que navega pelos rios do Pantanal.' },
      { id: 'cachoeira', nome: 'Cachoeira', fato: 'Nas chapadas do Centro-Oeste há cachoeiras lindas.' },
      { id: 'cidade_co', nome: 'Brasília', fato: 'Brasília é a capital do Brasil e fica no Centro-Oeste.' }
    ],
    prato: { id: 'arrozpequi', nome: 'Arroz com pequi', fato: 'O arroz com pequi fica amarelinho e cheiroso. É muito feito em Goiás.',
      ing: [{ id: 'ing_arroz', nome: 'Arroz' }, { id: 'ing_pequi', nome: 'Pequi' }, { id: 'ing_frango', nome: 'Frango' }, { id: 'ing_cheiroverde', nome: 'Cheiro-verde' }] },
    instrumentos: [
      { id: 'violacocho', nome: 'Viola de cocho', som: 'viola', fala: 'A viola de cocho é feita de um tronco de madeira só.' },
      { id: 'ganza', nome: 'Ganzá', som: 'ganza', fala: 'O ganzá é um chocalho comprido. Chiq, chiq!' },
      { id: 'mocho', nome: 'Mocho', som: 'mocho', fala: 'O mocho é um banquinho de couro que vira tambor. Toc, toc!' }
    ],
    dancas: [
      { id: 'danca_siriri', nome: 'Siriri', onde: 'em Mato Grosso', dica: 'Dança de roda com palmas e saias floridas.', fala: 'O siriri é uma dança de roda de Mato Grosso, com palmas e saias floridas.' },
      { id: 'danca_cururu', nome: 'Cururu', onde: 'em Mato Grosso', dica: 'Os cantadores tocam viola e cantam em roda.', fala: 'No cururu, os cantadores tocam viola de cocho e ganzá e cantam em roda.' }
    ],
    brincadeira: 'bilboque'
  };

  R.sudeste = {
    nome: 'Sudeste', cor: '#2C82D2', cor2: '#CFE5FB', grupo: 'sudeste',
    estados: 'Espírito Santo, Minas Gerais, Rio de Janeiro e São Paulo',
    chegada: 'Chegamos ao Sudeste! Aqui tem serras, a Mata Atlântica, praias e cidades enormes, como São Paulo e Rio de Janeiro.',
    animais: [
      { id: 'mico', nome: 'Mico-leão-dourado', dicas: ['Sou pequenininho.', 'Tenho uma juba dourada.', 'Moro na Mata Atlântica.'], fato: 'O mico-leão-dourado vive na Mata Atlântica do Rio de Janeiro.' },
      { id: 'sabia', nome: 'Sabiá-laranjeira', dicas: ['Sou um passarinho.', 'Minha barriga é laranja.', 'Canto bonito de manhã.'], fato: 'O sabiá-laranjeira canta muito cedinho.' },
      { id: 'quati', nome: 'Quati', dicas: ['Tenho um focinho comprido.', 'Meu rabo é listrado.', 'Ando em bando.'], fato: 'O quati usa o focinho para procurar comida.' },
      { id: 'loboguara', nome: 'Lobo-guará', dicas: ['Minhas pernas são compridas e pretas.', 'Meu pelo é laranja.', 'Tenho orelhas grandes.'], fato: 'O lobo-guará adora uma fruta chamada lobeira.' }
    ],
    plantas: [
      { id: 'cafeeiro', nome: 'Pé de café', fato: 'O pé de café dá frutinhas vermelhas. Dentro delas está o grão de café.', dica: 'É um arbusto com frutinhas vermelhas.' },
      { id: 'jabuticabeira', nome: 'Jabuticabeira', fato: 'A jabuticaba nasce grudadinha no tronco da árvore.', dica: 'Tem frutinhas pretas grudadas no tronco.' },
      { id: 'manaca', nome: 'Manacá-da-serra', fato: 'O manacá-da-serra tem flores brancas, rosas e roxas ao mesmo tempo.', dica: 'É uma árvore com flores de três cores.' }
    ],
    lugares: [
      { id: 'trem', nome: 'Maria-fumaça', fato: 'A maria-fumaça é um trem antigo que solta fumaça.' },
      { id: 'casario', nome: 'Cidade antiga', fato: 'Em Minas Gerais há cidades antigas, com casinhas e igrejas de muito tempo atrás.' },
      { id: 'cidade_se', nome: 'Cidade grande', fato: 'São Paulo e Rio de Janeiro são cidades enormes, com muitos prédios.' }
    ],
    prato: { id: 'paodequeijo', nome: 'Pão de queijo', fato: 'O pão de queijo é de Minas Gerais e hoje é comido no Brasil todo.',
      ing: [{ id: 'ing_polvilho', nome: 'Polvilho' }, { id: 'ing_queijominas', nome: 'Queijo' }, { id: 'ing_leite', nome: 'Leite' }, { id: 'ing_ovo', nome: 'Ovo' }] },
    instrumentos: [
      { id: 'pandeiro', nome: 'Pandeiro', som: 'pandeiro', fala: 'O pandeiro tem um couro e platinelas que chacoalham.' },
      { id: 'surdo', nome: 'Surdo', som: 'surdo', fala: 'O surdo é um tambor grave. Ele marca o passo do samba. Bum, bum!' },
      { id: 'cuica', nome: 'Cuíca', som: 'cuica', fala: 'A cuíca faz um som engraçado, parece que está rindo: cuí, cuí!' }
    ],
    dancas: [
      { id: 'danca_samba', nome: 'Samba', onde: 'no Rio de Janeiro e em muitos lugares', dica: 'Se dança no pé, ao som do pandeiro.', fala: 'O samba se dança no pé, ao som do pandeiro, do surdo e da cuíca.' },
      { id: 'danca_congada', nome: 'Congada', onde: 'em Minas Gerais, São Paulo e outros lugares', dica: 'Tem tambores, fitas coloridas e coroas.', fala: 'A congada é uma festa afro-brasileira, com cortejo, tambores, fitas coloridas e coroas.' }
    ],
    brincadeira: 'gude'
  };

  R.sul = {
    nome: 'Sul', cor: '#8752C8', cor2: '#E6D9F7', grupo: 'sul',
    estados: 'Paraná, Rio Grande do Sul e Santa Catarina',
    chegada: 'Chegamos ao Sul! Aqui tem campos, serras com neblina, araucárias e as Cataratas do Iguaçu. No inverno faz bastante frio.',
    animais: [
      { id: 'gralha', nome: 'Gralha-azul', dicas: ['Sou uma ave azul.', 'Minha cabeça é preta.', 'Enterro pinhões, e deles nascem árvores.'], fato: 'A gralha-azul esconde pinhões na terra, e alguns viram araucárias.' },
      { id: 'queroquero', nome: 'Quero-quero', dicas: ['Sou uma ave dos campos.', 'Tenho um topete fininho.', 'Meu nome é o meu canto.'], fato: 'O quero-quero canta o próprio nome: quero-quero!' },
      { id: 'ovelha', nome: 'Ovelha', dicas: ['Tenho lã fofinha.', 'Faço béé.', 'Com a minha lã se faz blusa quentinha.'], fato: 'Nos campos do Sul tem muitas ovelhas.' },
      { id: 'pinguim', nome: 'Pinguim', dicas: ['Sou preto e branco.', 'Nado muito bem.', 'Às vezes chego nas praias do Sul no inverno.'], fato: 'No inverno, alguns pinguins-de-magalhães chegam nadando às praias do Sul.' }
    ],
    plantas: [
      { id: 'araucaria', nome: 'Araucária', fato: 'A araucária parece um guarda-chuva aberto. Ela dá o pinhão.', dica: 'É uma árvore alta com galhos que parecem um guarda-chuva.' },
      { id: 'ervamate', nome: 'Erva-mate', fato: 'Com as folhas da erva-mate se faz o chimarrão.', dica: 'São folhas verdes usadas numa cuia.' },
      { id: 'videira', nome: 'Videira', fato: 'A videira é a planta da uva. Tem muitas na Serra Gaúcha.', dica: 'É a planta que dá cachos de uva.' }
    ],
    lugares: [
      { id: 'cataratas', nome: 'Cataratas do Iguaçu', fato: 'As Cataratas do Iguaçu, no Paraná, são muitas cachoeiras juntinhas.' },
      { id: 'enxaimel', nome: 'Casa enxaimel', fato: 'A casa enxaimel tem madeira desenhada por fora. Famílias que vieram da Europa trouxeram esse jeito de construir.' },
      { id: 'cidade_su', nome: 'Cidade', fato: 'Curitiba, Florianópolis e Porto Alegre são cidades do Sul.' }
    ],
    prato: { id: 'cuca', nome: 'Cuca', fato: 'A cuca é um bolo com farofinha doce por cima. Famílias de origem alemã trouxeram a receita.',
      ing: [{ id: 'ing_farinha', nome: 'Farinha' }, { id: 'ing_ovo', nome: 'Ovo' }, { id: 'ing_acucar', nome: 'Açúcar' }, { id: 'ing_banana', nome: 'Banana' }] },
    instrumentos: [
      { id: 'gaita', nome: 'Gaita', som: 'gaita', fala: 'No Sul, a sanfona se chama gaita!' },
      { id: 'violao', nome: 'Violão', som: 'violao', fala: 'O violão tem seis cordas. Plim, plim!' },
      { id: 'bumbo', nome: 'Bumbo', som: 'bumbo', fala: 'O bumbo é um tambor de madeira e couro. Bum!' }
    ],
    dancas: [
      { id: 'danca_pezinho', nome: 'Pezinho', onde: 'no Rio Grande do Sul', dica: 'Os dançarinos mostram o pezinho.', fala: 'O pezinho é uma dança antiga do Rio Grande do Sul. Os pares mostram o pezinho, um de cada vez.' },
      { id: 'danca_fandango', nome: 'Fandango', onde: 'no Paraná e no Rio Grande do Sul', dica: 'Os dançarinos batem os tamancos no chão.', fala: 'No fandango, os dançarinos batem os tamancos no chão no ritmo da música.' }
    ],
    brincadeira: 'pipa'
  };

  var BRINQ = {
    peteca: { id: 'brinquedo_peteca', nome: 'Peteca', dica: 'Tem penas. Eu bato com a mão e ela voa.', fato: 'A peteca é uma brincadeira que veio dos povos indígenas. Hoje se brinca no Brasil todo.', anima: 'pula' },
    piao: { id: 'brinquedo_piao', nome: 'Pião', dica: 'Enrolo a cordinha, jogo no chão e ele gira, gira.', fato: 'O pião é de madeira. Quem consegue fazer ele girar na mão?', anima: 'gira' },
    bilboque: { id: 'brinquedo_bilboque', nome: 'Bilboque', dica: 'Tem uma bolinha presa num barbante. Tenho que encaixar no copinho.', fato: 'O bilboque é feito de madeira e barbante. Precisa de paciência!', anima: 'pula' },
    gude: { id: 'brinquedo_gude', nome: 'Bolinha de gude', dica: 'São bolinhas de vidro. Uma bate na outra no chão.', fato: 'No Rio Grande do Sul, a bolinha de gude também é chamada de bolita.', anima: 'rola' },
    pipa: { id: 'brinquedo_pipa', nome: 'Pipa', dica: 'Voa alto no céu, presa numa linha comprida.', fato: 'No Sul, muita gente chama a pipa de pandorga. Em outros lugares é papagaio ou arraia.', anima: 'voa' },
    pernadepau: { id: 'brinquedo_pernadepau', nome: 'Perna de pau', dica: 'Subo nela e fico bem alto.', fato: 'Na perna de pau a gente fica mais alto que todo mundo!', anima: 'pula' }
  };

  /* Os 10 jogos de cada região. bncc = objetivos de aprendizagem e desenvolvimento (crianças pequenas, 4a a 5a11m). */
  var JOGOS = [
    { id: 'paisagem', titulo: 'Monte a paisagem', icone: function (r) { return r.lugares[0].id; },
      obj: 'Observar a paisagem da região e montar a cena colocando cada elemento no seu lugar.', bncc: 'EI03ET03, EI03EO06', conversa: 'Pergunte: o que tem aqui que também tem perto da sua casa? E o que é diferente?' },
    { id: 'animal', titulo: 'Descubra o animal', icone: function (r) { return r.animais[0].id; },
      obj: 'Ouvir pistas e identificar animais da região pelas suas características.', bncc: 'EI03ET03, EI03EF01', conversa: 'Peça que a criança invente uma adivinha de um bicho que ela conhece.' },
    { id: 'planta', titulo: 'Encontre a planta', icone: function (r) { return r.plantas[0].id; },
      obj: 'Procurar e reconhecer plantas da região no meio da paisagem (atenção e percepção visual).', bncc: 'EI03ET03, EI03ET05', conversa: 'Procurem juntos uma planta de verdade na rua ou no quintal e comparem as folhas.' },
    { id: 'instrumentos', titulo: 'Conheça os instrumentos', icone: function (r) { return r.instrumentos[0].id; },
      obj: 'Escutar e diferenciar os sons de instrumentos musicais usados na região.', bncc: 'EI03TS01', conversa: 'Façam instrumentos com sucata: um chocalho de garrafinha, um tambor de lata.' },
    { id: 'danca', titulo: 'Identifique a dança', icone: function (r) { return r.dancas[0].id; },
      obj: 'Conhecer danças da região e reconhecê-las por suas características.', bncc: 'EI03CG01, EI03EO06', conversa: 'Coloquem uma música e inventem passos juntos.' },
    { id: 'prato', titulo: 'Monte o prato típico', icone: function (r) { return r.prato.id; },
      obj: 'Conhecer um prato da região e seus ingredientes, selecionando os que fazem parte da receita.', bncc: 'EI03ET05, EI03EO06', conversa: 'Na cozinha, mostre um ingrediente de verdade e deixe a criança cheirar e tocar.' },
    { id: 'memoria', titulo: 'Jogo da memória', icone: function (r) { return r.animais[1].id; },
      obj: 'Memória visual e associação de pares com elementos da região.', bncc: 'EI03ET05', conversa: 'Ao virar cada par, peça que a criança diga o nome em voz alta.' },
    { id: 'mapa', titulo: 'Quebra-cabeça do mapa', icone: function () { return '@mapa'; },
      obj: 'Localizar a região no mapa do Brasil e perceber formas e posições (orientação espacial).', bncc: 'EI03ET05, EI03CG05', conversa: 'Mostre num mapa de papel onde vocês moram.' },
    { id: 'brincadeira', titulo: 'Descubra a brincadeira', icone: function (r) { return BRINQ[r.brincadeira].id; },
      obj: 'Reconhecer brinquedos e brincadeiras tradicionais pela sombra e por pistas orais.', bncc: 'EI03CG02, EI03EO06', conversa: 'Pergunte a avós e avôs do que brincavam quando eram crianças.' },
    { id: 'album', titulo: 'Álbum de viagem', icone: function (r) { return 'carimbo_' + r.chave; },
      obj: 'Recordar o que foi visto na região, organizar as figurinhas no álbum e receber o carimbo do passaporte.', bncc: 'EI03EF01, EI03EO06', conversa: 'Peça que a criança conte, com as figurinhas, o que ela viu na viagem.' }
  ];

  var ORDEM = ['norte', 'nordeste', 'centrooeste', 'sudeste', 'sul'];
  ORDEM.forEach(function (k) { R[k].chave = k; });

  return { R: R, ORDEM: ORDEM, JOGOS: JOGOS, BRINQ: BRINQ };
})();
