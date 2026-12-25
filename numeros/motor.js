/* O Reino dos Números: motor das trilhas.
   Cada trilha (roda.html, feira.html...) define window.TRILHA com as brincadeiras;
   este arquivo monta a página (topo, mapa, jogo, área dos educadores), fala com a
   criança pela voz do aparelho, toca os sons e guarda o progresso só neste aparelho.
   As brincadeiras em si ficam em jogos.js. */
(function(){
'use strict';
const T=window.TRILHA, FIG=window.FIG||{};

/* ---------- ajudantes ---------- */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
function el(tag,attrs={},...kids){const n=document.createElement(tag);for(const k in attrs){const v=attrs[k];if(v==null||v===false)continue;if(k==='class')n.className=v;else if(k==='html')n.innerHTML=v;else if(k==='style'&&typeof v==='string')n.style.cssText=v;else if(k.startsWith('on'))n[k]=v;else n.setAttribute(k,v===true?'':v)}kids.flat(9).forEach(c=>{if(c==null||c===false)return;n.append(c.nodeType?c:document.createTextNode(c))});return n}
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const sample=(a,n)=>shuffle(a).slice(0,n);
const rint=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const range=(a,b)=>{const r=[];for(let i=a;i<=b;i++)r.push(i);return r};
const store={get(k,d){try{const v=localStorage.getItem('rn:'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('rn:'+k,JSON.stringify(v))}catch(e){}}};
const MB=()=>window.Mundo&&typeof Mundo.pre2==='function'?Mundo:null;   // base comum dos mundos (/comum/mundo.js), se houver
const reduced=()=>MB()?MB().calmo():matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const COLS=['c1','c2','c3','c4','c5','c6'];
const HEX={c1:'#EE4F7B',c2:'#F7A823',c3:'#3FA535',c4:'#2490D6',c5:'#8752C8',c6:'#16A3B0'};
const DK=(hex,f)=>{const n=parseInt(hex.slice(1),16),m=c=>Math.max(0,Math.min(255,Math.round(f<0?c*(1+f):c+(255-c)*f)));return '#'+[n>>16,n>>8&255,n&255].map(c=>m(c).toString(16).padStart(2,'0')).join('')};

/* nome da criança: o mesmo que ela digitou no Brincando com as Letras, se houver */
let NOME='';try{NOME=JSON.parse(localStorage.getItem('bcl:nome')||'""')||''}catch(e){}
const tc=s=>s.toLowerCase().replace(/(^|[\s-])\p{L}/gu,m=>m.toUpperCase());

/* ---------- figuras ---------- */
const ek=s=>String(s).replace(/\uFE0F/g,'');
const figSrc=ch=>FIG[ek(ch)]?'data:image/webp;base64,'+FIG[ek(ch)]:null;
function E(ch,cls){const s=figSrc(ch);return s?el('img',{class:'tw '+(cls||''),alt:'',draggable:'false',src:s}):el('span',{class:'tw '+(cls||'')},ch)}
function fillE(root=document){$$('[data-e]',root).forEach(n=>{n.replaceWith(E(n.dataset.e,n.className))})}

/* ---------- números e palavras ---------- */
const NUM=['zero','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze','catorze','quinze','dezesseis','dezessete','dezoito','dezenove','vinte'];
const numW=(n,g)=>g==='f'&&n===1?'uma':g==='f'&&n===2?'duas':NUM[n]||String(n);
const ORD={1:['primeiro','primeira'],2:['segundo','segunda'],3:['terceiro','terceira'],4:['quarto','quarta'],5:['quinto','quinta']};
/* nome de cada figura: [singular, plural, gênero] */
const NOMES={'🍎':['maçã','maçãs','f'],'🍌':['banana','bananas','f'],'🍓':['morango','morangos','m'],'🍊':['laranja','laranjas','f'],'🍇':['cacho de uva','cachos de uva','m'],'🍐':['pera','peras','f'],'🍉':['melancia','melancias','f'],'🥕':['cenoura','cenouras','f'],'🍋':['limão','limões','m'],'🍒':['cereja','cerejas','f'],'🍍':['abacaxi','abacaxis','m'],'🥝':['kiwi','kiwis','m'],'🍅':['tomate','tomates','m'],'🌽':['milho','milhos','m'],'🥦':['brócolis','brócolis','m'],
'🎈':['balão','balões','m'],'⭐':['estrela','estrelas','f'],'🐻':['ursinho','ursinhos','m'],'🐟':['peixe','peixes','m'],'🐞':['joaninha','joaninhas','f'],'🦋':['borboleta','borboletas','f'],'🐥':['pintinho','pintinhos','m'],'🐶':['cachorro','cachorros','m'],'🐱':['gato','gatos','m'],'🐸':['sapo','sapos','m'],'🐢':['tartaruga','tartarugas','f'],'🐘':['elefante','elefantes','m'],'🐭':['ratinho','ratinhos','m'],'🦒':['girafa','girafas','f'],'🐰':['coelho','coelhos','m'],'🐝':['abelha','abelhas','f'],'🐌':['caracol','caracóis','m'],'🦆':['pato','patos','m'],'🐷':['porquinho','porquinhos','m'],'🐑':['ovelha','ovelhas','f'],'🐄':['vaca','vacas','f'],'🦁':['leão','leões','m'],'🐒':['macaco','macacos','m'],'🐧':['pinguim','pinguins','m'],'🐙':['polvo','polvos','m'],'🐠':['peixinho','peixinhos','m'],'🦀':['caranguejo','caranguejos','m'],'🐛':['lagarta','lagartas','f'],'🐦':['passarinho','passarinhos','m'],'🦓':['zebra','zebras','f'],'🐯':['tigre','tigres','m'],'🐼':['panda','pandas','m'],'🐨':['coala','coalas','m'],'🦊':['raposa','raposas','f'],
'🚗':['carrinho','carrinhos','m'],'🚂':['trem','trens','m'],'🚀':['foguete','foguetes','m'],'⚽':['bola','bolas','f'],'🧸':['ursinho de pelúcia','ursinhos de pelúcia','m'],'🪁':['pipa','pipas','f'],'🍪':['biscoito','biscoitos','m'],'🧁':['bolinho','bolinhos','m'],'🎂':['bolo','bolos','m'],'🕯':['vela','velas','f'],'🧦':['meia','meias','f'],'🌸':['flor','flores','f'],'🌻':['girassol','girassóis','m'],'🌳':['árvore','árvores','f'],'🍄':['cogumelo','cogumelos','m'],'🐚':['concha','conchas','f'],'🎁':['presente','presentes','m'],'🍩':['rosquinha','rosquinhas','f'],'🥚':['ovo','ovos','m'],'🍕':['pedaço de pizza','pedaços de pizza','m'],'🧀':['queijo','queijos','m'],'⏰':['relógio','relógios','m'],'🚪':['porta','portas','f'],'🪟':['janela','janelas','f'],'📺':['televisão','televisões','f'],'⛺':['barraca','barracas','f'],'🎀':['laço','laços','m'],'✏':['lápis','lápis','m'],'🥁':['tambor','tambores','m'],'🔔':['sino','sinos','m'],'🍬':['bala','balas','f'],'🍭':['pirulito','pirulitos','m'],'🧤':['luva','luvas','f'],'👟':['tênis','tênis','m'],'🪀':['ioiô','ioiôs','m'],'🎲':['dado','dados','m'],'🍿':['pipoca','pipocas','f'],'🥤':['copo','copos','m'],'🧃':['suco','sucos','m'],'🥛':['copo de leite','copos de leite','m'],'🍦':['sorvete','sorvetes','m'],'🧩':['peça','peças','f'],'🖍':['giz de cera','gizes de cera','m'],'📚':['livro','livros','m'],'🪶':['pena','penas','f'],'🍃':['folha','folhas','f'],'🎃':['abóbora','abóboras','f'],'🪨':['pedra','pedras','f'],'🧢':['boné','bonés','m'],'👧':['menina','meninas','f'],'👦':['menino','meninos','m'],'🧒':['criança','crianças','f'],'🍫':['chocolate','chocolates','m'],'🥥':['coco','cocos','m'],'🌙':['lua','luas','f'],'☀':['sol','sóis','m'],'🏀':['bola de basquete','bolas de basquete','m'],'🎾':['bolinha','bolinhas','f'],'🦄':['unicórnio','unicórnios','m'],'🐇':['coelhinho','coelhinhos','m'],'🦔':['ouriço','ouriços','m'],'💎':['diamante','diamantes','m'],'🪙':['moeda','moedas','f'],'👑':['coroa','coroas','f'],'🍞':['pão','pães','m'],'🐳':['baleia','baleias','f']};
const nm=e=>NOMES[ek(e)]||['coisa','coisas','f'];
const gen=e=>nm(e)[2];
/* [[3|f]] mostra "3" na tela e fala "três" (ou "duas", "uma"). */
const qn=(n,e)=>`[[${n}|${gen(e)}]] ${n===1?nm(e)[0]:nm(e)[1]}`;
const N=(n,g='m')=>`[[${n}|${g}]]`;
const fmt=(t,say)=>String(t).replace(/\[\[(\d+)\|(\w)\]\]/g,(m,n,g)=>say?numW(+n,g):n);
const quantos=e=>gen(e)==='f'?'Quantas':'Quantos';
const oa=e=>gen(e)==='f'?'a':'o';

/* ---------- voz ---------- */
const S={som:MB()?MB().som():store.get('som',true),total:0,stars:{},nivel:MB()?(MB().pre2()?2:1):(store.get('nivel',1)===2?2:1)};
const TTS={ok:'speechSynthesis' in window,voice:null,t:0};
function vscore(v){const n=v.name||'';let s=/pt[-_]BR/i.test(v.lang)?100:40;if(/natural|neural/i.test(n))s+=60;if(/online/i.test(n))s+=10;if(/google/i.test(n))s+=30;if(/francisca|thalita|luciana|maria|vitoria|camila/i.test(n))s+=25;return s}
/* Lumi é fada: fala sempre com voz feminina (mesma regra de acharVoz em /comum/mundo.js). */
const VOZ_FEM=/francisca|thalita|maria|luciana|leila|yara|vit[oó]ria|brenda|elza|fernanda|giovanna|manuela|let[ií]cia|raquel|camila|joana|google portugu[eê]s|female|feminin|mulher/i,
      VOZ_MASC=/daniel|ant[oô]nio|felipe|val[eé]rio|humberto|donato|f[aá]bio|julio|nicolau|male|masculin|homem/i;
const ehFem=v=>!!v&&VOZ_FEM.test(v.name)&&!/\bmale\b/i.test(v.name),ehLumi=()=>T.guia==='lumi';
function loadVoice(){try{const l=speechSynthesis.getVoices().filter(v=>/^pt/i.test(v.lang)).sort((a,b)=>vscore(b)-vscore(a));
  if(ehLumi()){const f=l.filter(ehFem);TTS.voice=f[0]||l.find(v=>!VOZ_MASC.test(v.name))||l[0]||null;TTS.fem=ehFem(TTS.voice);TTS.list=f.length?f:l;const want=store.get('voz','');const w=TTS.list.find(v=>v.name===want);if(w&&ehFem(w))TTS.voice=w;return}
  const want=store.get('voz','');TTS.voice=l.find(v=>v.name===want)||l[0]||null;TTS.list=l}catch(e){}}
if(TTS.ok){loadVoice();try{speechSynthesis.onvoiceschanged=loadVoice}catch(e){}}
function speak(text,queue){if(!TTS.ok||!S.som||!text)return;try{if(!queue)speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(fmt(text,true).replace(/[🎉✨⭐]/gu,''));u.lang='pt-BR';if(TTS.voice)u.voice=TTS.voice;u.rate=store.get('vel',.92);u.pitch=ehLumi()?(TTS.fem?1.15:1.35):1.08;speechSynthesis.speak(u)}catch(e){}}
function hush(){try{TTS.ok&&speechSynthesis.cancel()}catch(e){}}

/* ---------- sons (feitos na hora, sem arquivos) ---------- */
let AC=null;
function actx(){if(!S.som)return null;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}}
function note(f,d=.4,vol=.2,when=0,type='sine'){const a=actx();if(!a)return;try{const t=a.currentTime+when,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.05)}catch(e){}}
function glide(f1,f2,d=.3,vol=.15,type='sine',when=0){const a=actx();if(!a)return;try{const t=a.currentTime+when,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.05)}catch(e){}}
function noise(d=.15,f=900,vol=.25,when=0){const a=actx();if(!a)return;try{const t=a.currentTime+when,b=a.createBuffer(1,a.sampleRate*d,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=(Math.random()*2-1)*(1-i/c.length);const s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();s.buffer=b;fl.type='lowpass';fl.frequency.value=f;g.gain.value=vol;s.connect(fl).connect(g).connect(a.destination);s.start(t)}catch(e){}}
const SC=[262,294,330,349,392,440,494,523,587,659,698,784,880];
const seq=(fs,step=.1,d=.3,vol=.2)=>fs.forEach((f,i)=>f&&note(f,d,vol,i*step,'triangle'));
const JING=[[523,659,784,1047],[587,740,880,1175],[659,784,988,1319],[523,784,659,1047]];
const sfx={
  ok:()=>seq(pick(JING),.09,.4,.22),
  no:()=>{note(196,.25,.11);note(165,.3,.11,.14)},
  pop:()=>{note(880,.12,.14);note(1320,.12,.1,.05)},
  tap:()=>note(520,.08,.1),
  conta:k=>note(SC[Math.min(k,SC.length-1)],.22,.18,0,'triangle'),
  boing:()=>glide(300,700,.25,.14,'sine'),
  whoosh:()=>noise(.35,1600,.18),
  tum:()=>{glide(160,55,.28,.5,'sine');noise(.08,500,.25)},
  estouro:()=>{noise(.12,3000,.35);note(1200,.06,.08)},
  decola:()=>{noise(1.4,700,.3);glide(120,900,1.4,.12,'sawtooth')},
  fim:()=>seq([523,659,784,1047,0,784,1047],.13,.5,.24),
  flip:()=>glide(500,900,.1,.08,'triangle'),
  sino:()=>{note(1568,.8,.12);note(2093,.6,.06,.02)}
};

/* ---------- festa na tela ---------- */
const fx=()=>$('#fx');
function confetti(n=46){if(reduced())return;for(let i=0;i<n;i++){const c=el('i',{class:'cf'});c.style.left=Math.random()*100+'%';c.style.background=`var(--${pick(COLS)})`;c.style.animationDelay=(Math.random()*.6)+'s';c.style.animationDuration=(1.6+Math.random()*1.4)+'s';fx().append(c);setTimeout(()=>c.remove(),3400)}}
function balloons(n=8){if(reduced())return;for(let i=0;i<n;i++){const b=E('🎈','bl');b.style.left=(5+Math.random()*88)+'%';b.style.animationDelay=(Math.random()*.8)+'s';fx().append(b);setTimeout(()=>b.remove(),4200)}}
const center=n=>{const r=n.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
function sparkle(node,n=9){if(reduced()||!node)return;const[x,y]=center(node);for(let i=0;i<n;i++){const a=i/n*Math.PI*2,d=60+Math.random()*50,s=E(i%2?'⭐':'✨','sp');s.style.left=x+'px';s.style.top=y+'px';s.style.setProperty('--dx',Math.cos(a)*d+'px');s.style.setProperty('--dy',Math.sin(a)*d+'px');fx().append(s);setTimeout(()=>s.remove(),800)}}
function burstSVG(){let p='';for(let i=0;i<32;i++){const r=i%2?72:98,a=i*Math.PI/16;p+=`${(100+r*Math.cos(a)).toFixed(1)},${(100+r*Math.sin(a)).toFixed(1)} `}return `<svg viewBox="0 0 200 200" aria-hidden="true"><polygon points="${p}" fill="#FFD25A" stroke="#F7A823" stroke-width="5" stroke-linejoin="round"/></svg>`}
const PRAISE=['Muito bem!','Isso mesmo!','Uau!','Acertou!','Que legal!','Boa!','Demais!'];
function praise(word){$$('.praise').forEach(n=>n.remove());const p=el('div',{class:'praise',html:burstSVG()});p.append(el('b',{},word));$('.stagewrap').append(p);setTimeout(()=>p.remove(),1750)}

/* ---------- a fadinha Lumi ---------- */
const LUMI=`<svg viewBox="-16 0 152 160" aria-hidden="true"><g class="asa-e"><g transform="translate(58 66) scale(1.4) translate(-58 -66)"><path d="M58 64C30 28 4 38 16 62C24 76 46 74 58 64z" fill="#CDEFFF" stroke="#7FCBEF" stroke-width="2.5"/><path d="M58 70C36 76 22 98 38 102C50 104 56 88 58 70z" fill="#E6D4FF" stroke="#B394F0" stroke-width="2.5"/><circle cx="30" cy="54" r="3" fill="#fff"/><circle cx="42" cy="90" r="2.4" fill="#fff"/></g></g><g transform="translate(120 0) scale(-1 1)"><g class="asa-d"><g transform="translate(58 66) scale(1.4) translate(-58 -66)"><path d="M58 64C30 28 4 38 16 62C24 76 46 74 58 64z" fill="#CDEFFF" stroke="#7FCBEF" stroke-width="2.5"/><path d="M58 70C36 76 22 98 38 102C50 104 56 88 58 70z" fill="#E6D4FF" stroke="#B394F0" stroke-width="2.5"/><circle cx="30" cy="54" r="3" fill="#fff"/><circle cx="42" cy="90" r="2.4" fill="#fff"/></g></g></g><path d="M34 56Q32 26 60 24Q88 26 86 56Q90 80 80 90L40 90Q30 80 34 56z" fill="#F2B33D"/><g stroke="#FFD9B8" stroke-width="6" stroke-linecap="round"><path d="M54 128v16"/><path d="M66 128v16"/></g><ellipse cx="52" cy="148" rx="7" ry="4.5" fill="#EE4F7B"/><ellipse cx="68" cy="148" rx="7" ry="4.5" fill="#EE4F7B"/><path d="M47 90h26l18 40q-31 9-62 0z" fill="#F28AB2"/><path d="M29 130q31 9 62 0l2 5q-33 10-66 0z" fill="#EE4F7B"/><rect x="47" y="80" width="26" height="16" rx="6" fill="#EE4F7B"/><g fill="#fff"><circle cx="50" cy="112" r="2"/><circle cx="64" cy="104" r="2"/><circle cx="72" cy="120" r="2"/><circle cx="42" cy="124" r="1.8"/><circle cx="58" cy="124" r="1.8"/></g><g fill="none" stroke="#F2C29C" stroke-width="6" stroke-linecap="round"><g class="a-idle"><g class="a-wave"><path d="M49 86q-16-2-21-17"/><path d="M28 69l-6-16" stroke="#8A5A2B" stroke-width="3"/><path d="M22 41l2.6 5.4 6 .8-4.3 4.2 1 5.9-5.3-2.8-5.3 2.8 1-5.9-4.3-4.2 6-.8z" fill="#FFD25A" stroke="#F7A823" stroke-width="1.5"/></g><path d="M71 86q14 6 16 18"/></g><g class="a-up"><path d="M49 84q-18-12-17-32"/><path d="M71 84q18-12 17-32"/><path d="M32 52l-3-12" stroke="#8A5A2B" stroke-width="3"/><path d="M28 28l2.6 5.4 6 .8-4.3 4.2 1 5.9-5.3-2.8-5.3 2.8 1-5.9-4.3-4.2 6-.8z" fill="#FFD25A" stroke="#F7A823" stroke-width="1.5"/></g></g><circle cx="60" cy="56" r="21" fill="#FFD9B8"/><path d="M38 54Q38 30 60 30Q82 30 82 54Q74 40 62 44Q56 36 48 44Q42 46 38 54z" fill="#F7C04A"/><circle cx="60" cy="25" r="8" fill="#F2B33D"/><g><circle cx="46" cy="36" r="3.6" fill="#EE4F7B"/><circle cx="54" cy="32" r="3.6" fill="#FFFFFF"/><circle cx="66" cy="32" r="3.6" fill="#A576E0"/><circle cx="74" cy="36" r="3.6" fill="#EE4F7B"/></g><g class="ey"><circle cx="52" cy="58" r="5" fill="#1F2A44"/><circle cx="68" cy="58" r="5" fill="#1F2A44"/><circle cx="53.6" cy="56.4" r="1.8" fill="#fff"/><circle cx="69.6" cy="56.4" r="1.8" fill="#fff"/></g><g class="ey-joy" fill="none" stroke="#1F2A44" stroke-width="4" stroke-linecap="round"><path d="M47 60q5-7 10 0"/><path d="M63 60q5-7 10 0"/></g><path d="M53 66q7 7 14 0" fill="none" stroke="#C2185B" stroke-width="3.5" stroke-linecap="round"/><circle cx="45" cy="65" r="3.8" fill="#F7A1C0"/><circle cx="75" cy="65" r="3.8" fill="#F7A1C0"/></svg>`;
const NINO=(window.ARTE&&ARTE.NINO)||LUMI,ehNino=T.guia!=='lumi',MASC=ehNino?NINO:LUMI,GUIA=ehNino?'Nino':'Lumi';
const FALAS=ehNino?['Oi! Eu sou o Nino, o coelhinho dos números!','Ai, que cócegas nas orelhas!','Eu sei pular de dois em dois: dois, quatro, seis!','Quantos dedinhos você tem na mão? Eu conto cinco!','Toque nas nuvens e no sol do mapa!','Você é demais!','Conte comigo: um, dois, três, quatro, cinco!','Quantos anos você tem? Mostre nos dedinhos!','Cenoura! Eu como uma, duas, três cenouras por dia!']:['Eu adoro contar! Um, dois, três!','Ai, que cócegas!','Vamos brincar com os números?','Você é demais!'];
let falaI=0;
function moodEl(m,node){if(!node)return;node.classList.remove('happy','hmm','spin');void node.offsetWidth;node.classList.add(m);setTimeout(()=>node.classList.remove(m),1500)}
function mood(m){moodEl(m,$('#talkMasc'))}
function tickle(node){moodEl(['happy','spin','hmm'][falaI%3],node);sfx.boing();speak(FALAS[falaI++%FALAS.length])}

/* ---------- página ---------- */
const LOGO='/logo-mundo-encantado.webp';
function montar(){
  document.title=T.titulo+' · O Reino dos Números';
  document.documentElement.style.setProperty('--tc',`var(--${T.cor||'c2'})`);
  document.body.innerHTML=`
<div id="fx" aria-hidden="true"></div>
<header class="top"><div class="wrap top-in">
  <a class="brand" href="index.html" aria-label="Voltar para O Reino dos Números"><img class="blogo" src="${LOGO}" alt="Coleção Mundo Encantado"><span class="bname"><span>O Reino dos <span class="wm" id="wordmark"></span></span><small></small></span></a>
  <div class="top-act">
    <a class="chip" href="index.html">← Parque</a><button class="chip" id="btnTrilha" type="button" hidden>← Mapa</button>
    <button class="chip nivel" id="btnNivel" type="button" title="Trocar o nível"></button><span class="starpill" title="Estrelas conquistadas"><span data-e="⭐"></span><b id="starN">0</b></span>
    <button class="iconbtn" id="btnSom" type="button" aria-pressed="true" aria-label="Ligar ou desligar o som"><span id="somIc"></span></button>
    <button class="chip" id="btnProf" type="button">Para educadores</button>
  </div></div></header>
<main class="wrap">
  <section id="v-home">
    <div class="hero">
      <div class="mcol"><div class="masc" id="heroMasc" role="button" tabindex="0" aria-label="${GUIA}"></div><span class="mtip kid">Toque em mim!</span></div>
      <div class="bubble kid"><h1 id="hello"></h1><p class="sub" id="heroSub"></p>
        <div class="hero-act"><button class="btn sm" id="heroOuvir" type="button"><span data-e="🔊"></span> Ouvir</button></div></div>
      <div class="h-prog kid"><b>Minha trilha</b><div class="h-track"><span id="hpA"></span><div class="h-bar"><i id="hpFill"></i></div><span id="hpB"></span></div><p id="hpText"></p></div>
    </div>
    <div class="album kid"><b>Minhas figurinhas <span id="albN"></span></b><div class="slots" id="slots"></div></div>
    <div class="map" id="map"></div>
    <div class="fimtrilha kid" id="fimTrilha" hidden></div>
    <p class="foot">Professoras, professores e famílias: a relação com a BNCC, as dicas e as atividades para fazer na sala estão em <button type="button" id="footProf">Para educadores</button>. <a href="/">Voltar para o mapa dos mundos</a></p>
    <div class="foot cred"><img class="flogo" src="${LOGO}" alt="Coleção Mundo Encantado"><span class="fcred"><b>Coleção Mundo Encantado</b><span>Elaboração: Profa. Dra. Sandra Medina Benini</span><span>Contato: <a href="mailto:mundo.encantado.prof@gmail.com">mundo.encantado.prof@gmail.com</a></span></span></div>
  </section>
  <section id="v-game" hidden>
    <div class="gbar kid">
      <button class="btn soft sm" id="back" type="button"><span data-e="🗺"></span> Mapa</button>
      <h2 id="gtitle"></h2>
      <div class="prog" id="prog" aria-hidden="true"></div>
      <button class="round" id="ouvir" type="button" aria-label="Ouvir de novo"><span data-e="🔊"></span></button>
    </div>
    <div class="talk">
      <div class="mcol"><div class="masc" id="talkMasc" role="button" tabindex="0" aria-label="Pedir ajuda ao ${GUIA}"></div><button class="mtip kid" id="helpBtn" type="button"><span data-e="💡"></span> Ajuda</button></div>
      <div class="bubble kid" aria-live="polite"><p id="ptext"></p><p id="pfb" hidden></p></div>
    </div>
    <div class="stagewrap"><div class="stage kid" id="stage"></div></div>
    <div class="gfoot kid"><button class="btn go" id="next" type="button" hidden>Continuar <span aria-hidden="true">➜</span></button></div>
    <details class="tip"><summary>Dica para o adulto</summary><p id="tipText"></p><p id="tipCodes"></p></details>
  </section>
  <section id="v-prof" class="prof" hidden>
    <button class="btn sm soft" id="profBack" type="button">← Voltar para o mapa</button>
    <h1>Para educadores</h1>
    <div id="profBody"></div>
  </section>
</main>`;
  $('.bname small').textContent=T.titulo;
  const wm=$('#wordmark');[...'Números'].forEach((ch,i)=>wm.append(el('i',{style:`color:var(--${COLS[i%6]})`},ch)));
  $$('.masc').forEach(m=>m.innerHTML=MASC);
  fillE();
  $('#heroMasc').onclick=e=>tickle(e.currentTarget);
  $('#talkMasc').onclick=()=>helpMe();
  $('#helpBtn').onclick=()=>helpMe();
  $('#heroOuvir').onclick=()=>speak(heroFala());
  $('#btnSom').onclick=()=>{S.som=!S.som;store.set('som',S.som);if(MB())MB().ajustar({som:S.som});setSom();if(!S.som)hush();else sfx.pop()};
  $('#btnProf').onclick=$('#footProf').onclick=()=>{leave(true);renderProf();show('prof')};
  $('#profBack').onclick=()=>{show('home');renderHome()};
  $('#back').onclick=$('#btnTrilha').onclick=()=>leave();
  $('#ouvir').onclick=()=>{if(cur)speak(cur.say)};
  $('#next').onclick=()=>{sfx.tap();if(!cur)return;if(cur.i+1>=cur.g.rounds)finish();else{cur.i++;startRound()}};
  setSom();setNivel();
  $('#btnNivel').onclick=()=>{S.nivel=S.nivel===2?1:2;store.set('nivel',S.nivel);if(MB())MB().ajustar({nivel:S.nivel===2?'pre2':'pre1'});setNivel();sfx.pop();speak(S.nivel===2?'Nível Pré dois, para crianças de cinco anos: números até dez e mais desafios.':'Nível Pré um, para crianças de quatro anos: números até cinco.');if(cur){cur.i=0;cur.won=0;startRound()}};
}
function setNivel(){const b=$('#btnNivel');b.innerHTML='';b.append(el('b',{},S.nivel===2?'Pré II':'Pré I'),' · '+(S.nivel===2?'5 anos':'4 anos'));b.setAttribute('aria-label','Nível: '+(S.nivel===2?'Pré dois, 5 anos':'Pré um, 4 anos')+'. Toque para trocar.')}
function setSom(){$('#btnSom').setAttribute('aria-pressed',S.som);$('#somIc').replaceChildren(E(S.som?'🔊':'🔇'))}
function show(v){['home','game','prof'].forEach(k=>$('#v-'+k).hidden=k!==v);$('#btnTrilha').hidden=v==='home';try{window.scrollTo(0,0)}catch(e){}}
const heroFala=()=>`${NOME?'Olá, '+tc(NOME)+'! ':'Olá! '}${ehNino?'Eu sou o Nino, o coelhinho dos números.':'Eu sou a fadinha Lumi.'} ${T.fala}`;

/* ---------- progresso ---------- */
const key='prog:'+T.id;
function loadProg(){const p=store.get(key,{});S.stars=p.s||{};S.total=Object.values(store.get('estrelas',{})).reduce((a,b)=>a+b,0)}
function saveProg(){store.set(key,{s:S.stars});const all=store.get('estrelas',{});all[T.id]=Object.keys(S.stars).length;store.set('estrelas',all)}
let starsNow=0;
function addStar(){starsNow++;const s=$('#starN');s.textContent=S.total+starsNow;const p=$('.starpill');p.classList.remove('bump');void p.offsetWidth;p.classList.add('bump')}

/* ---------- mapa ---------- */
function spline(p){let d=`M${p[0][0]},${p[0][1]}`;for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;d+=`C${(b[0]+(c[0]-a[0])/6).toFixed(1)},${(b[1]+(c[1]-a[1])/6).toFixed(1)} ${(c[0]-(e[0]-b[0])/6).toFixed(1)},${(c[1]-(e[1]-b[1])/6).toFixed(1)} ${c[0]},${c[1]}`}return d}
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const imgS=(e,x,y,s,cls='')=>{const h=figSrc(e);return h?`<image class="${cls}" href="${h}" x="${x-s/2}" y="${y-s/2}" width="${s}" height="${s}"/>`:''};
const cloudS=(x,y,s)=>`<g class="tap nuvem"><g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="34" ry="14" fill="#fff"/><circle cx="-14" cy="-8" r="15" fill="#fff"/><circle cx="8" cy="-14" r="19" fill="#fff"/><circle cx="26" cy="-4" r="12" fill="#fff"/></g></g>`;
const sunS=(x,y,r)=>`<g class="tap sol" transform="translate(${x} ${y})"><g class="raios">${range(0,11).map(i=>`<path d="M0 ${-r*1.35}V${-r*1.75}" stroke="#FFC83D" stroke-width="${(r*.2).toFixed(1)}" stroke-linecap="round" transform="rotate(${i*30})"/>`).join('')}</g><circle r="${r}" fill="#FFD25A" stroke="#F7A823" stroke-width="3"/><circle cx="${-r*.32}" cy="${-r*.12}" r="${r*.1}" fill="#5A3A00"/><circle cx="${r*.32}" cy="${-r*.12}" r="${r*.1}" fill="#5A3A00"/><path d="M${-r*.35} ${r*.22}q${r*.35} ${r*.35} ${r*.7} 0" stroke="#5A3A00" stroke-width="${r*.09}" fill="none" stroke-linecap="round"/><circle cx="${-r*.55}" cy="${r*.18}" r="${r*.13}" fill="#F7A1C0"/><circle cx="${r*.55}" cy="${r*.18}" r="${r*.13}" fill="#F7A1C0"/></g>`;
const treeS=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="2" rx="20" ry="5" fill="#000" opacity=".12"/><rect x="-5" y="-30" width="10" height="32" rx="4" fill="#8A5E30"/><circle cy="-44" r="24" fill="#3FA65A"/><circle cx="-14" cy="-34" r="15" fill="#57BE6C"/><circle cx="14" cy="-36" r="16" fill="#36963A"/><circle cx="-6" cy="-54" r="5" fill="#EE4F7B"/><circle cx="10" cy="-44" r="5" fill="#EE4F7B"/></g>`;
const flowerS=(x,y,c)=>`<g class="tap flor" transform="translate(${x} ${y})"><path d="M0 0V-14" stroke="#3F8A2E" stroke-width="2.5"/>${[0,72,144,216,288].map(a=>`<circle cx="${(Math.cos(a*Math.PI/180)*5.5).toFixed(1)}" cy="${(-18+Math.sin(a*Math.PI/180)*5.5).toFixed(1)}" r="4.6" fill="${c}"/>`).join('')}<circle cy="-18" r="3.6" fill="#FFD25A"/></g>`;
const LAND=(window.ARTE&&ARTE.LAND)||{},DECO=(window.ARTE&&ARTE.DECO)||{};
let walkTok=0,mapW=0;
function stops(){return [{start:true},...T.jogos,{end:true}]}
function renderMap(){const map=$('#map'),W=map.clientWidth;if(!W)return;mapW=W;
  const narrow=W<560,cols=narrow?2:W<860?3:4,list=stops(),rows=Math.ceil(list.length/cols),pad=narrow?70:100,top=narrow?190:230,rowH=narrow?190:200,H=top+(rows-1)*rowH+120;
  map.style.height=H+'px';
  const pts=list.map((s,k)=>{const r=Math.floor(k/cols),c0=k%cols,c=r%2?cols-1-c0:c0;return[Math.round(pad+c*(W-2*pad)/(cols-1)),top+r*rowH]});
  const R=rng(T.id.length*977+W);
  let s=`<svg class="scn" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CCBFF"/><stop offset="1" stop-color="#CDEBFF"/></linearGradient></defs>`;
  s+=`<rect width="${W}" height="${H}" fill="#9BD96F"/><rect width="${W}" height="${narrow?130:150}" fill="url(#ceu)"/>`;
  const hz=narrow?130:150;
  s+=`<path d="M0 ${hz} Q${W*.15} ${hz-46} ${W*.32} ${hz-10} T${W*.66} ${hz-16} T${W} ${hz-30} V${hz+30} H0z" fill="#B7E08F"/><path d="M0 ${hz+10} Q${W*.25} ${hz-20} ${W*.5} ${hz+6} T${W} ${hz} V${hz+40} H0z" fill="#9BD96F"/>`;
  s+=cloudS(W*.12,46,narrow?.8:1)+cloudS(W*.5,34,narrow?.7:.9)+sunS(W-(narrow?44:70),narrow?44:60,narrow?20:26);
  for(let k=0;k<(narrow?10:22);k++){const x=R()*W,y=hz+20+R()*(H-hz-30);if(pts.some(p=>Math.hypot(p[0]-x,p[1]-y)<110))continue;s+=R()<.45?treeS(x,y,.7+R()*.4):flowerS(x,y,pick(['#EE4F7B','#FFE27A','#fff','#A576E0']))}
  const dec=DECO[T.cena]||DECO.roda;for(let k=0;k<(narrow?4:8);k++){const x=40+R()*(W-80),y=hz+40+R()*(H-hz-60);if(pts.some(p=>Math.hypot(p[0]-x,p[1]-y)<100))continue;s+=imgS(dec[k%dec.length],x,y,narrow?34:42,'tap deco')}
  const d=spline(pts);
  s+=`<path d="${d}" fill="none" stroke="#D8A850" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#F8DFA0" stroke-width="40" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="2 16" stroke-linecap="round" opacity=".9"/>`;
  const L=LAND[T.cena];if(L)s+=L(narrow?W*.5:W*.5,narrow?74:82,narrow?.55:.72);
  s+='</svg>';
  map.innerHTML=s;
  const nextK=list.findIndex((g,k)=>k>0&&!g.end&&!S.stars[g.id]);const allDone=nextK<0;
  list.forEach((g,k)=>{const[x,y]=pts[k];let b;
    if(g.start||g.end){const ic=g.start?T.inicio:T.fim;b=el('div',{class:'stop '+(g.start?'start':'end')+(g.end&&allDone?' won':''),style:`left:${x}px;top:${y}px;--sc:var(--c6)`},el('span',{class:'pad'},E(ic[0])),el('span',{class:'lbl'},ic[1]))}
    else{const done=!!S.stars[g.id],cc=COLS[(k-1)%6];
      b=el('button',{class:'stop'+(k===nextK?' next':''),type:'button',style:`left:${x}px;top:${y}px;--sc:var(--${cc})`,'aria-label':`${k}. ${g.t}${done?', feito':''}`,onclick:()=>{sfx.pop();play(k-1)}},
        el('span',{class:'pad'},E(g.ic),el('span',{class:'num'},String(k)),done?el('span',{class:'badge'},E('⭐')):null,done?el('span',{class:'fig'},E(g.fig)):null),el('span',{class:'lbl'},g.t))}
    map.append(b)});
  const w=el('div',{class:'walker masc'});w.innerHTML=MASC;const wk=allDone?list.length-1:nextK;w.style.left=pts[wk][0]+'px';w.style.top=(pts[wk][1]-36)+'px';map.append(w);
  $$('.nuvem',map).forEach(n=>n.addEventListener('click',()=>{sfx.whoosh();n.style.transition='transform 1.4s';n.style.transform=`translateX(${(Math.random()<.5?-1:1)*80}px)`;setTimeout(()=>n.style.transform='',1600)}));
  $$('.sol',map).forEach(n=>n.addEventListener('click',()=>{sfx.sino();speak('Bom dia, sol!');n.animate([{transform:n.getAttribute('transform')+' rotate(0deg)'},{transform:n.getAttribute('transform')+' rotate(360deg)'}],{duration:900})}));
  $$('.flor,.deco',map).forEach(n=>n.addEventListener('click',()=>{sfx.pop();n.animate([{opacity:1},{opacity:.3},{opacity:1}],{duration:500})}));
  $$('.marco',map).forEach(n=>n.addEventListener('click',()=>{sfx.fim();speak(T.toqueMarco||'Que lindo!');n.classList.add('agito');setTimeout(()=>n.classList.remove('agito'),2000)}));
}
function renderHome(){loadProg();starsNow=0;$('#starN').textContent=S.total;
  $('#hello').innerHTML='';$('#hello').append(NOME?'Olá, ':'Olá!',NOME?el('b',{},tc(NOME)+'!'):'');
  $('#heroSub').textContent=T.sub;
  const done=T.jogos.filter(g=>S.stars[g.id]).length;
  $('#hpA').replaceChildren(E(T.inicio[0]));$('#hpB').replaceChildren(E(T.fim[0]));$('#hpFill').style.width=(done/T.jogos.length*100)+'%';
  $('#hpText').textContent=done===0?'Comece pela primeira parada!':done===T.jogos.length?'Trilha completa!':`${done} de ${T.jogos.length} paradas`;
  const sl=$('#slots');sl.innerHTML='';T.jogos.forEach((g,k)=>{const got=!!S.stars[g.id];sl.append(el('span',{class:'slot'+(got?' got':'')+(got&&justWon===g.id?' new':''),title:got?g.t:'Ainda não'},got?E(g.fig):String(k+1)))});
  $('#albN').textContent=`${done}/${T.jogos.length}`;
  renderMap();renderFim(done===T.jogos.length);justWon=null;
}
function renderFim(ok){const f=$('#fimTrilha');f.hidden=!ok;if(!ok)return;f.innerHTML='';f.append(el('span',{class:'trof'},E('🏆')),el('h2',{},'Você completou a trilha!'),el('p',{},T.fimTxt||'Parabéns! Você ganhou todas as figurinhas.'),el('div',{class:'hero-act'},el('a',{class:'btn go',href:'index.html'},'Escolher outra trilha'),el('button',{class:'btn soft',type:'button',onclick:()=>{if(confirm('Apagar as estrelas desta trilha e começar de novo?')){S.stars={};saveProg();renderHome()}}},'Jogar tudo de novo')))}
let rsT=0;addEventListener('resize',()=>{clearTimeout(rsT);rsT=setTimeout(()=>{if(!$('#v-home').hidden&&$('#map').clientWidth!==mapW)renderMap()},150)});

