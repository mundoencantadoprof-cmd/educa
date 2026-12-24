/* O Reino dos Números: as brincadeiras.
   Cada tipo (K.contar, K.mostrar...) monta uma rodada no palco. Os parâmetros vêm
   da trilha (p) e a rodada (i) começa em 0. */
(function(){
'use strict';
const {K,api,el,$,$$,E,shuffle,pick,sample,rint,range,wait,speak,sfx,note,COLS,HEX,DK,numW,ORD,nm,gen,qn,N,fmt,quantos,oa,stage,shapeSVG,rend,CORES,FORMAS,figSrc,reduced,confetti,sparkle}=RN;

/* ---------- ajudantes ---------- */
const per=(v,i,d)=>{if(v==null)return d;if(!Array.isArray(v))return v;const x=v[Math.min(i,v.length-1)];return Array.isArray(x)?rint(x[0],x[1]):x};
let lastItem='';
function item(p,i){const l=p.itens||['🍎'];let e=l.length>1?pick(l.filter(x=>x!==lastItem)):l[0];if(p.ordemItens)e=l[i%l.length];lastItem=e;return e}
function opts(n,k,min=1,max=10){k=k||(RN.nivel()===2?4:3);const s=new Set([n]);let d=1,guard=0;while(s.size<k&&guard++<50){[n-d,n+d].forEach(v=>{if(s.size<k&&v>=min&&v<=max&&Math.random()<.8)s.add(v)});d++}for(let v=min;s.size<k&&v<=max;v++)s.add(v);return shuffle([...s])}
let tcI=0;
function numTile(v,cls='',tag='button'){const t=el(tag,{class:'tile '+cls,type:tag==='button'?'button':null,'aria-label':'número '+v},String(v));t.style.setProperty('--tc',`var(--${COLS[(v+tcI)%6]})`);t.style.setProperty('--rot',(Math.random()*6-3).toFixed(1)+'deg');return t}
function numRow(list,ok,onOk,onNo){const row=el('div',{class:'tgrid'});tcI=rint(0,5);let good=null;
  list.forEach(v=>{const t=numTile(v);if(v===ok)good=t;t.onclick=()=>{sfx.tap();if(v===ok){t.classList.add('ok');onOk(t)}else{onNo?onNo(t,v):api.miss(t,'Ainda não. Conte de novo com o dedinho.')}};row.append(t)});
  api.cur.hint=()=>good;return row}
const S=()=>stage();
const scatter=(n,e,cls='obj',tag='button')=>range(1,n).map(()=>{const b=rend(e,null,tag);b.className=cls;b.style.setProperty('--rot',(Math.random()*16-8).toFixed(0)+'deg');b.style.transform=`rotate(var(--rot))`;return b});
/* contar tocando: cada toque põe um número no objeto e fala a contagem */
function contavel(nodes,e,onCount){let k=0;nodes.forEach(b=>{b.onclick=()=>{if(b.dataset.c)return;k++;b.dataset.c=k;b.append(el('span',{class:'cnt'},String(k)));b.classList.add('pop');sfx.conta(k);speak(numW(k,gen(e)));onCount&&onCount(k)}});return ()=>k}
const plural=(n,e)=>fmt(qn(n,e),false);

/* 1. Contar: quantos tem? */
K.contar=(i,p)=>{const n=per(p.n,i,3),e=item(p,i),max=p.max||10;
  api.prompt(`${quantos(e)} ${nm(e)[1]} tem aqui? Toque em cada ${nm(e)[0]} para contar. Depois, escolha o número.`);
  const mesa=el('div',{class:'mesa'}),objs=scatter(n,e);mesa.append(...objs);contavel(objs,e);
  S().append(mesa,numRow(opts(n,0,1,max),n,t=>api.win(`São ${qn(n,e)}!`,t),(t,v)=>api.miss(t,`Não são ${v}. Toque em cada ${nm(e)[0]} e conte junto comigo.`)))};

/* 2. Mostrar: qual grupo tem o número pedido? */
K.mostrar=(i,p)=>{const n=per(p.n,i,3),e=item(p,i),max=p.max||10;
  const gp=p.grupo||['cesto','m'];api.prompt(`Qual ${gp[0]} tem ${qn(n,e)}? Toque ${gp[1]==='f'?'na':'no'} ${gp[0]} ${gp[1]==='f'?'certa':'certo'}.`);
  const ns=opts(n,0,1,max),row=el('div',{class:'row'});let good;
  ns.forEach(v=>{const g=el('button',{class:'grp',type:'button','aria-label':`grupo com ${v}`});range(1,v).forEach(()=>g.append(E(e)));if(v===n)good=g;
    g.onclick=()=>{sfx.tap();if(v===n){g.classList.add('ok');api.win(`Isso! Aqui tem ${qn(n,e)}.`,g)}else api.miss(g,`${gp[1]==='f'?'Essa':'Esse'} ${gp[0]} tem ${qn(v,e)}. Procure o que tem ${N(n,gen(e))}.`)};row.append(g)});
  api.cur.hint=()=>good;
  S().append(el('div',{class:'alvo'},numTile(n,'xl','div')),row)};

/* 3. Encher: coloque a quantidade pedida (no cesto ou no bolo) */
function encher(n,e,o={}){const st=S();const bolo=o.bolo;
  const cesto=el('div',{class:bolo?'bolo':'cesto vazio','data-vazio':o.vazio||'toque nas figuras'});
  const dentro=bolo?el('div',{class:'topo'}):cesto;if(bolo)cesto.append(dentro,el('div',{class:'corpo'}));
  const pilha=el('div',{class:'pilha'});const tot=Math.max(n+3,o.pilha||10);
  const count=()=>$$('.obj',dentro).length;
  const mk=()=>{const b=rend(e,null,'button');b.onclick=()=>{if(b.parentNode===pilha){dentro.append(b);if(!bolo)cesto.classList.remove('vazio');const k=count();sfx.conta(k);speak(numW(k,gen(e)));b.classList.add('pop')}else{pilha.append(b);sfx.tap();if(!count()&&!bolo)cesto.classList.add('vazio')}};return b};
  range(1,tot).forEach(()=>pilha.append(mk()));
  const pronto=el('button',{class:'btn go pronto',type:'button'},'Pronto!');
  pronto.onclick=()=>{const k=count();if(k===n){api.win(o.ok||`Você colocou ${qn(n,e)}!`,cesto)}else if(k>n)api.miss(pronto,`Tem ${qn(k,e)}. É para ficar com ${N(n,gen(e))}. Tire ${k-n===1?(gen(e)==='f'?'uma':'um'):'algumas'}.`);else api.miss(pronto,`Tem ${qn(k,e)}. Faltam ${N(n-k,gen(e))}. Coloque mais.`)};
  api.cur.hint=()=>pronto;
  st.append(el('div',{class:'alvo'},numTile(n,'','div'),E(e,'obj')),cesto,pilha,pronto)}
K.encher=(i,p)=>{const n=per(p.n,i,3),e=item(p,i);api.prompt(`Coloque ${qn(n,e)} ${p.onde||'no cesto'}. Toque nas figuras de baixo. Depois, toque em Pronto.`);encher(n,e,{pilha:p.pilha})};

/* 4. Ouvir: quantas batidas do tambor? */
K.ouvir=(i,p)=>{const n=per(p.n,i,3),max=p.max||5;
  const som=p.som||'tambor',SOM={tambor:['🥁','Escute o tambor do Nino. Quantas batidas ele deu?','batida','batidas',()=>sfx.tum()],apito:['🚂','Escute o apito do trem. Quantas vezes ele apitou?','apitada','apitadas',()=>{note(988,.32,.16,0,'square');note(1175,.32,.08,0,'triangle')}],estouro:['🎈','Escute os balões estourando. Quantos estouraram?','estouro','estouros',()=>sfx.estouro()]}[som];
  api.prompt(SOM[1]+' Toque na figura para ouvir de novo.');
  const tb=el('button',{class:'obj',type:'button',style:'font-size:120px','aria-label':'ouvir de novo'},E(SOM[0]));
  const row=numRow(opts(n,0,1,max),n,t=>api.win(`Foram ${N(n,som==='estouro'?'m':'f')} ${n===1?SOM[2]:SOM[3]}! Bata ${N(n,'f')} ${n===1?'palma':'palmas'} também.`,t),t=>api.miss(t,'Escute de novo e levante um dedinho a cada som.'));row.style.visibility='hidden';
  let tocando=false;
  const tocar=async()=>{if(tocando)return;tocando=true;await wait(900);for(let k=0;k<n;k++){if(!api.alive())return;SOM[4]();tb.animate([{transform:'scale(1)'},{transform:'scale(1.18) rotate(-6deg)'},{transform:'scale(1)'}],{duration:300});await wait(650)}tocando=false;row.style.visibility=''};
  tb.onclick=()=>tocar();S().append(tb,row);tocar()};

/* 5. Dedos: quantos dedinhos? */
function maoSVG(n,flip){const up=[n>=1,n>=2,n>=3,n>=4];const th=n>=5;const sk='#FFD9B8',st='#D99B70';
  const xs=[38,54,70,86],len=[46,52,48,40];
  let f=xs.map((x,k)=>up[k]?`<rect x="${x-7}" y="${78-len[k]}" width="14" height="${len[k]+20}" rx="7" fill="${sk}" stroke="${st}" stroke-width="3"/><path d="M${x-4} ${82-len[k]}h8" stroke="#F4B9C9" stroke-width="3" stroke-linecap="round"/>`:`<rect x="${x-7}" y="66" width="14" height="26" rx="7" fill="${sk}" stroke="${st}" stroke-width="3"/>`).join('');
  const t=th?`<rect x="0" y="0" width="14" height="44" rx="7" fill="${sk}" stroke="${st}" stroke-width="3" transform="translate(24 80) rotate(-48)"/>`:`<rect x="0" y="0" width="14" height="28" rx="7" fill="${sk}" stroke="${st}" stroke-width="3" transform="translate(30 92) rotate(-70)"/>`;
  const dob=xs.map((x,k)=>up[k]?'':`<path d="M${x-7} 92q0-12 7-12t7 12" fill="${sk}" stroke="${st}" stroke-width="3"/><path d="M${x-3} 86h6" stroke="#F4B9C9" stroke-width="2.5" stroke-linecap="round"/>`).join('');
  return `<svg viewBox="0 0 120 150" ${flip?'style="transform:scaleX(-1)"':''} aria-hidden="true">${t}${f}<path d="M28 82h68v34q0 26-34 26q-34 0-34-26z" fill="${sk}" stroke="${st}" stroke-width="3"/><path d="M34 84h56" stroke="${sk}" stroke-width="6"/>${dob}<rect x="38" y="138" width="48" height="12" rx="4" fill="#F28AB2"/></svg>`}
K.dedos=(i,p)=>{const n=per(p.n,i,3),max=p.max||10;
  api.prompt('Quantos dedinhos o Nino levantou? Conte e toque no número. Depois, mostre com a sua mão!');
  const m=el('div',{class:'maos'});if(n>5){m.append(el('div',{class:'mao',html:maoSVG(5,true)}),el('div',{class:'mao',html:maoSVG(n-5)}))}else m.append(el('div',{class:'mao',html:maoSVG(n)}));
  S().append(m,numRow(opts(n,0,1,max),n,t=>api.win(`São ${N(n)} ${n===1?'dedinho':'dedinhos'}! Mostre ${N(n)} dedinhos para alguém.`,t),t=>api.miss(t,'Conte os dedos levantados, um de cada vez.')))};

/* 6. Dado: jogue o dado e diga o número */
const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
function dado(n,tag='div',cls=''){const d=el(tag,{class:'dado '+cls,type:tag==='button'?'button':null,'aria-label':'dado com '+n});range(0,8).forEach(k=>d.append(el('i',{class:PIPS[n].includes(k)?'on':''})));return d}
function setDado(d,n){$$('i',d).forEach((p,k)=>p.className=PIPS[n].includes(k)?'on':'')}
K.dado=(i,p)=>{const max=p.max||6,n=rint(1,max);
  api.prompt('Toque no dado para jogar!');
  const d=dado(1,'button');const row=numRow(opts(n,0,1,max),n,t=>api.win(`Saiu ${N(n)}! O dado tem ${N(n,'f')} ${n===1?'bolinha':'bolinhas'}.`,t),t=>api.miss(t,'Conte as bolinhas do dado.'));row.style.visibility='hidden';
  let jogou=false;d.onclick=async()=>{if(jogou)return;jogou=true;sfx.whoosh();d.classList.add('rola');for(let k=0;k<6;k++){setDado(d,rint(1,6));await wait(90)}setDado(d,n);d.classList.remove('rola');sfx.pop();row.style.visibility='';api.prompt('Quantas bolinhas saíram no dado? Toque no número.')};
  api.cur.hint=()=>jogou?$$('.tile',row).find(t=>t.textContent==String(n)):d;
  S().append(d,row)};

/* 7. Traçar o número com o dedo */
K.tracar=(i,p)=>{const nums=p.nums||[1,2,3],d=String(nums[i%nums.length]);
  api.prompt(`Este é o número ${N(+d)}. Passe o dedo por cima dele e pinte todo o número.`);
  const W=600,cv=el('canvas',{class:'paint',width:W,height:W,'aria-label':'Área para traçar o número '+d}),cx=cv.getContext('2d');
  const guia=document.createElement('canvas');guia.width=guia.height=W;const gx=guia.getContext('2d');
  const tinta=document.createElement('canvas');tinta.width=tinta.height=W;const tx=tinta.getContext('2d');
  let cor='#EE4F7B',down=false,last=null,mask=null,tot=0,ganhou=false;
  const font=`900 ${d.length>1?380:520}px Nunito, Arial Rounded MT Bold, Arial, sans-serif`;
  function guiaDraw(){gx.clearRect(0,0,W,W);gx.font=font;gx.textAlign='center';gx.textBaseline='middle';gx.fillStyle='#000';gx.fillText(d,W/2,W/2+30);
    const px=gx.getImageData(0,0,W,W).data;mask=new Uint8Array(W*W);tot=0;for(let k=0;k<W*W;k++)if(px[k*4+3]>128){mask[k]=1;tot++}draw()}
  function draw(){cx.clearRect(0,0,W,W);cx.font=font;cx.textAlign='center';cx.textBaseline='middle';cx.fillStyle='#EEF1F8';cx.fillText(d,W/2,W/2+30);cx.lineWidth=10;cx.setLineDash([4,22]);cx.lineCap='round';cx.strokeStyle='#B5BFD8';cx.strokeText(d,W/2,W/2+30);cx.setLineDash([]);cx.drawImage(tinta,0,0)}
  const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*W/r.height]};
  function line(a,b){tx.strokeStyle=cor;tx.lineWidth=58;tx.lineCap='round';tx.beginPath();tx.moveTo(a[0],a[1]);tx.lineTo(b[0],b[1]);tx.stroke();draw()}
  function check(){if(ganhou||!mask)return;const px=tx.getImageData(0,0,W,W).data;let c=0;for(let k=0;k<W*W;k+=2)if(mask[k]&&px[k*4+3]>100)c++;const f=c*2/tot;if(f>.72){ganhou=true;sfx.fim();api.win(`Que lindo número ${N(+d)}! Agora desenhe o ${N(+d)} no ar com o dedo.`,cv)}}
  cv.addEventListener('pointerdown',e=>{down=true;last=pos(e);cv.setPointerCapture(e.pointerId);line(last,[last[0]+.1,last[1]]);note(400+Math.random()*300,.08,.05)});
  cv.addEventListener('pointermove',e=>{if(!down)return;const p2=pos(e);line(last,p2);last=p2});
  const up=()=>{if(!down)return;down=false;check()};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  const cores=el('div',{class:'cores'});['#EE4F7B','#F7A823','#3FA535','#2490D6','#8752C8'].forEach((c,k)=>{const b=el('button',{class:'cor'+(k?'':' on'),type:'button',style:`background:${c}`,'aria-label':'cor'});b.onclick=()=>{cor=c;$$('.cor',cores).forEach(x=>x.classList.toggle('on',x===b));sfx.tap()};cores.append(b)});
  const apaga=el('button',{class:'btn soft sm',type:'button',onclick:()=>{tx.clearRect(0,0,W,W);draw()}},'Apagar');
  api.cur.hint=()=>cv;
  S().append(cv,el('div',{class:'row'},cores,apaga));
  (document.fonts&&document.fonts.load?document.fonts.load(font):Promise.resolve()).then(guiaDraw,guiaDraw)};

