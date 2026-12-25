/* Mapa principal do Mundo Encantado (protótipo).
   Camadas: 1 céu, 2 paisagem distante (na ilustração de fundo), 3 terreno (fundo + caminho, pontes e bichinhos),
   4 mundos (ilustrações + partes animadas em SVG), 5 interface (HTML por cima).
   Para abrir um mundo quando ele ficar pronto: preencha "href" dele em MUNDOS (ex.: '../numeros/'). */
(function(){
'use strict';
const A=window.ARTE,f=A.f;
const $=s=>document.querySelector(s);

/* ---------- os seis mundos ---------- */
const MUNDOS=[
 {id:'letras',nome:'Brincando com as Letras',placa:'Castelo das Letras',img:'img/castelo-letras.webp',ar:807/900,href:'../letras/index.html',cor:'#EE4F7B',
  fala:'Este é o Castelo das Letras! A corujinha Lola adora ler. Vamos brincar com o seu nome?',oi:'Castelo das Letras!'},
 {id:'numeros',nome:'O Reino dos Números',placa:'Parque dos Números',img:'img/parque-numeros.webp',ar:900/770,href:null,cor:'#2490D6',
  fala:'O Parque dos Números está quase pronto! O coelhinho Nino está contando as cabines da roda-gigante: um, dois, três!',oi:'Parque dos Números!'},
 {id:'tradicoes',nome:'Baú das Tradições',placa:'Vila das Tradições',img:'img/vila-tradicoes.webp',ar:900/891,href:null,cor:'#8752C8',
  fala:'Que baú cheio de surpresas! Tem pião, peteca, pipa e boneca de pano. Logo vamos abrir!',oi:'Vila das Tradições!'},
 {id:'natureza',nome:'Guardiões Mirins da Natureza',placa:'Floresta dos Guardiões',img:'img/floresta-guardioes.webp',ar:900/861,href:null,cor:'#3FA535',
  fala:'Na Floresta dos Guardiões a gente planta, rega e cuida dos bichos. A tartaruguinha Tuca já está esperando!',oi:'Floresta dos Guardiões!'},
 {id:'emocoes',nome:'O Jardim das Emoções',placa:'Jardim das Emoções',img:'img/jardim-emocoes.webp',ar:900/857,href:null,cor:'#F28AB2',
  fala:'No Jardim das Emoções, as flores sentem como a gente: alegria, tristeza, medo, raiva, surpresa e calma. O ursinho Bento vai contar tudo!',oi:'Jardim das Emoções!'},
 {id:'bem-estar',nome:'Turminha do Bem-Estar',placa:'Vila do Bem-Estar',img:'img/vila-bem-estar.webp',ar:900/737,href:null,cor:'#E5484D',
  fala:'Na Vila do Bem-Estar a casa é uma maçã! Aqui a gente aprende a comer bem, beber água, escovar os dentes e descansar.',oi:'Vila do Bem-Estar!'}
];

/* ---------- posições: tela larga (1600x900) e tela em pé (1080x1920) ---------- */
const LAYOUT={
 largo:{W:1600,H:900,fundo:'img/paisagem-larga.webp',
  m:[[255,428,236],[815,428,276],[1345,428,262],[1345,805,272],[800,805,264],[272,805,272]],
  placa:[[255,472],[815,472],[1345,472],[1345,847],[800,847],[272,847]],
  roda:[548,236,72],
  caminho:[[50,500],[255,488],[548,482],[815,488],[960,486],[1066,482],[1200,488],[1345,488],[1505,560],[1550,700],[1345,856],[1180,856],[1040,852],[960,856],[800,856],[548,856],[272,856],[80,846]],
  pontes:[[1066,478,.62,0],[848,852,.95,0]],
  ini:[700,178],sol:[1512,160,42],arco:[800,372,350,16],logo:[16,10,150]},
 alto:{W:1080,H:1920,fundo:'img/paisagem-alta.webp',
  m:[[312,560,350],[772,760,390],[312,1000,380],[772,1220,390],[312,1440,390],[772,1700,400]],
  placa:[[312,598],[772,798],[312,1038],[772,1258],[312,1478],[772,1738]],
  roda:[556,470,84],
  caminho:[[30,620],[300,604],[540,700],[790,804],[560,930],[300,1044],[540,1150],[790,1262],[560,1370],[300,1482],[540,1620],[790,1742],[1060,1790]],
  pontes:[[632,736,.62,22],[482,962,.62,-24],[652,1200,.62,24],[440,1424,.62,-24],[572,1640,.62,28]],
  ini:[868,392],sol:[930,120,56],arco:[540,330,300,14],logo:[24,24,190]}
};

/* ---------- partes animadas de cada mundo (SVG por cima da ilustração) ---------- */
function letraFlutua(x,y,l,c,d,s){return `<g transform="translate(${x} ${y}) scale(${s||1})"><g class="flutua-letra" style="animation-delay:-${d}s"><text x="0" y="0" text-anchor="middle" font-family="'Baloo 2',Nunito,sans-serif" font-weight="800" font-size="38" fill="${c}" stroke="#fff" stroke-width="6" paint-order="stroke" stroke-linejoin="round">${l}</text></g></g>`;}
function bloco(x,y,l,c,c2,s){return `<g transform="translate(${x} ${y}) scale(${s})">${A.sombra(-4,2,26,6)}<path d="M-20 0v-30l10-8h30v30l-10 8z" fill="${c2}"/><path d="M-20 -30l10-8h30l-10 8z" fill="#fff" opacity=".55"/><path d="M10 -30l10-8v30l-10 8z" fill="#000" opacity=".14"/><path d="M-20 -30h30v30h-30z" fill="${c}" stroke="${c2}" stroke-width="1.6" stroke-linejoin="round"/><path d="M-17 -27h24" stroke="#fff" stroke-width="2" opacity=".5" stroke-linecap="round"/><text x="-5" y="-7" text-anchor="middle" font-family="'Baloo 2',Nunito,sans-serif" font-weight="800" font-size="24" fill="#fff" stroke="${c2}" stroke-width="1.4" paint-order="stroke">${l}</text></g>`;}

function rodaGigante(cx,cy,R){/* aro, pés e cabines são ilustrações separadas (img/pecas); os números 1 a 10 ficam em SVG por cima */
 const cab=['rosa','amarela','azul','verde'],Ra=R*1.18,tam=Ra*2/.97,cw=R*.46,ch=cw*160/145,ph=R+48,pw=ph*318/420;
 let cabs='';
 for(let i=0;i<10;i++){const a=(i*36-90)*Math.PI/180,x=f(Math.cos(a)*Ra*.93),y=f(Math.sin(a)*Ra*.93);
  cabs+=`<g transform="translate(${x} ${y})"><g class="cabine"><image href="img/pecas/cabine-${cab[i%4]}.webp" x="${f(-cw/2)}" y="${f(-cw*.08)}" width="${f(cw)}" height="${f(ch)}"/>
   <circle cx="0" cy="${f(ch*.66)}" r="${f(cw*.2)}" fill="#fff" stroke="#3B2F66" stroke-width="1.2"/><text x="0" y="${f(ch*.66+cw*.14)}" text-anchor="middle" font-family="'Baloo 2',Nunito,sans-serif" font-weight="800" font-size="${f(cw*.36)}" fill="#1B2A5E">${i+1}</text></g></g>`;}
 return `<g transform="translate(${cx} ${cy})" class="roda-gigante">${A.sombra(-6,ph-4,R*.95,10)}
 <image href="img/pecas/roda-pes.webp" x="${f(-pw/2)}" y="${f(-R*.08)}" width="${f(pw)}" height="${f(ph)}"/>
 <g class="gira-roda"><image href="img/pecas/roda-aro.webp" x="${f(-tam/2)}" y="${f(-tam/2)}" width="${f(tam)}" height="${f(tam)}"/>${cabs}</g></g>`;}

const PECA_TAM={"patos": 0.734, "sapinho": 0.784, "flores": 0.8, "poste": 1.882, "casa-cogumelo": 1.032, "serelepe": 1.27, "carrinho-flores": 0.887, "passarinhos": 0.716};
function peca(n,x,y,w,toca,cls){const h=w*PECA_TAM[n];return `<g class="toca" data-toca="${toca}"><g class="tq">${A.sombra(x,y-2,w*.42,w*.06,.7)}<image class="${cls||''}" href="img/pecas/${n}.webp" x="${f(x-w/2)}" y="${f(y-h)}" width="${f(w)}" height="${f(h)}"/></g></g>`;}
function decoracao(alto){return alto?
 peca('sapinho',455,1574,78,'sapo')+peca('casa-cogumelo',222,1792,100,'casinha')+peca('carrinho-flores',448,1806,100,'carrinho')+peca('flores',140,1640,100,'flor')
 :peca('patos',1008,612,96,'pato','boia')+peca('sapinho',985,892,62,'sapo')+peca('casa-cogumelo',1560,612,78,'casinha')+peca('serelepe',104,470,54,'esquilo')+peca('poste',612,478,38,'poste')+peca('poste',1190,478,38,'poste')+peca('carrinho-flores',1110,880,88,'carrinho')+peca('passarinhos',1545,392,78,'passarinho')+peca('flores',38,640,80,'flor')+peca('flores',690,886,70,'flor');}
function florEmocao(x,y,s,tipo){const T={
 alegria:{p:'#FFD84A',b:'#D9A400',boca:'<path d="M-7 3q7 9 14 0q-7 3-14 0z" fill="#C2185B" stroke="#7A3A12" stroke-width="1.2" stroke-linejoin="round"/>',olho:'arco'},
 tristeza:{p:'#8EC9F2',b:'#3E8FCC',boca:'<path d="M-6 7q6-5 12 0" stroke="#7A3A12" stroke-width="2" fill="none" stroke-linecap="round"/>',olho:'triste'},
 medo:{p:'#C7B3F0',b:'#8E6BE0',boca:'<path d="M-6 6q2-2 4 0t4 0t4 0" stroke="#7A3A12" stroke-width="1.8" fill="none" stroke-linecap="round"/>',olho:'grande'},
 raiva:{p:'#F58A7A',b:'#C8463B',boca:'<path d="M-6 7q6-3 12 0" stroke="#7A3A12" stroke-width="2.2" fill="none" stroke-linecap="round"/>',olho:'bravo'},
 surpresa:{p:'#FFB35C',b:'#D9761A',boca:'<ellipse cx="0" cy="6" rx="3.6" ry="4.4" fill="#C2185B" stroke="#7A3A12" stroke-width="1.2"/>',olho:'grande'},
 calma:{p:'#9FE0B9',b:'#3FA56B',boca:'<path d="M-5 4q5 4 10 0" stroke="#7A3A12" stroke-width="1.8" fill="none" stroke-linecap="round"/>',olho:'fechado'}}[tipo];
 const ol={arco:'<path d="M-8 -3q3-4 6 0M2 -3q3-4 6 0" stroke="#3A2A1A" stroke-width="2" fill="none" stroke-linecap="round"/>',
  triste:'<g class="pisca-olho"><ellipse cx="-5" cy="-2" rx="2" ry="2.6" fill="#3A2A1A"/><ellipse cx="5" cy="-2" rx="2" ry="2.6" fill="#3A2A1A"/></g><path d="M-8 -7l5 2M8 -7l-5 2" stroke="#3A2A1A" stroke-width="1.5" stroke-linecap="round"/>',
  grande:'<g class="pisca-olho"><circle cx="-5" cy="-2" r="3.4" fill="#fff" stroke="#3A2A1A" stroke-width="1"/><circle cx="5" cy="-2" r="3.4" fill="#fff" stroke="#3A2A1A" stroke-width="1"/><circle cx="-5" cy="-1.6" r="1.8" fill="#3A2A1A"/><circle cx="5" cy="-1.6" r="1.8" fill="#3A2A1A"/></g><path d="M-8 -8q3-2 5 0M3 -8q3-2 5 0" stroke="#3A2A1A" stroke-width="1.4" fill="none" stroke-linecap="round"/>',
  bravo:'<g class="pisca-olho"><ellipse cx="-5" cy="-1" rx="2" ry="2.4" fill="#3A2A1A"/><ellipse cx="5" cy="-1" rx="2" ry="2.4" fill="#3A2A1A"/></g><path d="M-8 -7l5 3M8 -7l-5 3" stroke="#3A2A1A" stroke-width="1.8" stroke-linecap="round"/>',
  fechado:'<path d="M-8 -2q3 3 6 0M2 -2q3 3 6 0" stroke="#3A2A1A" stroke-width="1.8" fill="none" stroke-linecap="round"/>'}[T.olho];
 return `<g transform="translate(${x} ${y}) scale(${s})"><g class="flor-emocao" data-emocao="${tipo}">${A.sombra(0,2,12,3)}<path d="M0 0c-1-8 1-14 0-22" stroke="#3F8F2E" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M0 -6c-8-1-12-6-12-10c6 0 10 3 12 10z" fill="#5DB843" stroke="#2F7D25" stroke-width="1"/>
 <g transform="translate(0 -34)"><g class="petalas">${Array.from({length:8},(_,i)=>`<path d="M0 -10c-6-3-7-12 0-15c7 3 6 12 0 15z" fill="${T.p}" stroke="${T.b}" stroke-width="1.2" transform="rotate(${i*45})"/>`).join('')}</g><circle r="13" fill="#FFF1D6" stroke="${T.b}" stroke-width="1.4"/>${ol}${T.boca}<ellipse cx="-9" cy="4" rx="3" ry="1.8" fill="#FF9EB0" opacity=".7"/><ellipse cx="9" cy="4" rx="3" ry="1.8" fill="#FF9EB0" opacity=".7"/></g></g></g>`;}

function bolhas(x,y,n){let s='';for(let i=0;i<n;i++)s+=`<circle class="bolha" style="animation-delay:-${(i*.7).toFixed(1)}s;animation-duration:${(3.6+i%3*.7).toFixed(1)}s" cx="${x+(i%3-1)*10}" cy="${y}" r="${4+i%3*2}" fill="#E8F8FF" fill-opacity=".45" stroke="#9BD8F2" stroke-width="1.2"/>`;return `<g class="bolhas">${s}</g>`;}
function pipa(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><g class="pipa-voa"><path d="M0 -26L18 0L0 30L-18 0z" fill="#EE4F7B" stroke="#A3243F" stroke-width="1.6" stroke-linejoin="round"/><path d="M0 -26L18 0L0 0z" fill="#FFD23F"/><path d="M0 0L-18 0L0 30z" fill="#2490D6"/><path d="M0 -26V30M-18 0H18" stroke="#A3243F" stroke-width="1"/><path class="rabo" d="M0 30q-10 14 0 26q10 12 0 26" stroke="#8752C8" stroke-width="2" fill="none"/><path d="M-4 48l8 4M-4 70l8 4" stroke="#F7A823" stroke-width="3" stroke-linecap="round"/></g></g>`;}
function muda(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})" class="toca" data-toca="muda"><g class="tq"><circle r="22" cy="-14" fill="#fff" opacity="0"/>${A.sombra(0,2,14,3)}<path d="M-10 0q10-8 20 0z" fill="#8A5A2B"/><g class="muda-cresce"><path d="M0 -2v-18" stroke="#3F8F2E" stroke-width="2.6" stroke-linecap="round"/><path d="M0 -12c-10-2-12-10-10-14c6 2 9 6 10 14zM0 -16c8-2 11-9 9-13c-6 2-8 6-9 13z" fill="#6FCB4A" stroke="#2F7D25" stroke-width="1"/></g></g></g>`;}
function abelha(x,y,s,d){return `<g transform="translate(${x} ${y}) scale(${s})"><g class="zumbe" style="animation-delay:-${d}s"><ellipse cx="-2" cy="-8" rx="5" ry="4" fill="#E6F6FF" stroke="#9BD8F2" class="asa-b"/><ellipse cx="0" cy="0" rx="8" ry="6" fill="#FFD23F" stroke="#7A5A10" stroke-width="1.2"/><path d="M-2 -5v10M3 -5v10" stroke="#3A2A1A" stroke-width="2"/><circle cx="7" cy="-1" r="1.2" fill="#3A2A1A"/></g></g>`;}

function extras(m,x,y,w,i){const h=w/m.ar,L=x-w/2,T=y-h,P=(px,py)=>[f(L+px*w),f(T+py*h)];
 if(m.id==='letras'){const [ax,ay]=P(.06,.2),[bx,by]=P(.94,.16),[cx2,cy2]=P(.5,-.03),[dx,dy]=P(.16,.48),[ex,ey]=P(.86,.44);
  const [b1x,b1y]=P(.78,.97),[b2x,b2y]=P(.9,.95),[b3x,b3y]=P(.84,.88),[px,py]=P(.5,.82);
  const k=w/807,X=v=>f(L+v*k),Y=v=>f(T+v*k),pw=137*k,ph=227*k,ar=pw/2;
  const porta=`<g class="porta-castelo"><defs><radialGradient id="gPortaLuz" cx=".5" cy=".75" r=".7"><stop offset="0" stop-color="#FFF6C8"/><stop offset=".45" stop-color="#FFCB52"/><stop offset="1" stop-color="#C9661E"/></radialGradient></defs>
   <path d="M${X(335)} ${Y(749)}V${f(T+522*k+ar)}a${f(ar)} ${f(ar)} 0 0 1 ${f(pw)} 0V${Y(749)}z" fill="url(#gPortaLuz)"/>
   ${[0,1,2].map(j=>A.brilhinho(L+(370+j*34)*k,T+(640-j*30)*k,9*k,'pisca-brilho',j*.4)).join('')}
   <image class="folha-porta" href="img/castelo-porta.webp" x="${X(335)}" y="${Y(522)}" width="${f(pw)}" height="${f(ph)}"/></g>`;
  const olhos=[[382,315],[424.5,315]].map(([ox,oy])=>`<ellipse class="palpebra" cx="${X(ox)}" cy="${Y(oy)}" rx="${f(14*k)}" ry="${f(14*k)}" fill="url(#gPalpebra)"/>`).join('');
  const coruja=`<g class="coruja-pisca"><defs><linearGradient id="gPalpebra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9C6A3C"/><stop offset=".7" stop-color="#E6C9A0"/><stop offset="1" stop-color="#C9A27A"/></linearGradient></defs>${olhos}</g>`;
  return porta+coruja+letraFlutua(ax,ay,'A','#EE4F7B',0,w/240)+letraFlutua(bx,by,'B','#2490D6',1.2,w/240)+letraFlutua(cx2,cy2,'C','#3FA535',2.1,w/240)+letraFlutua(dx,dy,'D','#F7A823',.6,w/300)+letraFlutua(ex,ey,'E','#8752C8',1.7,w/300)
   +`<g class="particulas">${[0,1,2,3,4,5].map(k=>A.brilhinho(px+(k%3-1)*w*.06,py-(k>2?w*.08:0),w*.022,'sobe-brilho',k*.5)).join('')}</g>`
   +bloco(b1x,b1y,'A','#EE4F7B','#A3243F',w/300)+bloco(b2x,b2y,'B','#2490D6','#1B5E96',w/300)+bloco(b3x,b3y-w*.06,'C','#3FA535','#2B7A24',w/330);}
 if(m.id==='numeros'){const [bx,by]=P(.9,.12),[tx,ty]=P(.26,.80),[nx,ny]=P(.8,.97),tw=w*.19,nh=w*.27,nw=nh*119/300;
  const vag=[['verde',155],['amarelo',181],['azul',119]].map(([c,hh],k)=>`<image href="img/pecas/trem-${c}.webp" x="${f(k*tw*.96)}" y="${f(-tw*hh/260)}" width="${f(tw)}" height="${f(tw*hh/260)}"/>`).join('');
  const lw=tw*1.08,lh=lw*177/260;
  const trem=`<g transform="translate(${tx} ${ty})"><g class="trem-anda">${A.sombra(tw*2,2,tw*2.1,5,.6)}${vag}<g class="fumaca">${[0,1,2].map(k=>`<circle cx="${f(tw*2.88+lw*.72)}" cy="${f(-lh*1.02)}" r="${f(w*.012)}" fill="#fff" opacity=".85" style="animation-delay:${k*.9}s"/>`).join('')}</g><image href="img/pecas/trem-loco.webp" x="${f(tw*2.88)}" y="${f(-lh)}" width="${f(lw)}" height="${f(lh)}"/></g></g>`;
  const nino=`<g class="nino" transform="translate(${nx} ${ny})">${A.sombra(0,-2,nw*.45,5,.7)}<g class="nino-pula"><image href="img/pecas/nino.webp" x="${f(-nw/2)}" y="${f(-nh)}" width="${f(nw)}" height="${f(nh)}"/><g transform="translate(${f(nw*.3)} ${f(-nh*.52)})"><image class="nino-braco" href="img/pecas/nino-braco.webp" x="${f(-nh*.06)}" y="${f(-nh*.3)}" width="${f(nh*.205)}" height="${f(nh*.3)}"/></g></g></g>`;
  return trem+nino+`<g class="baloes-num">${[['#EE4F7B',0],['#FFC93C',1],['#2490D6',2]].map(([c,k])=>`<g class="flutua" style="animation-delay:-${k*.8}s"><path d="M${f(bx+k*12-12)} ${f(by+k*6)}q-12 0-12 13c0 9 8 14 12 17c4-3 12-8 12-17c0-13-12-13-12-13z" fill="${c}" stroke="#7A2A3A" stroke-width="1.2" transform="scale(1)"/><path d="M${f(bx+k*12-12)} ${f(by+k*6+30)}q-4 16 ${f(14-k*10)} 30" stroke="#7A5A4A" stroke-width="1" fill="none"/></g>`).join('')}</g>`;}
 if(m.id==='tradicoes'){const [kx,ky]=P(.2,-.12),[sx,sy]=P(.32,.62);return pipa(kx,ky,w/300)+`<path d="M${kx} ${f(ky+30*w/300)}Q${f(kx+40)} ${f(ky+120)} ${sx} ${f(sy-20)}" stroke="#fff" stroke-width="1" fill="none" opacity=".7"/>`+`<g class="particulas">${[0,1,2,3,4,5].map(k=>A.brilhinho(sx+(k%3-1)*w*.07,sy-w*.04-(k>2?w*.06:0),w*.024,'sobe-brilho',k*.45)).join('')}</g>`;}
 if(m.id==='bem-estar'){const [bx,by]=P(.62,.66);return bolhas(bx,by,7);}
 if(m.id==='emocoes'){const t=['alegria','tristeza','medo','raiva','surpresa','calma'],c=[[.32,.75],[.47,.73],[.62,.75],[.3,.89],[.47,.9],[.64,.89]];
  return t.map((k,j)=>{const [fx,fy]=P(c[j][0],c[j][1]);return florEmocao(fx,fy,w/340,k);}).join('')+A.borboleta(...P(.85,.15),w/600,'#F7B7D2','#C7B3F0',3);}
 if(m.id==='natureza'){const [mx,my]=P(.52,.86),[ax,ay]=P(.3,.5),[bx2,by2]=P(.72,.42);return muda(mx,my,w/300)+abelha(ax,ay,w/320,0)+abelha(bx2,by2,w/320,1.5)+A.borboleta(...P(.9,.3),w/640,'#FFD23F','#F7861A',1);}
 return '';}

/* ---------- caminho com pedrinhas, pegadas e estrelas ---------- */
function curva(p){let d=`M${p[0][0]} ${p[0][1]}`;for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;d+=` C${f(b[0]+(c[0]-a[0])/6)} ${f(b[1]+(c[1]-a[1])/6)} ${f(c[0]-(e[0]-b[0])/6)} ${f(c[1]-(e[1]-b[1])/6)} ${c[0]} ${c[1]}`;}return d;}
function caminho(L,alto){const d=curva(L.caminho),w=alto?44:30;
 return `<g class="caminho"><path d="${d}" stroke="#5B8F35" stroke-opacity=".22" stroke-width="${w+10}" fill="none" stroke-linecap="round" transform="translate(-3 4)"/><path d="${d}" stroke="#D9A863" stroke-width="${w+5}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="url(#gTerra)" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#FFF6DC" stroke-width="${w*.3}" fill="none" stroke-linecap="round" opacity=".5"/><path d="${d}" stroke="#C99558" stroke-width="${w*.16}" fill="none" stroke-dasharray="1 ${w*1.4}" stroke-linecap="round" opacity=".7"/><path id="trilha" d="${d}" fill="none" stroke="none"/></g>`;}
function marcasCaminho(alto){const p=$('#trilha'),Lt=p.getTotalLength(),out=[];const s=alto?1.3:1;
 for(let t=60,k=0;t<Lt-30;t+=alto?110:85,k++){const q=p.getPointAtLength(t),q2=p.getPointAtLength(t+4),ang=Math.atan2(q2.y-q.y,q2.x-q.x)*180/Math.PI;
  if(k%4===1)out.push(`<g transform="translate(${f(q.x)} ${f(q.y)}) rotate(${f(ang)}) scale(${s})" opacity=".55"><ellipse cx="-4" cy="-4" rx="3.2" ry="2" fill="#B9875A"/><ellipse cx="6" cy="4" rx="3.2" ry="2" fill="#B9875A"/></g>`);
  else if(k%4===3)out.push(`<g class="toca" data-toca="estrela" transform="translate(${f(q.x)} ${f(q.y)}) scale(${s})"><g class="tq"><circle r="14" fill="#fff" opacity="0"/><path d="M0 -8l2.4 5 5.4.8-4 3.8 1 5.4L0 4.4-4.8 7l1-5.4-4-3.8 5.4-.8z" fill="#FFD23F" stroke="#D48A0A" stroke-width="1.2" stroke-linejoin="round"/></g></g>`);
  else out.push(`<g transform="translate(${f(q.x+(k%2?6:-6))} ${f(q.y+(k%3?3:-2))}) scale(${s*.45})">${A.pedra(0,0,1)}</g>`);}
 $('#marcas').innerHTML=out.join('');}

/* ---------- Lumi (componente comum/lumi: 10 poses ilustradas) ---------- */
const lumi=window.Lumi?Lumi.criar($('#lumiGuia'),{pose:'boas-vindas',balao:'direita',aoTocar:()=>tocouLumi()}):null;
function poseLumi(n,op){if(lumi)lumi.pose(n,op||{});}

/* ---------- montar o mapa ---------- */
let L=null,alto=false,onde=-1,ocupado=false;
const mapa=$('#mapa'),svg=$('#cena'),balao=$('#balao');
function montar(){
 alto=matchMedia('(orientation: portrait)').matches;L=alto?LAYOUT.alto:LAYOUT.largo;
 mapa.classList.toggle('alto',alto);mapa.style.setProperty('--ar',`${L.W}/${L.H}`);
 svg.setAttribute('viewBox',`0 0 ${L.W} ${L.H}`);
 const [sx,sy,sr]=L.sol,[ax,ay,ar,aw]=L.arco;
 let s=A.defs()+`<image href="${L.fundo}" x="0" y="0" width="${L.W}" height="${L.H}" preserveAspectRatio="xMidYMid slice"/>`;
 // camada 1: céu
 s+=`<g class="ceu">${A.arcoIris(ax,ay,ar,aw)}${A.sol(sx,sy,sr)}`;
 s+=alto?A.nuvem(170,120,.8,{carinha:1,dur:80})+A.nuvem(820,250,.6,{dur:95,atraso:30})+A.nuvem(420,60,.5,{dur:110,atraso:60}):
   A.nuvem(240,95,.9,{carinha:1,dur:90,atraso:5})+A.nuvem(620,60,.55,{dur:110,atraso:40})+A.nuvem(1180,110,.75,{carinha:1,dur:100,atraso:70})+A.nuvem(960,200,.45,{dur:120,atraso:20});
 s+=alto?A.balao(900,300,.5,'#EE4F7B','#B8285A',0)+A.balao(120,330,.38,'#2490D6','#1B5E96',2):A.balao(110,250,.55,'#EE4F7B','#B8285A',0)+A.balao(1530,280,.42,'#3FA535','#2B7A24',2.5)+A.balao(1010,150,.3,'#FFC93C','#D48A0A',4);
 s+=A.passaros(alto?300:420,alto?200:170,1,0)+A.passaros(alto?650:1240,alto?90:60,.8,6)+`</g>`;
 // camada 3: terreno (caminho, pontes, bichinhos)
 s+=`<g class="terreno">${caminho(L,alto)}<g id="marcas"></g>${L.pontes.map(([x,y,k,a])=>A.ponte(x,y,k*(alto?1.4:1),a)).join('')}</g>`;
 // camada 4: mundos (de trás para frente) + roda-gigante atrás do parque
 const ordem=[0,1,2,3,4,5].sort((a,b)=>L.m[a][1]-L.m[b][1]);
 let mund='';
 ordem.forEach(i=>{const m=MUNDOS[i],[x,y,w]=L.m[i],h=w/m.ar;
  mund+=`<g class="mundo ${m.href?'pronto':'breve'}" data-i="${i}" role="button" tabindex="0" aria-label="${m.nome}${m.href?'':', em construção'}" style="--cor:${m.cor}">
   <ellipse class="luz" cx="${x}" cy="${f(y-h*.25)}" rx="${f(w*.62)}" ry="${f(h*.55)}" fill="url(#gBrilho)"/>
   ${A.sombra(x-w*.06,y-4,w*.5,h*.09,.9)}
   <g class="corpo"><image href="${m.img}" x="${f(x-w/2)}" y="${f(y-h)}" width="${w}" height="${f(h)}"/>${i===1?rodaGigante(...L.roda):''}${extras(m,x,y,w,i)}</g>
   <rect x="${f(x-w/2)}" y="${f(y-h)}" width="${w}" height="${f(h)}" fill="transparent"/></g>`;});
 s+=`<g class="mundos">${mund}</g>`;
 // primeiro plano: bichinhos e flores de descoberta
 s+=`<g class="decoracao">${decoracao(alto)}</g>`;
 s+=alto?`<g class="frente">${A.borboleta(220,1080,.9,'#F28AB2','#A576E0',0)}${A.borboleta(900,1330,.8,'#FFD84A','#2490D6',4)}${A.joaninha(160,1700,1.4,0)}${A.coelho(980,1760,1.5)}${A.passarinho(80,1450,1.4,'#58B3E6',0)}${A.cogumelo(60,1850,1.6)}${A.flor(1000,1880,1.5,'#EE4F7B','#B8285A',0)}${A.flor(260,1880,1.4,'#A576E0','#6A3BAA',.6)}</g>`
  :`<g class="frente">${A.borboleta(560,610,.8,'#F28AB2','#A576E0',0)}${A.borboleta(1100,610,.7,'#FFD84A','#2490D6',4)}${A.borboleta(1520,450,.6,'#A576E0','#7CC8F2',7)}${A.joaninha(600,850,1,0)}${A.coelho(1450,860,1.1)}${A.passarinho(150,640,1,'#58B3E6',0)}${A.passarinho(990,390,.8,'#F7861A',.7)}${A.cogumelo(460,875,1.2)}${A.tulipa(250,890,1.3,'#EE4F7B','#B8285A',0)}${A.flor(1240,885,1.2,'#FFD84A','#D9A400',.4)}${A.flor(720,885,1.1,'#A576E0','#6A3BAA',.8)}</g>`;
 // placas (sempre por cima dos mundos)
 s+=`<g class="placas">${MUNDOS.map((m,i)=>`<g class="placa-mundo" data-i="${i}" role="presentation">${A.placa(L.placa[i][0],L.placa[i][1]+(alto?18:0),m.placa,{pronto:!!m.href})}${m.href?'':`<g transform="translate(${L.placa[i][0]+Math.max(150,m.placa.length*11.2+44)/2+48} ${L.placa[i][1]+(alto?18:0)+2}) scale(.6)">${A.obra(0,0,1)}</g>`}</g>`).join('')}</g>`;
 svg.innerHTML=s;
 if(alto)svg.querySelectorAll('.placa').forEach(p=>p.setAttribute('transform',p.getAttribute('transform')+' scale(1.35)'));
 marcasCaminho(alto);
 svg.querySelectorAll('.mundo').forEach(g=>{const i=+g.dataset.i;g.addEventListener('click',()=>escolher(i));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();escolher(i);}});
  g.addEventListener('pointerenter',()=>{if(ocupado)return;g.classList.add('perto');if(!calmo())plim([660,880]);});g.addEventListener('pointerleave',()=>g.classList.remove('perto'));});
 svg.querySelectorAll('.placa-mundo').forEach(p=>p.addEventListener('click',()=>escolher(+p.dataset.i)));
 svg.querySelectorAll('.flor-emocao').forEach(fl=>fl.addEventListener('click',e=>{e.stopPropagation();const k=fl.dataset.emocao;fl.classList.remove('abre');void fl.getBBox();fl.classList.add('abre');plim([784,988]);
  falar({alegria:'Esta flor está alegre!',tristeza:'Esta flor está triste. Tudo bem ficar triste às vezes.',medo:'Esta flor está com medo. Um abraço ajuda!',raiva:'Esta flor está com raiva. Vamos respirar fundo juntos?',surpresa:'Esta flor levou um susto. Que surpresa!',calma:'Esta flor está calminha.'}[k]);}));
 const p=onde<0?L.ini:pontoDo(onde);posLumi(p,false);
}
function pontoDo(i){const [x,y]=L.m[i];return [x-(alto?40:20)-L.m[i][2]*.42,y-(alto?80:60)];}
function posLumi([x,y],anim,depois){const g=$('#lumiGuia');g.dataset.x=x;g.dataset.y=y;const w=L.W*(alto?.19:.095),h=w*990/926,l=((x-w*.5)/L.W*100)+'%',t=((y-h*.92)/L.H*100)+'%';
 if(anim&&lumi&&!calmo())return lumi.voarAte(l,t,{ms:1050,depois:depois||'apontando',espelhar:false});g.style.transition='none';g.style.left=l;g.style.top=t;return Promise.resolve();}