/* ---------- jogo ---------- */
const stage=()=>$('#stage');
let cur=null,TOK=0,justWon=null;
const K={};   // as brincadeiras (jogos.js)
function play(idx){const g=T.jogos[idx];if(!K[g.k]){alert('Brincadeira em construção: '+g.k);return}
  TOK++;cur={g,idx,i:0,won:0,tok:TOK,p:Object.assign({},g.p||{},S.nivel===2?(g.p2||{}):{})};show('game');$('#gtitle').textContent=g.t;$('#tipText').textContent=g.tip||'';
  $('#tipCodes').innerHTML='';(g.b||[]).forEach(c=>$('#tipCodes').append(el('span',{class:'code'},c+' · '+(BNCC[c]||''))));
  if(MB())try{MB().parei(g.id,{titulo:T.titulo+': '+g.t})}catch(e){}
  startRound()}
function prog(){const d=$('#prog');d.innerHTML='';for(let i=0;i<cur.g.rounds;i++)d.append(E('⭐',i<cur.won?'':i===cur.i?'now':'off'))}
function startRound(){const st=stage();st.className='stage kid';st.innerHTML='';$('#next').hidden=true;$('#pfb').hidden=true;prog();cur.hint=null;cur.miss=0;cur.busy=false;
  const tok=cur.tok;cur.alive=()=>cur&&cur.tok===tok&&TOK===tok;
  try{K[cur.g.k](cur.i,cur.p,cur.g)}catch(e){console.error(e);st.append(el('p',{},'Ops! Algo deu errado nesta brincadeira.'))}}