/* 8. Memória: número com quantidade, ou pares iguais */
K.memoria=(i,p)=>{const np=per(p.pares,i,3),st=S();let cards=[];
  if(p.tipo==='igual'){const its=sample(p.itens,np);its.forEach((e,k)=>{cards.push({id:k,face:()=>E(e)},{id:k,face:()=>E(e)})});api.prompt('Encontre os pares iguais! Vire duas cartas de cada vez.')}
  else{const ns=sample(range(1,p.max||5),np),e=item(p,i);ns.forEach(v=>{cards.push({id:v,num:true,face:()=>String(v)},{id:v,face:()=>{const f=el('span',{style:'display:contents'});range(1,v).forEach(()=>f.append(E(e)));return f},mini:true})});api.prompt('Jogo da memória: encontre o número e a quantidade que combinam. Vire duas cartas.')}
  cards=shuffle(cards);const g=el('div',{class:'memo',style:`--mc:${cards.length<=4?cards.length:cards.length<=6?3:4}`});let open=[],pares=0,busy=false;
  cards.forEach(c=>{const b=el('button',{class:'carta',type:'button','aria-label':'carta'}),fr=el('span',{class:'fr'+(c.mini?' mini':'')}),vs=el('span',{class:'vs2'},E('⭐'));fr.append(c.face());b.append(el('span',{class:'in'},vs,fr));c.b=b;
    b.onclick=async()=>{if(busy||b.classList.contains('vira')||b.classList.contains('par'))return;b.classList.add('vira');sfx.flip();open.push(c);
      if(c.num)speak(numW(c.id));
      if(open.length===2){busy=true;const[a,z]=open;await wait(700);if(!api.alive())return;
        if(a.id===z.id){a.b.classList.add('par');z.b.classList.add('par');sfx.pop();pares++;if(p.tipo!=='igual')speak(numW(a.id)+'!');if(pares===np){api.win(p.tipo==='igual'?'Você achou todos os pares!':'Você combinou todos os números com as quantidades!',g)}}
        else{a.b.classList.remove('vira');z.b.classList.remove('vira');sfx.no()}open=[];busy=false}};g.append(b)});
  api.cur.hint=()=>{const f=cards.find(c=>!c.b.classList.contains('par')&&!c.b.classList.contains('vira'));if(!f)return null;const o=cards.find(c=>c!==f&&c.id===f.id);[f,o].forEach(c=>{c.b.classList.add('vira');setTimeout(()=>{if(!c.b.classList.contains('par'))c.b.classList.remove('vira')},900)});return null};
  st.append(g)};

