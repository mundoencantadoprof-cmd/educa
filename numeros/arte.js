/* O Reino dos Números: desenhos do parque (coelhinho Nino e as 10 atrações).
   Ilustrações em img/*.webp (feitas no estilo livro ilustrado 2.5D, sem números dentro);
   números e partes animadas em SVG por cima. Os jogos não dependem destes desenhos. */
(function(){
'use strict';
const range=(a,b)=>{const r=[];for(let i=a;i<=b;i++)r.push(i);return r};
const COLS=['#EE4F7B','#F7A823','#3FA535','#2490D6','#8752C8','#16A3B0'];
const DK=(hex,f)=>{const n=parseInt(hex.slice(1),16),m=c=>Math.max(0,Math.min(255,Math.round(f<0?c*(1+f):c+(255-c)*f)));return '#'+[n>>16,n>>8&255,n&255].map(c=>m(c).toString(16).padStart(2,'0')).join('')};
const img=(e,x,y,s)=>{const F=window.FIG||{},k=String(e).replace(/\uFE0F/g,'');return F[k]?`<image href="data:image/webp;base64,${F[k]}" x="${x-s/2}" y="${y-s/2}" width="${s}" height="${s}"/>`:''};
const txt=(x,y,t,sz,c='#fff')=>`<text x="${x}" y="${y}" font-family="Nunito,Arial Rounded MT Bold,Arial" font-weight="900" font-size="${sz}" text-anchor="middle" fill="${c}">${t}</text>`;

/* Nino, o coelhinho dos números (mesmas classes de expressão da Lumi: a-idle, a-up, ey, ey-joy) */
/* Nino, o coelhinho dos números: ilustração em img/nino.webp (o motor dá pulinhos nele ao acertar) */
const NINO=`<svg viewBox="0 0 120 170" aria-hidden="true"><ellipse cx="60" cy="165" rx="30" ry="4.5" fill="#000" opacity=".13"/><image href="img/nino.webp" x="14.7" y="0" width="90.6" height="166"/></svg>`;

/* atrações (desenhadas em torno do ponto x,y, na escala s) */
/* atrações: ilustrações em img/<id>.webp (sem números dentro); números exatos e partes que se mexem em SVG por cima.
   Cada função desenha em torno do ponto x,y na escala s. Trocar um desenho = trocar o .webp com a mesma proporção. */
const PIC={trem:[900,564],pescaria:[900,815],carrossel:[837,900],barraca:[858,900],montanha:[900,591],baloes:[653,900],mercado:[862,900],ponte:[900,639],castelo:[854,900],roda:[900,875]};
const pic=(k,w,bottom,dx=0)=>{const [iw,ih]=PIC[k],h=w*ih/iw;return `<image href="img/${k}.webp" x="${dx-w/2}" y="${(bottom-h).toFixed(1)}" width="${w}" height="${h.toFixed(1)}"/>`};
const marco=(k,x,y,s,inner)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="tap marco ${k}">${inner}</g></g>`;
/* roda-gigante: base ilustrada + roda em SVG girando, 10 cabines numeradas de 1 a 10 sempre em pé */
const RW=220,RB=123,RH=RW*875/900,HUBY=RB-RH+62/875*RH;
const roda=(x,y,s)=>{const R=70,cab=range(0,9).map(i=>{const a=-Math.PI/2+i*Math.PI/5,cx=Math.cos(a)*R,cy=Math.sin(a)*R,c=COLS[i%6];return `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)})"><g class="cab"><path d="M0 -6v10" stroke="#55628A" stroke-width="3"/><path d="M-14 4q0-4 4-4h20q4 0 4 4v12q0 9-14 9t-14-9z" fill="${c}" stroke="${DK(c,-.3)}" stroke-width="2.5"/><path d="M-14 5h28" stroke="${DK(c,.35)}" stroke-width="3"/><rect x="-10" y="8" width="20" height="10" rx="4" fill="#fff" opacity=".92"/>${txt(0,16.5,i+1,10,DK(c,-.45))}</g></g>`}).join('');
  const wheel=`<g transform="translate(0 ${HUBY.toFixed(1)})"><g class="giro"><circle r="${R+3}" fill="none" stroke="#F7A823" stroke-width="7"/><circle r="${R+3}" fill="none" stroke="#FFD25A" stroke-width="2"/><circle r="${R-16}" fill="none" stroke="#FFD25A" stroke-width="3" stroke-dasharray="4 7"/>${range(0,9).map(i=>`<path d="M0 0L${(Math.cos(i*Math.PI/5)*R).toFixed(1)} ${(Math.sin(i*Math.PI/5)*R).toFixed(1)}" stroke="#EE4F7B" stroke-width="3.5"/>`).join('')}${range(0,9).map(i=>`<circle cx="${(Math.cos(i*Math.PI/5+Math.PI/10)*(R+3)).toFixed(1)}" cy="${(Math.sin(i*Math.PI/5+Math.PI/10)*(R+3)).toFixed(1)}" r="3" fill="#FFF4C2" class="brilho" style="animation-delay:${-i*.12}s"/>`).join('')}${cab}</g></g>`;
  return marco('roda',x,y,s,`<g transform="translate(0 22) scale(.84)">${wheel}${pic('roda',RW,RB)}</g>`)};