/* ---------- som e voz (mesmas chaves das Letras: bcl:som e bcl:acc.calmo) ---------- */
const ler=(k,d)=>{try{const v=localStorage.getItem('bcl:'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},gravar=(k,v)=>{try{localStorage.setItem('bcl:'+k,JSON.stringify(v))}catch(e){}};
function calmo(){const a=ler('acc',null);if(a&&typeof a.calmo==='boolean')return a.calmo;return matchMedia('(prefers-reduced-motion: reduce)').matches;}
function somLigado(){return ler('som',true)!==false;}
let volume=+(ler('vol',0.7));
let ctx=null;function plim(n){if(!somLigado())return;try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();const t0=ctx.currentTime,v=(calmo()?.04:.08)*volume*1.4;n.forEach((fr,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),t=t0+i*.09;o.type='sine';o.frequency.value=fr;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.5);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.55);});}catch(e){}}
let voz=null;const VOZ_FEM=/francisca|thalita|maria|luciana|leila|yara|vit[oó]ria|brenda|elza|fernanda|giovanna|manuela|let[ií]cia|raquel|camila|joana|google portugu[eê]s|female|feminin|mulher/i,VOZ_MASC=/daniel|ant[oô]nio|felipe|val[eé]rio|humberto|donato|f[aá]bio|julio|nicolau|male|masculin|homem/i;
function acharVoz(){const v=('speechSynthesis' in window)?speechSynthesis.getVoices():[];const br=v.filter(x=>/^pt[-_]BR/i.test(x.lang)),pt=v.filter(x=>/^pt/i.test(x.lang));const PREF=['francisca','thalita','google','luciana','maria'],nota=x=>{const n=x.name.toLowerCase(),i=PREF.findIndex(p=>n.includes(p));return (i<0?9:i)-(/natural|online|neural/.test(n)?.5:0);},fem=l=>l.filter(x=>VOZ_FEM.test(x.name)&&!/\bmale\b/i.test(x.name)).sort((a,b)=>nota(a)-nota(b))[0]||null,neutra=l=>l.find(x=>!VOZ_MASC.test(x.name))||null;voz=fem(br)||fem(pt)||neutra(br)||neutra(pt)||null;}
if('speechSynthesis' in window){acharVoz();speechSynthesis.onvoiceschanged=acharVoz;}
let ultimaFala='';
function falar(t,semBalao){ultimaFala=t;if(!semBalao)mostrarBalao(t);if(!somLigado()||!('speechSynthesis' in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='pt-BR';if(voz)u.voice=voz;u.rate=.92;u.pitch=voz&&VOZ_FEM.test(voz.name)?1.15:1.35;u.volume=volume;speechSynthesis.speak(u);}
function falaFora(t){try{if(window.top===window)return false;const pf=parent.document.getElementById('pcFala');if(!pf)return false;pf.querySelector('.pc-fala-texto').textContent=t.toUpperCase();pf.hidden=false;pf.classList.remove('pc-pisca');void pf.offsetWidth;pf.classList.add('pc-pisca');return true;}catch(e){return false;}}
function mostrarBalao(t){if(falaFora(t))return;const g=$('#lumiGuia'),r=mapa.getBoundingClientRect(),k=r.width/L.W;let x=+g.dataset.x*k,y=+g.dataset.y*k;
 balao.textContent=t.toUpperCase();balao.classList.add('mostra');
 const vx0=Math.max(0,-r.left),vw=Math.min(r.width,innerWidth),bw=Math.min(balao.offsetWidth,vw-20),esq=x>vx0+vw*.6;
 let bx=esq?x-bw-30*k:x+40*k;bx=Math.max(vx0+10,Math.min(bx,vx0+vw-bw-10));const bb=document.querySelector('.barra'),topo=bb?bb.getBoundingClientRect().bottom-r.top+8:10;let by=Math.max(topo,y-(alto?150:110)*k-balao.offsetHeight*.5);
 if(alto&&by+balao.offsetHeight>y-150*k){by=topo;}if(onde>=0){const wg=svg.querySelector(`.mundo[data-i="${onde}"] image`);if(wg){const wr=wg.getBoundingClientRect(),bh=balao.offsetHeight,bate=(X,Y)=>!(X+bw<wr.left-r.left||X>wr.right-r.left||Y+bh<wr.top-r.top||Y>wr.bottom-r.top);
  if(bate(bx,by)){const cands=[[x-bw-30*k,by],[x+40*k,by],[bx,topo],[bx,wr.bottom-r.top+10],[bx,wr.top-r.top-bh-10]];for(const [cx,cy] of cands){const X=Math.max(vx0+10,Math.min(cx,vx0+vw-bw-10)),Y=Math.max(topo,Math.min(cy,r.height-bh-10));if(!bate(X,Y)){bx=X;by=Y;break;}}}}}
 balao.style.left=bx+'px';balao.style.top=by+'px';balao.classList.toggle('cauda-dir',esq);
 clearTimeout(mostrarBalao.t);mostrarBalao.t=setTimeout(()=>balao.classList.remove('mostra'),Math.max(4500,t.length*85));}

/* ---------- escolher um mundo ---------- */
const espera=ms=>new Promise(r=>setTimeout(r,ms));
async function escolher(i){if(ocupado)return;ocupado=true;const m=MUNDOS[i],g=svg.querySelector(`.mundo[data-i="${i}"]`);
 svg.querySelectorAll('.mundo').forEach(x=>x.classList.remove('escolhido'));void g.getBBox();g.classList.add('escolhido');
 plim(m.href?[660,880,1320]:[523,659,784]);posLumi(pontoDo(i),true,m.href?'comemorando':'explicando');onde=i;
 await espera(calmo()?100:1100);
 brilhos(g);falar(m.fala);
 if(m.href){await espera(calmo()?600:2600);entrar(i);}
 ocupado=false;}
function entrar(i){const m=MUNDOS[i],[x,y,w]=L.m[i];plim([880,1320,1760]);
 const ir=()=>{try{(window.top||window).location.href=new URL(m.href,location.href).href}catch(e){location.href=m.href}};
 if(calmo()){ir();return;}
 mapa.style.setProperty('--zx',(x/L.W*100)+'%');mapa.style.setProperty('--zy',((y-w*.4)/L.H*100)+'%');mapa.classList.add('entrando');
 setTimeout(ir,900);}
function brilhos(g){if(calmo())return;const r=g.getBoundingClientRect(),mr=mapa.getBoundingClientRect();for(let k=0;k<9;k++){const s=document.createElement('span');s.className='estrela-voa';s.style.left=(r.left-mr.left+r.width*(.15+.7*Math.random()))+'px';s.style.top=(r.top-mr.top+r.height*(.2+.4*Math.random()))+'px';s.style.setProperty('--dx',((Math.random()-.5)*80)+'px');s.style.animationDelay=(k*.05)+'s';mapa.appendChild(s);setTimeout(()=>s.remove(),1400);}}

/* ---------- toques de descoberta pelo mapa ---------- */
const FALAS={pato:['Quá, quá! A mamãe pata e os patinhos estão nadando!','Conte os patinhos: um, dois, três!'],sapo:['Croac! O sapinho pulou na folha!'],casinha:['Quem mora nesta casinha de cogumelo? Toc, toc!'],esquilo:['O esquilo achou uma semente!'],poste:['A lanterna acendeu! Que luz bonita!'],carrinho:['Um carrinho cheio de flores para você!'],sol:['Bom dia, sol!','O sol deu um sorriso para você!'],nuvem:['Olha! A nuvem parece um carneirinho!','A nuvem é fofinha como algodão!','Plic, plic! Uma chuvinha!'],arco:['Vermelho, laranja, amarelo, verde, azul e roxo!'],balao:['O balão está voando bem alto!'],
 arvore:['Caiu uma frutinha!','A árvore balançou!'],flor:['A flor se abriu!','Que flor cheirosa!'],arbusto:['Tem alguém escondido aí?'],cogumelo:['Um cogumelo com pintinhas!','Surpresa! Uma estrelinha saiu do cogumelo!'],estrela:['Você achou uma estrela!'],
 borboleta:['A borboleta levantou voo!'],joaninha:['Uma joaninha! Conte as pintinhas: um, dois, três, quatro!'],coelho:['O coelho deu um pulinho!'],passarinho:['Piu, piu! Um passarinho!'],muda:['A plantinha cresceu! Obrigado por regar!']};
const vez={};const frase=k=>{const l=FALAS[k]||['Que legal!'];vez[k]=((vez[k]??-1)+1)%l.length;return l[vez[k]];};
const SONS={pato:[660,622,660],sapo:[330,247],casinha:[784,659,523],esquilo:[1175,1397],poste:[1047,1319],carrinho:[523,659],sol:[523,659,784],nuvem:[880,740,660],arco:[523,587,659,698,784,880],balao:[660,880],arvore:[392,330],flor:[784,988],arbusto:[440,554],cogumelo:[988,1319],estrela:[1047,1319,1568],borboleta:[1175,1568],joaninha:[880,988],coelho:[523,784],passarinho:[1568,1760,1568],muda:[523,659,784,1047]};
svg.addEventListener('click',e=>{const a=e.target.closest('[data-toca]');if(!a||ocupado)return;const k=a.dataset.toca,tq=a.querySelector('.tq')||a;
 tq.classList.remove('ai');void tq.getBBox();tq.classList.add('ai');setTimeout(()=>tq.classList.remove('ai'),1300);plim(SONS[k]||[660,880]);
 if(k==='estrela'||k==='cogumelo')brilhos(a);
 if(k==='nuvem'&&!calmo()){const g=a.querySelector('.tq');for(let n=0;n<6;n++){const d=document.createElementNS('http://www.w3.org/2000/svg','path');d.setAttribute('d',`M${-50+n*20} ${26+(n%2)*6}q-5 8 0 11q5-3 0-11z`);d.setAttribute('fill','#58C7E8');d.setAttribute('class','gota');d.style.animationDelay=(n*.08)+'s';g.appendChild(d);setTimeout(()=>d.remove(),1500);}}
 falar(frase(k));});
function tocouLumi(){plim([988,1319,1568,1976]);poseLumi('estrela');setTimeout(()=>poseLumi(onde>=0?'explicando':'boas-vindas'),1600);
 falar(['Oi! Eu sou a Lumi! Toque num lugar do mapa para brincar!','Plim! Um pouco de pó de fada para você!','Hi, hi! Isso faz cócegas!'][(vez.lumi=((vez.lumi??-1)+1)%3)]);}

/* ---------- interface ---------- */
const bSom=$('#bSom'),bCalmo=$('#bCalmo');
function atualizarBotoes(){bSom.setAttribute('aria-pressed',String(somLigado()));bCalmo.setAttribute('aria-pressed',String(calmo()));document.documentElement.classList.toggle('me-calmo',calmo());$('#vol').value=volume;}
bSom.onclick=()=>{gravar('som',!somLigado());if(!somLigado()&&'speechSynthesis' in window)speechSynthesis.cancel();atualizarBotoes();if(somLigado())falar('Som ligado!',true);};
bCalmo.onclick=()=>{const a=ler('acc',{})||{};a.calmo=!calmo();gravar('acc',a);atualizarBotoes();falar(calmo()?'Modo calmo ligado. Menos movimento e sons mais baixinhos.':'Modo calmo desligado.');};
$('#vol').addEventListener('input',e=>{volume=+e.target.value;gravar('vol',volume);});
$('#bTela').onclick=()=>{const el=document.documentElement;if(!document.fullscreenElement){(el.requestFullscreen||el.webkitRequestFullscreen||function(){}).call(el);}else{(document.exitFullscreen||document.webkitExitFullscreen).call(document);}};
$('#bInicio').onclick=()=>{onde=-1;posLumi(L.ini,true,'acenando');falar('Voltei para o começo do mapa! Escolha um lugar para brincar.');};
$('#bOuvir').onclick=()=>falar(ultimaFala||'Olá! Eu sou a fadinha Lumi. Toque num lugar do mapa para brincar!');
atualizarBotoes();
let ult=null;function ver(){const a=matchMedia('(orientation: portrait)').matches;if(a!==ult){ult=a;montar();}}
addEventListener('resize',ver);ver();
setTimeout(()=>{if(onde<0)falar('Olá! Eu sou a fadinha Lumi. Toque num lugar do mapa para brincar!',false)},900);
window.MAPA={MUNDOS,LAYOUT,montar};
})();

/* dentro da página completa: "Para adultos" leva às seções da própria página */
if(window.top!==window){document.documentElement.classList.add('embutido');const a=document.querySelector('.adultos');if(a){a.href='pagina-completa.html#orientacoes';a.target='_top';}}
