/*@meta {"id":"guardioes","arquivo":"index","mascote":"tuca-arte","nome":"Tuca","quem":"a Tuca, a tartaruguinha","titulo":"A trilha da Tuca","descricao":"Guardiões Mirins da Natureza: 10 brincadeiras sobre lixo, reciclagem, reaproveitamento, consumo consciente e cuidado com o planeta, para crianças de 4 a 6 anos (Pré I e Pré II). Coleção Mundo Encantado.","sub":"Siga a trilha com a Tuca, do portão até o planeta feliz!"} @*/
const TR={id:'guardioes',titulo:'Guardiões Mirins da Natureza',fim:['🌍','Planeta'],deco:['🌳','lix-seco','🌻'],
 convite:'A fadinha Lumi me pediu para mostrar como a gente cuida do planeta. Vamos ser guardiões da natureza?',
 fimFala:'Você chegou ao planeta feliz! Agora você é um guardião mirim da natureza!',fimCurto:'Você chegou ao planeta feliz!',
 frase:'“Quem cuida do lixo, da água e da energia cuida também das plantas, dos bichos e das pessoas. Cuidar do planeta começa com pequenos gestos, todos os dias.”',
 progressao:'São 10 brincadeiras em quatro passos, do portão até o planeta feliz. A criança começa recolhendo o lixo do parque e separando o lixo seco do orgânico; depois conhece as cores das lixeiras da reciclagem; em seguida descobre que a sucata pode virar brinquedo e que os restos de comida viram adubo; e termina limpando o rio, economizando água e energia em casa e escolhendo atitudes de guardião. Todas as brincadeiras têm dois níveis: Pré I (4 anos), com menos itens e mais apoio, e Pré II (5 anos), com mais itens, mais escolhas e comandos com mais de uma etapa. A Tuca, a tartaruguinha, acompanha a criança e caminha até a próxima parada.',
 tela:['O botão “Nível”, no topo, troca entre Pré I (4 anos) e Pré II (5 anos). A troca vale para todas as brincadeiras e pode ser feita a qualquer momento.','Nas brincadeiras de separar, a criança arrasta o lixo até a lixeira, ou toca no lixo e depois na lixeira.','Em “Rio limpinho”, o lixo pode ser tocado ou arrastado até a margem. No Pré II, os peixes e os patos aparecem junto: eles moram no rio e não devem ser tirados.'],
 turma:['As brincadeiras 2, 3, 5, 9 e 10 funcionam bem com a turma toda, na roda.','Antes ou depois da tela, façam a mesma coisa de verdade: recolher o lixo do pátio (com luvas), separar o lixo da sala, montar um brinquedo de sucata.'],
 escolhas:['As cores das lixeiras seguem a Resolução CONAMA nº 275/2001: azul para papel, vermelho para plástico, verde para vidro, amarelo para metal e marrom para orgânico. Muitas cidades usam só duas lixeiras, a do lixo seco (reciclável) e a do orgânico: por isso a trilha começa por essas duas.','Os dois níveis seguem a mesma brincadeira, para que crianças de idades diferentes possam brincar juntas: o Pré I tem menos itens, menos alternativas e comandos curtos; o Pré II tem mais itens, distratores e situações-problema.','Consumo consciente aparece em gestos concretos: fechar a torneira, apagar a luz, levar a sacola de pano, usar os dois lados do papel, consertar ou doar o brinquedo.']};
const ETAPAS=[[1,'Lixo no lugar certo','Recolher o lixo e separar o seco do orgânico','c1'],[2,'As cores da reciclagem','Conhecer as lixeiras coloridas e o que vai em cada uma','c4'],[3,'Reaproveitar e transformar','Transformar sucata em brinquedo e restos de comida em adubo','c6'],[4,'Cuidar do planeta','Limpar o rio, economizar água e energia e escolher atitudes de guardião','c3']];
const FALAS=['Oi! Eu sou a Tuca. Eu ando devagar, mas cuido de tudo!','O lixo no lugar certo deixa o planeta feliz!','Eu moro perto do rio. Obrigada por cuidar dele!','Vamos reciclar?','Você é um guardião da natureza!','Ai, que cócegas no meu casco!'];

/* lixo: [nome, figura, material, seco ou orgânico] */
const LX={GARRAFA:['GARRAFA','garrafa','plastico','seco'],COPO:['COPO','copo','plastico','seco'],SACOLA:['SACOLA','sacola','plastico','seco'],TAMPINHA:['TAMPINHA','tampinha','plastico','seco'],
 LATA:['LATA','lata','metal','seco'],ENLATADO:['LATINHA','🥫','metal','seco'],JORNAL:['JORNAL','📰','papel','seco'],CAIXA:['CAIXA','📦','papel','seco'],PAPEL:['PAPEL','papel','papel','seco'],
 POTE:['POTE','pote','vidro','seco'],VIDRO:['GARRAFA DE VIDRO','vidro','vidro','seco'],CASCA:['CASCA DE BANANA','casca','organico','organico'],MIOLO:['MIOLO DE MAÇÃ','miolo','organico','organico'],
 FOLHAS:['FOLHAS SECAS','🍂','organico','organico'],PAO:['RESTO DE PÃO','🍞','organico','organico']};
const MATN={papel:['PAPEL','papel'],plastico:['PLÁSTICO','plástico'],vidro:['VIDRO','vidro'],metal:['METAL','metal'],organico:['ORGÂNICO','orgânico'],seco:['SECO','seco']};
const CORL={papel:'azul',plastico:'vermelha',vidro:'verde',metal:'amarela',organico:'marrom',seco:'verde'};
const lxs=ks=>ks.map(k=>LX[k]);
const lugar=m=>[m,MATN[m][0],'lix-'+m,LIXC[m]];
const doMat=(it)=>`${Cap(fala(it[0]))} é de ${MATN[it[2]][1]}. Vai na lixeira ${CORL[it[2]]}.`;