function finish(){const g=cur.g,novo=!S.stars[g.id];S.stars[g.id]=true;saveProg();if(novo)justWon=g.id;
  if(MB())try{MB().terminei(g.id,{titulo:T.titulo+': '+g.t,figurinha:{id:T.id+'-'+g.id,emoji:g.fig,nome:g.figNome||g.t},descoberta:g.desc||('Eu brinquei de '+g.t+'!')})}catch(e){}
  const st=stage();st.innerHTML='';$('#next').hidden=true;sfx.fim();confetti(60);balloons(6);
  api.prompt(`Você completou: ${g.t}! Ganhou a figurinha ${g.figNome?'d'+g.figNome:''}.`.replace(' d ',' '));
  const nx=T.jogos[cur.idx+1];
  st.append(el('div',{class:'tile xl ok',style:'font-size:90px'},E(g.fig)),el('div',{class:'row'},
    nx?el('button',{class:'btn go',type:'button',onclick:()=>{sfx.tap();play(cur.idx+1)}},'Próxima: '+nx.t,' ➜'):null,
    el('button',{class:'btn soft',type:'button',onclick:()=>leave()},E('🗺'),' Voltar ao mapa')));
  sparkle($('.tile.xl'),12)}
function leave(quiet){TOK++;cur=null;hush();$$('.praise').forEach(n=>n.remove());if(quiet)return;show('home');renderHome()}
function helpMe(){if(!cur)return;mood('happy');sfx.boing();const h=cur.hint&&cur.hint();if(h){(Array.isArray(h)?h:[h]).forEach(n=>{n.classList.add('hint');setTimeout(()=>n.classList.remove('hint'),3500)})}speak(cur.help||cur.say)}