/* 9. Ordem: toque do 1 até o último (ou do último até o 1, no foguete) */
K.ordem=(i,p)=>{const n=per(p.n,i,5),desc=p.desc,e=p.item||'🎈',st=S();
  api.prompt(desc?`Contagem do foguete! Toque nos números do ${N(n)} até o ${N(1)}.`:`Toque nos balões em ordem: ${N(1)}, ${N(2)}, ${N(3)}... até o ${N(n)}.`);
  const campo=el('div',{class:'campo'});const pos=[];
  const free=(x,y)=>pos.every(([a,b])=>Math.hypot(a-x,(b-y)*.6)>15);
  let alvo=desc?n:1;const bs={};
  shuffle(range(1,n)).forEach(v=>{let x,y,g=0;do{x=rint(10,90);y=rint(14,82)}while(!free(x,y)&&g++<200);pos.push([x,y]);
    const b=el('button',{class:'obj',type:'button',style:`left:${x}%;top:${y}%;font-size:clamp(56px,10vw,84px)`,'aria-label':'número '+v},E(e),el('span',{class:'cnt',style:`background:var(--${COLS[v%6]});top:auto;bottom:-4px;right:auto;left:50%;translate:-50% 0;font-size:22px;min-width:38px;height:38px;line-height:38px;border-radius:19px`},String(v)));bs[v]=b;
    b.onclick=async()=>{if(v===alvo){speak(numW(v));sfx.conta(desc?n-v+1:v);b.disabled=true;
        if(e==='🎈'){sfx.estouro();b.animate([{transform:'translate(-50%,-50%) scale(1)'},{transform:'translate(-50%,-160%) scale(1.3)',opacity:0}],{duration:600,fill:'forwards'})}else b.classList.add('fade');
        alvo+=desc?-1:1;
        if(desc?alvo<1:alvo>n){if(desc){const fg=el('div',{class:'obj',style:'left:50%;top:70%;font-size:110px'},E('🚀'));campo.append(fg);await wait(300);speak('Já! Lá vai o foguete!',true);sfx.decola();fg.animate([{transform:'translate(-50%,-50%)'},{transform:'translate(-50%,-260%) rotate(-8deg)'}],{duration:1600,fill:'forwards'});await wait(1200)}if(api.alive())api.win(desc?'O foguete decolou!':`Você contou até ${N(n)}!`,campo)}}
      else api.miss(b,`Agora é o ${N(alvo)}. Procure o ${N(alvo)}!`)};campo.append(b)});
  api.cur.hint=()=>bs[alvo];st.append(campo)};

/* 10. Ligar os pontos: forma uma figura */
const FIGS={
  pipa:{nome:'uma pipa',cor:'#EE4F7B',pts:[[50,6],[84,40],[50,94],[16,40]]},
  casa:{nome:'uma casinha',cor:'#F7A823',pts:[[20,90],[80,90],[80,46],[50,14],[20,46]]},
  estrela:{nome:'uma estrela',cor:'#FFC83D',pts:[[50,6],[61,38],[95,38],[68,58],[78,92],[50,72],[22,92],[32,58],[5,38],[39,38]]},
  peixe:{nome:'um peixe',cor:'#2490D6',pts:[[10,50],[30,26],[60,22],[80,44],[95,26],[95,74],[80,56],[60,78],[30,74]]},
  barco:{nome:'um barquinho',cor:'#16A3B0',pts:[[8,62],[92,62],[76,88],[24,88],[8,62],[50,62],[50,10],[82,52],[50,52]]}
};
K.pontos=(i,p)=>{const f=FIGS[(p.figs||['pipa','casa','estrela'])[i]],st=S(),n=f.pts.length;
  api.prompt(`Ligue os pontos em ordem, do ${N(1)} até o ${N(n)}, e descubra o desenho!`);
  const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','-6 -6 112 112');svg.style.cssText='width:min(86vw,420px);height:auto;background:#fff;border-radius:24px;border:5px solid var(--line);touch-action:manipulation';
  const lines=document.createElementNS(NS,'g');svg.append(lines);let k=0;const dots=[];
  f.pts.forEach(([x,y],j)=>{const g=document.createElementNS(NS,'g');g.style.cursor='pointer';g.innerHTML=`<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="#1B2A5E" stroke-width="2.4"/><circle cx="${x}" cy="${y}" r="3" fill="#1B2A5E"/><text x="${x+(x<50?-9:9)}" y="${y+(y<50?-8:12)}" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="9" fill="#1B2A5E">${j+1}</text>`;
    g.addEventListener('click',()=>{if(j!==k){api.miss(null,`Agora é o ponto ${N(k+1)}.`);return}sfx.conta(j);speak(numW(j+1));g.querySelector('circle').setAttribute('fill','#FFD25A');
      if(j>0){const l=document.createElementNS(NS,'line'),a=f.pts[j-1];l.setAttribute('x1',a[0]);l.setAttribute('y1',a[1]);l.setAttribute('x2',x);l.setAttribute('y2',y);l.setAttribute('stroke',f.cor);l.setAttribute('stroke-width','4');l.setAttribute('stroke-linecap','round');lines.append(l)}
      k++;if(k===n){const pg=document.createElementNS(NS,'polygon');pg.setAttribute('points',f.pts.map(q=>q.join(',')).join(' '));pg.setAttribute('fill',f.cor);pg.setAttribute('opacity','0');pg.setAttribute('stroke',DK(f.cor,-.3));pg.setAttribute('stroke-width','3');pg.setAttribute('stroke-linejoin','round');lines.prepend(pg);pg.animate([{opacity:0},{opacity:.9}],{duration:700,fill:'forwards'});api.win(`Apareceu ${f.nome}!`,svg)}});
    svg.append(g);dots.push(g)});
  api.cur.hint=()=>dots[k]&&dots[k].querySelector('circle');st.append(svg)};

