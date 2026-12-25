/*@meta {"id":"sementinha","titulo":"A Sementinha","descricao":"A Sementinha: 8 brincadeiras para plantar, regar e cuidar das plantas, para crianças de 4 a 6 anos. Guardiões Mirins da Natureza, Coleção Mundo Encantado.","sub":"Siga a trilha, do portão até a árvore grande!"} @*/
const TR={id:'sementinha',titulo:'A Sementinha',fim:['🌳','Árvore'],deco:['🌳','🌷','🌻'],
 convite:'Vamos plantar uma sementinha e ver a plantinha crescer?',
 fimFala:'Você chegou à árvore grande e completou a trilha da sementinha!',fimCurto:'Você chegou à árvore grande!',
 frase:'“Toda árvore grande já foi uma sementinha. Quem planta e cuida aprende a esperar, a observar e a proteger a vida.”',
 progressao:'São 8 brincadeiras em quatro passos, do portão até a árvore grande. A criança começa descobrindo do que a planta precisa e quais são as suas partes; depois planta uma semente e coloca em ordem as fases do crescimento; em seguida rega o jardim e escolhe atitudes de cuidado; e termina descobrindo de onde vêm as frutas. Cada parada se acende quando a criança termina a anterior, e a Lumi voa até ela.',
 tela:['Em “Hora de plantar”, cada passo pisca: cavar, pôr a semente, cobrir, regar e chamar o sol.','Em “Regar o jardim”, a criança arrasta o regador até cada plantinha murcha. Com o dedo parado em cima da planta, a água cai e ela se levanta.','Nas brincadeiras de arrastar, também dá para tocar na figura e depois no lugar.'],
 turma:['As brincadeiras 1, 2, 4 e 6 funcionam bem com a turma toda, na roda.','Plante de verdade junto com a trilha: feijão no algodão ou no copinho com terra mostra, em poucos dias, o que a tela mostra em segundos.'],
 escolhas:['A trilha acompanha o que a criança pode viver de verdade: plantar, regar, esperar e observar. A tela antecipa, e o canteiro confirma.','As partes da planta são apresentadas pela função (a raiz bebe a água, a folha recebe a luz do sol), numa linguagem que a criança pequena entende.']};
const ETAPAS=[[1,'Do que a planta precisa','Conhecer a planta e o que ela precisa para viver','c3'],[2,'Plantar e crescer','Plantar uma semente e pôr em ordem as fases do crescimento','c1'],[3,'Cuidar das plantas','Regar o jardim e escolher atitudes de cuidado','c6'],[4,'Flores e frutos','Descobrir de onde vêm as frutas e brincar de memória','c2']];
const FALAS=['Eu adoro cheirinho de terra molhada!','Toda árvore já foi uma sementinha.','Vamos plantar?','A plantinha bebe água pela raiz!','Você é um guardião da natureza!','Ai, que cócegas!'];