const api={
  prompt(t,say){if(!cur)return;$('#ptext').textContent=fmt(t,false);cur.say=say||t;$('#pfb').hidden=true;speak(cur.say)},
  fb(t,ok){const f=$('#pfb');f.hidden=false;f.className=ok?'ok':'no';f.textContent=fmt(t,false)},
  win(msg,node){if(!cur||cur.done===cur.i+'_'+cur.tok)return;cur.done=cur.i+'_'+cur.tok;stage().classList.add('locked');const w=pick(PRAISE);praise(w);sfx.ok();mood('happy');if(node)sparkle(node);
    cur.won++;prog();addStar();if(MB())try{MB().estrela()}catch(e){}api.fb(msg||w,true);speak(w+' '+(msg||''));if(cur.i+1>=cur.g.rounds)confetti(30);
    const tok=cur.tok;setTimeout(()=>{if(cur&&cur.tok===tok){$('#next').hidden=false;$('#next').innerHTML='';$('#next').append(cur.i+1>=cur.g.rounds?'Ganhar a figurinha ':'Continuar ',el('span',{'aria-hidden':'true'},'➜'))}},900)},
  miss(node,msg){if(node){node.classList.remove('wob');void node.offsetWidth;node.classList.add('wob')}sfx.no();mood('hmm');cur.miss=(cur.miss||0)+1;
    if(msg){api.fb(msg,false);speak(msg)}
    if(cur.miss>=2&&cur.hint){const h=cur.hint();if(h)(Array.isArray(h)?h:[h]).forEach(n=>n&&n.classList.add('hint'))}},
  alive(){return cur&&cur.alive()},
  get cur(){return cur}
};