/* 11. Juntar e tirar: chegou mais um / um foi embora */
K.somar=(i,p)=>{const menos=p.op==='-',n=per(p.n,i,3),e=item(p,i),k=p.k||1,res=menos?n-k:n+k,st=S();
  const mesa=el('div',{class:'mesa'}),objs=scatter(n,e,'obj','div');mesa.append(...objs);
  const row=numRow(opts(res,0,0,10),res,t=>api.win(`Isso! ${tc1(fmt(qn(n,e),false))} ${menos?'menos':'mais'} ${N(k,gen(e))} ${menos?'ficam':'são'} ${qn(res,e)}.`,t),t=>api.miss(t,'Conte de novo quantos tem agora.'));row.style.visibility='hidden';
  const rever=el('button',{class:'btn soft sm',type:'button'},E('🔄'),' Ver de novo');rever.style.visibility='hidden';
  const cena=async()=>{rever.style.visibility='hidden';row.style.visibility='hidden';
    api.prompt(`Tinha ${qn(n,e)}. ${menos?`${k===1?(gen(e)==='f'?'Uma':'Um'):N(k,gen(e))} vai embora...`:`Vai chegar mais ${N(k,gen(e))}...`}`);
    await wait(2600);if(!api.alive())return;
    if(menos){for(let j=0;j<k;j++){const o=$$('.obj:not(.foi)',mesa).pop();o.classList.add('foi');sfx.whoosh();o.animate([{transform:'translate(0,0)'},{transform:'translate(240px,-160px) scale(.6)',opacity:0}],{duration:900,fill:'forwards'});await wait(500)}}
    else{for(let j=0;j<k;j++){const o=rend(e,null,'div');o.className='obj novo';mesa.append(o);sfx.boing();o.animate([{transform:'translate(-260px,-120px) scale(.5)',opacity:0},{transform:'translate(0,0) scale(1)',opacity:1}],{duration:900,easing:'cubic-bezier(.3,1.4,.6,1)'});await wait(500)}}
    await wait(700);if(!api.alive())return;api.prompt(`${quantos(e)} ${nm(e)[1]} tem agora? Toque no número.`);row.style.visibility='';rever.style.visibility=''};
  rever.onclick=()=>{$$('.novo',mesa).forEach(o=>o.remove());$$('.foi',mesa).forEach(o=>{o.classList.remove('foi');o.getAnimations().forEach(a=>a.cancel())});cena()};
  st.append(mesa,row,rever);cena()};
const tc1=s=>s.charAt(0).toUpperCase()+s.slice(1);

/* 12. Quadro de dez */
K.dezena=(i,p)=>{const modo=per(p.modos,i,'encher'),n=per(p.n,i,5),e=p.item||'⭐',st=S();
  const q=el('div',{class:'dez'});const cells=range(1,10).map(()=>el('button',{class:'cel',type:'button','aria-label':'casinha'}));q.append(...cells);
  if(modo==='ler'){cells.forEach((c,k)=>{c.disabled=true;if(k<n)c.append(E(e))});api.prompt(`${quantos(e)} ${nm(e)[1]} tem no quadro de dez? Dica: a fileira de cima tem ${N(5,gen(e))}.`);
    st.append(q,numRow(opts(n,0,1,10),n,t=>api.win(`São ${qn(n,e)}!${n>5?` ${N(5)} e mais ${N(n-5)}.`:''}`,t),t=>api.miss(t,'Conte as casinhas cheias. A fileira de cima tem cinco.')));return}
  api.prompt(`Coloque ${qn(n,e)} no quadro de dez. Toque nas casinhas.`);
  const cnt=()=>cells.filter(c=>c.firstChild).length;
  cells.forEach(c=>c.onclick=()=>{if(c.firstChild){c.innerHTML='';sfx.tap()}else{c.append(E(e));const k=cnt();sfx.conta(k);speak(numW(k,gen(e)))}});
  const pronto=el('button',{class:'btn go pronto',type:'button'},'Pronto!');
  pronto.onclick=()=>{const k=cnt();if(k===n)api.win(`Você colocou ${qn(n,e)}! Sobraram ${N(10-n,'f')} ${10-n===1?'casinha vazia':'casinhas vazias'}.`,q);else api.miss(pronto,k>n?`Tem ${N(k)}. Tire ${N(k-n)}.`:`Tem ${N(k)}. Faltam ${N(n-k)}.`)};
  api.cur.hint=()=>pronto;st.append(numTile(n,'','div'),q,pronto)};

/* 13. Gráfico: conte e pinte um quadrinho para cada figura */
K.grafico=(i,p)=>{const tipos=sample(p.tipos||['🍎','🍌','🍓'],3),st=S();let cs;do{cs=tipos.map(()=>rint(1,5))}while(new Set(cs).size<3);
  const pergunta=per(p.perg,i,'mais');
  api.prompt('Conte cada fruta e pinte, na coluna dela, um quadrinho para cada uma.');
  const mesa=el('div',{class:'mesa',style:'min-height:150px'});shuffle(tipos.flatMap((t,k)=>range(1,cs[k]).map(()=>t))).forEach(t=>mesa.append(rend(t,48,'div')));
  const graf=el('div',{class:'graf'}),val=[0,0,0];let fase=1;
  const cols=tipos.map((t,k)=>{const c=el('div',{class:'col'});const base=el('button',{class:'base',type:'button','aria-label':nm(t)[1]},E(t));c.append(base);const cells=range(1,6).map(j=>{const b=el('button',{class:'cel',type:'button'});b.onclick=()=>{if(fase!==1)return;val[k]=val[k]===j?j-1:j;cells.forEach((x,m)=>x.classList.toggle('on',m<val[k]));sfx.conta(val[k]);if(val[k])speak(numW(val[k],gen(t)));checa()};return b});c.style.setProperty('--tc',`var(--${COLS[k*2]})`);c.append(...cells);
    base.onclick=()=>{if(fase!==2){speak(nm(t)[1]);return}const alvo=pergunta==='mais'?Math.max(...cs):Math.min(...cs);if(cs[k]===alvo){base.classList.add('ok');api.win(`Isso! ${pergunta==='mais'?'Tem mais':'Tem menos'} ${nm(t)[1]}: ${N(cs[k],gen(t))}. Olhe como a coluna é ${pergunta==='mais'?'a mais alta':'a mais baixa'}.`,c)}else api.miss(base,'Olhe a altura das colunas pintadas.')};
    graf.append(c);return{c,base,cells}});
  function checa(){if(val.every((v,k)=>v===cs[k])){fase=2;sfx.fim();mesa.classList.add('fade');api.prompt(`Gráfico pronto! Agora toque na fruta que tem ${pergunta==='mais'?'mais':'menos'}.`)}}
  api.cur.hint=()=>{if(fase===2){const alvo=pergunta==='mais'?Math.max(...cs):Math.min(...cs);return cols[cs.indexOf(alvo)].base}const k=val.findIndex((v,m)=>v!==cs[m]);return k>=0?cols[k].cells[Math.max(0,cs[k]-1)]:null};
  st.append(mesa,graf)};

/* 14. Comparar: mais, menos ou o mesmo tanto */
K.comparar=(i,p)=>{const modo=per(p.modos,i,'mais'),e=item(p,i),st=S();
  let a,b;if(modo==='igual'){a=rint(2,7);b=Math.random()<.5?a:a+(Math.random()<.5?1:-1)}else{const dif=[3,2,1][Math.min(i,2)];a=rint(1,9-dif);b=a+dif;if(Math.random()<.5)[a,b]=[b,a]}
  const g1=el('button',{class:'grp big',type:'button'}),g2=el('button',{class:'grp big',type:'button'});
  [[g1,a],[g2,b]].forEach(([g,v])=>{range(1,v).forEach(()=>g.append(E(e)));g.setAttribute('aria-label',`grupo com ${v}`)});
  if(modo==='igual'){api.prompt(`Os dois pratos têm o mesmo tanto de ${nm(e)[1]}?`);g1.disabled=g2.disabled=true;
    const yn=el('div',{class:'row'},el('button',{class:'btn go',type:'button',onclick:ev=>r(true,ev.currentTarget)},E('👍'),' Sim, igual'),el('button',{class:'btn no',type:'button',onclick:ev=>r(false,ev.currentTarget)},E('👎'),' Não'));
    const r=(sim,node)=>{if(sim===(a===b))api.win(a===b?`Sim! Os dois têm ${qn(a,e)}.`:`Isso! Um tem ${N(a,gen(e))} e o outro tem ${N(b,gen(e))}.`,node);else api.miss(node,'Conte os dois pratos com calma.')};
    api.cur.hint=()=>[g1,g2];st.append(el('div',{class:'row'},g1,el('span',{class:'vs'},'?'),g2),yn);return}
  api.prompt(`Onde tem ${modo==='mais'?'mais':'menos'} ${nm(e)[1]}? Toque no prato.`);
  const certo=(modo==='mais')===(a>b)?g1:g2;
  [g1,g2].forEach(g=>g.onclick=()=>{sfx.tap();if(g===certo){g.classList.add('ok');api.win(`Isso! Aqui tem ${qn(Math.max(a,b)===(g===g1?a:b)?Math.max(a,b):Math.min(a,b),e)}, ${modo==='mais'?'mais':'menos'} que no outro prato.`,g)}else api.miss(g,`Esse prato tem ${modo==='mais'?'menos':'mais'}. Conte os dois!`)});
  api.cur.hint=()=>certo;st.append(el('div',{class:'row'},g1,el('span',{class:'vs'},'ou'),g2))};