/* robô de sucata: peças desenhadas (200 x 200) */
const RB={
 corpo:[['caixa','<rect x="58" y="92" width="84" height="74" rx="6" fill="#D9A46A"/><path d="M58 106h84" stroke="#B9824A" stroke-width="3"/><rect x="82" y="118" width="36" height="22" rx="4" fill="#B9824A"/>'],
  ['lata','<rect x="62" y="90" width="76" height="78" rx="10" fill="#C9D3E0"/><ellipse cx="100" cy="90" rx="38" ry="9" fill="#E6ECF2"/><path d="M62 112h76M62 146h76" stroke="#9AA8BC" stroke-width="3"/><path d="M72 98v62" stroke="#fff" stroke-opacity=".6" stroke-width="6" stroke-linecap="round"/>'],
  ['garrafa','<path d="M70 96h60q8 8 8 22v42q0 8-8 8H70q-8 0-8-8v-42q0-14 8-22z" fill="#BFE6FF" stroke="#7CC3F0" stroke-width="3"/><rect x="62" y="124" width="76" height="18" fill="#EE4F7B"/><path d="M74 104v54" stroke="#fff" stroke-width="5" stroke-linecap="round"/>']],
 cabeca:[['pote','<rect x="74" y="34" width="52" height="10" rx="3" fill="#F2B21A"/><rect x="70" y="42" width="60" height="48" rx="10" fill="#DDF3E8" stroke="#8FD4B0" stroke-width="3"/>'],
  ['caixinha','<rect x="68" y="38" width="64" height="52" rx="6" fill="#F7A823"/><path d="M68 50h64" stroke="#D48A00" stroke-width="3"/><rect x="110" y="26" width="8" height="14" fill="#fff"/>'],
  ['lata','<rect x="72" y="38" width="56" height="52" rx="8" fill="#E8352E"/><ellipse cx="100" cy="38" rx="28" ry="7" fill="#D7DDE6"/>']],
 olhos:[['vermelhas','#E8352E'],['azuis','#2490D6'],['amarelas','#F2B21A']],
 bracos:[['canudos','<g stroke="#EE4F7B" stroke-width="7" stroke-linecap="round" fill="none"><path d="M60 112q-26 4-34-20M140 112q26 4 34-20"/></g><g fill="#fff" stroke="#EE4F7B" stroke-width="3"><circle cx="24" cy="88" r="7"/><circle cx="176" cy="88" r="7"/></g>'],
  ['rolinhos','<g fill="#D9A46A" stroke="#B9824A" stroke-width="2"><rect x="22" y="104" width="38" height="16" rx="6"/><rect x="140" y="104" width="38" height="16" rx="6"/></g><g fill="#B9824A"><circle cx="20" cy="112" r="9"/><circle cx="180" cy="112" r="9"/></g>'],
  ['molas','<g stroke="#8752C8" stroke-width="5" fill="none" stroke-linecap="round"><path d="M60 110q-6-8-12 0t-12 0t-12 0"/><path d="M140 110q6-8 12 0t12 0t12 0"/></g><g fill="#A576E0"><circle cx="20" cy="110" r="8"/><circle cx="180" cy="110" r="8"/></g>']],
 pernas:[['tampinhas','<g fill="#3FA535"><rect x="72" y="166" width="16" height="16" rx="3"/><rect x="112" y="166" width="16" height="16" rx="3"/></g><g fill="#2E8B3D"><ellipse cx="80" cy="186" rx="16" ry="6"/><ellipse cx="120" cy="186" rx="16" ry="6"/></g>'],
  ['rodinhas','<g fill="#1F2A44"><circle cx="78" cy="180" r="14"/><circle cx="122" cy="180" r="14"/></g><g fill="#FFD25A"><circle cx="78" cy="180" r="5"/><circle cx="122" cy="180" r="5"/></g>']]};
function ROBO(o){const ol=RB.olhos[o.o][1],im=(n,x,y,w,h,pa)=>`<image href="img/robo-${n}.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${pa||'xMidYMax meet'}"/>`;
 const pe=o.p!=null?im(RB.pernas[o.p][0],62,158,36,38)+im(RB.pernas[o.p][0],102,158,36,38):'';
 const br=o.b!=null?`${im(RB.bracos[o.b][0],4,82,60,52,'xMaxYMid meet')}<g transform="translate(200,0) scale(-1,1)">${im(RB.bracos[o.b][0],4,82,60,52,'xMaxYMid meet')}</g>`:'';
 return `<svg viewBox="0 0 200 200" aria-hidden="true"><ellipse cx="100" cy="192" rx="56" ry="6" fill="#000" opacity=".12"/>${pe}${br}${im('corpo-'+RB.corpo[o.c][0],54,84,92,88)}<rect x="92" y="84" width="16" height="10" rx="3" fill="#9AA8BC"/>${im('cabeca-'+RB.cabeca[o.h][0],62,26,76,68)}
<g><circle cx="86" cy="62" r="11.5" fill="${ol}"/><circle cx="86" cy="62" r="8" fill="#fff"/><circle cx="86" cy="62" r="4.2" fill="#1F2A44"/><circle cx="87.6" cy="60.4" r="1.5" fill="#fff"/><circle cx="114" cy="62" r="11.5" fill="${ol}"/><circle cx="114" cy="62" r="8" fill="#fff"/><circle cx="114" cy="62" r="4.2" fill="#1F2A44"/><circle cx="115.6" cy="60.4" r="1.5" fill="#fff"/></g><path d="M91 78q9 6 18 0" fill="none" stroke="#1F2A44" stroke-width="3.2" stroke-linecap="round"/><path d="M100 28V14" stroke="#9AA8BC" stroke-width="3" stroke-linecap="round"/><circle cx="100" cy="12" r="5" fill="${ol}"/></svg>`}