/* ---------- BNCC ---------- */
const BNCC={
 EI03ET01:'Estabelecer relações de comparação entre objetos, observando suas propriedades.',
 EI03ET04:'Registrar observações, manipulações e medidas, usando múltiplas linguagens (desenho, registro por números ou escrita espontânea).',
 EI03ET05:'Classificar objetos e figuras de acordo com suas semelhanças e diferenças.',
 EI03ET07:'Relacionar números às suas respectivas quantidades e identificar o antes, o depois e o entre em uma sequência.',
 EI03ET08:'Expressar medidas (peso, altura etc.), construindo gráficos básicos.',
 EI03ET06:'Relatar fatos importantes sobre seu nascimento e desenvolvimento, a história dos seus familiares e da sua comunidade.',
 EI03CG05:'Coordenar suas habilidades manuais no atendimento adequado a seus interesses e necessidades em situações diversas.',
 EI03CG02:'Demonstrar controle e adequação do uso de seu corpo em brincadeiras e jogos.',
 EI03TS02:'Expressar-se livremente por meio de desenho, pintura, colagem, dobradura e escultura.',
 EI03TS01:'Utilizar sons produzidos por materiais, objetos e instrumentos musicais durante brincadeiras de faz de conta, encenações, criações musicais, festas.',
 EI03EO03:'Ampliar as relações interpessoais, desenvolvendo atitudes de participação e cooperação.',
 EI03EO04:'Comunicar suas ideias e sentimentos a pessoas e grupos diversos.',
 EI03EO07:'Usar estratégias pautadas no respeito mútuo para lidar com conflitos nas interações com crianças e adultos.',
 EI03EF01:'Expressar ideias, desejos e sentimentos sobre suas vivências, por meio da linguagem oral e escrita.',
 EI03EF09:'Levantar hipóteses em relação à linguagem escrita, realizando registros de palavras e textos, por meio de escrita espontânea.'
};
function renderProf(){const b=$('#profBody');b.innerHTML='';
  b.append(el('p',{class:'lead'},`${T.titulo}: ${T.prof} Proposta para crianças da pré-escola (Pré I, 4 anos, e Pré II, 5 anos), no campo de experiências “Espaços, tempos, quantidades, relações e transformações” da BNCC. As brincadeiras da tela acompanham o que se faz na sala, com objetos de verdade, que continua sendo o centro do trabalho.`));
  b.append(el('div',{class:'ficha'},el('h3',{},E('🎚'),'Dois níveis'),el('p',{},el('b',{},'Pré I (4 anos): '),'quantidades até 5, três alternativas, comandos curtos e mais apoio visual (as figuras ficam junto dos números).'),el('p',{},el('b',{},'Pré II (5 anos): '),'quantidades até 10, quatro alternativas, sequências mais longas e pequenas situações-problema com mais de uma etapa.'),el('p',{},'Troque o nível no botão “Pré I · 4 anos” do topo. A progressão é flexível: a mesma criança pode brincar nos dois níveis.')));
  b.append(el('div',{class:'ficha'},el('h3',{},E('📚'),'O que a pesquisa recomenda'),el('p',{},'As brincadeiras seguem práticas que a pesquisa em educação matemática infantil mostra que funcionam: contar tocando um objeto de cada vez (correspondência um a um) e responder “quantos” com o último número falado (cardinalidade); reconhecer pequenas quantidades de relance, como nos dados e nos dedos; usar o quadro de dez para ver o 5 e o 10; e jogos de tabuleiro com casas numeradas em linha, que ajudam a criança a perceber que os números crescem em ordem. Erros não tiram pontos: o coelhinho dá uma pista e a criança tenta de novo.')));
  b.append(el('div',{class:'ficha'},el('h3',{},E('🔊'),'A voz e o som'),el('p',{},`Cada pergunta é lida em voz alta pelo ${GUIA}, com a voz do próprio aparelho. Toque no alto-falante para ouvir de novo e no botão Ajuda para receber uma pista. As estrelas e as figurinhas ficam guardadas só neste aparelho; não há cadastro nem coleta de dados.`),
    TTS.list&&TTS.list.length>1?el('p',{},'Voz: ',(()=>{const s=el('select',{onchange:e=>{store.set('voz',e.target.value);loadVoice();speak('Olá! Vamos contar juntos?')}});TTS.list.forEach(v=>s.append(el('option',{value:v.name,selected:TTS.voice&&v.name===TTS.voice.name},v.name)));return s})()):null));
  T.jogos.forEach((g,k)=>b.append(el('div',{class:'ficha'},el('h3',{},E(g.ic),`${k+1}. ${g.t}`),el('p',{},el('b',{},'Objetivo: '),g.obj||''),g.n1?el('p',{},el('b',{},'Pré I: '),g.n1):null,g.n2?el('p',{},el('b',{},'Pré II: '),g.n2):null,el('p',{},el('b',{},'Dica: '),g.tip||''),g.sala?el('p',{},el('b',{},'Na sala: '),g.sala):null,el('p',{},(g.b||[]).map(c=>el('span',{class:'code',title:BNCC[c]||''},c+' · '+(BNCC[c]||'')))))));
}