/* 15. Número maior */
K.compNum=(i,p)=>{let a=rint(1,9),b;do{b=rint(1,10)}while(b===a);const modo=per(p.modos,i,'maior'),st=S(),e=item(p,i),comFig=i<2;
  api.prompt(`Qual número é ${modo==='maior'?'o maior':'o menor'}? ${comFig?'As figuras ajudam a contar.':''}`);
  const certo=modo==='maior'?Math.max(a,b):Math.min(a,b);const row=el('div',{class:'row'});
  [a,b].forEach(v=>{const c=el('button',{class:'grp big',type:'button','aria-label':'número '+v,style:'flex-direction:column;gap:8px'});const t=numTile(v,'','span');c.append(t);if(comFig){const f=el('span',{style:'display:flex;flex-wrap:wrap;justify-content:center;font-size:28px'});range(1,v).forEach(()=>f.append(E(e)));c.append(f)}
    c.onclick=()=>{if(v===certo){c.classList.add('ok');api.win(`${N(v)} é ${modo==='maior'?'maior':'menor'} que ${N(v===a?b:a)}!`,c)}else api.miss(c,'Pense: qual tem mais coisas?')};if(v===certo)api.cur.hint=()=>c;row.append(c)});
  st.append(row)};

/* 16. Tamanho: maior, menor, em ordem */
K.tamanho=(i,p)=>{const modo=per(p.modos,i,'maior'),e=item(p,i),st=S(),q=modo==='ordem'?per(p.qtd,i,3):3;
  const esc=shuffle(q===4?[.5,.72,.95,1.25]:[.55,.85,1.2]);const chao=el('div',{class:'chao'});const bs=esc.map(s=>{const b=el('button',{class:'alvoT',type:'button','aria-label':nm(e)[0]},E(e));b.style.fontSize=Math.round(110*s)+'px';b.dataset.s=s;chao.append(b);return b});
  if(modo==='ordem'){api.prompt(`Toque ${gen(e)==='f'?'nas':'nos'} ${nm(e)[1]} do menor para o maior.`);const ord=[...bs].sort((x,y)=>x.dataset.s-y.dataset.s);let k=0;
    bs.forEach(b=>b.onclick=()=>{if(b===ord[k]){k++;b.classList.add('ok');b.append(el('span',{class:'cnt',style:'position:static;display:inline-block;margin-left:-10px;vertical-align:top'},String(k)));b.disabled=true;sfx.conta(k);if(k===ord.length)api.win('Do menor para o maior. Muito bem!',chao)}else api.miss(b,k===0?'Procure o menor de todos.':'Agora o que é só um pouco maior.')});
    api.cur.hint=()=>ord[k];st.append(chao);return}
  const big=modo==='maior';api.prompt(`Toque no ${nm(e)[0]} ${big?'maior':'menor'}.`.replace('no '+nm(e)[0],(gen(e)==='f'?'na ':'no ')+nm(e)[0]));
  const alvo=[...bs].sort((x,y)=>big?y.dataset.s-x.dataset.s:x.dataset.s-y.dataset.s)[0];
  bs.forEach(b=>b.onclick=()=>{if(b===alvo){b.classList.add('ok');api.win(`Esse é ${gen(e)==='f'?'a':'o'} ${big?'maior':'menor'}!`,b)}else api.miss(b,`Compare os três. Qual é ${big?'o maior':'o menor'}?`)});
  api.cur.hint=()=>alvo;st.append(chao)};

/* 17. Torres de blocos: alta e baixa */
K.altura=(i,p)=>{const modo=per(p.modos,i,'alta'),q=i===2?4:3,st=S();let hs;do{hs=range(1,q).map(()=>rint(1,6))}while(new Set(hs).size<q);
  const alta=modo==='alta';api.prompt(`Toque na torre mais ${alta?'alta':'baixa'}.`);
  const chao=el('div',{class:'chao'});const alvo=hs.indexOf(alta?Math.max(...hs):Math.min(...hs));
  const ts=hs.map((h,k)=>{const b=el('button',{class:'alvoT',type:'button','aria-label':`torre com ${h} blocos`}),t=el('div',{class:'torre'});range(1,h).forEach(j=>t.append(el('span',{class:'bloco',style:`--tc:${HEX[COLS[(k*2+j)%6]]}`})));t.append(E(['🐻','🐰','🐥','🐸'][k],'obj'));b.append(t);
    b.onclick=()=>{if(k===alvo){b.classList.add('ok');api.win(`Essa é a mais ${alta?'alta':'baixa'}: tem ${N(h)} ${h===1?'bloco':'blocos'}!`,b)}else api.miss(b,'Compare a altura das torres.')};chao.append(b);return b});
  api.cur.hint=()=>ts[alvo];st.append(chao)};

/* 19. Balança: pesado e leve */
const PARES=[['🐘','🐭'],['🍉','🍓'],['📚','🪶'],['🎃','🍃'],['🪨','🎈'],['🐄','🐥'],['🥥','🍒']];
K.balanca=(i,p)=>{const modo=per(p.modos,i,'pesado'),st=S();const par=PARES[(i+rint(0,2))%PARES.length];let [pes,lev]=par;const esq=Math.random()<.5;const L=esq?pes:lev,R=esq?lev:pes;
  const pesado=modo==='pesado';api.prompt(`Qual é mais ${pesado?'pesado':'leve'}? Toque nele e veja a balança.`);
  const svgw=el('div',{class:'balanca'});
  svgw.innerHTML=`<svg viewBox="0 0 520 290" aria-hidden="true"><path d="M240 270h40l-10-150h-20z" fill="#8752C8"/><rect x="180" y="262" width="160" height="18" rx="8" fill="#5B3F99"/><g class="braco"><rect x="60" y="112" width="400" height="14" rx="7" fill="#F7A823"/><circle cx="260" cy="120" r="14" fill="#FFD25A" stroke="#F7A823" stroke-width="4"/><g class="pE"><path d="M80 126l-36 76M80 126l36 76" stroke="#55628A" stroke-width="3"/><path d="M24 200h112q-8 26-56 26t-56-26z" fill="#2490D6"/>${imgS2(L,80,166,80)}</g><g class="pD"><path d="M440 126l-36 76M440 126l36 76" stroke="#55628A" stroke-width="3"/><path d="M384 200h112q-8 26-56 26t-56-26z" fill="#EE4F7B"/>${imgS2(R,440,166,80)}</g></g></svg>`;
  const braco=$('.braco',svgw),pE=$('.pE',svgw),pD=$('.pD',svgw);
  const tilt=()=>{const a=esq?-12:12;braco.style.transform=`rotate(${-a}deg)`;const c=[pE,pD];c.forEach(g=>{g.style.transformBox='fill-box';g.style.transformOrigin='50% 0';g.style.transform=`rotate(${a}deg)`});sfx.tum()};
  const reset=()=>{braco.style.transform='';pE.style.transform=pD.style.transform=''};
  const row=el('div',{class:'row'});const certo=pesado?pes:lev;let bc;
  [L,R].forEach(x=>{const b=el('button',{class:'grp',type:'button','aria-label':nm(x)[0],style:'min-height:110px;width:auto;font-size:70px'},E(x));if(x===certo)bc=b;b.onclick=async()=>{tilt();await wait(900);if(!api.alive())return;
    if(x===certo){b.classList.add('ok');api.win(`Isso! ${tc1(oa(x))} ${nm(x)[0]} é mais ${pesado?'pesad'+oa(x):'leve'}. ${pesado?'O lado pesado desce.':'O lado leve fica no alto.'}`,b)}else{api.miss(b,`Veja a balança: o lado ${pesado?'pesado desce':'leve sobe'}.`);await wait(1600);if(api.alive())reset()}};row.append(b)});
  api.cur.hint=()=>bc;st.append(svgw,row)};
function imgS2(e,x,y,s){const h=figSrc(e);return h?`<image href="${h}" x="${x-s/2}" y="${y-s/2}" width="${s}" height="${s}"/>`:''}