/* casa: o que fica ligado sem precisar. [nome, ligado, desligado, x%, base%, tamanho, frase ao desligar, deve desligar?] */
const LIGA=[['TORNEIRA','torneira-aberta','torneira-fechada',58,26,17,'Torneira fechada! A água não vai embora à toa.',1],
 ['LUZ','lampada-acesa','lampada-apagada',42,62,15,'Luz apagada! De dia, a luz do sol ilumina a casa.',1],
 ['TELEVISÃO','tv-ligada','tv-desligada',16,22,17,'Televisão desligada! Ninguém estava assistindo.',1],
 ['GELADEIRA','geladeira-aberta','geladeira-fechada',89,8,20,'Geladeira fechada! Assim ela não gasta energia à toa e a comida fica fresquinha.',1],
 ['CHUVEIRO','chuveiro-ligado','chuveiro-desligado',34,58,14,'Chuveiro desligado! Ninguém estava tomando banho.',1]];

const GAMES=[
{id:'parque',e:1,bg:'cena',t:'Parque limpinho',ic:'papel',fig:'garrafa',get rounds(){return 2},b:['EI03ET03','EI03CG05'],
 tip:'Antes de recolher, pergunte: o que é lixo e o que é natureza? No Pré II, há flores, pedras e bichinhos no chão: eles fazem parte do parque e ficam onde estão. Depois, recolham juntos o lixo do pátio, com luvas e um saco.',
 round(i,d){const n=porNivel(5,7),pool=['GARRAFA','LATA','PAPEL','COPO','SACOLA','CASCA','MIOLO','TAMPINHA','ENLATADO','JORNAL'];
  const lixo=sample(pool,n).map(k=>LX[k]),nat=porNivel([],sample([['FLOR','🌷'],['JOANINHA','🐞'],['PEDRA','🪨'],['BORBOLETA','🦋'],['COGUMELO','🍄']],4));
  const pos=shuffle([[10,4],[24,14],[40,2],[56,12],[70,3],[86,10],[18,30],[48,26],[78,26],[32,40],[64,38],[92,34]]);
  api.prompt((i===0?'Que pena, deixaram lixo no parque! ':'')+porNivel(`Toque em cada lixo para colocar no saco. São ${NUMW[n]===undefined?n:n} lixos.`,`Toque só no lixo. As flores, as pedras e os bichinhos fazem parte da natureza: deixe eles no lugar!`));
  const [s]=cenaN(i?FUNDOS.quintal:FUNDOS.jardim,[]),ct=contador('sacola',0,n);let k=0;
  [...lixo.map(x=>[x,1]),...nat.map(x=>[x,0])].forEach(([x,ehLixo],j)=>{const [px,py]=pos[j],b=el('button',{class:'ob',type:'button','aria-label':fala(x[0]),style:`left:${px}%;bottom:${py}%;font-size:${ehLixo?11:9}cqw`},E(x[1]));if(ehLixo)b.dataset.l=1;
   b.onclick=()=>{if(b.classList.contains('got'))return;emoSnd(x[1]);
    if(ehLixo){b.classList.add('got');k++;ct.firstChild.set(k);if(k>=n)api.win('O parque ficou limpinho! Os bichos e as plantas agradecem.',ct);else api.good(b,fala(x[0])+' no saco!')}
    else api.miss(b,`${Cap(fala(x[0]))} não é lixo. Faz parte da natureza e fica no parque.`)};s.append(b)});
  cur.hint=()=>$$('.ob',s).find(b=>b.dataset.l&&!b.classList.contains('got'));stage.append(s,ct)}},

{id:'seco',e:1,bg:'fora',t:'Seco ou orgânico?',ic:'lix-organico',fig:'casca',get rounds(){return porNivel(2,3)},b:['EI03ET05','EI03ET03'],
 tip:'Lixo orgânico é resto de comida e de planta: casca de fruta, folha, resto de pão. Ele vira adubo. Lixo seco é o que pode ser reciclado: papel, plástico, metal e vidro. Mostre, na cozinha da escola, como esse lixo é separado.',
 round(i,d){const org=['CASCA','MIOLO','FOLHAS','PAO'],sec=['GARRAFA','LATA','PAPEL','COPO','JORNAL','CAIXA','POTE','TAMPINHA'];
  const its=porNivel([...sample(org,2),...sample(sec,2)],[...sample(org,3),...sample(sec,i===2?4:3)]).map(k=>{const x=LX[k];return [x[0],x[1],x[3],x[3]==='organico'?`${Cap(fala(x[0]))} é resto de comida ou de planta. É orgânico e vira adubo!`:`${Cap(fala(x[0]))} é lixo seco. Pode ser reciclado!`]});
  separar({p:(i===0?'Vamos separar o lixo! ':'')+'O resto de comida vai na lixeira marrom, do orgânico. O que pode ser reciclado vai na lixeira verde, do lixo seco.',lugares:[lugar('organico'),lugar('seco')],itens:its,
   win:'Isso! O lixo orgânico vira adubo, e o lixo seco vai para a reciclagem.',dica:'Ops! Pense: é resto de comida ou de planta? Então é orgânico. Se não for, é lixo seco.'})}},

{id:'cores',e:2,bg:'fora',t:'Lixeiras coloridas',ic:'lix-plastico',fig:'lix-papel',get rounds(){return porNivel(2,3)},b:['EI03ET05','EI03ET01'],
 tip:'Cada cor guarda um material: azul, papel; vermelho, plástico; verde, vidro; amarelo, metal; marrom, orgânico. Peça que a criança diga do que é feito o objeto antes de escolher a lixeira. Se a sua cidade usa outras cores, conte para a turma.',
 round(i){const sets=porNivel([['papel','plastico'],['metal','vidro']],[['papel','plastico','metal'],['vidro','plastico','papel'],['papel','plastico','vidro','metal']]),ms=sets[i];
  const its=shuffle(Object.values(LX).filter(x=>ms.includes(x[2]))).slice(0,porNivel(4,i===2?7:5));
  if(!ms.every(m=>its.some(x=>x[2]===m))){const falta=ms.find(m=>!its.some(x=>x[2]===m));its[0]=Object.values(LX).find(x=>x[2]===falta)}
  separar({p:i===0?'Cada lixeira tem uma cor, e cada cor guarda um material. '+ms.map(m=>`A ${CORL[m]} é do ${MATN[m][1]}.`).join(' '):`Agora as lixeiras são ${ms.map(m=>CORL[m]).join(', ').replace(/, ([^,]*)$/,' e $1')}. Leve cada lixo para a sua cor.`,
   lugares:ms.map(lugar),itens:its.map(x=>[x[0],x[1],x[2],doMat(x),`${Cap(fala(x[0]))} é de ${MATN[x[2]][1]}. Procure a lixeira ${CORL[x[2]]}.`]),win:'Muito bem! Cada material foi para a sua lixeira.'})}},

{id:'memoria',e:2,bg:'mesa',t:'Memória da reciclagem',ic:'🃏',fig:'lix-vidro',get rounds(){return 2},b:['EI03ET05','EI03EF01'],
 tip:'Diga o nome de cada carta virada. No Pré II, o par é o lixo e a lixeira da cor certa: pergunte como a criança sabe que os dois combinam.',
 round(i){const um=(n)=>memoria(sample(Object.values(LX),n).map(x=>[x[0],x[1]]),{p:'Jogo da memória! Vire duas cartas e ache os pares iguais.',verso:'lix-seco'});
  if(NIV()===1)return um(i?4:3);
  if(i===0)return um(6);
  const ms=['papel','plastico','vidro','metal'],its=ms.map(m=>pick(Object.values(LX).filter(x=>x[2]===m)));
  memoria(its.map(x=>[x[0],x[1],'LIXEIRA '+CORL[x[2]].toUpperCase(),'lix-'+x[2]]),{p:'Agora ficou diferente: ache o lixo e a lixeira da cor certa!',verso:'lix-seco',par:p=>`${Cap(fala(p[0]))} vai na ${fala(p[2])}.`,win:'Você achou todos os pares do lixo com a sua lixeira!'})}},

{id:'vira',e:3,bg:'fora',t:'Vira brinquedo!',ic:'carrinho',fig:'carrinho',get rounds(){return porNivel(3,4)},b:['EI03ET02','EI03TS02'],
 tip:'Antes de ir para o lixo, muita coisa pode virar brinquedo ou ser usada de novo. Mostre sucatas limpas e pergunte: o que dá para fazer com isso? Deixe a criança inventar outras respostas além das da tela.',
 round(i,d){const V=[['GARRAFA','garrafa','VASO DE PLANTA','vasogarrafa','A garrafa cortada vira um vaso para plantar.'],['CAIXA','📦','CARRINHO','carrinho','A caixa vira um carrinho com rodas de tampinha.'],['ROLINHO DE PAPEL','rolinho','BINÓCULO','binoculo','Dois rolinhos de papel viram um binóculo.'],['LATA','lata','PORTA-LÁPIS','portalapis','A lata enfeitada vira um porta-lápis.'],['PAPEL USADO','papel','DESENHO NO VERSO','papelverso','No outro lado do papel usado ainda dá para desenhar.']];
  d.seq=d.seq||shuffle(V);const [w,e,rw,re,txt]=d.seq[i];
  escolha({p:(i===0?'Antes de jogar fora, pense: isso pode virar outra coisa? ':'')+`O que ${/^(GARRAFA|CAIXA|LATA)/.test(w)?'a':'o'} ${fala(w)} pode virar?`,top:()=>el('div',{class:'nfig'},E(e)),
   ok:[rw,re],no:sample(V.filter(x=>x[0]!==w),porNivel(1,2)).map(x=>[x[2],x[3],`${x[4]} Procure o que dá para fazer com ${fala(w)}.`]),win:txt},{big:true})}},

{id:'oficina',e:3,bg:'mesa',t:'Oficina de sucata',ic:'🤖',fig:'🤖',get rounds(){return 1},b:['EI03TS02','EI03CG05'],
 tip:'Separe sucatas limpas (caixas, rolinhos, tampinhas, potes) e deixe as crianças montarem o próprio robô ou brinquedo. Conversem sobre o que cada parte era antes de virar brinquedo.',
 round(){const grupos=porNivel([['c','Corpo',RB.corpo,'o corpo'],['o','Olhos de tampinha',RB.olhos,'a cor dos olhos']],[['c','Corpo',RB.corpo,'o corpo'],['h','Cabeça',RB.cabeca,'a cabeça'],['o','Olhos de tampinha',RB.olhos,'a cor dos olhos'],['b','Braços',RB.bracos,'os braços'],['p','Pés',RB.pernas,'os pés']]);
  const o={c:0,h:0,o:0,b:NIV()===1?0:null,p:NIV()===1?0:null},feito=new Set();
  api.prompt('Vamos montar um robô com sucata! '+porNivel('Escolha o corpo e a cor dos olhos.','Escolha o corpo, a cabeça, os olhos, os braços e os pés.')+' Depois toque em Pronto.');
  const pv=el('div',{class:'bprev'}),panel=el('div',{class:'bpanel'}),pronto=okBtn('Pronto ');
  const draw=()=>{pv.innerHTML=ROBO(o)};draw();
  grupos.forEach(([k,t,ops,nome])=>{const g=el('div',{class:'bgrp'},el('b',{},t)),row=el('div',{class:'bopts'});
   ops.forEach((op,j)=>{const ex={...o,[k]:j};if(ex.b==null)ex.b=null;const mini=k==='o'?`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="${op[1]}"/><circle cx="20" cy="20" r="6" fill="#1F2A44"/></svg>`:ROBO({...o,[k]:j,b:k==='b'?j:o.b,p:k==='p'?j:o.p});
    const b=el('button',{class:'bop',type:'button','aria-label':op[0],html:mini});
    b.onclick=()=>{o[k]=j;feito.add(k);$$('.bop',row).forEach(x=>x.classList.toggle('on',x===b));sfx.pop();speak(op[0]+'.');draw();pv.classList.remove('yay');void pv.offsetWidth;pv.classList.add('yay')};row.append(b)});
   g.append(row);panel.append(g)});
  pronto.onclick=()=>{const falta=grupos.find(([k])=>!feito.has(k));if(falta){api.miss(pronto,`Falta escolher ${falta[3]}.`);cur.hint=()=>$$('.bgrp',panel)[grupos.indexOf(falta)];return}
   $$('.bop',panel).forEach(b=>b.disabled=true);pronto.hidden=true;api.win('Que robô incrível! Ele foi feito com coisas que iam para o lixo.',pv)};
  cur.hint=()=>{const f=grupos.find(([k])=>!feito.has(k));return f?$('.bop',$$('.bgrp',panel)[grupos.indexOf(f)]):pronto};
  panel.append(pronto);stage.append(el('div',{class:'builder'},pv,panel))}},

{id:'composteira',e:3,bg:'fora',t:'Composteira da Tuca',ic:'composteira',fig:'adubo',get rounds(){return 2},b:['EI03ET02','EI03ET07'],
 tip:'Na composteira, os restos de frutas e verduras viram adubo com a ajuda das minhocas e do tempo. Se a escola puder, montem uma composteira pequena num balde com furos e observem as mudanças a cada semana.',
 round(i){if(i===0)return varias({p:porNivel('A composteira da Tuca transforma resto de comida em adubo. Toque no que pode ir para a composteira.','Toque em tudo o que pode ir para a composteira. Cuidado: plástico, metal e vidro não vão!'),win:'Isso! Restos de frutas, de verduras e folhas vão para a composteira.',
   itens:[['CASCA DE BANANA','casca',1],['MIOLO DE MAÇÃ','miolo',1],['FOLHAS SECAS','🍂',1],...porNivel([['GARRAFA','garrafa',0,'Garrafa de plástico não vira adubo. Ela vai para a reciclagem.'],['LATA','lata',0,'Lata é de metal e não vira adubo.']],[['CENOURA','🥕',1],['GARRAFA','garrafa',0,'Garrafa de plástico não vira adubo. Ela vai para a reciclagem.'],['LATA','lata',0,'Lata é de metal e não vira adubo.'],['POTE','pote',0,'O pote de vidro não vira adubo. Ele vai para a reciclagem.']])]});
  emOrdem({p:'Como o resto de comida vira adubo? Coloque na ordem.',m:porNivel([['RESTOS','casca'],['COMPOSTEIRA','composteira'],['ADUBO','adubo']],[['RESTOS','casca'],['COMPOSTEIRA','composteira'],['MINHOCAS','🪱'],['ADUBO','adubo'],['PLANTA','plantaflor']]),
   fim:porNivel('Isso! Os restos vão para a composteira e viram adubo.','Isso! Os restos vão para a composteira, as minhocas ajudam, vira adubo, e o adubo faz a planta crescer.'),dica:k=>k===0?'Tudo começa com os restos de comida.':'Ainda não. O que vem depois?'})}},

{id:'rio',e:4,bg:'cena',t:'Rio limpinho',ic:'🐟',fig:'🐟',get rounds(){return 2},b:['EI03ET03','EI03EO03'],
 tip:'Converse sobre o caminho do lixo: o que cai na rua pode ir parar no rio com a chuva. No Pré II, os peixes, o sapo e o pato aparecem: eles moram no rio e ficam lá. Se houver um rio ou córrego perto da escola, observem juntos.',
 round(i){const n=porNivel(4,6),lixo=sample(['GARRAFA','LATA','SACOLA','COPO','TAMPINHA','ENLATADO'],n).map(k=>LX[k]),bichos=porNivel([],[['PEIXE','🐟'],['PATO','🦆'],['SAPO','🐸']]);
  api.prompt((i===0?'Ai, ai! O rio da Tuca está cheio de lixo, e os peixes foram embora. ':'')+porNivel('Toque em cada lixo para tirar do rio.','Tire só o lixo do rio! Os bichos moram na água e ficam lá.'));
  const s=el('div',{class:'nscene',html:FUNDOS.riosujo}),lix=el('span',{class:'ob',style:'left:91%;bottom:56%;font-size:12cqw;pointer-events:none'},E('lix-seco'));s.append(lix);
  const ct=contador('lix-seco',0,n);let k=0;const ps=shuffle([[12,22],[26,30],[40,20],[54,28],[68,22],[82,30],[20,14],[48,12],[74,14]]);
  const tira=b=>{if(b.classList.contains('got'))return;b.classList.add('got');k++;ct.firstChild.set(k);emoSnd(b._f);
   if(k>=n){s.innerHTML=FUNDOS.rio;s.append(lix);[['🐟',30,22,9],['🐟',62,26,8],['🦆',46,30,10],['🐸',80,20,8]].forEach(([f,x,y,z],q)=>{const a=el('span',{class:'ob',style:`left:${x}%;bottom:${y}%;font-size:${z}cqw;pointer-events:none;animation:tpop .5s ${q*.2}s ease both`},E(f));s.append(a)});api.win('O rio ficou limpinho, e os peixes voltaram! Obrigada, guardião!',ct)}
   else api.good(b,'Lixo fora do rio!')};
  [...lixo.map(x=>[x,1]),...bichos.map(x=>[x,0])].forEach(([x,eh],j)=>{const [px,py]=ps[j],b=el('button',{class:'ob',type:'button','aria-label':fala(x[0]),style:`left:${px}%;bottom:${py}%;font-size:8.5cqw;animation:shop ${1.6+j*.2}s ease-in-out infinite`},E(x[1]));b._f=x[1];if(eh)b.dataset.l=1;
   b.onclick=()=>{if(eh)tira(b);else{emoSnd(x[1]);api.miss(b,`${Cap(fala(x[0]))} não é lixo! Ele mora no rio e fica lá.`)}};
   if(eh)draggable(b,t=>{if(t)tira(b)},'.ob');s.append(b)});
  cur.hint=()=>$$('.ob',s).find(b=>b.dataset.l&&!b.classList.contains('got'));stage.append(s,ct)}},

{id:'casa',e:4,bg:'cena',t:'Casa econômica',ic:'lampada-acesa',fig:'torneira-fechada',get rounds(){return porNivel(1,2)},b:['EI03ET03','EI03ET01'],
 tip:'Consumo consciente começa em casa: fechar a torneira, apagar a luz, desligar a televisão e não deixar a geladeira aberta. Façam uma ronda na escola procurando torneiras pingando e luzes acesas sem precisar.',
 round(i){const its=porNivel(LIGA.slice(0,3),i===0?LIGA.slice(0,4):LIGA);let left=its.length;
  api.prompt((i===0?'É dia, e ninguém está usando as coisas da casa. ':'')+porNivel('Toque para fechar ou desligar o que está gastando água ou energia à toa.',`Procure ${its.length===4?'quatro':'cinco'} coisas gastando água ou energia à toa e toque para desligar.`));
  const s=el('div',{class:'nscene',html:FUNDOS.casa}),ct=contador('lampada-apagada',0,its.length);
  its.forEach(([w,on,off,x,y,z,txt])=>{const b=el('button',{class:'ob',type:'button','aria-label':fala(w),style:`left:${x}%;bottom:${y}%;font-size:${z}cqw`},E(on));
   b.onclick=()=>{if(b.classList.contains('feito'))return;b.classList.add('feito');b.replaceChildren(E(off));sfx.tick();left--;ct.firstChild.set(its.length-left);if(left)api.good(b,txt);else api.win('Pronto! A casa não está gastando água nem energia à toa.',b)};s.append(b)});
  const t=el('span',{class:'ob',style:'left:72%;bottom:4%;font-size:14cqw;pointer-events:none'},P(KIDS[1]));s.append(t);
  cur.hint=()=>$$('.ob',s).find(b=>b.tagName==='BUTTON'&&!b.classList.contains('feito'));stage.append(s,ct)}},

{id:'guardiao',e:4,bg:'fora',t:'Guardião do planeta',ic:'👍',fig:'🌍',get rounds(){return porNivel(4,6)},b:['EI03EO03','EI03ET03'],
 tip:'Peça que a criança explique a escolha: por que isso cuida, ou não cuida, do planeta? O que a pessoa poderia fazer diferente? Com a turma, criem um combinado de guardiões com desenhos.',
 round(i,d){const K=KIDS;const C=[
   {bg:FUNDOS.jardim,figs:[[K[0],34,'k'],['papel',58,'x'],['lata',72,'x']],p:'A Bia jogou o papel e a lata no chão do parque.',sim:false,pq:'O lixo no chão suja o parque e pode machucar os bichos. O lixo vai na lixeira.'},
   {bg:FUNDOS.quintal,figs:[[K[1],34,'k'],['sacolapano',62,'f']],p:'O Caio levou a sacola de pano para fazer compras.',sim:true,pq:'A sacola de pano pode ser usada muitas vezes. Assim a gente usa menos sacolas de plástico.'},
   {bg:FUNDOS.casa,figs:[[K[2],30,'k'],['papelverso',64,'f']],p:'A Lara desenhou no outro lado do papel usado.',sim:true,pq:'Usar os dois lados do papel economiza papel e protege as árvores.'},
   {bg:PIA,figs:[[K[3],30,'k'],['escova',54,'s','bottom:40%'],['torneira-aberta',76,'f','bottom:40%']],p:'O Davi deixou a torneira aberta enquanto escovava os dentes.',sim:false,pq:'A água boa vai embora pelo ralo. É só fechar a torneira enquanto escova e abrir para enxaguar.'},
   {bg:FUNDOS.quintal,figs:[[K[4],24,'k'],['lix-papel',50,'s'],['lix-plastico',68,'s'],['lix-metal',86,'s']],p:'A Gabi separou o lixo nas lixeiras coloridas.',sim:true,pq:'Separar o lixo ajuda a reciclagem. O papel, o plástico e o metal viram coisas novas.'},
   {bg:FUNDOS.lagoa,figs:[[K[5],26,'k'],['sacola',58,'x','bottom:16%'],['garrafa',74,'x','bottom:20%']],p:'O João jogou lixo na lagoa.',sim:false,pq:'O lixo na água faz mal para os peixes, os sapos e os patos. O lixo vai na lixeira.'},
   {bg:FUNDOS.casa,figs:[[K[0],30,'k'],['brinquedoconserto',62,'f'],['🎁',84,'s']],p:'A Bia consertou o ursinho e doou para outra criança.',sim:true,pq:'Consertar e doar faz o brinquedo durar mais. Menos coisas vão para o lixo!'},
   {bg:FUNDOS.casa,figs:[[K[3],34,'k'],['lampada-acesa',64,'f','bottom:52%']],p:'O Davi saiu do quarto e apagou a luz.',sim:true,pq:'Apagar a luz quando sai economiza energia.'},
   {bg:FUNDOS.quintal,figs:[[K[1],30,'k'],['copo',56,'s'],['copo',70,'s'],['copo',84,'s']],p:'O Caio pegou um copo descartável novo cada vez que foi beber água.',sim:false,pq:'Cada copo vira lixo. É melhor ter uma garrafinha ou uma caneca e usar muitas vezes.'}];
  d.seq=d.seq||(NIV()===1?[0,1,3,4]:shuffle([0,1,2,3,4,5,6,7,8]).slice(0,6));const c=C[d.seq[i]];
  cuida({...c,intro:'Cada cena mostra uma criança. Ela está cuidando do planeta ou não?',p:c.p+' Isso cuida do planeta?'},i)}}
];