/* planta grande com as partes (320 x 200) */
const PLANTA=`<svg class="bgs" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs><linearGradient id="pc0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FDBFA"/><stop offset="1" stop-color="#E6F6FF"/></linearGradient></defs>
<rect width="320" height="132" fill="url(#pc0)"/>${sunS(286,28,13)}${cloudS(50,26,.5)}<rect y="128" width="320" height="72" fill="#9B6234"/><rect y="124" width="320" height="10" fill="#6CC25A"/><g fill="#7A4A22"><circle cx="40" cy="160" r="3"/><circle cx="270" cy="150" r="3.6"/><circle cx="230" cy="184" r="2.6"/><circle cx="80" cy="186" r="3"/></g>
<g class="parte" data-p="raiz"><path d="M160 128q-2 22-20 40M160 128q4 26 22 44M160 128q0 30-4 58M150 150q-18 2-30 14M172 152q18 4 26 18M156 170q-14 6-18 18" fill="none" stroke="#F3E3B8" stroke-width="5" stroke-linecap="round"/><rect x="100" y="132" width="120" height="66" fill="transparent"/></g>
<g class="parte" data-p="caule"><path d="M154 128V50q0-6 6-6t6 6v78z" fill="#3E8E3A"/><path d="M160 90q24-6 40-26" fill="none" stroke="#3E8E3A" stroke-width="7" stroke-linecap="round"/><path d="M160 70q-20-4-34-20" fill="none" stroke="#3E8E3A" stroke-width="6" stroke-linecap="round"/><rect x="146" y="44" width="28" height="84" fill="transparent"/></g>
<g class="parte" data-p="folha"><path d="M160 108q-30-22-62-8q30 26 62 8z" fill="#4FA83D"/><path d="M160 108q-30-6-58-8" fill="none" stroke="#2E7A3C" stroke-width="2.4"/><path d="M162 100q30-22 62-8q-30 26-62 8z" fill="#57B85A"/><path d="M162 100q30-6 58-8" fill="none" stroke="#2E7A3C" stroke-width="2.4"/><path d="M164 60q16-20 40-12q-18 22-40 12z" fill="#57B85A"/></g>
<g class="parte" data-p="flor"><g fill="#EE4F7B">${[0,1,2,3,4,5].map(k=>{const a=k*Math.PI/3;return `<circle cx="${(126+11*Math.cos(a)).toFixed(1)}" cy="${(44+11*Math.sin(a)).toFixed(1)}" r="8"/>`}).join('')}${[0,1,2,3,4,5].map(k=>{const a=k*Math.PI/3;return `<circle cx="${(160+13*Math.cos(a)).toFixed(1)}" cy="${(28+13*Math.sin(a)).toFixed(1)}" r="9.4"/>`}).join('')}</g><circle cx="126" cy="44" r="7" fill="#FFD25A"/><circle cx="160" cy="28" r="8.6" fill="#FFD25A"/></g>
<g class="parte" data-p="fruto"><path d="M200 64v8" stroke="#3E8E3A" stroke-width="3"/><circle cx="200" cy="84" r="15" fill="#E8352E"/><circle cx="194" cy="78" r="4" fill="#fff" opacity=".45"/><path d="M192 70l8 4 8-4-4 6z" fill="#3FA535"/><circle cx="222" cy="72" r="11" fill="#F25C54"/><path d="M216 62l6 3 6-3-3 5z" fill="#3FA535"/></g></svg>`;
const PARTES=[['raiz','RAIZ','A raiz fica debaixo da terra. Ela segura a planta e bebe a água. Toque na raiz.','A raiz bebe a água da terra.',[160,170]],
 ['caule','CAULE','O caule é o cabinho que segura a planta em pé e leva a água até as folhas. Toque no caule.','O caule leva a água até as folhas.',[176,118]],
 ['folha','FOLHA','As folhas são verdes e recebem a luz do sol. Toque numa folha.','A folha recebe a luz do sol.',[96,96]],
 ['flor','FLOR','A flor é colorida e cheirosa. As abelhas e as borboletas visitam a flor. Toque na flor.','A abelha visita a flor.',[124,20]],
 ['fruto','FRUTO','Da flor nasce o fruto, e dentro do fruto ficam as sementes. Toque no fruto.','Dentro do fruto ficam as sementes.',[236,96]]];
const PLANTAS=[['MAÇÃ','🍎','MACIEIRA','macieira'],['LARANJA','🍊','LARANJEIRA','laranjeira'],['BANANA','🍌','BANANEIRA','bananeira'],['MILHO','🌽','PÉ DE MILHO','milho'],['MORANGO','🍓','MORANGUEIRO','morangueiro']];