/* 26. Padrão: o que vem depois? */
K.padrao=(i,p)=>{const s=p.seqs[i%p.seqs.length],st=S(),base=s.base,len=s.len||6,blanks=s.vazios||1;
  const full=range(0,len+blanks-1).map(k=>base[k%base.length]);const show=full.slice(0,len);const falta=full.slice(len);
  api.prompt(s.fala||'Descubra a sequência! O que vem depois? Toque na figura certa.');
  const row=el('div',{class:'row',style:'gap:8px'});show.forEach(t=>row.append(rend(t,62,'div')));const slots=falta.map(()=>{const v=el('span',{class:'tile vazio',style:'--ts:72px'},'?');row.append(v);return v});
  let k=0;const opc=[...new Set(base)];if(s.extra)opc.push(s.extra);const orow=el('div',{class:'row'});let tiles={};
  shuffle(opc).forEach(t=>{const b=el('button',{class:'grp',type:'button','aria-label':'opção',style:'width:auto;min-height:0;padding:10px 14px'},rend(t,72,'span'));tiles[t]=b;b.onclick=()=>{if(t===falta[k]){const n=rend(t,62,'div');slots[k].replaceWith(n);n.classList.add('pop');sfx.pop();k++;if(k===falta.length){row.querySelectorAll('.obj,.forma').forEach((x,j)=>setTimeout(()=>{x.classList.add('pop');note(400+j*60,.12,.08)},j*120));api.win('A sequência está completa!',row)}}else api.miss(b,'Fale a sequência em voz alta, do começo, e escute o que vem.')};orow.append(b)});
  api.cur.hint=()=>tiles[falta[k]];st.append(row,orow)};

/* 29. Sequência: antes, depois, entre */
K.sequencia=(i,p)=>{const modo=per(p.modos,i,'depois'),max=p.max||10,st=S();let a=rint(1,max-4),line=range(a,a+4),pos;
  if(modo==='depois')pos=rint(1,4);else if(modo==='antes')pos=rint(0,3);else pos=rint(1,3);
  const alvo=line[pos];
  const ref=modo==='depois'?line[pos-1]:modo==='antes'?line[pos+1]:null;
  api.prompt(modo==='entre'?`Que número fica entre o ${N(line[pos-1])} e o ${N(line[pos+1])}?`:`Que número vem ${modo} do ${N(ref)}?`);
  const row=el('div',{class:'tgrid',style:'flex-wrap:nowrap;gap:8px;max-width:100%'});
  line.forEach((v,k)=>{if(k===pos)row.append(el('span',{class:'tile vazio sm'},'?'));else{const t=numTile(v,'sm','div');if(v===ref||(modo==='entre'&&(k===pos-1||k===pos+1)))t.style.outline='4px solid var(--c1)';row.append(t)}});
  st.append(el('div',{class:'row'},E(p.icone||'🐸','obj')),row,numRow(opts(alvo,0,1,max),alvo,t=>{row.children[pos].replaceWith(numTile(alvo,'sm ok','div'));api.win(modo==='entre'?`O ${N(alvo)} fica entre o ${N(alvo-1)} e o ${N(alvo+1)}!`:`O ${N(alvo)} vem ${modo} do ${N(ref)}!`,t)},t=>api.miss(t,'Conte em voz alta a fila de números.')))};

/* 30. Trem dos números: complete os vagões */
K.trem=(i,p)=>{const n=per(p.n,i,5),nb=per(p.vazios,i,1),st=S();const faltam=sample(range(2,n),nb).sort((a,b)=>a-b);
  api.prompt(`Os vagões do trem vão do ${N(1)} até o ${N(n)}. ${nb===1?'Qual número falta?':'Quais números faltam? Complete em ordem.'}`);
  const tr=el('div',{class:'trilho'});const vs={};range(1,n).forEach(v=>{const g=el('div',{class:'vagao'+(faltam.includes(v)?' vazio':''),style:`--tc:${HEX[COLS[v%6]]}`},faltam.includes(v)?'?':String(v));vs[v]=g;tr.append(g)});tr.append(el('div',{class:'loco'},E('🚂')));
  let k=0;const row=el('div',{class:'tgrid'});tcI=rint(0,5);const opc=shuffle([...new Set([...faltam,...sample(range(1,10).filter(x=>!faltam.includes(x)),Math.max(1,4-nb))])]);
  opc.forEach(v=>{const t=numTile(v);t.onclick=()=>{if(v===faltam[k]){sfx.pop();const g=vs[v];g.classList.remove('vazio');g.textContent=v;g.classList.add('pop');t.disabled=true;t.classList.add('fade');k++;speak(numW(v));if(k===faltam.length){sfx.fim();tr.animate([{transform:'translateX(0)'},{transform:'translateX(-30px)'},{transform:'translateX(0)'}],{duration:900});api.win('O trem está completo! Piuí!',tr)}}else api.miss(t,`Conte os vagões desde o ${N(1)}.`)};row.append(t)});
  api.cur.hint=()=>$$('.tile',row).find(t=>t.textContent==String(faltam[k]));st.append(tr,row)};

/* 31. Fila: primeiro, último, segundo, terceiro */
K.fila=(i,p)=>{const modo=per(p.modos,i,'primeiro'),st=S();const bichos=sample(['🐶','🐱','🐰','🐻','🐸','🐷','🦊','🐼','🐥','🐢'],5);
  const idx={primeiro:0,segundo:1,terceiro:2,ultimo:4}[modo];const e=bichos[idx];
  const fala={primeiro:'Toque no primeiro da fila. Ele está mais perto da bilheteria.',segundo:'Toque no segundo da fila.',terceiro:'Toque no terceiro da fila.',ultimo:'Toque no último da fila. Ele chegou por último.'}[modo];api.prompt(fala);
  const f=el('div',{class:'fila'});f.append(el('div',{class:'portao'},E(p.portao||'🎡')));let good;
  bichos.forEach((b,k)=>{const n=rend(b,null,'button');n.style.transform='scaleX(-1)';if(k===idx)good=n;n.onclick=()=>{if(k===idx){n.classList.add('ok');api.win(`Isso! ${tc1(oa(b))} ${nm(b)[0]} é ${modo==='ultimo'?'o último':ORD[idx+1][gen(b)==='f'?1:0]} da fila.`,n)}else api.miss(n,`${tc1(oa(b))} ${nm(b)[0]} é ${k===4?'o último':ORD[k+1][gen(b)==='f'?1:0]}. Comece a contar perto da roda-gigante.`)};f.append(n)});
  api.cur.hint=()=>good;st.append(f)};

/* 32. Ache o número no meio de vários */
K.achaNum=(i,p)=>{const n=rint(1,9),q=[2,3,4][Math.min(i,2)],tot=[8,12,15][Math.min(i,2)],st=S();
  api.prompt(`Ache todos os números ${N(n)}. Toque em cada um.`);
  const g=el('div',{class:'tgrid'});tcI=rint(0,5);const vals=shuffle([...range(1,q).map(()=>n),...range(1,tot-q).map(()=>pick(range(0,9).filter(x=>x!==n)))]);let ach=0;const al=[];
  vals.forEach(v=>{const t=numTile(v,'sm');t.style.setProperty('--rot',rint(-10,10)+'deg');if(v===n)al.push(t);t.onclick=()=>{if(t.classList.contains('ok'))return;if(v===n){t.classList.add('ok');ach++;sfx.conta(ach);if(ach===q)api.win(`Você achou ${N(q)} números ${N(n)}!`,g)}else api.miss(t,`Esse é o ${N(v)}. Procure o ${N(n)}.`)};g.append(t)});
  api.cur.hint=()=>al.find(t=>!t.classList.contains('ok'));st.append(el('div',{class:'alvo'},numTile(n,'','div')),g)};

/* 35. Repartir: todos com o mesmo tanto */
K.repartir=(i,p)=>{const am=per(p.amigos,i,2),cada=per(p.cada,i,2),tot=am*cada,e=p.item||'🍪',st=S();const bichos=sample(['🐻','🐰','🐶','🐱','🐼'],am);
  api.prompt(`Divida ${qn(tot,e)} entre ${N(am)} amigos. Todos têm que ganhar o mesmo tanto! Toque no prato de cada amigo.`);
  const pilha=el('div',{class:'pilha'});range(1,tot).forEach(()=>pilha.append(rend(e,54,'div')));
  const row=el('div',{class:'caixas'});const pr=bichos.map(b=>{const c=el('button',{class:'caixa',type:'button','aria-label':'prato do '+nm(b)[0],style:'--tc:#F7A823;min-width:min(28vw,170px)'});const d=el('div',{class:'dentro'});c.append(el('span',{class:'rot'},E(b)),d);c._d=d;
    c.onclick=()=>{const o=$('.obj',pilha);if(!o){return}c._d.append(o);sfx.pop();o.style.fontSize='34px';const n=$$('.obj',c._d).length;speak(numW(n,gen(e)));if(!$('.obj',pilha))fim()};row.append(c);return c});
  const refaz=el('button',{class:'btn soft sm',type:'button',onclick:()=>{pr.forEach(c=>$$('.obj',c._d).forEach(o=>{o.style.fontSize='54px';pilha.append(o)}));sfx.whoosh()}},E('🔄'),' Começar de novo');
  function fim(){const ns=pr.map(c=>$$('.obj',c._d).length);if(ns.every(n=>n===cada))api.win(`Cada amigo ganhou ${qn(cada,e)}. Ficou justo!`,row);else{api.miss(refaz,'Ops! Um amigo ficou com mais que o outro. Toque em Começar de novo.');}}
  api.cur.hint=()=>{const ns=pr.map(c=>$$('.obj',c._d).length);return pr[ns.indexOf(Math.min(...ns))]};
  st.append(pilha,row,refaz)};

