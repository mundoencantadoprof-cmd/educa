/* Mundo Encantado: peças de desenho reutilizáveis (SVG).
   Luz vem do alto à direita: brilho em cima/direita, sombra embaixo/esquerda.
   Cada função devolve um texto SVG. O ponto (x,y) é o pé do objeto, no chão.
   Guia completo: guia-de-arte.md na pasta do projeto. */
(function(){
'use strict';
const A={};
let uid=0;const id=p=>p+(++uid);
const f=n=>Math.round(n*10)/10;
A.f=f;

/* ---------- degradês e filtros comuns (uma vez por página) ---------- */
A.defs=()=>`<defs>
<linearGradient id="gCeu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E9FEA"/><stop offset=".45" stop-color="#8ED0FA"/><stop offset=".78" stop-color="#D6F0FF"/><stop offset="1" stop-color="#FFF4D6"/></linearGradient>
<radialGradient id="gHalo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6C9" stop-opacity=".95"/><stop offset=".45" stop-color="#FFE9A0" stop-opacity=".35"/><stop offset="1" stop-color="#FFE9A0" stop-opacity="0"/></radialGradient>
<radialGradient id="gSol" cx=".62" cy=".35" r=".7"><stop offset="0" stop-color="#FFF3A6"/><stop offset=".6" stop-color="#FFD23F"/><stop offset="1" stop-color="#F7A823"/></radialGradient>
<linearGradient id="gNuvem" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".62" stop-color="#F4FAFF"/><stop offset="1" stop-color="#CFE3F6"/></linearGradient>
<linearGradient id="gMontL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C3CCF0"/><stop offset="1" stop-color="#DCE6FA"/></linearGradient>
<linearGradient id="gMontM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9DBFE6"/><stop offset="1" stop-color="#C4DDF2"/></linearGradient>
<linearGradient id="gMontP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#86C79A"/><stop offset="1" stop-color="#B3DDB0"/></linearGradient>
<linearGradient id="gColina1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A6DC7C"/><stop offset="1" stop-color="#8CCD62"/></linearGradient>
<linearGradient id="gColina2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9AD670"/><stop offset="1" stop-color="#76BF4F"/></linearGradient>
<linearGradient id="gGrama" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9BD86C"/><stop offset=".5" stop-color="#84CB58"/><stop offset="1" stop-color="#69B747"/></linearGradient>
<linearGradient id="gGramaP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FBE4B"/><stop offset="1" stop-color="#4E9E3A"/></linearGradient>
<linearGradient id="gAgua" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7FE3EC"/><stop offset=".5" stop-color="#4FCBDB"/><stop offset="1" stop-color="#2FB0C6"/></linearGradient>
<linearGradient id="gCachoeira" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9FCFF"/><stop offset="1" stop-color="#9FE6F0"/></linearGradient>
<linearGradient id="gTerra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F8E3B4"/><stop offset="1" stop-color="#EFCF91"/></linearGradient>
<linearGradient id="gMadeira" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DDA266"/><stop offset="1" stop-color="#B87A3E"/></linearGradient>
<linearGradient id="gMadeiraClara" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F1CB92"/><stop offset="1" stop-color="#D9A863"/></linearGradient>
<linearGradient id="gPedra" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4E8EF"/><stop offset="1" stop-color="#A9B3C4"/></linearGradient>
<linearGradient id="gPedraCastelo" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF7EA"/><stop offset="1" stop-color="#EBD9C0"/></linearGradient>
<radialGradient id="gCopa" cx=".68" cy=".28" r=".85"><stop offset="0" stop-color="#9BE06A"/><stop offset=".55" stop-color="#5DB843"/><stop offset="1" stop-color="#3E8F2F"/></radialGradient>
<radialGradient id="gCopa2" cx=".68" cy=".28" r=".85"><stop offset="0" stop-color="#B7E86E"/><stop offset=".55" stop-color="#7CC64A"/><stop offset="1" stop-color="#4E9E36"/></radialGradient>
<radialGradient id="gCopaEsc" cx=".68" cy=".28" r=".85"><stop offset="0" stop-color="#6FCB6A"/><stop offset=".6" stop-color="#3A9A4A"/><stop offset="1" stop-color="#26703A"/></radialGradient>
<radialGradient id="gArbusto" cx=".68" cy=".25" r=".9"><stop offset="0" stop-color="#8EDB64"/><stop offset=".6" stop-color="#52AE3E"/><stop offset="1" stop-color="#357F2B"/></radialGradient>
<radialGradient id="gSombra" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#1E4A1A" stop-opacity=".42"/><stop offset=".6" stop-color="#1E4A1A" stop-opacity=".18"/><stop offset="1" stop-color="#1E4A1A" stop-opacity="0"/></radialGradient>
<radialGradient id="gBrilho" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF8C8" stop-opacity=".95"/><stop offset="1" stop-color="#FFF8C8" stop-opacity="0"/></radialGradient>
<linearGradient id="gNevoa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="1" stop-color="#FFFFFF" stop-opacity=".55"/></linearGradient>
<pattern id="pGrama" width="46" height="34" patternUnits="userSpaceOnUse"><path d="M8 26q1-6 3-8M11 27q0-5-1-9M30 14q1-5 3-7M33 15q0-4-1-8" stroke="#5DAE3E" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".45"/><circle cx="40" cy="28" r="1.2" fill="#B9E890" opacity=".7"/><circle cx="20" cy="6" r="1" fill="#B9E890" opacity=".6"/></pattern>
<pattern id="pTijolo" width="22" height="12" patternUnits="userSpaceOnUse"><path d="M0 12h22M0 6h22M6 0v6M17 6v6" stroke="#D8C2A2" stroke-width="1" fill="none" opacity=".7"/></pattern>
</defs>`;

/* ---------- utilidades ---------- */
A.sombra=(x,y,rx,ry,op)=>`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="url(#gSombra)" opacity="${op??1}"/>`;
A.brilhinho=(x,y,r,cls,d)=>`<path class="${cls||'pisca'}" style="animation-delay:${d||0}s" d="M${f(x)} ${f(y-r)}q${f(r*.18)} ${f(r*.82)} ${f(r)} ${f(r)}q${f(-r*.82)} ${f(r*.18)} ${f(-r)} ${f(r)}q${f(-r*.18)} ${f(-r*.82)} ${f(-r)} ${f(-r)}q${f(r*.82)} ${f(-r*.18)} ${f(r)} ${f(-r)}z" fill="#FFF6B8"/>`;

/* ---------- céu ---------- */
A.sol=(x,y,r)=>`<g transform="translate(${x} ${y})"><circle r="${r*3.4}" fill="url(#gHalo)"/>
<g class="toca" data-toca="sol"><g class="tq"><g class="gira-lento">${Array.from({length:14},(_,i)=>`<path d="M${-r*.16} ${-r*1.12}Q0 ${-r*1.62} ${r*.16} ${-r*1.12}z" fill="${i%2?'#FFC93C':'#FFE27A'}" transform="rotate(${i*360/14})"/>`).join('')}</g>
<circle r="${r}" fill="url(#gSol)"/><path d="M${-r*.62} ${-r*.5}a${r*.8} ${r*.8} 0 0 1 ${r*.7} ${-r*.36}" stroke="#FFF9D2" stroke-width="${r*.12}" fill="none" stroke-linecap="round" opacity=".85"/>
<g class="olhos-sol"><path d="M${-r*.42} ${-r*.08}q${r*.13} ${-r*.17} ${r*.26} 0" stroke="#A3561B" stroke-width="${r*.09}" fill="none" stroke-linecap="round"/><path d="M${r*.16} ${-r*.08}q${r*.13} ${-r*.17} ${r*.26} 0" stroke="#A3561B" stroke-width="${r*.09}" fill="none" stroke-linecap="round"/></g>
<path d="M${-r*.3} ${r*.2}q${r*.3} ${r*.34} ${r*.6} 0q${-r*.3} ${r*.1} ${-r*.6} 0z" fill="#D9485F" stroke="#A3561B" stroke-width="${r*.06}" stroke-linejoin="round"/>
<ellipse cx="${-r*.56}" cy="${r*.18}" rx="${r*.15}" ry="${r*.09}" fill="#FF8E8E" opacity=".6"/><ellipse cx="${r*.56}" cy="${r*.18}" rx="${r*.15}" ry="${r*.09}" fill="#FF8E8E" opacity=".6"/></g></g></g>`;

A.nuvem=(x,y,s,o={})=>{const k=o.carinha;return `<g transform="translate(${x} ${y}) scale(${s})"><g class="deriva" style="animation-duration:${o.dur||70}s;animation-delay:-${o.atraso||0}s"><g class="toca" data-toca="nuvem"><g class="tq">
<path d="M-92 18c-16 0-22-22-6-30c-4-22 22-34 38-22c8-26 46-32 60-8c16-14 44-4 44 18c22-2 34 22 20 36c-4 4-10 6-16 6z" fill="url(#gNuvem)"/>
<path d="M-90 14c40 10 120 10 152 0" stroke="#C3DAF0" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>
<path d="M-50 -26c6-10 20-14 30-8M20 -32c8-6 20-4 26 4" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round"/>
${k?`<g class="pisca-olho"><path d="M-14 0q4 4 8 0M12 0q4 4 8 0" stroke="#6A7BA6" stroke-width="2.6" fill="none" stroke-linecap="round"/></g><path d="M-4 8q6 5 12 0" stroke="#6A7BA6" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="-22" cy="7" rx="6" ry="3.4" fill="#FFB3C7" opacity=".7"/><ellipse cx="30" cy="7" rx="6" ry="3.4" fill="#FFB3C7" opacity=".7"/>`:''}
</g></g></g></g>`;};

A.arcoIris=(cx,cy,r,w)=>{const c=['#F07A9B','#F7B04A','#F8DC5A','#7CCB5A','#58B3E6','#9C7BDA'],gm=id('arcg'),mk=id('arcm');return `<defs><linearGradient id="${gm}" gradientUnits="userSpaceOnUse" x1="0" y1="${cy-r}" x2="0" y2="${cy}"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="${mk}" maskUnits="userSpaceOnUse" x="${cx-r-20}" y="${cy-r-20}" width="${2*r+40}" height="${r+40}"><rect x="${cx-r-20}" y="${cy-r-20}" width="${2*r+40}" height="${r+40}" fill="url(#${gm})"/></mask></defs><g class="toca" data-toca="arco" opacity=".88" mask="url(#${mk})"><g class="tq">${c.map((k,i)=>`<path class="faixa" style="animation-delay:${i*.08}s" d="M${cx-r+i*w} ${cy}A${r-i*w} ${r-i*w} 0 0 1 ${cx+r-i*w} ${cy}" stroke="${k}" stroke-width="${w+.6}" fill="none"/>`).join('')}<path d="M${cx-r+w*.3} ${cy}A${r-w*.3} ${r-w*.3} 0 0 1 ${cx+r-w*.3} ${cy}" stroke="#fff" stroke-width="2.4" fill="none" opacity=".5"/></g></g>`;};

A.balao=(x,y,s,c1,c2,d)=>{const g=id('bal');return `<g transform="translate(${x} ${y}) scale(${s})"><g class="flutua" style="animation-delay:-${d||0}s"><g class="toca" data-toca="balao"><g class="tq">
<defs><radialGradient id="${g}" cx=".68" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="${c1}" stop-opacity="0"/></radialGradient></defs>
<path d="M0 -92c-34 0-52 24-52 50c0 26 30 44 40 60h24c10-16 40-34 40-60c0-26-18-50-52-50z" fill="${c1}" stroke="${c2}" stroke-width="2.4"/>
<path d="M0 -92c-14 0-22 24-22 50c0 26 12 44 16 60M0 -92c14 0 22 24 22 50c0 26-12 44-16 60" fill="${c2}" opacity=".55"/>
<path d="M-50 -48q50 16 100 0" stroke="#fff" stroke-width="5" fill="none" opacity=".8" stroke-dasharray="2 9" stroke-linecap="round"/>
<path d="M0 -92c-34 0-52 24-52 50c0 26 30 44 40 60h24c10-16 40-34 40-60c0-26-18-50-52-50z" fill="url(#${g})"/>
<path d="M-12 18l-3 16M12 18l3 16" stroke="#8A5A2B" stroke-width="1.8"/><path d="M-16 34h32l-3 16h-26z" fill="url(#gMadeira)" stroke="#7A4A22" stroke-width="2" stroke-linejoin="round"/><path d="M-15 40h30" stroke="#7A4A22" stroke-width="1.2"/>
</g></g></g></g>`;};

A.passaros=(x,y,s,d)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="voa-passaro" style="animation-delay:-${d||0}s"><path class="asa-bate" d="M0 0q8-9 16-2q8-7 16 2" stroke="#46557F" stroke-width="3" fill="none" stroke-linecap="round"/><path class="asa-bate" style="animation-delay:-.2s" d="M30 14q6-7 12-1q6-6 12 1" stroke="#46557F" stroke-width="2.6" fill="none" stroke-linecap="round"/></g></g>`;

/* ---------- paisagem ---------- */
A.pinheiro=(x,y,s,c)=>{c=c||'gCopaEsc';return `<g transform="translate(${x} ${y}) scale(${s})">${A.sombra(-6,0,22,5,.8)}<path d="M-3 0v-14h6v14z" fill="#7A4A22"/><path d="M0 -78c8 10 16 22 24 34c-6 2-10 2-14 1c6 10 14 18 20 27c-20 6-40 6-60 0c6-9 14-17 20-27c-4 1-8 1-14-1c8-12 16-24 24-34z" fill="url(#${c})" stroke="#24603A" stroke-width="2" stroke-linejoin="round"/><path d="M4 -66q6 8 10 16M8 -40q6 8 10 14" stroke="#9BE08A" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/></g>`;};

A.arvore=(x,y,s,o={})=>{const c=o.cor||'gCopa',fr=o.frutas;return `<g transform="translate(${x} ${y}) scale(${s})">${A.sombra(-14,2,46,9)}
<g class="toca" data-toca="arvore"><g class="tq balanca-leve" style="animation-delay:-${o.d||0}s">
<path d="M-8 2c2-16 2-34-2-52h18c-4 18-4 36-2 52z" fill="#9A6234" stroke="#6E441E" stroke-width="2" stroke-linejoin="round"/><path d="M-1 -10c1-12 1-22-1-34M-6 -46q-12-6-18-16M5 -44q10-4 16-14" stroke="#6E441E" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M-48 -54c-14-4-18-26-4-34c-4-20 18-34 34-24c6-18 34-22 44-4c18-6 36 10 28 28c16 6 14 30-4 34c-4 12-22 16-32 8c-10 10-30 10-38 0c-12 6-28 2-28-8z" fill="url(#${c})" stroke="#2F7D25" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M-30 -92c6-10 18-12 26-6M14 -100c10-4 20 0 24 8M34 -74c8 0 12 6 12 12" stroke="#C8F09A" stroke-width="4" fill="none" stroke-linecap="round" opacity=".75"/>
<path d="M-40 -62q12 6 26 2M2 -58q14 6 30 0" stroke="#2F7D25" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".5"/>
${fr?`<g class="frutas">${[[-30,-70],[-4,-86],[22,-66],[40,-84],[-14,-56],[8,-102]].map(([a,b],i)=>`<g class="fruta-b" style="animation-delay:-${i*.4}s"><path d="M${a} ${b-5}q2-4 5-4" stroke="#6E441E" stroke-width="1.4" fill="none"/><circle cx="${a}" cy="${b}" r="5.6" fill="${fr}" stroke="#A3243F" stroke-width="1.2"/><circle cx="${a+1.8}" cy="${b-2}" r="1.6" fill="#fff" opacity=".7"/></g>`).join('')}</g>`:''}
</g></g></g>`;};

A.arbusto=(x,y,s,o={})=>`<g transform="translate(${x} ${y}) scale(${s})">${A.sombra(-6,1,40,8)}<g class="toca" data-toca="arbusto"><g class="tq">
<path d="M-38 0c-10-2-12-16-2-22c-2-14 14-22 24-14c6-12 26-12 32 0c12-6 26 4 22 16c10 4 8 20-4 20z" fill="url(#gArbusto)" stroke="#2F7D25" stroke-width="2" stroke-linejoin="round"/>
<path d="M-22 -26c4-6 12-8 18-4M14 -28c6-2 12 2 14 6" stroke="#C8F09A" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".7"/>
${o.flores?o.flores.map(([a,b,c])=>`<g transform="translate(${a} ${b})"><circle r="3.4" cx="-3" fill="${c}"/><circle r="3.4" cx="3" fill="${c}"/><circle r="3.4" cy="-3" fill="${c}"/><circle r="3.4" cy="3" fill="${c}"/><circle r="2.2" fill="#FFD23F"/></g>`).join(''):''}
</g></g></g>`;

A.flor=(x,y,s,c,b,d)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="toca" data-toca="flor"><g class="tq balanca" style="animation-delay:-${d||0}s"><path d="M0 0c-1-8 1-16 0-24" stroke="#3F8F2E" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M0 -8c-8-2-12-8-12-12c6 0 10 4 12 12zM0 -12c6-2 10-6 10-10c-5 0-9 4-10 10z" fill="#5DB843" stroke="#2F7D25" stroke-width="1"/>
<g transform="translate(0 -28)">${[0,72,144,216,288].map(a=>`<path d="M0 0c-5-4-6-11-1-14c2-1 4-1 5 0c5 3 4 10-4 14z" fill="${c}" stroke="${b}" stroke-width="1.1" transform="rotate(${a})"/>`).join('')}<circle r="4" fill="#FFC93C" stroke="#D48A0A" stroke-width="1"/><circle cx="1.2" cy="-1.2" r="1.3" fill="#FFF3B0"/></g></g></g></g>`;

A.tulipa=(x,y,s,c,b,d)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="toca" data-toca="flor"><g class="tq balanca" style="animation-delay:-${d||0}s"><path d="M0 0c-1-10 1-18 0-26" stroke="#3F8F2E" stroke-width="2.6" fill="none"/><path d="M0 -4c-10-4-12-14-10-20c6 4 9 10 10 20z" fill="#5DB843" stroke="#2F7D25" stroke-width="1"/><path d="M-8 -36c0 10 4 12 8 12s8-2 8-12l-4 4-4-6-4 6z" fill="${c}" stroke="${b}" stroke-width="1.2" stroke-linejoin="round"/><path d="M3 -33q2 4 1 7" stroke="#fff" stroke-width="1.4" fill="none" opacity=".6"/></g></g></g>`;

A.cogumelo=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${A.sombra(-3,1,14,4)}<g class="toca" data-toca="cogumelo"><g class="tq"><path d="M-5 0c1-6 1-10 0-14h10c-1 4-1 8 0 14z" fill="#FFF3E2" stroke="#D2B48C" stroke-width="1.2"/><path d="M-16 -12c0-12 8-20 16-20s16 8 16 20c-10 3-22 3-32 0z" fill="#E8484F" stroke="#A32630" stroke-width="1.6"/><g fill="#fff"><ellipse cx="-7" cy="-21" rx="3.4" ry="2.6"/><ellipse cx="6" cy="-24" rx="2.6" ry="2"/><ellipse cx="10" cy="-15" rx="2.2" ry="1.8"/></g></g></g></g>`;

A.pedra=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${A.sombra(-4,1,20,4,.7)}<path d="M-18 0c-2-8 4-16 14-16c8-2 16 2 18 10c2 4 0 6-2 6z" fill="url(#gPedra)" stroke="#8792A6" stroke-width="1.4"/><path d="M-4 -12q6-2 10 2" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/></g>`;

A.cerca=(x1,y1,x2,y2,n)=>{n=n||6;let s='';for(let i=0;i<=n;i++){const t=i/n,x=x1+(x2-x1)*t,y=y1+(y2-y1)*t;s+=`<path d="M${f(x-4)} ${f(y)}v-24l4-5 4 5v24z" fill="url(#gMadeiraClara)" stroke="#A8763F" stroke-width="1.3" stroke-linejoin="round"/>`;}
return `<g>${A.sombra((x1+x2)/2-6,(y1+y2)/2+2,Math.abs(x2-x1)/2+10,5,.6)}<path d="M${x1} ${y1-16}L${x2} ${y2-16}M${x1} ${y1-7}L${x2} ${y2-7}" stroke="#C99558" stroke-width="4" stroke-linecap="round"/>${s}</g>`;};

A.ponte=(x,y,s,ang)=>`<g transform="translate(${x} ${y}) rotate(${ang||0}) scale(${s})">${A.sombra(-6,10,76,10,.5)}
<path d="M-70 4q70-26 140 0v10q-70-24-140 0z" fill="#8A5A2B"/>
${Array.from({length:11},(_,i)=>{const t=-60+i*12,yy=4-26*(1-Math.pow(t/70,2))*.95;return `<path d="M${t-5.4} ${f(yy)}h10.8v10h-10.8z" fill="url(#gMadeira)" stroke="#7A4A22" stroke-width="1.2" transform="rotate(${f(-t*.32)} ${t} ${f(yy)})"/>`}).join('')}
<path d="M-66 -12q66-32 132 0" stroke="#A86A3C" stroke-width="4" fill="none" stroke-linecap="round"/>${[-62,-32,0,32,62].map(t=>`<path d="M${t} ${f(4-26*(1-Math.pow(t/70,2))*.95)}v-16" stroke="#8A5A2B" stroke-width="4" stroke-linecap="round"/>`).join('')}
<path d="M-66 -12q66-32 132 0" stroke="#E3B074" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>`;

/* ---------- bichinhos ---------- */
A.borboleta=(x,y,s,c1,c2,d)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="passeia" style="animation-delay:-${d||0}s"><g class="toca" data-toca="borboleta"><g class="tq"><circle r="24" fill="#fff" opacity="0"/>
<g class="asa-b"><path d="M0 -2c-6-14-24-20-26-8c-2 10 12 14 26 8z" fill="${c1}" stroke="#4A3A78" stroke-width="1.3"/><path d="M0 0c-14 2-20 14-12 18c6 2 12-8 12-18z" fill="${c2}" stroke="#4A3A78" stroke-width="1.3"/><circle cx="-14" cy="-8" r="3.2" fill="#fff" opacity=".85"/><circle cx="-8" cy="9" r="2" fill="#fff" opacity=".8"/></g>
<g transform="scale(-1 1)"><g class="asa-b"><path d="M0 -2c-6-14-24-20-26-8c-2 10 12 14 26 8z" fill="${c1}" stroke="#4A3A78" stroke-width="1.3"/><path d="M0 0c-14 2-20 14-12 18c6 2 12-8 12-18z" fill="${c2}" stroke="#4A3A78" stroke-width="1.3"/><circle cx="-14" cy="-8" r="3.2" fill="#fff" opacity=".85"/><circle cx="-8" cy="9" r="2" fill="#fff" opacity=".8"/></g></g>
<path d="M0 -9c2 6 2 14 0 20c-2-6-2-14 0-20z" fill="#4A3A78" stroke="#4A3A78" stroke-width="2" stroke-linejoin="round"/><path d="M0 -9q-3-6-7-7M0 -9q3-6 7-7" stroke="#4A3A78" stroke-width="1.2" fill="none" stroke-linecap="round"/><circle cx="-7" cy="-16" r="1.4" fill="#4A3A78"/><circle cx="7" cy="-16" r="1.4" fill="#4A3A78"/></g></g></g></g>`;

A.joaninha=(x,y,s,d)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="anda-joaninha" style="animation-delay:-${d||0}s"><g class="toca" data-toca="joaninha"><g class="tq">${A.sombra(0,6,12,3)}<path d="M-11 2c0-10 5-14 11-14s11 4 11 14c-6 3-16 3-22 0z" fill="#E8484F" stroke="#8E1F2A" stroke-width="1.4"/><path d="M0 -12v14" stroke="#8E1F2A" stroke-width="1.2"/><g fill="#2A2238"><circle cx="-5" cy="-5" r="2.2"/><circle cx="5" cy="-4" r="2.2"/><circle cx="-6" cy="1" r="1.6"/><circle cx="6" cy="1" r="1.6"/></g><path d="M7 -10c4-4 10-4 10 2c0 4-6 5-10 2z" fill="#2A2238"/><circle cx="12" cy="-9" r="1.4" fill="#fff"/><path d="M-6 -9q3-2 5-1" stroke="#fff" stroke-width="1.4" fill="none" opacity=".7"/></g></g></g></g>`;

A.coelho=(x,y,s,o={})=>`<g transform="translate(${x} ${y}) scale(${s})">${A.sombra(-2,1,22,5)}<g class="toca" data-toca="coelho"><g class="tq">
<path d="M-16 0c-6-14 2-28 16-28c14 0 20 12 16 24c-2 4-6 4-8 4z" fill="#F4EEE6" stroke="#B8A898" stroke-width="1.6"/><circle cx="-16" cy="-6" r="6" fill="#fff" stroke="#B8A898" stroke-width="1.4"/>
<g class="orelhas"><path d="M2 -36c-6-12-4-28 2-30c6 0 6 16 2 30z" fill="#F4EEE6" stroke="#B8A898" stroke-width="1.6"/><path d="M3 -40c-2-8-1-18 1-20c2 2 2 12-1 20z" fill="#F7B7C8"/><path d="M12 -34c0-12 6-26 12-26c4 2 0 16-8 28z" fill="#F4EEE6" stroke="#B8A898" stroke-width="1.6"/></g>
<path d="M-4 -26c-2-12 8-18 16-16c10 2 14 12 8 20c-6 6-20 6-24-4z" fill="#F4EEE6" stroke="#B8A898" stroke-width="1.6"/><g class="pisca-olho"><ellipse cx="13" cy="-30" rx="2.2" ry="2.8" fill="#3A2E2A"/></g><circle cx="13.8" cy="-31" r=".8" fill="#fff"/><path d="M20 -25q2 1 1 3" stroke="#3A2E2A" stroke-width="1.2" fill="none"/><ellipse cx="20" cy="-27" rx="2" ry="1.4" fill="#F28AB2"/><ellipse cx="8" cy="-23" rx="3" ry="1.8" fill="#F7B7C8" opacity=".8"/>
<path d="M2 -2c2-4 8-4 10 0" fill="#fff" stroke="#B8A898" stroke-width="1.3"/></g></g></g>`;

A.peixe=(x,y,s,c,d)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="pula-peixe" style="animation-delay:-${d||0}s"><path d="M-12 0c4-8 16-8 20 0c-4 8-16 8-20 0z" fill="${c}" stroke="#C25A10" stroke-width="1.2"/><path d="M-12 0l-8-6v12z" fill="${c}" stroke="#C25A10" stroke-width="1.2" stroke-linejoin="round"/><circle cx="3" cy="-1.4" r="1.6" fill="#2A2238"/><path d="M-4 -4q2 4 0 8" stroke="#fff" stroke-width="1" fill="none" opacity=".6"/></g></g>`;

A.passarinho=(x,y,s,c,d)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="toca" data-toca="passarinho"><g class="tq saltita" style="animation-delay:-${d||0}s">${A.sombra(0,1,10,2.6)}<path d="M-2 0v-5M3 0v-5" stroke="#E08A00" stroke-width="1.6" stroke-linecap="round"/><path d="M-12 -12c0-8 6-12 12-12c8 0 12 6 12 12c0 6-6 8-12 8c-6 0-12-2-12-8z" fill="${c}" stroke="#1F5F96" stroke-width="1.4"/><path d="M-12 -12l-8-4 2 7z" fill="${c}" stroke="#1F5F96" stroke-width="1.2" stroke-linejoin="round"/><path d="M-4 -10c4 6 10 4 12 0" fill="#fff" opacity=".85"/><path d="M-6 -16c4-4 8-4 10 0" stroke="#1F5F96" stroke-width="1.2" fill="none"/><circle cx="5" cy="-18" r="1.8" fill="#2A2238"/><circle cx="5.6" cy="-18.6" r=".6" fill="#fff"/><path d="M11 -16l6 2-6 2z" fill="#FFB52E" stroke="#E08A00" stroke-width=".8"/></g></g></g>`;

/* ---------- placa de madeira com o nome ---------- */
A.placa=(x,y,txt,o={})=>{const w=Math.max(150,txt.length*11.2+44),h=40,x0=-w/2;return `<g transform="translate(${x} ${y})" class="placa">${A.sombra(-6,4,w*.45,6,.7)}
<path d="M${x0+20} 4v-${h+10}M${-x0-20} 4v-${h+10}" stroke="#7A4A22" stroke-width="7" stroke-linecap="round"/><path d="M${x0+19} 2v-${h+8}M${-x0-21} 2v-${h+8}" stroke="#A86A3C" stroke-width="2.4" stroke-linecap="round"/>
<g transform="translate(0 ${-h-14})"><path d="M${x0+6} 0q-6 0-6 6v${h-12}q0 6 6 6h${w-12}q6 0 6-6v-${h-12}q0-6-6-6z" fill="url(#gMadeiraClara)" stroke="#9A6234" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M${x0+12} 9q${w/2-10} -3 ${w-24} 1M${x0+16} ${h-9}q${w/2-12} 3 ${w-32} -1" stroke="#C99558" stroke-width="1.3" fill="none" opacity=".8"/>
<path d="M${x0+8} 3h${w-16}" stroke="#FFF1D2" stroke-width="2" stroke-linecap="round" opacity=".8"/>
<circle cx="${x0+11}" cy="${h/2}" r="2.4" fill="#7A4A22"/><circle cx="${-x0-11}" cy="${h/2}" r="2.4" fill="#7A4A22"/>
<text x="0" y="${h/2+7}" text-anchor="middle" font-family="'Baloo 2',Nunito,sans-serif" font-weight="800" font-size="20" fill="#5A3414">${txt}</text>
${o.pronto?`<g transform="translate(${-x0+4} ${h/2})"><g class="jogar-placa"><circle r="18" fill="#3FA535" stroke="#2B7A24" stroke-width="2.6"/><path d="M-5 -8l13 8-13 8z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></g></g>`:''}
</g></g>`;};

/* ---------- faixa de obra (mundo que ainda não abriu) ---------- */
A.obra=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})" class="obra">${A.sombra(0,2,44,6,.6)}
<path d="M-40 0v-26M40 0v-26" stroke="#8A5A2B" stroke-width="4" stroke-linecap="round"/>
<g><path d="M-46 -40h92v16h-92z" fill="#FFD23F" stroke="#B07A00" stroke-width="2" stroke-linejoin="round"/>
<clipPath id="${id('cp')}"></clipPath>${Array.from({length:8},(_,i)=>`<path d="M${-44+i*12} -24l10-16h6l-10 16z" fill="#2E3A5C" opacity=".85"/>`).join('')}</g>
<path d="M-46 -40h92v16h-92z" fill="none" stroke="#B07A00" stroke-width="2"/>
<g transform="translate(-62 0)">${A.sombra(0,1,10,3)}<path d="M-9 0l6-24h6l6 24z" fill="#F7861A" stroke="#B5530A" stroke-width="1.4" stroke-linejoin="round"/><path d="M-6 -10h12" stroke="#fff" stroke-width="3"/><path d="M-11 0h22" stroke="#B5530A" stroke-width="3" stroke-linecap="round"/></g></g>`;

A.capacete=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><path d="M-13 0c0-9 6-14 13-14s13 5 13 14z" fill="#FFD23F" stroke="#B07A00" stroke-width="1.6"/><path d="M-16 0h32" stroke="#B07A00" stroke-width="3" stroke-linecap="round"/><path d="M0 -14v12" stroke="#FFF3A6" stroke-width="3" opacity=".8"/></g>`;

window.ARTE=A;
})();