const CAMPOS={
ET:['Espaços, tempos, quantidades, relações e transformações','c3','É o campo central desta trilha: identificar o lixo, classificar por material e por cor, observar transformações (a sucata que vira brinquedo, o resto de comida que vira adubo) e buscar informações sobre como conservar a natureza.'],
EO:['O eu, o outro e o nós','c1','Cuidar do planeta é um compromisso com o grupo: combinar atitudes, cuidar dos espaços que todos usam e pensar nos bichos e nas pessoas.'],
CG:['Corpo, gestos e movimentos','c2','Arrastar, recolher e montar: a mão faz na tela o que vai fazer de verdade no pátio e na oficina de sucata.'],
TS:['Traços, sons, cores e formas','c6','Na oficina, a criança cria um robô de sucata, escolhendo formas, cores e materiais.'],
EF:['Escuta, fala, pensamento e imaginação','c4','A criança aprende palavras novas (reciclar, orgânico, composteira, adubo) e explica as suas escolhas.']};
const F=[
{n:1,t:'Parque limpinho',e:1,c:['ET','CG'],b:['EI03ET03','EI03CG05'],j:'parque',h:'Reconhecer o que é lixo e o que faz parte da natureza.',
 tela:'O parque aparece com lixo espalhado. A criança toca em cada lixo para colocar no saco, e o contador mostra quanto falta. Pré I: cinco lixos. Pré II: sete lixos, junto com flores, pedras e bichinhos que não devem ser recolhidos.',
 m:'Luvas, sacos de lixo, um pátio, praça ou parquinho.',p:['Combinem os cuidados: só o adulto pega vidro e objetos cortantes.','Caminhem pelo pátio recolhendo o lixo, com luvas.','Na roda, espalhem o que foi recolhido e conversem: de onde veio esse lixo?'],
 q:['Como esse lixo chegou aqui?','A folha que caiu da árvore é lixo?'],a:'Façam cartazes para o pátio: “Lixo no lixo”, com desenhos das crianças.',o:'Diferencia lixo de elementos da natureza? Participa do cuidado com o espaço coletivo?'},
{n:2,t:'Seco ou orgânico?',e:1,c:['ET'],b:['EI03ET05','EI03ET03'],j:'seco',h:'Classificar o lixo em orgânico e seco (reciclável).',
 tela:'Duas lixeiras: a marrom, do orgânico, e a verde, do lixo seco. A criança arrasta cada lixo (ou toca nele e depois na lixeira). Pré I: quatro itens por rodada. Pré II: seis ou sete itens.',
 m:'Duas caixas, uma marrom e uma verde; embalagens limpas e cascas de frutas do lanche.',p:['Depois do lanche, juntem as cascas e as embalagens.','Cada criança pega um item e diz: é resto de comida ou não?','Coloquem cada item na caixa certa.'],
 q:['O que acontece com a casca de banana?','A embalagem do biscoito é orgânica?'],a:'Combinem com a cozinha da escola como separar o lixo do lanche todos os dias.',o:'Classifica pelos critérios combinados? Explica a escolha?'},
{n:3,t:'Lixeiras coloridas',e:2,c:['ET'],b:['EI03ET05','EI03ET01'],j:'cores',h:'Relacionar cada material com a cor da sua lixeira.',
 tela:'Aparecem lixeiras coloridas e um monte de lixo. A criança leva cada lixo para a lixeira da cor do seu material. Pré I: duas lixeiras por rodada. Pré II: três e depois quatro lixeiras, com mais itens.',
 m:'Caixas pintadas de azul, vermelho, verde e amarelo; embalagens limpas de papel, plástico, metal e vidro (vidro só para o adulto manusear).',p:['Mostre cada material e deixe as crianças tocarem: o papel rasga, o metal é frio, o plástico amassa.','Apresente as cores das lixeiras.','Cada criança coloca uma embalagem na caixa certa.'],
 q:['Como você sabe que é de metal?','Por que é bom separar?'],a:'Visitem um ponto de entrega voluntária ou uma cooperativa de reciclagem, se houver na cidade.',o:'Identifica o material? Relaciona com a cor?'},
{n:4,t:'Memória da reciclagem',e:2,c:['ET','EF'],b:['EI03ET05','EI03EF01'],j:'memoria',h:'Atenção, memória e relação entre o lixo e a lixeira.',
 tela:'Cartas viradas para baixo. Pré I: pares iguais, com três e depois quatro pares. Pré II: seis pares iguais e, depois, o par é o lixo e a lixeira da cor certa.',
 m:'Cartas de papelão com desenhos de embalagens e de lixeiras coloridas.',p:['As crianças desenham as cartas.','Joguem em duplas, com as cartas viradas.','A cada par, a criança diz o nome do lixo e da lixeira.'],
 q:['Onde estava a outra carta?','Em que lixeira vai a garrafa?'],a:'Criem novas cartas com o lixo da sala.',o:'Lembra a posição das cartas? Relaciona lixo e lixeira?'},
{n:5,t:'Vira brinquedo!',e:3,c:['ET','TS'],b:['EI03ET02','EI03TS02'],j:'vira',h:'Perceber que materiais podem ser reaproveitados e transformados.',
 tela:'Aparece uma sucata (garrafa, caixa, rolinho, lata, papel usado) e a criança escolhe o que ela pode virar: vaso, carrinho, binóculo, porta-lápis, desenho no verso. Pré I: duas opções. Pré II: três opções e uma rodada a mais.',
 m:'Sucatas limpas, cola, fita, tinta, tesoura sem ponta.',p:['Mostre uma sucata e pergunte: o que dá para fazer com isso?','Anote as ideias da turma.','Escolham uma ideia e construam juntos.'],
 q:['O que era isso antes de virar brinquedo?','O que mais dá para fazer com uma caixa?'],a:'Montem uma exposição “Isso já foi lixo”, com etiquetas ditadas pelas crianças.',o:'Imagina novos usos? Percebe a transformação do material?'},
{n:6,t:'Oficina de sucata',e:3,c:['TS','CG'],b:['EI03TS02','EI03CG05'],j:'oficina',h:'Criação com materiais reaproveitados.',
 tela:'A criança monta um robô de sucata escolhendo as peças. Pré I: o corpo e a cor dos olhos de tampinha. Pré II: o corpo, a cabeça, os olhos, os braços e os pés. No fim, toca em Pronto.',
 m:'Caixas, potes, latas sem rebarba, rolinhos, tampinhas, cola e fita.',p:['Cada criança escolhe as peças do seu robô.','O adulto ajuda a colar e a prender.','Cada uma dá um nome ao robô e conta o que ele sabe fazer.'],
 q:['Do que é feito o seu robô?','O que ele seria se fosse para o lixo?'],a:'Façam uma apresentação dos robôs para as famílias.',o:'Faz escolhas e explica? Usa os materiais com cuidado?'},
{n:7,t:'Composteira da Tuca',e:3,c:['ET'],b:['EI03ET02','EI03ET07'],j:'composteira',h:'Conhecer a compostagem: o resto de comida vira adubo.',
 tela:'Primeiro, a criança toca no que pode ir para a composteira. Depois, coloca em ordem como o resto de comida vira adubo. Pré I: três cartões e dois distratores. Pré II: cinco cartões (restos, composteira, minhocas, adubo e planta) e mais distratores.',
 m:'Balde com furos, terra, folhas secas, restos de frutas e verduras.',p:['Montem a composteira em camadas: terra, folhas e restos.','Toda semana, mexam e observem o que mudou.','Depois de algumas semanas, usem o adubo numa planta.'],
 q:['O que aconteceu com as cascas?','Por que a garrafa não vai para a composteira?'],a:'Registrem as mudanças com desenhos ou fotos, semana a semana.',o:'Observa as transformações? Organiza a sequência?'},
{n:8,t:'Rio limpinho',e:4,c:['ET','EO'],b:['EI03ET03','EI03EO03'],j:'rio',h:'Relacionar o lixo com a saúde dos rios e dos bichos.',
 tela:'O rio está escuro e cheio de lixo. A criança toca ou arrasta cada lixo para fora da água. Quando o rio fica limpo, os peixes, o pato e o sapo voltam. Pré I: quatro lixos. Pré II: seis lixos, com bichos na água que não devem ser tirados.',
 m:'Uma bacia com água, objetos limpos que boiam (tampinhas, papel, embalagens), peneira.',p:['Coloquem os objetos na bacia: é o rio sujo.','Com a peneira, as crianças tiram o lixo da água.','Conversem sobre como o lixo da rua chega até o rio.'],
 q:['Como o peixe se sente com o rio sujo?','O que a gente pode fazer para o rio ficar limpo?'],a:'Façam uma maquete do rio com os bichos que moram nele.',o:'Relaciona o lixo com o prejuízo aos bichos? Propõe ações de cuidado?'},
{n:9,t:'Casa econômica',e:4,c:['ET'],b:['EI03ET03','EI03ET01'],j:'casa',h:'Consumo consciente de água e energia no dia a dia.',
 tela:'Uma casa, de dia, com coisas ligadas sem ninguém usar. A criança toca para fechar ou desligar. Pré I: torneira, luz e televisão. Pré II: duas rodadas, com geladeira aberta e chuveiro ligado.',
 m:'Fotos ou desenhos de cômodos da casa e da escola.',p:['Façam uma ronda pela escola procurando torneiras pingando e luzes acesas sem precisar.','Conversem sobre o que encontraram.','Escolham um “fiscal da água e da luz” a cada dia.'],
 q:['Por que apagar a luz de dia?','O que acontece se a torneira ficar aberta?'],a:'Criem com as famílias um combinado de economia em casa, com desenhos.',o:'Percebe o desperdício? Lembra de fechar e desligar?'},
{n:10,t:'Guardião do planeta',e:4,c:['EO','ET'],b:['EI03EO03','EI03ET03'],j:'guardiao',h:'Reconhecer atitudes de cuidado com o planeta e com o consumo.',
 tela:'Uma cena mostra uma criança fazendo algo: separar o lixo, levar a sacola de pano, usar o verso do papel, consertar e doar o brinquedo, apagar a luz, ou jogar lixo no chão, deixar a torneira aberta, jogar lixo na lagoa, usar muitos copos descartáveis. A criança responde com o polegar para cima (cuida) ou para baixo (não cuida). Pré I: quatro cenas. Pré II: seis cenas sorteadas.',
 m:'Cartões com cenas, papel grande e canetinhas.',p:['Mostre um cartão por vez e peça que as crianças mostrem o polegar.','Cada criança explica a escolha.','Juntos, escrevam o combinado dos guardiões da turma.'],
 q:['O que a pessoa poderia fazer diferente?','O que você já faz para cuidar do planeta?'],a:'Cada criança leva para casa uma missão de guardião para fazer com a família.',o:'Explica por que a atitude cuida ou não? Propõe outra atitude?'}];