/* 36. Um para cada: sobrou, faltou ou deu certinho? */
K.umPara=(i,p)=>{const kids=per(p.n,i,4),st=S();const d=[-1,0,1][rint(0,2)],cups=Math.max(1,kids+d*rint(1,2));const e=p.item||'🥤';
  api.prompt(`Dê ${gen(e)==='f'?'uma':'um'} ${nm(e)[0]} para cada ${p.quemNome||'criança'}. Toque em cada ${p.quemNome||'criança'}.`);
  const pilha=el('div',{class:'pilha'});range(1,cups).forEach(()=>pilha.append(rend(e,52,'div')));
  const quem=p.quem||['👧','🧒','👦'];const row=el('div',{class:'row'});const ks=range(1,kids).map(k=>{const c=el('button',{class:'grp',type:'button',style:'flex-direction:column;min-height:120px;width:auto;padding:10px 14px;font-size:56px','aria-label':'amigo'},E(quem[k%quem.length]));c.onclick=()=>{if(c._t)return;const o=$('.obj',pilha);if(!o){api.miss(c,'Acabaram. Olhe bem e responda abaixo.');return}c._t=1;c.append(o);o.style.fontSize='38px';sfx.pop();chk()};row.append(c);return c});
  const resp=el('div',{class:'row'});resp.style.visibility='hidden';
  const certo=cups>kids?'sobrou':cups<kids?'faltou':'certo';
  [['sobrou',`Sobrou ${nm(e)[0]}`],['faltou',`Faltou ${nm(e)[0]}`],['certo','Deu certinho']].forEach(([v,t])=>{const b=el('button',{class:'btn '+(v==='certo'?'go':'soft'),type:'button'},t);b.onclick=()=>{if(v===certo)api.win(v==='sobrou'?`Sobrou! Tinha mais ${nm(e)[1]} que crianças.`:v==='faltou'?'Faltou! Tinha mais crianças que '+nm(e)[1]+'.':'Deu certinho: um para cada!',b);else api.miss(b,'Olhe: alguém ficou sem? Ficou alguma em cima da mesa?')};resp.append(b)});
  function chk(){if(!$('.obj',pilha)||ks.every(c=>c._t)){resp.style.visibility='';api.prompt('E então? Sobrou, faltou ou deu certinho?')}}
  api.cur.hint=()=>resp.style.visibility?ks.find(c=>!c._t):[...resp.children].find(b=>b.textContent.toLowerCase().startsWith(certo==='certo'?'deu':certo));
  st.append(pilha,row,resp)};

/* 37. Jogo de tabuleiro: jogue o dado e ande as casas */
K.tabuleiro=(i,p)=>{const st=S(),tot=RN.nivel()===2?18:12,cur=api.cur;
  if(i===0||!cur.rolls){cur.pos=0;let r;do{r=[rint(1,6),rint(1,6),rint(1,6)]}while(r[0]+r[1]+r[2]!==tot-1);cur.rolls=r}
  const pos=cur.pos,d=cur.rolls[i];
  api.prompt(i===2?'Última jogada! Toque no dado.':'Toque no dado para jogar!');
  const tab=el('div',{class:'tab'});const ordem=[];for(let r=0;r<tot/6;r++){const rr=range(r*6,r*6+5);(r%2?rr.reverse():rr).forEach(x=>ordem.push(x))}
  const casas=range(0,tot-1).map(k=>{const c=el('button',{class:'casa',type:'button',style:`background:${HEX[COLS[k%6]]}33`,'aria-label':'casa '+(k+1)},k===tot-1?E('🏰'):String(k+1));return c});
    const cellAt=[];for(let r=0;r<tot/6;r++)for(let c=0;c<6;c++){const k=r%2?r*6+(5-c):r*6+c;cellAt.push(casas[k])}
  cellAt.forEach(c=>tab.append(c));
  const peao=el('span',{class:'peao'},E('🧸'));casas[pos].append(peao);
  const dd=dado(1,'button','sm');let jogou=false,ok=false;
  dd.onclick=async()=>{if(jogou)return;jogou=true;sfx.whoosh();dd.classList.add('rola');for(let k=0;k<6;k++){setDado(dd,rint(1,6));await wait(90)}setDado(dd,d);dd.classList.remove('rola');
    api.prompt(`Saiu ${N(d)}! Conte ${N(d,'f')} ${d===1?'casa':'casas'} e toque onde o ursinho vai parar.`)};
  casas.forEach((c,k)=>c.onclick=async()=>{if(!jogou){api.miss(dd,'Primeiro, toque no dado.');return}if(ok)return;
    if(k===pos+d){ok=true;for(let s=1;s<=d;s++){casas[pos+s].append(peao);sfx.conta(s);speak(numW(s,'f'));await wait(520)}cur.pos=pos+d;api.win(k===tot-1?'O ursinho chegou ao castelo!':`Andou ${N(d,'f')} ${d===1?'casa':'casas'}!`,c)}
    else api.miss(c,`Conte ${N(d,'f')} casas a partir do ursinho: ${range(1,d).map(x=>numW(x,'f')).join(', ')}.`)});
  api.cur.hint=()=>jogou?casas[pos+d]:dd;
  st.append(el('div',{class:'row'},dd),tab)};

/* 38. Velas no bolo de aniversário */
K.velas=(i,p)=>{const st=S();
  if(i===0){api.prompt('Quantos anos você tem? Toque no número.');const row=el('div',{class:'tgrid'});tcI=2;[3,4,5,6,7].forEach(v=>{const t=numTile(v);t.onclick=()=>{sfx.tap();api.cur.idade=v;st.innerHTML='';api.prompt(`Você tem ${N(v)} anos! Coloque ${N(v,'f')} velas no seu bolo. Depois, toque em Pronto.`);encher(v,'🕯',{bolo:true,pilha:9,ok:`Parabéns! ${N(v,'f')} velas para os seus ${N(v)} anos!`});};row.append(t)});st.append(E('🎂','obj'),row);return}
  const amigos=[['🐻','ursinho',rint(3,6)],['🐰','coelho',rint(4,8)]];const [b,nome,n]=amigos[(i-1)%2];
  api.prompt(`O ${nome} faz ${N(n)} anos hoje! Coloque ${N(n,'f')} velas no bolo dele.`);
  st.append(el('div',{class:'obj',style:'font-size:70px'},E(b)));encher(n,'🕯',{bolo:true,pilha:10,ok:`Parabéns, ${nome}! ${N(n,'f')} velas!`})};


/* 39. Toque no número pedido (cabines, balões) */
K.tocarNum=(i,p)=>{const max=p.max||5,q=Math.min(per(p.q,i,RN.nivel()===2?5:3),max),st=S();const vals=sample(range(1,max),q);const n=pick(vals);const e=p.item||'🎈';
  api.prompt(e==='🎈'?`Estoure o balão com o número ${N(n)}!`:`Toque ${p.onde||'na cabine'} com o número ${N(n)}.`);
  const campo=el('div',{class:'campo'});const pos=[];const free=(x,y)=>pos.every(([a,b])=>Math.hypot(a-x,(b-y)*.6)>17);let good;
  vals.forEach(v=>{let x,y,g=0;do{x=rint(10,90);y=rint(18,80)}while(!free(x,y)&&g++<200);pos.push([x,y]);
    const b=el('button',{class:'obj',type:'button',style:`left:${x}%;top:${y}%;font-size:clamp(60px,11vw,90px);animation:flut 2.4s ease-in-out ${-Math.random()*2}s infinite alternate`,'aria-label':'número '+v},e==='🎈'?E(e):el('span',{class:'tile',style:`--tc:var(--${COLS[v%6]})`},String(v)));
    if(e==='🎈')b.append(el('span',{class:'cnt',style:`background:var(--${COLS[v%6]});top:30%;right:auto;left:50%;translate:-50% 0;font-size:22px;min-width:38px;height:38px;line-height:38px;border-radius:19px`},String(v)));
    if(v===n)good=b;
    b.onclick=()=>{if(v===n){if(e==='🎈'){sfx.estouro();b.animate([{transform:'translate(-50%,-50%) scale(1)'},{transform:'translate(-50%,-50%) scale(1.6)',opacity:0}],{duration:350,fill:'forwards'})}else b.classList.add('pop');api.win(`Isso! Esse é o número ${N(n)}.`,b)}else api.miss(b,`Esse é o número ${N(v)}. Procure o ${N(n)}.`)};campo.append(b)});
  api.cur.hint=()=>good;st.append(el('div',{class:'alvo'},E(p.icone||'🐰','obj'),el('span',{class:'kid',style:'font-size:26px;font-weight:900'},'Ache o número')),campo)};

