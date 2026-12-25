/* Baú das Tradições (mundo 19, mapa Brasil Encantado) — 10 atividades, cada uma com dois níveis:
   Pré I (4 anos): menos alternativas, comandos curtos, mais apoio visual.
   Pré II (5 anos): mais alternativas, sequências mais longas, comandos com mais de uma etapa.
   Textos originais da coleção; cantigas, parlendas e adivinhas de domínio público (tradição popular) indicadas na ficha. */
(function(){
'use strict';
const N={
  saci:['o','Saci'],curupira:['o','Curupira'],iara:['a','Iara'],boto:['o','Boto'],boitata:['o','Boitatá'],mula:['a','Mula sem Cabeça'],lua:['a','Lua'],
  boi:['o','boi-bumbá'],cordel:['o','cordel'],ciranda:['a','ciranda']
};
const nome=k=>N[k][0]+' '+N[k][1], rot=k=>N[k][1];
const mapa=(lista,f)=>Object.fromEntries(lista.map(k=>[k,f(k)]));

const PERSONAGEM={id:'tata',nome:'Tatá',quem:'o tatu-bola contador de causos',
  apresenta:'Oi! Eu sou o Tatá, o tatu-bola contador de causos. Eu guardo as histórias, as parlendas e as adivinhas do Brasil aqui no baú!'};

const ATIVIDADES=[
/* 1 */ {id:'surpresas',titulo:'O Baú das Surpresas',fig:'bauaberto',lugar:'O grande baú',
  objetivo:'Conhecer personagens e manifestações da cultura popular brasileira.',
  bncc:['EI03EO06','EI03ET06'],
  sala:'Monte um baú com objetos de verdade (chapéu de palha, fita, livrinho de cordel, pião). Cada criança tira um objeto e conta o que sabe dele ou o que a família contou.',
  inclusao:'Ofereça objetos reais para tocar junto com a tela. Para crianças com TEA, anuncie antes quantas surpresas existem e mostre quantas faltam.',
  niveis:[
   {tipo:'conhecer',fala:'Toque em cada baú e descubra a surpresa!',itens:[
     ['saci','Saci','Este é o Saci! Ele tem uma perna só e um gorro vermelho.'],
     ['iara','Iara','Esta é a Iara, a moça dos rios que canta bonito.'],
     ['boi','Boi-bumbá','Este é o boi-bumbá! Ele dança enfeitado nas festas.'],
     ['cordel','Cordel','Este é um livrinho de cordel, cheio de versos e histórias.']]},
   {tipo:'conhecer',fala:'Toque em cada baú, escute e descubra cada surpresa!',itens:[
     ['saci','Saci','O Saci é um menino brincalhão de uma perna só. Ele vira redemoinho de vento!'],
     ['iara','Iara','A Iara mora nos rios. Ela é metade moça, metade peixe.'],
     ['curupira','Curupira','O Curupira tem cabelo cor de fogo e os pés virados para trás. Ele protege a mata.'],
     ['boi','Boi-bumbá','O bumba-meu-boi é uma festa com dança, música e um boi todo bordado.'],
     ['cordel','Cordel','O cordel é um livrinho de versos. Antigamente ficava pendurado num barbante, na feira.'],
     ['ciranda','Ciranda','A ciranda é uma dança de roda. Todo mundo dá as mãos!'],
     ['mula','Mula sem Cabeça','A Mula sem Cabeça tem fogo no lugar da cabeça! Ela galopa pelos campos, toc, toc, toc, e some no escuro.']]}
  ]},
/* 2 */ {id:'saci',titulo:'O causo do Saci',fig:'saci',lugar:'O redemoinho',
  objetivo:'Escutar uma história do folclore, lembrar detalhes e recontar.',
  bncc:['EI03EF01','EI03EF04'],
  sala:'Depois da história, as crianças recontam com as próprias palavras. Quem estiver com um gorro vermelho de papel conta um pedaço.',
  inclusao:'Use gestos para cada parte (pular num pé, girar como vento). Aceite a resposta apontando a figura.',
  niveis:[
   {tipo:'ouvir',fala:'Escute o causo do Saci!',ver:'Reconto original da coleção, a partir do folclore brasileiro.',
    paginas:[{fig:'saci',versos:['Na mata mora o Saci.','Ele tem uma perna só','e um gorro vermelho.']},
             {fig:'saci',versos:['O Saci pula, pula, pula','e vira vento: vuuum!']}],
    perguntas:[{texto:'De que cor é o gorro do Saci?',certa:'gorroVermelho',acerto:'Isso! O gorro do Saci é vermelho.',opcoes:[['gorroVermelho','Vermelho'],['gorroAzul','Azul']]}]},
   {tipo:'ouvir',fala:'Escute o causo do Saci. Depois eu vou fazer perguntas!',ver:'Reconto original da coleção, a partir do folclore brasileiro.',
    paginas:[{fig:'saci',versos:['Na mata mora um menino','que tem uma perna só.','É o Saci, com seu gorro vermelho.']},
             {fig:'saci',versos:['Ele pula, pula, pula','e vira um redemoinho de vento:','vuuuum!']},
             {fig:'saci',versos:['O Saci adora brincadeira.','Esconde as coisas','e dá risada: hi, hi, hi!']}],
    perguntas:[{texto:'De que cor é o gorro do Saci?',certa:'gorroVermelho',acerto:'Isso! O gorro é vermelho.',opcoes:[['gorroVermelho','Vermelho'],['gorroVerde','Verde'],['gorroAzul','Azul']]},
               {texto:'Quantas pernas tem o Saci?',certa:'um',acerto:'Isso! O Saci tem uma perna só.',opcoes:[['um','Uma'],['dois','Duas'],['tres','Três']]}]}
  ]},
/* 3 */ {id:'lendas',titulo:'Quem é quem na mata?',fig:'curupira',lugar:'A mata encantada',
  objetivo:'Reconhecer personagens das lendas brasileiras pelas suas características.',
  bncc:['EI03EF01','EI03ET05'],
  sala:'Monte um painel com os personagens das lendas. Brinque de "quem sou eu?": uma criança descreve um personagem e a turma adivinha.',
  inclusao:'No Pré I o nome aparece embaixo da figura e só há duas opções.',
  niveis:[
   {tipo:'escolher',itens:['saci','iara','curupira','mula'],opcoes:2,rodadas:3,nomes:mapa(['saci','iara','curupira','mula'],nome),rotulos:mapa(['saci','iara','curupira','mula'],rot)},
   {tipo:'escolher',itens:['saci','iara','curupira','boto','boitata','mula'],opcoes:3,rodadas:5,nomes:mapa(['saci','iara','curupira','boto','boitata','mula'],nome),rotulos:mapa(['saci','iara','curupira','boto','boitata','mula'],rot),
    dicas:{saci:'Quem tem uma perna só e um gorro vermelho?',curupira:'Quem tem os pés virados para trás?',iara:'Quem é a moça dos rios, metade peixe?',boto:'Quem é o golfinho cor-de-rosa dos rios da Amazônia?',boitata:'Quem é a cobra de fogo que protege os campos?',mula:'Quem tem fogo no lugar da cabeça e galopa pelos campos?'}}
  ]},
/* 4 */ {id:'parlendas',titulo:'Parlendas do quintal',fig:'prato',lugar:'O quintal',
  objetivo:'Brincar com o ritmo e a rima das parlendas, completando versos e ordenando a sequência.',
  bncc:['EI03EF01','EI03ET07'],
  sala:'Recitem a parlenda batendo palmas no ritmo. Depois, cada criança fala um verso, como num jogo de passar a bola.',
  inclusao:'Repita a parlenda várias vezes antes das perguntas. O botão de ouvir de novo pode ser usado quantas vezes precisar.',
  niveis:[
   {tipo:'ouvir',fala:'Escute a parlenda e conte comigo!',ver:'Parlenda de domínio público.',
    paginas:[{fig:'prato',versos:['Um, dois,','feijão com arroz.','Três, quatro,','feijão no prato.']},
             {fig:'biscoito',versos:['Cinco, seis,','chegou minha vez.','Sete, oito,','comer biscoito.']}],
    perguntas:[{texto:'Três, quatro, feijão no...?',certa:'prato',acerto:'Isso! Feijão no prato.',opcoes:[['prato','Prato'],['biscoito','Biscoito']]},
               {texto:'Sete, oito, comer...?',certa:'biscoito',acerto:'Isso! Comer biscoito.',opcoes:[['biscoito','Biscoito'],['prato','Prato']]}]},
   {tipo:'ouvir',fala:'Escute a parlenda "Cadê o toucinho?" e preste atenção na ordem!',ver:'Parlenda de domínio público (versão reduzida).',
    paginas:[{fig:'gato',versos:['Cadê o toucinho que estava aqui?','O gato comeu.','Cadê o gato?','Foi pro mato.']},
             {fig:'fogueira',versos:['Cadê o mato?','O fogo queimou.','Cadê o fogo?','A água apagou.']},
             {fig:'boi',versos:['Cadê a água?','O boi bebeu.','Cadê o boi?','Foi passear!']}],
    depois:{tipo:'sequencia',fala:'Agora coloque na ordem da parlenda! Quem vem primeiro?',
      passos:[['gato','Primeiro, o gato comeu o toucinho.','Gato'],['arvore','O gato foi pro mato.','Mato'],['fogueira','O fogo queimou o mato.','Fogo'],['agua','A água apagou o fogo.','Água'],['boi','E o boi bebeu a água!','Boi']]}}
  ]},
/* 5 */ {id:'adivinhas',titulo:'O que é, o que é?',fig:'caixa',lugar:'A casinha das adivinhas',
  objetivo:'Escutar adivinhas tradicionais, levantar hipóteses e relacionar pistas a objetos.',
  bncc:['EI03EF01','EI03ET05'],
  sala:'Faça uma "caixa das adivinhas" com objetos escondidos. Diga as pistas e deixe as crianças adivinharem antes de abrir. Depois, elas inventam as próprias adivinhas.',
  inclusao:'Mostre o objeto de verdade depois da resposta. No Pré I, só duas opções aparecem.',
  niveis:[
   {tipo:'adivinha',fala:'Vamos brincar de adivinha? Escute a pista!',ver:'Adivinhas da tradição popular e da coleção.',lista:[
     {texto:'Anda bem devagar e leva a casa nas costas.',certa:'caracol',acerto:'É o caracol!',opcoes:[['caracol','Caracol'],['gato','Gato']]},
     {texto:'Tem dentes, mas não morde.',certa:'pente',acerto:'É o pente!',opcoes:[['pente','Pente'],['gato','Gato']]},
     {texto:'Tem uma perna só e um gorro vermelho.',certa:'saci',acerto:'É o Saci!',opcoes:[['saci','Saci'],['iara','Iara']]}]},
   {tipo:'adivinha',fala:'Escute bem cada pista. São adivinhas bem antigas!',ver:'Adivinhas da tradição popular e da coleção.',lista:[
     {texto:'Cai em pé e corre deitada.',certa:'chuva',acerto:'É a chuva! Ela cai em pé e corre deitada pelo chão.',opcoes:[['chuva','Chuva'],['pente','Pente'],['caracol','Caracol']]},
     {texto:'Tem coroa, mas não é rei. Tem escamas, mas não é peixe.',certa:'abacaxi',acerto:'É o abacaxi!',opcoes:[['abacaxi','Abacaxi'],['coroa','Coroa'],['boto','Boto']]},
     {texto:'A galinha bota, ele é lisinho e dentro tem um sol amarelinho.',certa:'ovo',acerto:'É o ovo!',opcoes:[['ovo','Ovo'],['lua','Lua'],['galinha','Galinha']]},
     {texto:'De dia se esconde e de noite aparece no céu.',certa:'lua',acerto:'É a Lua!',opcoes:[['lua','Lua'],['chuva','Chuva'],['abacaxi','Abacaxi']]},
     {texto:'Tem dentes, mas não morde.',certa:'pente',acerto:'É o pente!',opcoes:[['pente','Pente'],['gato','Gato'],['galinha','Galinha']]}]}
  ]},
/* 6 */ {id:'sombras',titulo:'Sombras das lendas',fig:'iara',lugar:'A beira do rio',
  objetivo:'Comparar formas e associar cada personagem à sua silhueta.',
  bncc:['EI03ET05','EI03CG05'],
  sala:'Teatro de sombras: recortem os personagens em papel preto, colem num palito e projetem com uma lanterna num lençol.',
  inclusao:'Quem tiver dificuldade para arrastar pode tocar na figura e depois na sombra.',
  niveis:[
   {tipo:'sombra',fala:'Arraste cada personagem até a sua sombra!',itens:[['saci','O Saci!'],['iara','A Iara!'],['boi','O boi-bumbá!']]},
   {tipo:'sombra',fala:'Arraste cada personagem até a sombra igual. Olhe bem os detalhes!',itens:[['saci','O Saci!'],['curupira','O Curupira!'],['iara','A Iara!'],['boto','O Boto!'],['boitata','O Boitatá!'],['mula','A Mula sem Cabeça!']]}
  ]},
/* 7 */ {id:'memoria',titulo:'Memória do folclore',fig:'boitata',lugar:'A ponte',
  objetivo:'Exercitar a memória visual e nomear personagens e símbolos do folclore.',
  bncc:['EI03ET05'],
  sala:'Joguem memória com cartas desenhadas pela turma. Cada vez que achar um par, a criança fala o nome do personagem.',
  inclusao:'Comece com 3 pares (Pré I). Se precisar, mostre as cartas viradas para cima antes de começar.',
  niveis:[
   {tipo:'memoria',itens:['saci','iara','boi'],nomes:mapa(['saci','iara','boi'],rot),falas:{saci:'Dois Sacis!',iara:'Duas Iaras!',boi:'Dois bois!'}},
   {tipo:'memoria',itens:['saci','iara','boi','curupira','boitata','cordel'],nomes:mapa(['saci','iara','boi','curupira','boitata','cordel'],rot),
    falas:{saci:'O Saci!',iara:'A Iara!',boi:'O boi-bumbá!',curupira:'O Curupira, guardião da mata!',boitata:'O Boitatá, a cobra de fogo!',cordel:'O cordel, cheio de versos!'}}
  ]},
/* 8 */ {id:'quebra',titulo:'Quebra-cabeça da mata',fig:'curupira',lugar:'A árvore do balanço',
  objetivo:'Compor uma figura a partir das partes, observando cores e formas.',
  bncc:['EI03ET05','EI03CG05'],
  sala:'Recortem um desenho grande de uma lenda em pedaços e montem em duplas, conversando sobre o personagem.',
  inclusao:'O desenho clarinho no tabuleiro ajuda a encontrar o lugar de cada peça. O Pré I tem 4 peças.',
  niveis:[
   {tipo:'quebra',figura:'saci',lado:2,fala:'Monte o Saci! Leve cada peça para o seu lugar.',final:'O Saci apareceu inteirinho!'},
   {tipo:'quebra',figura:'curupira',lado:3,fala:'São 9 peças! Monte o Curupira.',final:'O Curupira apareceu inteirinho!'}
  ]},
/* 9 */ {id:'pintar',titulo:'Ateliê da festa',fig:'boi',lugar:'A praça das bandeirinhas',
  objetivo:'Expressar-se pela pintura usando elementos de manifestações populares.',
  bncc:['EI03TS02','EI03EO06'],
  sala:'Façam um boi-bumbá de caixa de papelão com fitas e retalhos. Mostrem fotos do bumba-meu-boi do Maranhão e do boi de Parintins.',
  inclusao:'Não há certo nem errado na pintura. Qualquer cor vale.',
  niveis:[
   {tipo:'pintar',figura:'bandeirinhas',fala:'Vamos enfeitar a praça? Escolha uma cor e pinte as bandeirinhas!'},
   {tipo:'pintar',figura:'sombrinha',fala:'Pinte a sombrinha do frevo com as cores que quiser. Cada parte de uma cor!'}
  ]},
/* 10 */ {id:'roda',titulo:'A grande roda do folclore',fig:'ciranda',lugar:'A roda na praça',
  objetivo:'Cantar uma cantiga de roda e criar movimentos inspirados nos personagens.',
  bncc:['EI03CG01','EI03CG03','EI03TS01'],
  sala:'Façam uma ciranda no pátio cantando "Ciranda, cirandinha". Depois, brinquem de estátua: quando a música para, cada um vira um personagem do folclore.',
  inclusao:'Os movimentos podem ser feitos sentados. Quem não quiser dar as mãos pode segurar uma fita.',
  niveis:[
   {tipo:'ouvir',fala:'Escute a cantiga e dance comigo!',ver:'Cantiga de domínio público.',
    paginas:[{fig:'ciranda',versos:['Ciranda, cirandinha,','vamos todos cirandar!','Vamos dar a meia-volta,','volta e meia vamos dar.']}],
    depois:{tipo:'mexer',fala:'Agora fique em pé!',passos:[['saci','Pule como o Saci','Pule num pé só!'],['iara','Nade como a Iara','Faça braçadas no ar.'],['boi','Dance como o boi','Gire o corpo devagar.']]}},
   {tipo:'ouvir',fala:'Escute a cantiga. Depois, os comandos vão ter duas partes!',ver:'Cantiga de domínio público.',
    paginas:[{fig:'ciranda',versos:['Ciranda, cirandinha,','vamos todos cirandar!','Vamos dar a meia-volta,','volta e meia vamos dar.']}],
    depois:{tipo:'mexer',fala:'Agora fique em pé e escute com atenção!',passos:[
      ['saci','Saci e Curupira','Pule num pé só e depois dê dois passos de costas.'],
      ['iara','Iara e Boitatá','Nade com os braços e depois mexa o corpo em zigue-zague.'],
      ['boi','Boi-bumbá','Gire uma volta e bata palmas três vezes.'],
      ['ciranda','Ciranda','Dê meia-volta e depois volta e meia!'],
      ['curupira','Estátua do folclore','Faça a pose de um personagem e fique parado até eu contar cinco.']]}}
  ]}
];

const BNCC={
  EI03EO06:'Manifestar interesse e respeito por diferentes culturas e modos de vida.',
  EI03CG01:'Criar com o corpo formas diversificadas de expressão de sentimentos, sensações e emoções, tanto nas situações do cotidiano quanto em brincadeiras, dança, teatro, música.',
  EI03CG03:'Criar movimentos, gestos, olhares e mímicas em brincadeiras, jogos e atividades artísticas como dança, teatro e música.',
  EI03CG05:'Coordenar suas habilidades manuais no atendimento adequado a seus interesses e necessidades em situações diversas.',
  EI03TS01:'Utilizar sons produzidos por materiais, objetos e instrumentos musicais durante brincadeiras de faz de conta, encenações, criações musicais, festas.',
  EI03TS02:'Expressar-se livremente por meio de desenho, pintura, colagem, dobradura e escultura, criando produções bidimensionais e tridimensionais.',
  EI03EF01:'Expressar ideias, desejos e sentimentos sobre suas vivências, por meio da linguagem oral e escrita.',
  EI03EF04:'Recontar histórias ouvidas e planejar coletivamente roteiros de vídeos e de encenações, definindo os contextos, os personagens, a estrutura da história.',
  EI03ET05:'Classificar objetos e figuras de acordo com suas semelhanças e diferenças.',
  EI03ET06:'Relatar fatos importantes sobre seu nascimento e desenvolvimento, a história dos seus familiares e da sua comunidade.',
  EI03ET07:'Relacionar números às suas respectivas quantidades e identificar o antes, o depois e o entre em uma sequência.'
};
const NIVEIS=[{id:'pre1',nome:'Pré I',idade:'4 anos'},{id:'pre2',nome:'Pré II',idade:'5 anos'}];

window.BAU_DADOS={PERSONAGEM,ATIVIDADES,BNCC,NIVEIS,N};
})();