const GAMES=[
{id:'precisa',e:1,bg:'fora',t:'Do que a planta precisa?',ic:'🌱',fig:'🌱',rounds:4,b:['EI03ET03','EI03ET05'],
 tip:'Antes de responder, pergunte: e nós, do que precisamos para viver? Compare a planta com a criança: as duas precisam de água, de ar e de alimento. A planta faz o seu alimento com a luz do sol.',
 round(i,d){
  if(i===0)return varias({p:'Uma plantinha precisa de algumas coisas para crescer. Toque em tudo o que a planta precisa!',win:'Isso! A planta precisa de sol, de água e de terra.',
   itens:[['SOL','sol',1],['ÁGUA','💧',1],['TERRA','terra',1],['SORVETE','🍦',0,'Sorvete é gostoso, mas a planta não come sorvete.'],['BOLA','⚽',0,'A bola é para brincar. A planta não precisa de bola.'],['SAPATO','👟',0,'Sapato é para os nossos pés. A planta não usa sapato.']]});
  const R=[
   {p:'Esta plantinha está murcha, toda caidinha. Do que ela precisa agora?',top:()=>el('div',{class:'nfig'},E('murcha')),ok:['ÁGUA','💧'],no:[['BOLA','⚽','Bola não ajuda a planta. Ela está com sede!'],['SAPATO','👟','Sapato não ajuda a planta. Ela está com sede!']],win:'Isso! A planta murcha está com sede. Ela precisa de água.'},
   {p:'O vaso ficou dentro do armário escuro. A planta ficou fraquinha. Do que ela precisa?',top:()=>el('div',{class:'nfig'},E('🪴')),ok:['SOL','sol'],no:[['LUA','🌙','De noite a planta descansa. Ela precisa da luz do sol.'],['LÂMPADA','💡','A planta precisa mesmo é da luz do sol.']],win:'Isso! A planta precisa da luz do sol para crescer forte.'},
   {p:'Onde vamos plantar a sementinha?',top:()=>el('div',{class:'nfig'},E('semente')),ok:['TERRA','terra'],no:[['PEDRA','🪨','Na pedra a raiz não consegue entrar.'],['PRATO','🍜','No prato a semente não cresce. Ela precisa de terra.']],win:'Isso! A semente vai na terra. A raiz entra na terra e bebe a água.'}];
  escolha(R[i-1])}},

{id:'partes',e:1,bg:'cena',t:'As partes da planta',ic:'🌷',fig:'🌷',rounds:5,b:['EI03ET03','EI03EF01'],
 tip:'Se puder, mostre uma planta de verdade, arrancada com cuidado de um vaso ou comprada com raiz: a criança toca na raiz, no caule, nas folhas. Use os nomes junto com a função de cada parte.',
 round(i,d){const [k,w,p,ok]=PARTES[i];d.ok=d.ok||[];
  api.prompt((i===0?'Esta é uma planta inteira, até a parte que fica debaixo da terra. ':'')+p);
  const s=el('div',{class:'nscene',html:PLANTA});
  const tag=([kk,ww,,,[x,y]])=>s.append(el('span',{class:'ptag',style:`left:${x/3.2}%;top:${y/2}%`},ww));
  PARTES.filter(x=>d.ok.includes(x[0])).forEach(tag);
  $$('.parte',s).forEach(g=>{const pk=g.dataset.p;if(pk===k)cur.hint=()=>g;
   g.addEventListener('click',()=>{if(stage.classList.contains('locked'))return;
    if(pk===k){d.ok.push(k);g.classList.add('ok');tag(PARTES[i]);sfx.chime();api.win(`Isso! Essa é a ${low(w)}. ${ok}`,g)}
    else{const o=PARTES.find(x=>x[0]===pk);api.miss(null,`Essa é a ${low(o[1])}. Procure a ${low(w)}.`)}})});
  stage.append(s)}},

{id:'plantar',e:2,bg:'cena',t:'Hora de plantar',ic:'semente',fig:'broto',rounds:2,b:['EI03ET02','EI03CG05'],
 tip:'Faça os mesmos passos com a turma num copinho de terra ou num canteiro: cavar com o dedo, pôr a semente, cobrir e regar. Depois, marquem no calendário o dia em que o broto aparecer.',
 round(i,d){const flor=i?'🌻':'plantaflor',nome=i?'girassol':'feijão';let passo=0;
  const s=el('div',{class:'nscene',html:FUNDOS.terra}),pz=el('div',{class:'passos'},[0,1,2,3,4].map(()=>el('span')));
  const cova=el('button',{class:'ob',type:'button','aria-label':'terra',style:'left:50%;bottom:6%;font-size:30cqw'},E('terra'));s.append(cova);
  const sol=el('button',{class:'ob',type:'button','aria-label':'sol',style:'left:86%;bottom:64%;font-size:16cqw;filter:grayscale(.7) brightness(.85)'},E('sol'));s.append(sol);
  const sem=el('span',{class:'ntool',style:'left:6%;top:40%;font-size:13cqw'},E(i?'🌰':'semente'));
  let rega=null;
  const marca=()=>{$$('span',pz).forEach((x,j)=>{x.className=j<passo?'ok':j===passo?'on':''})};
  const fala=['Primeiro, toque na terra para cavar um buraquinho.','Agora arraste a sementinha até o buraco.','Toque na terra para cobrir a sementinha.','Arraste o regador até a terra para dar água.','Agora falta o sol! Toque no sol.'];
  const vai=()=>{marca();api.prompt((passo===0?`Vamos plantar uma semente de ${nome}! `:'')+fala[passo]);
    cur.hint=()=>[cova,sem,cova,rega,sol][passo];[cova,sem,rega,sol].forEach(x=>x&&x.classList.remove('pulse'));const h=cur.hint();if(h)h.classList.add('pulse')};
  cova.onclick=()=>{if(passo===0){sfx.scratch();cova.replaceChildren(E('terra'));cova.style.filter='brightness(.8)';cova.append(el('span',{style:'position:absolute;left:50%;top:58%;translate:-50% -50%;width:.18em;height:.07em;border-radius:50%;background:#4A2A12'}));passo=1;api.good(cova,'Pronto, o buraquinho está feito!');vai()}
    else if(passo===2){sfx.rustle();cova.replaceChildren(E('terra'));cova.style.filter='';passo=3;api.good(cova,'A sementinha está coberta, quentinha na terra.');
      rega=ferramenta(s,'regador',72,20,15,null,(u)=>{if(passo!==3)return;if(u&&u.closest('.ob')===cova){rega.remove();sfx.rustle();for(let k=0;k<8;k++){const g=el('i',{class:'gota',style:`left:${40+Math.random()*20}%;top:${40+Math.random()*10}%;animation-delay:${k*.08}s`});s.append(g);setTimeout(()=>g.remove(),1400)}passo=4;api.good(cova,'Que terra molhadinha!');vai()}});vai()}
    else if(passo<2)api.miss(cova,fala[passo]);else{sfx.pop()}};
  s.append(sem);
  {let pid=null,ox=0,oy=0;sem.addEventListener('pointerdown',ev=>{if(passo!==1)return;pid=ev.pointerId;const r=sem.getBoundingClientRect();ox=ev.clientX-r.left;oy=ev.clientY-r.top;sem.classList.add('drag');try{sem.setPointerCapture(pid)}catch(x){}});
   sem.addEventListener('pointermove',ev=>{if(pid!==ev.pointerId)return;const b=s.getBoundingClientRect();sem.style.left=((ev.clientX-b.left-ox)/b.width*100)+'%';sem.style.top=((ev.clientY-b.top-oy)/b.height*100)+'%'});
   const up=ev=>{if(pid!==ev.pointerId)return;pid=null;sem.classList.remove('drag');sem.style.visibility='hidden';const u=document.elementFromPoint(ev.clientX,ev.clientY);sem.style.visibility='';
    if(u&&u.closest('.ob')===cova){sem.remove();sfx.pop();passo=2;api.good(cova,'A semente está no buraco!');vai()}else{sem.style.left='6%';sem.style.top='40%';if(passo===1)api.miss(sem,'Leve a semente até o buraquinho na terra.')}};
   sem.addEventListener('pointerup',up);sem.addEventListener('pointercancel',up);
   sem.addEventListener('click',()=>{if(passo===1&&!pid){sem.remove();sfx.pop();passo=2;api.good(cova,'A semente está no buraco!');vai()}})}
  sol.onclick=()=>{if(passo!==4){api.miss(sol,fala[passo]);return}passo=5;marca();sol.style.filter='';sfx.chime();[cova,sol].forEach(x=>x.classList.remove('pulse'));
    const pl=el('span',{class:'ob',style:'left:50%;bottom:6%;font-size:30cqw;pointer-events:none'},E('broto'));cova.replaceWith(pl);
    api.later(()=>{pl.replaceChildren(E('muda'));sfx.rustle()},900);api.later(()=>{pl.replaceChildren(E(flor));pl.style.fontSize=i?'36cqw':'32cqw';api.win(`A semente virou broto, o broto virou muda, e a muda virou ${i?'um girassol':'uma planta com flor'}!`,pl)},1900)};
  stage.append(pz,s);vai()}},

{id:'cresce',e:2,bg:'fora',t:'Como a planta cresce',ic:'muda',fig:'muda',rounds:2,b:['EI03ET02','EI03ET07'],
 tip:'Use as palavras primeiro, depois e por fim. Se a turma plantou feijão, tire uma foto por dia e monte a sequência com as fotos de verdade.',
 round(i){if(i===0)emOrdem({p:'A planta cresce aos pouquinhos. Coloque na ordem: o que vem primeiro?',m:[['SEMENTE','semente'],['BROTO','broto'],['MUDA','muda'],['PLANTA','plantaflor']],fim:'Isso! Primeiro a semente, depois o broto, depois a muda e, por fim, a planta com flor.',dica:k=>k===0?'Tudo começa com a sementinha. Procure a semente.':'Ainda não. O que vem depois?'});
  else emOrdem({p:'E a macieira? Coloque na ordem, da sementinha até a maçã.',m:[['SEMENTE','🌰'],['BROTO','🌱'],['ÁRVORE','🌳'],['MAÇÃS','macieira']],fim:'Isso! A semente vira broto, o broto vira árvore, e a árvore dá maçãs. Dentro da maçã tem sementes de novo!',dica:k=>k===0?'Tudo começa com a sementinha.':'Ainda não. O que vem depois?'})}},

{id:'regar',e:3,bg:'cena',t:'Regar o jardim',ic:'regador',fig:'regador',rounds:3,b:['EI03ET03','EI03CG05'],
 tip:'Converse sobre a quantidade certa: a planta gosta de terra molhadinha, não encharcada. Na escola, combinem quem rega as plantas de cada dia.',
 round(i){const n=i+2,xs=n===2?[34,66]:n===3?[24,50,76]:[16,38,62,84];let left=n;
  api.prompt((i===0?'Ai, que calor! ':'')+`${Cap(NUMW[n])} plantinhas estão murchas. Arraste o regador até cada uma e segure em cima dela.`);
  const s=el('div',{class:'nscene',html:FUNDOS.quintal});
  const pls=xs.map(x=>{const b=el('span',{class:'ob','data-t':0,style:`left:${x}%;bottom:4%;font-size:${n>3?20:24}cqw`},E('murcha'));b.feliz=false;s.append(b);return b});
  let alvo=null,t0=0,gt=0;
  const reg=ferramenta(s,'regador',4,6,15,(u)=>{const p=u&&u.closest('.ob');if(p&&!p.feliz){if(alvo!==p){alvo=p;t0=Date.now()}
      if(Date.now()-gt>140){gt=Date.now();const r=p.getBoundingClientRect(),b=s.getBoundingClientRect(),g=el('i',{class:'gota',style:`left:${(r.left-b.left+r.width*(.35+Math.random()*.3))/b.width*100}%;top:${(r.top-b.top)/b.height*100+4}%`});s.append(g);setTimeout(()=>g.remove(),1100)}
      if(Date.now()-t0>700){p.feliz=true;p.replaceChildren(E(i===2?'🌻':'plantaflor'));p.classList.remove('tp');void p.offsetWidth;p.classList.add('tp');left--;sfx.chime();alvo=null;
        if(left)api.good(p,'Ela bebeu água e ficou feliz!');else api.win('Você regou todas as plantinhas. O jardim está feliz!',p)}}
    else alvo=null});
  cur.hint=()=>pls.find(p=>!p.feliz);reg.classList.add('pulse');reg.addEventListener('pointerdown',()=>reg.classList.remove('pulse'));
  stage.append(s)}},

{id:'cuidar',e:3,bg:'fora',t:'Quem cuida das plantas?',ic:'👍',fig:'🌷',rounds:6,b:['EI03ET03','EI03EO03'],
 tip:'Peça que a criança explique a escolha: por que isso cuida, ou não cuida, das plantas? Na escola, combinem juntos as regras do jardim e façam um cartaz com desenhos.',
 round(i,d){d.seq=d.seq||[0,...shuffle([1,2,3,4,5,6]).slice(0,5)];const k=d.seq[i],K=KIDS;
  const C=[
   {figs:[[K[0],34,'k'],['regador',58,'s','bottom:30%'],['plantaflor',78,'f']],p:'A Bia está regando a plantinha.',sim:true,pq:'Regar a planta é cuidar! Ela bebe a água e cresce.'},
   {figs:[[K[1],36,'k'],['🥀',62,'f'],['🌷',82,'s']],p:'O Caio arrancou as flores do jardim.',sim:false,pq:'Arrancar as flores machuca a planta. A flor fica mais bonita no jardim, onde as abelhas visitam.'},
   {figs:[[K[2],44,'k'],['broto',22,'x'],['broto',68,'x'],['broto',84,'x']],p:'A Lara pisou em cima do canteiro, bem nas plantinhas.',sim:false,pq:'Pisar no canteiro amassa as plantinhas. A gente anda pelo caminho, ao lado do canteiro.'},
   {figs:[[K[3],34,'k'],['muda',62,'f'],['🪣',84,'s']],p:'O Davi está plantando uma muda.',sim:true,pq:'Plantar uma muda é cuidar da natureza! Ela vai virar uma planta grande.'},
   {figs:[[K[4],34,'k'],['lata',60,'x'],['papel',74,'x'],['🌷',88,'s']],p:'A Gabi jogou lixo no canteiro de flores.',sim:false,pq:'Lixo no canteiro faz mal para a terra e para as plantas. O lixo vai na lixeira.'},
   {figs:[[K[5],34,'k'],['🪴',62,'f'],['sol',86,'s','bottom:56%']],p:'O João colocou o vaso perto da janela, no sol.',sim:true,pq:'A planta precisa da luz do sol. O João cuidou dela!'},
   {figs:[[K[1],30,'k'],['🌳',66,'k'],['🪵',88,'x']],p:'O Hugo quebrou um galho da árvore.',sim:false,pq:'Quebrar galhos machuca a árvore. A gente pode abraçar a árvore e brincar na sombra dela!'}][k];
  cuida({...C,bg:FUNDOS.jardim,intro:'Cada cena mostra uma criança. Ela está cuidando das plantas ou não?',p:C.p+' Isso cuida das plantas?'},i)}},

{id:'fruta',e:4,bg:'fora',t:'De onde vem a fruta?',ic:'🍎',fig:'🍓',rounds:5,b:['EI03ET03','EI03ET05'],
 tip:'Leve frutas de verdade e, se puder, mostre fotos das plantas. Abram as frutas juntos para procurar as sementes: a criança percebe que a fruta guarda a semente de uma nova planta.',
 round(i,d){d.seq=d.seq||shuffle(PLANTAS);const [w,e,pw,pe]=d.seq[i];
  escolha({p:(i===0?'Toda fruta nasce de uma planta. ':'')+`De que planta vem ${w==='MILHO'?'o':'a'} ${fala(w)}?`,top:()=>el('div',{class:'nfig'},E(e)),
   ok:[pw,pe],no:sample(PLANTAS.filter(x=>x[0]!==w),2).map(x=>[x[2],x[3],`Essa é ${x[0]==='MILHO'?'o':'a'} ${fala(x[2])}. Ela dá ${x[0]==='MILHO'?'milho':fala(x[0])}.`]),
   win:`Isso! ${w==='MILHO'?'O':'A'} ${fala(w)} vem ${w==='MILHO'?'do':'da'} ${fala(pw)}.`},{big:true})}},

{id:'memoria',e:4,bg:'mesa',t:'Memória do pomar',ic:'🃏',fig:'🍇',rounds:2,b:['EI03ET05','EI03EF01'],
 tip:'Diga o nome da fruta a cada carta virada. Na segunda rodada, o par é a fruta e a planta de onde ela vem: pergunte como a criança sabe que as duas combinam.',
 round(i){if(i===0)memoria(sample([['MAÇÃ','🍎'],['BANANA','🍌'],['UVA','🍇'],['MORANGO','🍓'],['LARANJA','🍊'],['MILHO','🌽'],['ABACAXI','🍍'],['PERA','🍐']],4).map(([w,e])=>[w,e]),{p:'Jogo da memória do pomar! Vire duas cartas e ache as frutas iguais.'});
  else memoria(sample(PLANTAS,4).map(([w,e,pw,pe])=>[w,e,pw,pe]),{p:'Agora ficou diferente: ache a fruta e a planta de onde ela vem!',par:p=>`${Cap(fala(p[0]))} vem ${p[0]==='MILHO'?'do':'da'} ${fala(p[2])}.`,win:'Você achou todas as frutas e as suas plantas!'})}}
];