/* 40. Pescaria: pesque a quantidade pedida */
K.pescar=(i,p)=>{const n=per(p.n,i,3),st=S(),tot=Math.max(n+3,p.lago||8);
  api.prompt(`Pesque ${qn(n,'🐟')}! Toque nos peixes do lago. Depois, toque em Pronto.`);
  const lago=el('div',{class:'campo',style:'background:linear-gradient(#A6E0FB,#4DB0EC);border:5px solid #2A86C4;border-style:solid'});
  const balde=el('div',{class:'cesto vazio','data-vazio':'balde vazio',style:'min-height:110px;width:min(100%,360px);background:linear-gradient(#9AD0F5,#2490D6);border-color:#1A6AA0;border-top-color:#55628A'});
  const fishes=[];const vivo=api.cur.tok;
  range(1,tot).forEach(k=>{const f=el('button',{class:'obj',type:'button','aria-label':'peixe',style:`left:${rint(10,90)}%;top:${rint(20,80)}%;transition:left 2.6s ease-in-out,top 2.6s ease-in-out`},E(pick(['🐟','🐠'])));f.onclick=()=>{if(f.parentNode===lago){f.style.transition='none';f.style.position='static';f.style.transform='none';balde.append(f);balde.classList.remove('vazio');const c=$$('.obj',balde).length;sfx.conta(c);speak(numW(c));f.classList.add('pop')}else{f.style.position='';f.style.transform='';lago.append(f);sfx.tap();if(!$('.obj',balde))balde.classList.add('vazio')}};fishes.push(f);lago.append(f)});
  const nada=()=>{if(!api.alive()||api.cur.tok!==vivo)return;if(!RN.reduced())fishes.forEach(f=>{if(f.parentNode===lago){f.style.left=rint(8,92)+'%';f.style.top=rint(18,82)+'%';$('.tw',f).style.transform=Math.random()<.5?'scaleX(-1)':''}});setTimeout(nada,2800)};setTimeout(nada,600);
  const pronto=el('button',{class:'btn go pronto',type:'button'},'Pronto!');
  pronto.onclick=()=>{const k=$$('.obj',balde).length;if(k===n)api.win(`Você pescou ${qn(n,'🐟')}!`,balde);else if(k>n)api.miss(pronto,`Tem ${N(k)} peixes no balde. Devolva ${N(k-n)} para o lago.`);else api.miss(pronto,`Tem ${N(k)} no balde. Faltam ${N(n-k)}.`)};
  api.cur.hint=()=>pronto;st.append(el('div',{class:'alvo'},numTile(n,'','div'),E('🎣','obj')),lago,balde,pronto)};

/* 41. Mercadinho: pague com moedas */
const PROD=[['🍎',1],['🍌',2],['🥕',2],['🍦',3],['🧃',3],['🍞',4],['🧀',5],['🍉',5],['🍭',1],['🍪',2]];
K.moedas=(i,p)=>{const st=S(),dois=p.dois&&i>0;let itens=dois?sample(PROD.filter(x=>x[1]<=5),2):[pick(PROD.filter(x=>x[1]<=(p.max||5)))];const tot=itens.reduce((a,x)=>a+x[1],0);
  api.prompt(dois?`Você vai comprar ${itens.map(([e,v])=>`${oa(e)==='a'?'a':'o'} ${nm(e)[0]}, que custa ${N(v,'f')} ${v===1?'moeda':'moedas'}`).join(' e ')}. Quantas moedas, ao todo? Coloque no caixa e toque em Pronto.`:`${tc1(oa(itens[0][0]))} ${nm(itens[0][0])[0]} custa ${N(itens[0][1],'f')} ${itens[0][1]===1?'moeda':'moedas'}. Pague: coloque as moedas no caixa e toque em Pronto.`);
  const vit=el('div',{class:'row'});itens.forEach(([e,v])=>vit.append(el('div',{class:'grp',style:'width:auto;min-height:0;flex-direction:column;font-size:80px'},E(e),el('span',{class:'tile sm',style:'--tc:var(--c3);font-size:26px'},String(v)))));
  st.append(vit);encher(tot,'🪙',{pilha:Math.max(tot+3,8),vazio:'caixa',ok:`Pago! ${dois?`${N(itens[0][1],'f')} mais ${N(itens[1][1],'f')} são ${N(tot,'f')} moedas.`:`Foram ${N(tot,'f')} ${tot===1?'moeda':'moedas'}.`} Obrigado, freguês!`});
  const t=$('.alvo',st);if(t&&dois)t.remove()};

/* 42. Ordenar números: do menor para o maior (ou ao contrário) */
K.ordenarNum=(i,p)=>{const q=per(p.q,i,3),max=p.max||5,desc=!!per(p.desc,i,false),st=S();const vals=sample(range(1,max),q);const ord=[...vals].sort((a,b)=>desc?b-a:a-b);
  api.prompt(desc?'Coloque os carrinhos em ordem, do maior número para o menor. É a descida da montanha-russa!':'Coloque os carrinhos em ordem, do menor número para o maior. Vamos subir a montanha-russa!');
  const trilho=el('div',{class:'tgrid',style:'flex-wrap:nowrap'});const slots=ord.map(()=>{const v=el('span',{class:'tile vazio'},'?');trilho.append(v);return v});
  const row=el('div',{class:'tgrid'});let k=0;const ts={};tcI=rint(0,5);
  shuffle(vals).forEach(v=>{const t=numTile(v);ts[v]=t;t.onclick=()=>{if(v===ord[k]){sfx.conta(k+1);speak(numW(v));const n=numTile(v,'ok','div');slots[k].replaceWith(n);slots[k]=n;t.style.visibility='hidden';k++;if(k===ord.length)api.win(desc?`${ord.map(x=>N(x)).join(', ')}: do maior para o menor!`:`${ord.map(x=>N(x)).join(', ')}: do menor para o maior!`,trilho)}else api.miss(t,k===0?(desc?'Comece pelo maior número.':'Comece pelo menor número.'):'Qual vem agora?')};row.append(t)});
  api.cur.hint=()=>ts[ord[k]];st.append(el('div',{class:'obj',style:'font-size:72px'},E('🎢')),trilho,row)};

/* 43. Juntar: duas sacolas, quantos ao todo? */
K.juntar=(i,p)=>{const max=p.max||5;let a=rint(1,max-1),b=rint(1,max-a);const e=item(p,i),st=S();
  api.prompt(`Uma sacola tem ${qn(a,e)} e a outra tem ${qn(b,e)}. Toque em Juntar e descubra quantos ficam ao todo.`);
  const g1=el('div',{class:'grp',style:'border-color:var(--c4)'}),g2=el('div',{class:'grp',style:'border-color:var(--c1)'});range(1,a).forEach(()=>g1.append(E(e)));range(1,b).forEach(()=>g2.append(E(e)));
  const box=el('div',{class:'row'},g1,el('span',{class:'vs'},'+'),g2);
  const row=numRow(opts(a+b,0,1,10),a+b,t=>api.win(`${N(a,gen(e))} mais ${N(b,gen(e))} são ${qn(a+b,e)}!`,t),t=>api.miss(t,'Conte todos juntos, sem pular nenhum.'));row.style.visibility='hidden';
  const jb=el('button',{class:'btn go',type:'button'},'Juntar');jb.onclick=()=>{sfx.whoosh();const all=el('div',{class:'grp big'});[...g1.children,...g2.children].forEach(x=>all.append(x));box.replaceWith(all);jb.remove();row.style.visibility='';api.prompt(`${quantos(e)} ${nm(e)[1]} ao todo? Conte e toque no número.`);const objs=$$('.tw',all);objs.forEach((o,k)=>setTimeout(()=>o.animate([{transform:'scale(1)'},{transform:'scale(1.25)'},{transform:'scale(1)'}],{duration:300}),k*120))};
  api.cur.hint=()=>row.style.visibility?jb:$$('.tile',row).find(t=>t.textContent==String(a+b));st.append(box,jb,row)};
})();
RN.iniciar();
