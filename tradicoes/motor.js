/* Baú das Tradições — motor comum: voz da Lumi, sons dos instrumentos, progresso e as brincadeiras. */
(function(){
'use strict';
const D=window.DESENHOS;
const $=(s,r=document)=>r.querySelector(s);
function el(tag,attrs={},...kids){const n=document.createElement(tag);for(const k in attrs){const v=attrs[k];if(v==null||v===false)continue;if(k==='class')n.className=v;else if(k==='html')n.innerHTML=v;else if(k.startsWith('on'))n.addEventListener(k.slice(2),v);else n.setAttribute(k,v===true?'':v)}for(const c of kids.flat(3)){if(c==null||c===false)continue;n.append(c.nodeType?c:document.createTextNode(c))}return n}
const embaralhar=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const sortear=a=>a[Math.floor(Math.random()*a.length)];
const espera=ms=>new Promise(r=>setTimeout(r,ms));
const calmo=()=>window.Mundo?window.Mundo.calmo():matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Arte final: ilustrações em img/<nome>.webp (Canva). Sem imagem, usa o desenho SVG. */
const IMG=new Set(['bau','prato','coroa','bauaberto','oca','caixa','ovo','arvore','fogueira','agua','biscoito','vitoriaregia','gorro','abacaxi','mula','saci','saci-alto','curupira','curupira-alto','boi','boitata','boto','caracol','chuva','ciranda','cordel','galinha','gato','iara','lua','pente','tata']); /* as que faltam chegam do Canva e entram aqui */
const COR_GORRO={gorroVermelho:'',gorroVerde:'hue-rotate(115deg) saturate(.9)',gorroAzul:'hue-rotate(215deg) saturate(1.1)'};
const imgDe=nome=>{const n=nome in COR_GORRO?'gorro':nome;return IMG.has(n)?'img/'+n+'.webp':null};
function htmlDe(nome){const src=imgDe(nome);if(!src)return D[nome]||D.caixa;const f=COR_GORRO[nome];return `<img src="${src}" alt="" draggable="false" decoding="async"${f?` style="filter:${f}"`:''}>`}
function fig(nome,cls){const d=el('div',{class:'fig '+(cls||''),html:htmlDe(nome)});return d}

/* ---------- guardado neste aparelho ---------- */
const guarda={get(k,d){try{const v=localStorage.getItem('bau:'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('bau:'+k,JSON.stringify(v))}catch(e){}}};
function nomeCrianca(){try{const v=JSON.parse(localStorage.getItem('bcl:nome')||'""');return (v||'').trim()}catch(e){return ''}}
function progresso(){return guarda.get('prog',{})||{}}
function estrelasDe(tid,i){return ((progresso()[tid]||{})[i])||0}
function salvarEstrelas(tid,i,n){const p=progresso();p[tid]=p[tid]||{};p[tid][i]=Math.max(p[tid][i]||0,n);guarda.set('prog',p)}
function totalEstrelas(){const p=progresso();let t=0;for(const a in p)for(const b in p[a])t+=p[a][b];return t}

/* ---------- som ---------- */
let somLigado=guarda.get('som',true);
const M=()=>window.Mundo||null;
Object.defineProperty(window,'__bauSom',{get(){return M()?M().som():somLigado}});
let ac=null;
function ctx(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(ac&&ac.state==='suspended')ac.resume();return ac}
function ruido(c,dur){const b=c.createBuffer(1,Math.max(1,c.sampleRate*dur|0),c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=c.createBufferSource();s.buffer=b;return s}
function env(c,g,t,a,dec,pico=.6){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(pico,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+dec)}
function tom(c,tipo,f,t,dec,pico=.4,f2){const o=c.createOscillator(),g=c.createGain();o.type=tipo;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dec);env(c,g,t,.005,dec,pico);o.connect(g).connect(c.destination);o.start(t);o.stop(t+dec+.05)}
function chiado(c,t,dur,tipo,f,q,pico=.5){const s=ruido(c,dur+.05),fl=c.createBiquadFilter(),g=c.createGain();fl.type=tipo;fl.frequency.value=f;fl.Q.value=q;env(c,g,t,.004,dur,pico);s.connect(fl).connect(g).connect(c.destination);s.start(t);s.stop(t+dur+.05)}
const INSTR={
  pandeiro(c,t){tom(c,'sine',180,t,.12,.45,90);chiado(c,t,.22,'bandpass',6500,1.2,.55);chiado(c,t+.03,.18,'highpass',8000,.7,.25)},
  zabumba(c,t){tom(c,'sine',110,t,.35,.9,48);chiado(c,t,.05,'lowpass',900,1,.35)},
  triangulo(c,t){[2093,2960,4186].forEach((f,i)=>tom(c,'sine',f,t,1.1-i*.25,.16/(i+1)))},
  ganza(c,t){chiado(c,t,.12,'highpass',5000,.8,.45)},
  agogo(c,t,alt){const f=alt?1180:880;tom(c,'sine',f,t,.35,.3);tom(c,'sine',f*2.76,t,.15,.08)},
  berimbau(c,t){const o=c.createOscillator(),g=c.createGain(),fl=c.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(196,t);o.frequency.linearRampToValueAtTime(220,t+.15);fl.type='bandpass';fl.frequency.setValueAtTime(600,t);fl.frequency.linearRampToValueAtTime(1400,t+.25);fl.Q.value=4;env(c,g,t,.005,.6,.35);o.connect(fl).connect(g).connect(c.destination);o.start(t);o.stop(t+.7);chiado(c,t+.05,.15,'highpass',6000,.5,.12)},
  viola(c,t){[196,247,294,392].forEach((f,i)=>{const tt=t+i*.025,o=c.createOscillator(),g=c.createGain(),fl=c.createBiquadFilter();o.type='sawtooth';o.frequency.value=f;fl.type='lowpass';fl.frequency.setValueAtTime(3000,tt);fl.frequency.exponentialRampToValueAtTime(400,tt+.6);env(c,g,tt,.003,.8,.13);o.connect(fl).connect(g).connect(c.destination);o.start(tt);o.stop(tt+.9)})},
  pife(c,t){const o=c.createOscillator(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain();o.type='sine';o.frequency.value=988;l.frequency.value=6;lg.gain.value=12;l.connect(lg).connect(o.frequency);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.3,t+.06);g.gain.setValueAtTime(.3,t+.3);g.gain.exponentialRampToValueAtTime(.0001,t+.5);o.connect(g).connect(c.destination);o.start(t);l.start(t);o.stop(t+.55);l.stop(t+.55);chiado(c,t,.08,'bandpass',3000,1,.06)},
  recoreco(c,t){for(let i=0;i<7;i++)chiado(c,t+i*.03,.02,'bandpass',2500,2,.5)},
  sanfona(c,t){[262,330,392].forEach(f=>{const o=c.createOscillator(),g=c.createGain(),o2=c.createOscillator();o.type='sawtooth';o2.type='sawtooth';o.frequency.value=f;o2.frequency.value=f*1.006;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.06,t+.08);g.gain.setValueAtTime(.06,t+.45);g.gain.exponentialRampToValueAtTime(.0001,t+.65);o.connect(g);o2.connect(g);g.connect(c.destination);o.start(t);o2.start(t);o.stop(t+.7);o2.stop(t+.7)})},
  palma(c,t){chiado(c,t,.06,'bandpass',1400,1.5,.7);chiado(c,t+.01,.05,'bandpass',1800,1.5,.4)}
};
function tocar(nome,alt){if(!window.__bauSom)return;const c=ctx();if(!c||!INSTR[nome])return;INSTR[nome](c,c.currentTime+.01,alt)}
function plim(notas){if(!window.__bauSom)return;const c=ctx();if(!c)return;const t0=c.currentTime;notas.forEach((f,i)=>tom(c,'triangle',f,t0+i*.09,.35,.22))}
const somAcerto=()=>plim([660,880,1320]);
const somErro=()=>plim([392,330]);

/* ---------- voz da Lumi ---------- */
let voz=null;
function acharVoz(){if(!('speechSynthesis' in window))return;const v=speechSynthesis.getVoices().filter(x=>/^pt/i.test(x.lang));const pont=x=>(/pt-BR/i.test(x.lang)?10:0)+(/Google|Luciana|Francisca|Maria|Natural|Online/i.test(x.name)?5:0)+(/female|feminina/i.test(x.name)?2:0);v.sort((a,b)=>pont(b)-pont(a));voz=v[0]||null}
if('speechSynthesis' in window){acharVoz();try{speechSynthesis.addEventListener('voiceschanged',acharVoz)}catch(e){}}
let falaId=0;
function falar(texto){
  const id=++falaId;
  return new Promise(res=>{
    const estimado=Math.max(1200,texto.length*68);
    if(!window.__bauSom||!('speechSynthesis' in window)){setTimeout(res,Math.min(estimado,2600));return}
    try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(texto);u.lang='pt-BR';if(voz)u.voice=voz;u.rate=guarda.get('vel',.92);u.pitch=1.15;
      let feito=false;const fim=()=>{if(!feito){feito=true;res()}};
      u.onend=fim;u.onerror=fim;setTimeout(fim,estimado+2500);
      setTimeout(()=>{if(id===falaId)speechSynthesis.speak(u);else fim()},60);
    }catch(e){setTimeout(res,estimado)}
  });
}
function calar(){falaId++;try{speechSynthesis.cancel()}catch(e){}}
function alternarSom(){somLigado=!somLigado;guarda.set('som',somLigado);if(!somLigado)calar();return somLigado}

/* ---------- comemoração ---------- */
function confete(n=60){if(calmo())return;let f=$('#festa');if(!f){f=el('div',{id:'festa','aria-hidden':'true'});document.body.append(f)}const cores=['#EE4F7B','#F7A823','#FFE27A','#3FA535','#2490D6','#8752C8'];for(let i=0;i<n;i++){const c=el('i');c.style.left=Math.random()*100+'%';c.style.background=cores[i%cores.length];c.style.setProperty('--dx',(Math.random()*160-80)+'px');c.style.animationDelay=(Math.random()*.5)+'s';c.style.animationDuration=(1.4+Math.random())+'s';f.append(c);setTimeout(()=>c.remove(),3200)}}
const ESTRELA=(on=true)=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.2 1.3-6.6L2.5 9.3l6.6-.8z" fill="${on?'#FFD23F':'#E6DDF6'}" stroke="${on?'#E08E0B':'#C9B8EA'}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;

/* ---------- arrastar (com toque-toque para quem não consegue arrastar) ---------- */
function arrastar(item,alvos,soltar,opts={}){
  let escolhido=null;
  item.classList.add('arrastavel');
  item.addEventListener('pointerdown',e=>{
    if(item.dataset.preso)return;
    e.preventDefault();
    const r=item.getBoundingClientRect(),ox=e.clientX-r.left,oy=e.clientY-r.top,x0=e.clientX,y0=e.clientY;let movendo=false,sobre=null;
    const mover=ev=>{
      if(!movendo&&Math.hypot(ev.clientX-x0,ev.clientY-y0)>8){movendo=true;item.style.width=r.width+'px';item.style.height=r.height+'px';item.classList.add('voando');if(opts.aoPegar)opts.aoPegar(item)}
      if(!movendo)return;
      item.style.left=(ev.clientX-ox)+'px';item.style.top=(ev.clientY-oy)+'px';
      sobre=null;for(const a of alvos()){const b=a.getBoundingClientRect();const dentro=ev.clientX>b.left&&ev.clientX<b.right&&ev.clientY>b.top&&ev.clientY<b.bottom;a.classList.toggle('perto',dentro);if(dentro)sobre=a}
    };
    const parar=()=>{
      removeEventListener('pointermove',mover);removeEventListener('pointerup',parar);removeEventListener('pointercancel',parar);
      alvos().forEach(a=>a.classList.remove('perto'));
      if(movendo){item.classList.remove('voando');item.style.left=item.style.top=item.style.width=item.style.height='';if(sobre)soltar(item,sobre)}
      else{ // toque: escolhe a peça e depois toca no lugar
        document.querySelectorAll('.arrastavel.escolhido').forEach(x=>x.classList.remove('escolhido'));
        item.classList.add('escolhido');arrastar.escolhido=item;if(opts.aoPegar)opts.aoPegar(item);
      }
    };
    addEventListener('pointermove',mover);addEventListener('pointerup',parar);addEventListener('pointercancel',parar);
  });
}
arrastar.escolhido=null;
function alvoDeToque(alvo,soltar){alvo.addEventListener('click',()=>{const it=arrastar.escolhido;if(it&&!it.dataset.preso&&document.body.contains(it)){it.classList.remove('escolhido');arrastar.escolhido=null;soltar(it,alvo)}})}

/* ================= BRINCADEIRAS ================= */
/* Cada brincadeira recebe (palco, cfg, api). api: dizer(texto) mostra e fala; acerto(); erro(); fim(); pontos(n,total) */
const J={};

/* Abrir o baú: cada caixa guarda uma surpresa */
J.conhecer=async(palco,cfg,api)=>{
  const itens=cfg.itens;let abertos=0;
  const g=el('div',{class:'grade',style:`grid-template-columns:repeat(${itens.length>4?3:2},clamp(110px,22vw,190px))`});
  itens.forEach(([nome,rot,fala])=>{
    const c=el('button',{class:'carta com-nome',type:'button','aria-label':'Abrir uma surpresa'},fig('bau'),el('span',{class:'nome'},'?'));
    c.onclick=async()=>{
      if(c.dataset.aberto){api.dizer(fala,true);if(cfg.som)tocar(nome);return}
      c.dataset.aberto=1;abertos++;c.classList.add('certo','nova');c.innerHTML='';c.append(fig(nome),el('span',{class:'nome'},rot));c.setAttribute('aria-label',rot);
      plim([523,659,784]);if(cfg.som)setTimeout(()=>tocar(nome),350);
      api.pontos(abertos,itens.length);
      await api.dizer(fala,true);
      if(abertos===itens.length){await espera(400);api.fim(0)}
    };
    g.append(c);
  });
  palco.append(g);
  api.dizer(cfg.fala||'Toque em cada baú para ver a surpresa!');
};

/* Qual é? Toque na figura certa (ou no instrumento que tocou) */
J.escolher=async(palco,cfg,api)=>{
  const rodadas=embaralhar(cfg.itens).slice(0,cfg.rodadas||4);let r=0,erros=0;
  const g=el('div',{class:'grade',style:`grid-template-columns:repeat(${cfg.opcoes||3},clamp(96px,22vw,200px))`});palco.append(g);
  if(cfg.dicas)cfg.pergunta=n=>cfg.dicas[Object.keys(cfg.nomes).find(k=>cfg.nomes[k]===n)]||('Onde está '+n+'?');
  const nomeDe=n=>(cfg.nomes&&cfg.nomes[n])||n, rotDe=n=>(cfg.rotulos&&cfg.rotulos[n])||n;
  async function rodada(){
    g.innerHTML='';const alvo=rodadas[r];
    const outros=embaralhar(cfg.itens.filter(x=>x!==alvo)).slice(0,(cfg.opcoes||3)-1);
    embaralhar([alvo,...outros]).forEach(n=>{
      const c=el('button',{class:'carta nova'+(cfg.som?'':' com-nome'),type:'button','aria-label':rotDe(n)},fig(n),cfg.som?null:el('span',{class:'nome'},rotDe(n)));
      c.onclick=async()=>{
        if(g.dataset.trava)return;
        if(cfg.som)tocar(n);
        if(n===alvo){g.dataset.trava=1;c.classList.add('certo');api.acerto();[...g.children].forEach(x=>{if(x!==c)x.classList.add('apagada')});
          await api.dizer(sortear(['Isso mesmo!','Muito bem!','Acertou!','Que beleza!'])+' '+(cfg.depois?cfg.depois(nomeDe(n)):''),true);
          r++;api.pontos(r,rodadas.length);delete g.dataset.trava;if(r<rodadas.length)rodada();else api.fim(erros)}
        else{erros++;c.classList.remove('errado');void c.offsetWidth;c.classList.add('errado');api.erro();api.dizer(cfg.som?'Essa figura é '+nomeDe(n)+'. Escute de novo!':'Essa figura é '+nomeDe(n)+'. Procure '+nomeDe(alvo)+'!')}
      };
      g.append(c);
    });
    if(cfg.som){await api.dizer('Escute! Que instrumento é esse?');tocar(alvo);await espera(600);tocar(alvo)}
    else api.dizer(cfg.pergunta?cfg.pergunta(nomeDe(alvo)):'Onde está '+nomeDe(alvo)+'?');
    api.repetir(()=>{if(cfg.som){tocar(alvo);setTimeout(()=>tocar(alvo),600)}else api.dizer(cfg.pergunta?cfg.pergunta(nomeDe(alvo)):'Onde está '+nomeDe(alvo)+'?')});
  }
  rodada();
};

/* Toque o ritmo: escute a Lumi e repita */
J.ritmo=async(palco,cfg,api)=>{
  const inst=cfg.inst;const pad=cfg.padroes;let r=0,erros=0,vez=false,pos=0;
  const linha=el('div',{class:'batidas','aria-hidden':'true'});
  const caixa=el('div',{class:'inst'});
  const botoes=inst.map(([nome,rot],k)=>{const b=el('button',{class:'carta com-nome',type:'button','aria-label':rot},fig(nome),el('span',{class:'nome'},rot));
    b.onclick=()=>bater(k);caixa.append(b);return b});
  palco.append(caixa,linha);
  function brilha(k){const b=botoes[k];b.classList.add('tocando');setTimeout(()=>b.classList.remove('tocando'),220)}
  async function mostrar(){
    vez=false;pos=0;const p=pad[r];linha.innerHTML='';p.forEach(()=>linha.append(el('i')));
    await api.dizer(r===0?(cfg.fala||'Escute o ritmo e depois toque igual!'):'Agora escute este!');
    await espera(300);
    for(let i=0;i<p.length;i++){tocar(inst[p[i]][0],p[i]===1);brilha(p[i]);linha.children[i].classList.add('on');await espera(cfg.passo||520)}
    [...linha.children].forEach(x=>x.classList.remove('on'));
    vez=true;api.dizer('Sua vez! Toque '+p.length+' vezes.');
  }
  async function bater(k){
    tocar(inst[k][0],k===1);brilha(k);
    if(!vez)return;
    const p=pad[r];
    if(p[pos]===k){linha.children[pos].classList.add('ok');pos++;
      if(pos===p.length){vez=false;api.acerto();r++;api.pontos(r,pad.length);await api.dizer(sortear(['Que ritmo bonito!','Isso! Você tocou igualzinho!','Muito bem, que música!']),true);await espera(300);if(r<pad.length)mostrar();else api.fim(erros)}}
    else{erros++;vez=false;api.erro();await api.dizer('Quase! Vamos escutar de novo.');await espera(300);r=r;mostrar()}
  }
  api.repetir(()=>{if(vez)mostrar()});
  await espera(300);mostrar();
};

/* Jogo da memória */
J.memoria=async(palco,cfg,api)=>{
  const cartas=embaralhar([...cfg.itens,...cfg.itens]);let abertas=[],pares=0,erros=0,trava=false;
  const larga=innerWidth>760;const col=cartas.length<=6?3:(larga?6:4);const tam=cartas.length<=6?'clamp(84px,20vw,160px)':(larga?'clamp(80px,12vw,140px)':'clamp(64px,20vw,120px)');
  const g=el('div',{class:'grade mem',style:`grid-template-columns:repeat(${col},${tam})`});
  cartas.forEach(n=>{
    const c=el('button',{class:'carta',type:'button','aria-label':'Carta virada'},el('div',{class:'face verso'},fig('bau')),el('div',{class:'face frente'},fig(n)));
    c.onclick=async()=>{
      if(trava||c.classList.contains('virada'))return;
      c.classList.add('virada');c.setAttribute('aria-label',(cfg.rotulos&&cfg.rotulos[n])||n);plim([700]);abertas.push([c,n]);
      if(abertas.length===2){trava=true;const [[a,na],[b,nb]]=abertas;abertas=[];
        if(na===nb){await espera(350);a.classList.add('par');b.classList.add('par');pares++;api.acerto();api.pontos(pares,cfg.itens.length);
          const fala=cfg.falas&&cfg.falas[na];await api.dizer((fala||'Achou o par!'),true);trava=false;if(pares===cfg.itens.length)api.fim(Math.max(0,erros-3))}
        else{erros++;await espera(900);a.classList.remove('virada');b.classList.remove('virada');a.setAttribute('aria-label','Carta virada');b.setAttribute('aria-label','Carta virada');trava=false}}
    };
    g.append(c);
  });
  palco.append(g);
  api.dizer(cfg.fala||'Vire duas cartas e encontre os pares iguais!');
};

/* Cada um na sua sombra: arraste a figura até a sombra igual */
J.sombra=async(palco,cfg,api)=>{
  const itens=cfg.itens;let feitos=0,erros=0;
  const cols=matchMedia('(max-width:600px)').matches?Math.min(3,itens.length):itens.length;
  const cima=el('div',{class:'grade',style:`grid-template-columns:repeat(${cols},minmax(0,170px));width:100%`});
  const baixo=el('div',{class:'grade',style:`grid-template-columns:repeat(${cols},minmax(0,170px));width:100%;margin-top:26px`});
  const alvos=embaralhar(itens).map(([n])=>{const a=el('div',{class:'alvo','data-n':n,'aria-label':'Sombra'},fig(n,'silhueta'));cima.append(a);return a});
  const soltar=async(it,a)=>{
    if(a.classList.contains('cheio'))return;
    if(it.dataset.n===a.dataset.n){it.dataset.preso=1;a.classList.add('cheio');a.innerHTML='';a.append(fig(it.dataset.n));it.style.visibility='hidden';feitos++;api.acerto();api.pontos(feitos,itens.length);
      const f=itens.find(x=>x[0]===it.dataset.n);await api.dizer(f[1],true);if(feitos===itens.length)api.fim(erros)}
    else{erros++;api.erro();a.classList.remove('errado');void a.offsetWidth;a.animate([{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'none'}],{duration:350});api.dizer('Essa sombra é de outra figura. Tente outra!')}
  };
  embaralhar(itens).forEach(([n])=>{const c=el('div',{class:'carta','data-n':n,role:'button',tabindex:'0','aria-label':'Figura'},fig(n));arrastar(c,()=>alvos,soltar);baixo.append(c)});
  alvos.forEach(a=>alvoDeToque(a,soltar));
  palco.append(cima,baixo);
  api.dizer(cfg.fala||'Arraste cada figura até a sombra igual!');
};

/* Pintar */
J.pintar=async(palco,cfg,api)=>{
  const cores=['#E5484D','#F7A823','#FFE27A','#3FA535','#2490D6','#8752C8','#F7A1C0','#8C552C'];let cor=cores[0];const pintadas=new Set();
  const tela=el('div',{class:'tela fig',html:D[cfg.figura]});
  const ps=[...tela.querySelectorAll('.p')];ps.forEach(p=>{p.setAttribute('data-orig',p.getAttribute('fill'));p.setAttribute('fill','#FFFFFF')});
  const pal=el('div',{class:'paleta',role:'group','aria-label':'Cores'});
  cores.forEach((c,i)=>{const b=el('button',{type:'button','aria-label':'Cor '+(i+1),'aria-pressed':i===0?'true':'false',style:'background:'+c});b.onclick=()=>{cor=c;[...pal.children].forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');plim([500+i*60])};pal.append(b)});
  const pronto=el('button',{class:'btn go',type:'button',disabled:true},'Pronto!');
  ps.forEach((p,k)=>p.addEventListener('click',()=>{p.setAttribute('fill',cor);plim([600+(k%5)*80]);pintadas.add(k);if(pintadas.size>=Math.ceil(ps.length*.6))pronto.disabled=false;if(pintadas.size===ps.length&&!pronto.dataset.falou){pronto.dataset.falou=1;api.dizer('Que lindo! Quando acabar, toque em Pronto.')}}));
  pronto.onclick=()=>{api.acerto();api.fim(0,'Que obra de arte!')};
  palco.append(el('div',{class:'pintar'},tela,el('div',{},pal,el('div',{style:'margin-top:16px;text-align:center'},pronto))));
  api.dizer(cfg.fala||'Escolha uma cor e toque no desenho para pintar!');
};

/* Ouvir: cantiga, parlenda ou história, página por página, e depois uma pergunta */
J.ouvir=async(palco,cfg,api)=>{
  let pag=0,lendo=false;
  const livro=el('div',{class:'livro'});const nav=el('div',{class:'livro-nav'});const bol=el('div',{class:'paginas','aria-hidden':'true'});
  cfg.paginas.forEach(()=>bol.append(el('i')));
  const bOuvir=el('button',{class:'btn soft',type:'button'},'▶ Ouvir de novo');
  const bProx=el('button',{class:'btn go',type:'button'},'Continuar ➜');
  nav.append(bOuvir,bProx);palco.append(livro,bol,nav);
  async function ler(){
    const p=cfg.paginas[pag];if(lendo||!p)return;lendo=true;
    const ls=[...livro.querySelectorAll('.versos p')];
    for(let i=0;i<ls.length;i++){ls.forEach(x=>x.classList.remove('lendo'));ls[i].classList.add('lendo');await api.dizer(p.versos[i],false,true)}
    ls.forEach(x=>x.classList.remove('lendo'));lendo=false;
  }
  function mostrar(semLer){
    const p=cfg.paginas[pag];if(!p)return;livro.innerHTML='';livro.append(fig(p.fig),el('div',{class:'versos'},p.versos.map(v=>el('p',{},v))));
    [...bol.children].forEach((b,i)=>b.classList.toggle('on',i===pag));
    if(!semLer)ler();
  }
  bOuvir.onclick=()=>{calar();lendo=false;ler()};
  bProx.onclick=async()=>{if(!livro.firstChild)return;calar();lendo=false;pag++;if(pag<cfg.paginas.length)mostrar();else pergunta()};
  api.repetir(()=>{calar();lendo=false;ler()});
  const perguntas=cfg.perguntas||(cfg.pergunta?[cfg.pergunta]:[]);let pq=0,erros=0;
  async function pergunta(){
    calar();palco.innerHTML='';
    if(pq>=perguntas.length){if(cfg.depois)return J[cfg.depois.tipo](palco,cfg.depois,api);return api.fim(erros)}
    const q=perguntas[pq];
    const g=el('div',{class:'grade',style:`grid-template-columns:repeat(${q.opcoes.length},clamp(96px,22vw,200px))`});
    embaralhar(q.opcoes).forEach(([n,rot])=>{const c=el('button',{class:'carta com-nome nova',type:'button','aria-label':rot},fig(n),el('span',{class:'nome'},rot));
      c.onclick=async()=>{if(g.dataset.trava)return;if(n===q.certa){g.dataset.trava=1;c.classList.add('certo');api.acerto();await api.dizer(q.acerto||'Isso mesmo!',true);pq++;api.pontos(pq,perguntas.length);pergunta()}else{erros++;c.classList.remove('errado');void c.offsetWidth;c.classList.add('errado');api.erro();api.dizer('Hum, não foi esse. Tente de novo!')}};g.append(c)});
    palco.append(el('p',{class:'kid pergunta'},q.texto),g);api.dizer(q.texto);api.repetir(()=>api.dizer(q.texto));
  }
  mostrar(true);
  if(cfg.fala)await api.dizer(cfg.fala);
  if(pag===0&&!lendo)ler();
};

/* Quebra-cabeça (2x2 ou 3x3) */
J.quebra=async(palco,cfg,api)=>{
  const svg=D[cfg.figura],alto=IMG.has(cfg.figura+'-alto'),src=alto?'img/'+cfg.figura+'-alto.webp':imgDe(cfg.figura);const n=cfg.lado||2,lado=120/n,total=n*n;let feitos=0,erros=0;
  const vb=Array.from({length:total},(_,k)=>[(k%n)*lado,Math.floor(k/n)*lado]);
  const pedaco=k=>src?`<div class="fatia" style="background-image:url(${src});background-size:${n*100}% ${n*100}%;background-position:${n>1?(k%n)/(n-1)*100:0}% ${n>1?Math.floor(k/n)/(n-1)*100:0}%"></div>`:svg.replace(/viewBox="[^"]*"/,`viewBox="${vb[k][0]} ${vb[k][1]} ${lado} ${lado}"`).replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" ');
  const tam=n===2?'clamp(100px,17vw,160px)':'clamp(74px,12vw,112px)';
  const tab=el('div',{class:'tabuleiro',style:`grid-template-columns:repeat(${n},${tam})`});const pecas=el('div',{class:'pecas',style:`grid-template-columns:repeat(${n===2?2:3},${n===2?'clamp(90px,14vw,140px)':'clamp(64px,10vw,100px)'})`});
  const alvos=vb.map((_,k)=>{const a=el('div',{class:'alvo','data-k':k,'aria-label':'Lugar '+(k+1)},el('div',{class:'fantasma',html:pedaco(k)}));tab.append(a);return a});
  const soltar=async(it,a)=>{if(a.classList.contains('cheio'))return;
    if(it.dataset.k===a.dataset.k){it.dataset.preso=1;a.classList.add('cheio');a.append(el('div',{class:'pc',html:pedaco(+a.dataset.k)}));it.style.visibility='hidden';feitos++;api.acerto();api.pontos(feitos,total);
      if(feitos===total){await espera(300);tab.style.gap='0';api.dizer(cfg.final||'Você montou!',true);await espera(1500);api.fim(Math.max(0,erros-2))}}
    else{erros++;api.erro();api.dizer('Essa peça vai em outro lugar. Olhe o desenho clarinho!')}};
  embaralhar(vb.map((_,k)=>k)).forEach(k=>{const p=el('div',{class:'peca','data-k':k,role:'button',tabindex:'0','aria-label':'Peça','html':pedaco(k)});arrastar(p,()=>alvos,soltar);pecas.append(p)});
  alvos.forEach(a=>alvoDeToque(a,soltar));
  palco.append(el('div',{class:'quebra',style:alto?'--ar:2/3':null},tab,pecas));
  api.dizer(cfg.fala||'Monte o quebra-cabeça! Leve cada peça para o seu lugar.');
};

/* O que é, o que é? Adivinhas */
J.adivinha=async(palco,cfg,api)=>{
  const lista=cfg.sorteio?embaralhar(cfg.lista).slice(0,cfg.sorteio):cfg.lista;let r=0,erros=0;
  async function rodada(){
    palco.innerHTML='';const q=lista[r];
    const cab=el('div',{class:'adiv'},fig('caixa'),el('p',{class:'kid'},q.texto));
    const g=el('div',{class:'grade',style:`grid-template-columns:repeat(${q.opcoes.length},clamp(96px,22vw,190px))`});
    embaralhar(q.opcoes).forEach(([n,rot])=>{const c=el('button',{class:'carta com-nome nova',type:'button','aria-label':rot},fig(n),el('span',{class:'nome'},rot));
      c.onclick=async()=>{if(g.dataset.trava)return;if(n===q.certa){g.dataset.trava=1;c.classList.add('certo');cab.querySelector('.fig').innerHTML=htmlDe(n);api.acerto();await api.dizer(q.acerto,true);r++;api.pontos(r,lista.length);if(r<lista.length)rodada();else api.fim(erros)}
        else{erros++;c.classList.remove('errado');void c.offsetWidth;c.classList.add('errado');api.erro();api.dizer(q.pista||'Hum, pense de novo. Escute outra vez!')}};g.append(c)});
    palco.append(cab,g);
    await api.dizer((r===0&&cfg.fala?cfg.fala+' ':'')+'O que é, o que é? '+q.texto);
    api.repetir(()=>api.dizer('O que é, o que é? '+q.texto));
  }
  rodada();
};

/* Sequência: o que vem primeiro, depois e por último */
J.sequencia=async(palco,cfg,api)=>{
  const passos=cfg.passos;let prox=0,erros=0;
  const linha=el('div',{class:'seq-alvos',style:`--n:${passos.length}`});
  const alvos=passos.map((_,i)=>{const a=el('div',{class:'alvo','data-i':i},el('b',{},String(i+1)));linha.append(a);return a});
  const cartas=el('div',{class:'seq-cartas'});
  const escolher=async(c)=>{const i=+c.dataset.i;
    if(i===prox){c.dataset.preso=1;c.style.visibility='hidden';alvos[i].classList.add('cheio');alvos[i].append(fig(passos[i][0]));prox++;api.acerto();api.pontos(prox,passos.length);await api.dizer(passos[i][1],true);
      if(prox===passos.length){await espera(300);api.fim(erros)}else api.dizer(prox===passos.length-1?'E por último?':'E depois?')}
    else{erros++;c.classList.remove('errado');void c.offsetWidth;c.classList.add('errado');api.erro();api.dizer(prox===0?'Hum, isso vem depois. O que vem primeiro?':'Ainda não. O que vem agora?')}};
  embaralhar(passos.map((p,i)=>[p,i])).forEach(([p,i])=>{const c=el('button',{class:'carta com-nome nova',type:'button','data-i':i,'aria-label':p[2]},fig(p[0]),el('span',{class:'nome'},p[2]));c.onclick=()=>escolher(c);cartas.append(c)});
  palco.append(linha,cartas);
  api.dizer(cfg.fala||'Toque nas figuras na ordem certa. O que vem primeiro?');
};

/* Separar em dois cestos */
J.separar=async(palco,cfg,api)=>{
  const fila=embaralhar(cfg.itens);let k=0,erros=0;
  const [A,B]=cfg.grupos;
  const mk=(g,cls)=>{const c=el('button',{class:'cesto '+cls,type:'button','data-g':g.id,'aria-label':g.nome},fig(g.ico,'ico'),el('h3',{},g.nome),el('div',{class:'dentro'}));return c};
  const ca=mk(A,A.id),cb=mk(B,B.id);const vez=el('div',{class:'vez'});
  palco.append(el('div',{class:'cestos'},ca,vez,cb));
  function mostrar(){vez.innerHTML='';if(k>=fila.length)return;const [n,g,rot,fala]=fila[k];const c=el('div',{class:'carta com-nome nova','data-n':n,'data-g':g},fig(n),el('span',{class:'nome'},rot));arrastar(c,()=>[ca,cb],soltar);vez.append(c);api.dizer(fala||('E '+rot+'? Doce ou salgado?'))}
  async function soltar(it,cesto){const item=fila[k];if(!item)return;
    if(cesto.dataset.g===item[1]){it.dataset.preso=1;cesto.querySelector('.dentro').append(fig(item[0]));api.acerto();k++;api.pontos(k,fila.length);vez.innerHTML='';await api.dizer(sortear(['Isso!','Muito bem!','Acertou!'])+' '+item[2]+' é '+(item[1]===A.id?A.nome:B.nome)+'.',true);if(k<fila.length)mostrar();else api.fim(erros)}
    else{erros++;api.erro();cesto.animate([{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'none'}],{duration:350});api.dizer('Hum, pense de novo. '+item[2]+' é doce ou salgado?')}}
  [ca,cb].forEach(c=>c.addEventListener('click',()=>{const it=vez.querySelector('.carta');if(it)soltar(it,c)}));
  mostrar();
};

/* Mexer o corpo: a Lumi pede um movimento e a criança faz */
J.mexer=async(palco,cfg,api)=>{
  let i=0;const lista=cfg.passos;
  async function passo(){
    palco.innerHTML='';const [n,tit,como]=lista[i];
    const R=40,C=2*Math.PI*R;
    const rel=el('div',{html:`<svg class="relogio" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="${R}" fill="#FFF7D6" stroke="#E6DDF6" stroke-width="10"/><circle class="v" cx="50" cy="50" r="${R}" fill="none" stroke="${getComputedStyle(document.body).getPropertyValue('--cor')||'#8752C8'}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" transform="rotate(-90 50 50)"/></svg>`});
    const fiz=el('button',{class:'btn go',type:'button',disabled:true},'Consegui! ✔');
    palco.append(el('div',{class:'mexer'},fig(n),el('div',{},el('h3',{},tit),el('p',{class:'como'},como),rel,fiz)));
    api.pontos(i,lista.length);
    await api.dizer(tit+'! '+como);
    const v=rel.querySelector('.v');const dur=cfg.tempo||5000;const t0=performance.now();
    (function anim(){const p=Math.min(1,(performance.now()-t0)/dur);v.style.strokeDashoffset=C*(1-p);if(p<1&&document.body.contains(v))requestAnimationFrame(anim);else{fiz.disabled=false;plim([660,880])}})();
    fiz.onclick=async()=>{api.acerto();i++;api.pontos(i,lista.length);if(i<lista.length){await api.dizer(sortear(['Muito bem!','Que legal!','Isso aí!']),true);passo()}else api.fim(0)};
  }
  api.repetir(()=>{const [n,tit,como]=lista[i]||[];if(tit)api.dizer(tit+'! '+como)});
  if(cfg.fala)await api.dizer(cfg.fala);
  passo();
};

/* Tocar livre: experimentar os instrumentos */
J.tocar=async(palco,cfg,api)=>{
  const usados=new Set();
  const g=el('div',{class:'grade',style:`grid-template-columns:repeat(${cfg.itens.length>6?4:3},clamp(90px,20vw,170px))`});
  const bt=el('button',{class:'btn go',type:'button',disabled:true,style:'margin-top:20px'},'Terminei a música!');
  cfg.itens.forEach(([n,rot])=>{const c=el('button',{class:'carta com-nome',type:'button','aria-label':rot},fig(n),el('span',{class:'nome'},rot));
    c.onclick=()=>{tocar(n,Math.random()<.5);c.classList.add('tocando');setTimeout(()=>c.classList.remove('tocando'),200);
      if(!usados.has(n)){usados.add(n);api.pontos(Math.min(usados.size,cfg.minimo||5),cfg.minimo||5);if(usados.size<=3)api.dizer(rot+'!',false);if(usados.size>=(cfg.minimo||5)&&bt.disabled){bt.disabled=false;api.dizer('Que banda animada! Toque mais um pouco ou aperte Terminei.')}}};
    g.append(c)});
  bt.onclick=()=>{api.acerto();api.fim(0,'Que música linda!')};
  palco.append(g,el('div',{style:'text-align:center'},bt));
  api.dizer(cfg.fala||'Toque nos instrumentos e faça a sua música!');
};

window.BAU={el,fig,htmlDe,imgDe,espera,embaralhar,sortear,guarda,nomeCrianca,progresso,estrelasDe,salvarEstrelas,totalEstrelas,falar,calar,tocar,plim,somAcerto,somErro,alternarSom,somLigado:()=>window.__bauSom,nivel:()=>(window.Mundo&&window.Mundo.pre2&&window.Mundo.pre2())?1:(window.Mundo?0:guarda.get('nivel',0)),calmo,confete,ESTRELA,JOGOS:J,ctx};
})();