/* trem: números 1, 2 e 3 nas plaquinhas dos vagões */
const trem=(x,y,s)=>{const w=280,b=80,dx=30,h=w*564/900,P=[[93,218],[240,247],[413,277]];
  return marco('trem',x,y,s,`<g class="anda">${pic('trem',w,b,dx)}${P.map(([px,py],i)=>{const cx=dx-w/2+px*w/900,cy=b-h+py*w/900;return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="10" fill="#FFF3DA" stroke="#A8742E" stroke-width="1.5"/>${txt(cx.toFixed(1),(cy+4.6).toFixed(1),i+1,13,'#7A4A12')}`}).join('')}</g>`)};
const pescaria=(x,y,s)=>marco('pescaria',x,y,s,pic('pescaria',240,105));
const carrossel=(x,y,s)=>marco('carrossel',x,y,s,pic('carrossel',200,102));
const barraca=(x,y,s)=>marco('barraca',x,y,s,pic('barraca',192,102));
const montanha=(x,y,s)=>marco('montanha',x,y,s,pic('montanha',290,102));
const baloes=(x,y,s)=>marco('baloes',x,y,s,`<g class="balao">${pic('baloes',165,106)}</g>`);
const mercado=(x,y,s)=>marco('mercado',x,y,s,pic('mercado',198,102));
const ponte=(x,y,s)=>marco('ponte',x,y,s,pic('ponte',290,110));
const castelo=(x,y,s)=>marco('castelo',x,y,s,pic('castelo',215,110));

const LAND={roda,trem,pescaria,carrossel,barraca,montanha,baloes,mercado,ponte,castelo};
const DECO={roda:['🎈','🍿','🎈'],trem:['🐄','🌻','🐑'],pescaria:['🐸','🦆','🌸'],carrossel:['🎈','🦄','🌸'],barraca:['🍎','🍌','🍉'],montanha:['🎈','🍿','🦋'],baloes:['🎈','🦋','🌸'],mercado:['🥕','🍞','🧺'],ponte:['🦆','🐸','🦋'],castelo:['🦄','🌈','🦋']};
const CSS=`.giro{transform-box:view-box;animation:spin 24s linear infinite}.marco .giro{transform-origin:0 0}.cab{transform-box:fill-box;transform-origin:50% 0;animation:spin 24s linear infinite reverse}
.anda{animation:tremAnda 3s ease-in-out infinite alternate}@keyframes tremAnda{to{transform:translateX(-14px)}}
.fumaca{animation:fum 2s ease-out infinite}@keyframes fum{to{transform:translateY(-16px);opacity:0}}
.nada{animation:tremAnda 2.4s ease-in-out infinite alternate}.balao{transform-box:fill-box;animation:bob 2.6s ease-in-out infinite alternate}@keyframes bob{to{transform:translateY(-8px)}}
.cav{animation:bob 1.2s ease-in-out infinite alternate}.brilho{animation:pisca 1.2s ease-in-out infinite}
.marco{transform-box:fill-box;transform-origin:50% 100%}.marco.agito{animation:agito .6s ease 2}@keyframes agito{30%{transform:rotate(-3deg) scale(1.04)}70%{transform:rotate(3deg) scale(1.04)}}
.masc .orelhas{transform-box:fill-box;transform-origin:50% 100%;animation:orelha 3.2s ease-in-out infinite}@keyframes orelha{0%,80%,100%{transform:rotate(0)}88%{transform:rotate(-6deg)}94%{transform:rotate(5deg)}}
@media (prefers-reduced-motion: reduce){.giro,.cab,.anda,.nada,.balao,.cav,.brilho,.fumaca{animation:none}}`;
const st=document.createElement('style');st.textContent=CSS;document.head.append(st);
window.ARTE={NINO,LAND,DECO};
})();