const CAMPOS={
ET:['Espaços, tempos, quantidades, relações e transformações','c3','É o campo central desta trilha: observar a planta, conhecer as suas partes e o que ela precisa, acompanhar as mudanças do crescimento e classificar frutas e plantas.'],
CG:['Corpo, gestos e movimentos','c2','Cavar, pôr a semente, cobrir e regar: a mão faz na tela o que vai fazer de verdade no canteiro.'],
EO:['O eu, o outro e o nós','c1','Cuidar das plantas é uma responsabilidade combinada com o grupo: quem rega, como andar no jardim, por que não arrancar as flores.'],
EF:['Escuta, fala, pensamento e imaginação','c4','A criança aprende palavras novas (raiz, caule, broto, muda) e conta o que observou.']};
const F=[
{n:1,t:'Do que a planta precisa?',e:1,c:['ET'],b:['EI03ET03','EI03ET05'],j:'precisa',h:'Conhecer as necessidades das plantas: luz, água, ar e terra.',
 tela:'Primeiro, a criança toca em tudo o que a planta precisa (sol, água e terra) entre outras figuras. Depois, resolve três situações: a planta murcha, a planta no escuro e o lugar de plantar a semente.',
 m:'Dois vasinhos com a mesma planta, água, uma caixa de sapato.',p:['Mostre os dois vasos iguais. Pergunte: do que a planta precisa para viver?','Combinem uma experiência: um vaso fica no sol e é regado; o outro fica dentro da caixa, no escuro.','Observem juntos durante uma semana e conversem sobre o que mudou.'],
 q:['O que aconteceu com a planta que ficou no escuro?','E nós, do que precisamos para viver?'],a:'Registrem a experiência com desenhos, um por dia, num cartaz “Diário das plantas”.',o:'Relaciona o estado da planta com a falta de água ou de luz? Levanta hipóteses?'},
{n:2,t:'As partes da planta',e:1,c:['ET','EF'],b:['EI03ET03','EI03EF01'],j:'partes',h:'Reconhecer raiz, caule, folha, flor e fruto e a função de cada um.',
 tela:'Uma planta inteira aparece, com a parte que fica debaixo da terra. A voz explica cada parte e a criança toca nela: raiz, caule, folha, flor e fruto. Cada parte encontrada ganha uma etiqueta.',
 m:'Uma planta pequena com raiz (alface, cebolinha ou mato do pátio), lupa, papel e cola.',p:['Arranquem juntos, com cuidado, uma plantinha do pátio ou usem uma muda.','Observem com a lupa: onde está a raiz? E o caule? Quantas folhas?','Colem as partes num papel e o adulto escreve o nome de cada uma.'],
 q:['Para que serve a raiz?','Que parte da planta a gente come na alface? E na cenoura?'],a:'Façam uma salada de partes: cenoura (raiz), alface (folha), brócolis (flor) e tomate (fruto).',o:'Nomeia as partes? Explica para que serve cada uma?'},
{n:3,t:'Hora de plantar',e:2,c:['ET','CG'],b:['EI03ET02','EI03CG05'],j:'plantar',h:'Conhecer os passos do plantio e observar a transformação da semente.',
 tela:'Cada passo pisca na tela: tocar na terra para cavar, arrastar a semente até o buraco, cobrir, arrastar o regador e tocar no sol. Então a semente vira broto, muda e planta com flor. Na segunda rodada, nasce um girassol.',
 m:'Copinhos ou garrafas cortadas, terra, sementes de feijão ou de girassol, regador pequeno.',p:['Cada criança enche o copinho com terra e faz um buraquinho com o dedo.','Coloca duas sementes, cobre com terra e rega devagar.','Os copinhos ficam num lugar com sol. Todos os dias, alguém confere e rega.'],
 q:['Quantos dias o broto demorou para aparecer?','O que a semente precisou para crescer?'],a:'Meçam a plantinha com tiras de papel a cada semana e colem as tiras lado a lado.',o:'Segue os passos na ordem? Cuida do copinho com autonomia? Percebe as mudanças?'},
{n:4,t:'Como a planta cresce',e:2,c:['ET'],b:['EI03ET02','EI03ET07'],j:'cresce',h:'Sequência do crescimento: o antes, o depois e o por fim.',
 tela:'A criança coloca em ordem quatro cartões: semente, broto, muda e planta com flor. Na segunda rodada, a sequência é da macieira: semente, broto, árvore e maçãs.',
 m:'Fotos do feijão plantado pela turma ou cartões desenhados.',p:['Espalhe os cartões fora de ordem na roda.','Pergunte: o que vem primeiro? E depois?','As crianças colocam os cartões num varal, da esquerda para a direita.'],
 q:['O que vem antes do broto?','Dentro da maçã tem o quê?'],a:'Encenem com o corpo: agachados como semente, levantando devagar como broto e muda, braços abertos como árvore.',o:'Organiza a sequência? Usa as palavras antes, depois e por fim?'},
{n:5,t:'Regar o jardim',e:3,c:['ET','CG'],b:['EI03ET03','EI03CG05'],j:'regar',h:'Cuidado com as plantas e coordenação do movimento.',
 tela:'Duas, três e depois quatro plantinhas murchas aparecem no quintal. A criança arrasta o regador e segura em cima de cada uma: a água cai, e a planta se levanta com flor.',
 m:'Regadores pequenos ou garrafas com furinhos na tampa, plantas da escola.',p:['Mostrem como regar devagar, perto da terra, sem molhar demais.','Montem uma escala com os nomes: cada dia, uma dupla rega as plantas.','Observem a terra antes e depois: seca, molhada.'],
 q:['Como a gente sabe que a planta está com sede?','O que acontece se a gente colocar água demais?'],a:'Façam regadores com garrafas usadas e enfeitem com tinta.',o:'Rega com cuidado? Lembra da sua vez na escala?'},
{n:6,t:'Quem cuida das plantas?',e:3,c:['EO','ET'],b:['EI03ET03','EI03EO03'],j:'cuidar',h:'Reconhecer atitudes de cuidado e combinar regras com o grupo.',
 tela:'Uma cena mostra uma criança fazendo algo no jardim: regar, plantar, colocar o vaso no sol, ou arrancar flores, pisar no canteiro, jogar lixo. A criança responde com o polegar para cima (cuida) ou para baixo (não cuida), e a Lumi explica o porquê.',
 m:'Cartões com cenas de cuidado e de descuido, papel grande e canetinhas.',p:['Mostre um cartão de cada vez e peça que as crianças mostrem o polegar.','Cada criança explica a sua escolha.','Juntos, escrevam as regras do jardim da turma, com desenhos.'],
 q:['O que a gente pode fazer em vez de arrancar a flor?','Por que não pisar no canteiro?'],a:'Façam placas para o jardim da escola: “Cuide de mim”, “Caminho por aqui”.',o:'Explica por que a atitude cuida ou não? Propõe outra atitude?'},
{n:7,t:'De onde vem a fruta?',e:4,c:['ET'],b:['EI03ET03','EI03ET05'],j:'fruta',h:'Relacionar a fruta com a planta de onde ela vem.',
 tela:'Aparece uma fruta (maçã, laranja, banana, milho, morango) e três plantas. A criança escolhe de que planta vem aquela fruta.',
 m:'Frutas de verdade, faca sem ponta (uso do adulto), pratinhos, lupa.',p:['Mostrem as frutas e conversem: alguém já viu essa fruta no pé?','O adulto corta as frutas e as crianças procuram as sementes com a lupa.','Provem as frutas e falem do cheiro, da cor e do gosto.'],
 q:['Todas as frutas têm sementes?','O que acontece se a gente plantar a semente da laranja?'],a:'Plantem as sementes encontradas e acompanhem o que nasce.',o:'Relaciona a fruta e a planta? Descobre que a fruta guarda sementes?'},
{n:8,t:'Memória do pomar',e:4,c:['ET','EF'],b:['EI03ET05','EI03EF01'],j:'memoria',h:'Atenção, memória e relação entre fruta e planta.',
 tela:'Cartas viradas para baixo. Na primeira rodada, os pares são frutas iguais. Na segunda, o par é a fruta e a planta de onde ela vem. A voz fala o nome de cada carta virada.',
 m:'Jogo da memória de papelão com desenhos das crianças.',p:['Cada criança desenha uma fruta e a planta dela, em dois cartões.','Joguem em duplas, com as cartas viradas.','A cada par, a criança diz o nome da fruta e da planta.'],
 q:['Como você lembrou onde estava a carta?','Qual fruta você mais gosta?'],a:'Montem uma feira de frutas de faz de conta, com etiquetas e preços inventados.',o:'Lembra a posição das cartas? Relaciona a fruta e a planta?'}];