/* ---------- desenhos reutilizáveis ---------- */
const CORES={vermelho:'#E5484D',azul:'#2490D6',amarelo:'#FFC83D',verde:'#3FA535',roxo:'#8752C8',laranja:'#F7A823',rosa:'#F28AB2'};
const FORMAS={circulo:['círculo','m'],quadrado:['quadrado','m'],triangulo:['triângulo','m'],retangulo:['retângulo','m']};
function shapeSVG(t,c,face){const s=DK(c,-.28);let p;
  if(t==='circulo')p=`<circle cx="50" cy="50" r="44" fill="${c}" stroke="${s}" stroke-width="6"/>`;
  else if(t==='quadrado')p=`<rect x="7" y="7" width="86" height="86" rx="8" fill="${c}" stroke="${s}" stroke-width="6"/>`;
  else if(t==='triangulo')p=`<path d="M50 8L94 90H6Z" fill="${c}" stroke="${s}" stroke-width="6" stroke-linejoin="round"/>`;
  else p=`<rect x="3" y="25" width="94" height="50" rx="8" fill="${c}" stroke="${s}" stroke-width="6"/>`;
  const fy=t==='triangulo'?62:50;
  const f=face?`<circle cx="38" cy="${fy-4}" r="5" fill="#1F2A44"/><circle cx="62" cy="${fy-4}" r="5" fill="#1F2A44"/><circle cx="39.5" cy="${fy-5.5}" r="1.8" fill="#fff"/><circle cx="63.5" cy="${fy-5.5}" r="1.8" fill="#fff"/><path d="M42 ${fy+6}q8 7 16 0" stroke="#1F2A44" stroke-width="3.5" fill="none" stroke-linecap="round"/>`:'';
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${p}${f}</svg>`}
/* figura ou forma: "🍎" ou "f:triangulo:azul:1" (tipo, cor, tamanho) */
function rend(tok,size,tag='span',attrs={}){if(typeof tok==='string'&&tok.startsWith('f:')){const[,t,c,z]=tok.split(':');const w=Math.round((size||70)*(+z||1));const n=el(tag,Object.assign({class:'forma',style:`width:${w}px`,type:tag==='button'?'button':null,'aria-label':FORMAS[t][0]+' '+(c||'')},attrs));n.innerHTML=shapeSVG(t,CORES[c]||c||'#2490D6',true);return n}
  const n=el(tag,Object.assign({class:'obj',type:tag==='button'?'button':null,'aria-label':nm(tok)[0]},attrs),E(tok));if(size)n.style.fontSize=size+'px';return n}

window.RN={nivel:()=>S.nivel,T,K,api,el,$,$$,E,fillE,shuffle,pick,sample,rint,range,wait,speak,hush,sfx,note,glide,noise,confetti,balloons,sparkle,praise,mood,COLS,HEX,DK,NUM,numW,ORD,NOMES,nm,gen,qn,N,fmt,quantos,oa,stage,shapeSVG,rend,CORES,FORMAS,figSrc,reduced,
  iniciar(){if(MB())try{MB().iniciar('numeros')}catch(e){}montar();renderHome();
    addEventListener('mundo:mudou',e=>{const d=e.detail||{};if(d.tipo==='medalha'&&d.dados&&d.dados.nome){sfx.fim();confetti(50);speak('Você ganhou a medalha '+d.dados.nome+'!',true)}if(d.tipo==='ajustes'||d.tipo==='fora'){S.som=MB().som();S.nivel=MB().pre2()?2:1;setSom();setNivel()}});if(location.hash==='#prof'){renderProf();show('prof')}}};
})();
