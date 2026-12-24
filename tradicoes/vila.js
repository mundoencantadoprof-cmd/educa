/* Baú das Tradições — a vila (mapa do mundo), a tela da brincadeira e a área dos educadores. */
(()=>{'use strict';
const B=window.BAU,D=window.DESENHOS,{ATIVIDADES,BNCC,NIVEIS,PERSONAGEM}=window.BAU_DADOS;
const {el,fig,espera,falar,calar,plim,confete,ESTRELA,estrelasDe,salvarEstrelas,totalEstrelas,somAcerto,somErro}=B;
const $=s=>document.querySelector(s);
const M=window.Mundo||null;
const ID='tradicoes';
if(M){try{M.iniciar(ID);M.botaoAjustes&&M.botaoAjustes()}catch(e){}}
const nivel=()=>B.nivel();                    // 0 = Pré I, 1 = Pré II
const chave=a=>a.id+(nivel()?':2':':1');      // estrelas guardadas por nível

/* ---------- topo ---------- */
const SOM_ON='<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#1B2A5E"/><path d="M16 8q3 4 0 8M18.5 5.5q5 6.5 0 13" fill="none" stroke="#1B2A5E" stroke-width="2" stroke-linecap="round"/></svg>';
const SOM_OFF='<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#1B2A5E"/><path d="M16 9l5 6M21 9l-5 6" stroke="#1B2A5E" stroke-width="2" stroke-linecap="round"/></svg>';
const bs=$('#btnSom');
if(!M){bs.hidden=false;const p=()=>{bs.innerHTML=B.somLigado()?SOM_ON:SOM_OFF;bs.setAttribute('aria-pressed',String(B.somLigado()))};p();bs.onclick=()=>{B.alternarSom();p()}}
$('#starIco').innerHTML=ESTRELA();
function totalMundo(){return ATIVIDADES.reduce((t,a)=>t+estrelasDe(ID,a.id+':1')+estrelasDe(ID,a.id+':2'),0)}
function atualizarTopo(){$('#starN').textContent=totalMundo();const n=NIVEIS[nivel()];$('#nivelPill').textContent=n.nome+' · '+n.idade}
atualizarTopo();
addEventListener('mundo:mudou',e=>{if(e.detail&&e.detail.tipo==='ajustes'){atualizarTopo();desenharMapa()}else atualizarTopo()});
addEventListener('storage',()=>{atualizarTopo()});

/* ---------- personagens ---------- */
const tatas=[$('#cabTata'),$('#jTata')];tatas.forEach(t=>t.innerHTML=B.htmlDe('tata'));
function alegre(t){t.classList.remove('hum');t.classList.add('feliz');setTimeout(()=>t.classList.remove('feliz'),1400)}
function pensativo(t){t.classList.remove('feliz');void t.offsetWidth;t.classList.add('hum');setTimeout(()=>t.classList.remove('hum'),700)}
const nome=B.nomeCrianca().split(' ')[0];
const ola=nome?('Olá, '+nome+'!'):'Olá!';
$('#ola').textContent=ola;
const falaVila=ola+' '+PERSONAGEM.apresenta+' Siga o caminho da vila e escolha uma parada.';
$('#olaOuvir').onclick=()=>{alegre($('#cabTata'));falar(falaVila)};
$('#cabTata').onclick=$('#olaOuvir').onclick;
$('#olaIr').onclick=()=>{const i=ATIVIDADES.findIndex(a=>!estrelasDe(ID,chave(a)));abrir(i<0?0:i)};

/* ---------- mapa da vila (provisório: a arte final segue o guia de arte do portal) ---------- */
const LAYOUT={
  largo:{W:1000,H:800,pts:[[125,175],[370,150],[625,175],[870,215],[800,465],[520,440],[230,470],[140,690],[450,705],[800,685]],pw:'11%'},
  alto:{W:400,H:1560,pts:[[110,190],[290,330],[110,470],[290,610],[110,750],[290,890],[110,1030],[290,1170],[110,1310],[290,1450]],pw:'30%'}
};
const mapa=$('#mapa'),cena=$('#cena');
function curva(p){let d=`M${p[0][0]} ${p[0][1]}`;for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;d+=` C${b[0]+(c[0]-a[0])/6} ${b[1]+(c[1]-a[1])/6} ${c[0]-(e[0]-b[0])/6} ${c[1]-(e[1]-b[1])/6} ${c[0]} ${c[1]}`}return d}
let L=null;
function desenharMapa(){
  L=matchMedia('(max-width:680px)').matches?LAYOUT.alto:LAYOUT.largo;const {W,H}=L,alto=W<H;
  mapa.style.setProperty('--ar',`${W}/${H}`);mapa.style.setProperty('--pw',L.pw);
  let s=`<defs><linearGradient id="gC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9C7BE0"/><stop offset=".5" stop-color="#F6C9E4"/><stop offset="1" stop-color="#FFE9C9"/></linearGradient><linearGradient id="gG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9BD96F"/><stop offset="1" stop-color="#6DBB4A"/></linearGradient></defs>`;
  const ceu=alto?110:120;
  s+=`<rect width="${W}" height="${H}" fill="url(#gC)"/>`;
  for(let k=0;k<26;k++){const x=(k*173)%W,y=(k*61)%(ceu-20);s+=`<circle cx="${x}" cy="${y+8}" r="${1+(k%3)}" fill="#fff" opacity=".7" class="me-so-animado" style="animation:brilhar ${2+k%3}s ${k%5*.4}s infinite"/>`}
  s+=`<path d="M0 ${ceu+20} Q${W*.25} ${ceu-50} ${W*.5} ${ceu+10} T${W} ${ceu} V${H} H0z" fill="#86CC5C"/>`;
  s+=`<rect y="${ceu+30}" width="${W}" height="${H-ceu-30}" fill="url(#gG)"/>`;
  // rio com ponte
  const ry=alto?H*.52:H*.47;
  s+=`<path d="M0 ${ry} C${W*.3} ${ry-40} ${W*.6} ${ry+50} ${W} ${ry-10}" stroke="#4DB0EC" stroke-width="${alto?60:54}" fill="none"/><path d="M0 ${ry} C${W*.3} ${ry-40} ${W*.6} ${ry+50} ${W} ${ry-10}" stroke="#A6E0FB" stroke-width="${alto?40:36}" fill="none"/>`;
  // bandeirinhas no céu
  const cores=['#EE4F7B','#F7A823','#3FA535','#2490D6','#FFE27A','#8752C8'];
  const by=alto?40:44;s+=`<path d="M0 ${by} Q${W/2} ${by+50} ${W} ${by}" stroke="#1B2A5E" stroke-width="2" fill="none" opacity=".6"/>`;
  const nb=alto?9:18;for(let i=0;i<nb;i++){const t=(i+.5)/nb,x=t*W,y=(1-t)*(1-t)*by+2*(1-t)*t*(by+50)+t*t*by;s+=`<path d="M${x-12} ${y}l12 24 12-24z" fill="${cores[i%6]}" stroke="#1B2A5E" stroke-width="1.4" stroke-linejoin="round"/>`}
  // caminho com pegadas
  const cam=curva(L.pts);
  s+=`<path d="${cam}" stroke="#3D8B2E" stroke-opacity=".18" stroke-width="${alto?50:56}" fill="none" stroke-linecap="round" transform="translate(0 6)"/><path d="${cam}" stroke="#D29A45" stroke-width="${alto?44:48}" fill="none" stroke-linecap="round"/><path d="${cam}" stroke="#F8DFA0" stroke-width="${alto?34:38}" fill="none" stroke-linecap="round"/><path d="${cam}" stroke="#C9905F" stroke-width="5" fill="none" stroke-dasharray="3 26" stroke-linecap="round" opacity=".8"/>`;
  // flores
  for(let k=0;k<(alto?20:16);k++){const x=alto?(k%2?372:28):(30+k*63)%W,y=alto?ceu+80+k*70:(k%2?H-30:ceu+60+(k%3)*12);const c=['#EE4F7B','#FFE27A','#fff','#A576E0'][k%4];s+=`<g transform="translate(${x} ${y})"><path d="M0 0v12" stroke="#3D8B2E" stroke-width="3"/>${[0,72,144,216,288].map(a=>`<circle cx="${(Math.cos(a*Math.PI/180)*5).toFixed(1)}" cy="${(Math.sin(a*Math.PI/180)*5).toFixed(1)}" r="4.4" fill="${c}"/>`).join('')}<circle r="3.4" fill="#F7A823"/></g>`}
  cena.setAttribute('viewBox',`0 0 ${W} ${H}`);cena.innerHTML=s;
  // enfeites que reagem ao toque
  mapa.querySelectorAll('.enfeite,.parada').forEach(x=>x.remove());
  const enfeites=alto?[['lua',330,70,14,'Boa noite, Lua!'],['arvore',30,250,18,'A árvore do balanço!'],['oca',340,520,16,'Uma casinha de palha!'],['vitoriaregia',60,ry-10,16,'Uma vitória-régia no rio!'],['boto',300,ry+40,16,'O Boto pulou no rio!'],['arvore',360,1260,16,'Quantas árvores!']]
    :[['lua',930,60,6,'Boa noite, Lua!'],['arvore',40,300,9,'A árvore do balanço!'],['oca',960,300,7,'Uma casinha de palha!'],['vitoriaregia',360,ry-12,7,'Uma vitória-régia no rio!'],['boto',660,ry+18,8,'O Boto pulou no rio!'],['arvore',980,560,7,'Quantas árvores!'],['saci',640,600,6,'Hi, hi, hi! O Saci estava escondido!']];
  enfeites.forEach(([n,x,y,w,f])=>{const b=el('button',{class:'enfeite',type:'button','aria-label':f},fig(n));b.style.left=(x/W*100)+'%';b.style.top=(y/H*100)+'%';b.style.width=w+'%';b.onclick=()=>{b.classList.remove('pula');void b.offsetWidth;b.classList.add('pula');plim([700,900]);falar(f)};mapa.append(b)});
  // paradas
  const prox=ATIVIDADES.findIndex(a=>!estrelasDe(ID,chave(a)));
  ATIVIDADES.forEach((a,i)=>{const e=estrelasDe(ID,chave(a));
    const b=el('button',{class:'parada'+(e?' feita':'')+(i===prox?' proxima':''),type:'button','aria-label':`Parada ${i+1}: ${a.titulo}`+(e?`, ${e} estrelas`:'')},
      el('span',{class:'roda'},fig(a.fig),el('span',{class:'n'},String(i+1))),
      el('span',{class:'rot'},a.titulo),
      el('span',{class:'est',html:[1,2,3].map(k=>ESTRELA(k<=e)).join('')}));
    b.style.left=(L.pts[i][0]/W*100)+'%';b.style.top=(L.pts[i][1]/H*100)+'%';b.style.setProperty('--cor',COR[i%COR.length]);
    b.onclick=()=>abrir(i);mapa.append(b)});
  const feitas=ATIVIDADES.filter(a=>estrelasDe(ID,chave(a))).length;
  $('#barra').style.width=(feitas/ATIVIDADES.length*100)+'%';$('#progTxt').textContent=feitas+' de '+ATIVIDADES.length;
  const fim=$('#fimTrilha');
  if(feitas===ATIVIDADES.length){fim.hidden=false;fim.innerHTML='';fim.append(fig('bauaberto'),el('div',{},el('h2',{class:'kid'},'Você abriu o baú inteiro!'),el('p',{},'Parabéns! Você conheceu lendas, parlendas, adivinhas e festas do Brasil. Que tal contar uma delas para alguém da sua casa?')))}else fim.hidden=true;
}
const COR=['#8752C8','#EE4F7B','#3FA535','#F7A823','#2490D6','#16A3B0','#E07A2E','#3FA535','#E5484D','#8752C8'];
let ultimo=matchMedia('(max-width:680px)').matches;
addEventListener('resize',()=>{const a=matchMedia('(max-width:680px)').matches;if(a!==ultimo){ultimo=a;desenharMapa()}});
desenharMapa();

/* ---------- telas ---------- */
function mostrar(v){document.body.classList.toggle('cenario',v==='#v-jogo');['#v-vila','#v-jogo','#v-prof'].forEach(s=>$(s).hidden=s!==v);$('#btnMapa').hidden=v==='#v-vila';scrollTo({top:0,behavior:'instant'})}
$('#btnMapa').onclick=$('#voltar').onclick=$('#profVoltar').onclick=()=>{calar();desenharMapa();mostrar('#v-vila')};
$('#btnProf').onclick=$('#notaProf').onclick=()=>{calar();montarProf();mostrar('#v-prof')};

/* ---------- uma brincadeira ---------- */
let rodando=0;
function abrir(i){
  const a=ATIVIDADES[i],cfg=a.niveis[nivel()];const id=++rodando;
  calar();mostrar('#v-jogo');
  document.body.style.setProperty('--cor',COR[i%COR.length]);
  $('#jTitulo').textContent=a.titulo;$('#jDica').textContent=a.objetivo+' '+a.sala;
  const raiz=$('#palco');raiz.innerHTML='';raiz.style.setProperty('--cor',COR[i%COR.length]);const palco=el('div',{class:'palco-in'});raiz.append(palco);/* cada brincadeira ganha um palco novo: a anterior não escreve mais na tela */
  const pontos=$('#jPontos');pontos.innerHTML='';
  const fala=$('#jFala'),tata=$('#jTata');let repetir=()=>falar(fala.textContent);let erros=0;
  if(M)try{M.parei(a.id,{titulo:a.titulo})}catch(e){}
  const api={
    dizer(t,feliz){if(id!==rodando)return Promise.resolve();fala.textContent=t;fala.classList.toggle('ok',!!feliz);if(feliz)alegre(tata);return falar(t)},
    acerto(){somAcerto();if(M)try{M.estrela()}catch(e){}},
    erro(){erros++;somErro();pensativo(tata)},
    pontos(n,t){pontos.innerHTML='';for(let k=0;k<t;k++)pontos.append(el('i',{class:k<n?'on':''}))},
    repetir(fn){repetir=fn},
    fim(e,msg){if(id!==rodando)return;terminar(i,e,msg)}
  };
  $('#ouvir').onclick=()=>repetir();tata.onclick=()=>repetir();
  B.JOGOS[cfg.tipo](palco,cfg,api);
}
function terminar(i,erros,msg){
  const a=ATIVIDADES[i];const est=erros<=1?3:erros<=4?2:1;
  salvarEstrelas(ID,chave(a),est);atualizarTopo();
  let nova=false;
  if(M)try{nova=M.terminei(a.id,{titulo:a.titulo,figurinha:Object.assign({id:'tradicoes-'+a.id,nome:a.titulo},B.imgDe(a.fig)?{img:'/tradicoes/'+B.imgDe(a.fig)}:{svg:D[a.fig]}),descoberta:'Brinquei de '+a.titulo+' no Baú das Tradições!'})}catch(e){}
  confete(70);plim([523,659,784,1046]);
  const palco=$('#palco');palco.innerHTML='';
  const prox=i+1<ATIVIDADES.length?i+1:-1;
  const box=el('div',{class:'fim'},fig(a.fig),el('h3',{},msg||'Muito bem!'),el('div',{class:'estrelas',html:[1,2,3].map(k=>ESTRELA(k<=est)).join('')}),
    nova?el('p',{class:'kid'},'Você ganhou uma figurinha nova!'):null,
    el('div',{class:'acoes'},el('button',{class:'btn soft',type:'button',onclick:()=>abrir(i)},'↺ De novo'),
      prox>=0?el('button',{class:'btn go',type:'button',onclick:()=>abrir(prox)},'Próxima ➜'):null,
      el('button',{class:'btn roxo',type:'button',onclick:()=>{desenharMapa();mostrar('#v-vila')}},el('img',{class:'ico-bt',src:'img/bau.webp',alt:''}),'Vila')));
  palco.append(box);
  const t=(msg||'Muito bem!')+' Você ganhou '+est+(est>1?' estrelas!':' estrela!');
  $('#jFala').textContent=t;alegre($('#jTata'));falar(t);
}

/* ---------- educadores ---------- */
function montarProf(){
  const ne=$('#nivelEdu');ne.innerHTML='';
  ne.append(el('h3',{},'Nível das brincadeiras'),el('p',{},'Nível atual: ',el('b',{},NIVEIS[nivel()].nome+' ('+NIVEIS[nivel()].idade+')'),'. Para trocar, use a engrenagem no canto da tela (pede uma continha simples, para a criança não mudar sozinha).'));
  const f=$('#fichas');f.innerHTML='';
  ATIVIDADES.forEach((a,i)=>{
    const [p1,p2]=a.niveis;
    f.append(el('div',{class:'ficha',style:'--cor:'+COR[i%COR.length]},
      el('h3',{},(i+1)+'. '+a.titulo),
      el('div',{class:'cod'},a.bncc.map(c=>el('span',{title:BNCC[c]||''},c))),
      el('p',{},el('b',{},'Objetivo: '),a.objetivo),
      el('p',{},el('b',{},'Pré I: '),resumo(p1)),el('p',{},el('b',{},'Pré II: '),resumo(p2)),
      el('p',{},el('b',{},'Na sala: '),a.sala),
      el('p',{},el('b',{},'Inclusão: '),a.inclusao),
      el('p',{class:'ver'},a.bncc.map(c=>c+': '+(BNCC[c]||'')).join(' · ')),
      (p1.ver||p2.ver)?el('p',{class:'ver'},'Fonte do texto: '+(p2.ver||p1.ver)):null));
  });
}
function resumo(c){
  switch(c.tipo){
    case 'conhecer':return c.itens.length+' surpresas no baú, com fala sobre cada uma.';
    case 'ouvir':return c.paginas.length+' página(s) lidas em voz alta'+(c.perguntas?', '+c.perguntas.length+' pergunta(s) com '+c.perguntas[0].opcoes.length+' opções':'')+(c.depois?(c.depois.tipo==='sequencia'?', depois ordenar '+c.depois.passos.length+' figuras':', depois '+c.depois.passos.length+' movimentos'+(c.depois.passos[0][2].includes('depois')?' de duas etapas':'')):'')+'.';
    case 'escolher':return c.rodadas+' rodadas com '+c.opcoes+' opções'+(c.dicas?', reconhecendo pela característica':', com o nome escrito')+'.';
    case 'adivinha':return c.lista.length+' adivinhas com '+c.lista[0].opcoes.length+' opções.';
    case 'sombra':return c.itens.length+' figuras para levar até a sombra.';
    case 'memoria':return c.itens.length+' pares de cartas.';
    case 'quebra':return (c.lado*c.lado)+' peças.';
    case 'pintar':return 'Pintura livre com 8 cores.';
    default:return '';
  }
}
})();
