/* Baú das Tradições: desenhos próprios em SVG (traço azul-marinho, cores chapadas).
   Cada figura usa viewBox 0 0 120 120. Partes com class="p" podem ser pintadas na brincadeira de colorir. */
(function(){
'use strict';
const K='#1B2A5E';
const T=`stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const t=`stroke="${K}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
const SOMBRA=`<ellipse cx="60" cy="112" rx="38" ry="5" fill="#000" opacity=".13"/>`;
const olhos=(x1,x2,y,r=3.4)=>`<circle cx="${x1}" cy="${y}" r="${r}" fill="${K}"/><circle cx="${x2}" cy="${y}" r="${r}" fill="${K}"/><circle cx="${x1+1.2}" cy="${y-1.2}" r="${r*.36}" fill="#fff"/><circle cx="${x2+1.2}" cy="${y-1.2}" r="${r*.36}" fill="#fff"/>`;
const sorriso=(x,y,w=8)=>`<path d="M${x-w/2} ${y}q${w/2} ${w*.6} ${w} 0" fill="none" ${t} stroke-width="2.6"/>`;
const bochechas=(x1,x2,y)=>`<circle cx="${x1}" cy="${y}" r="3.4" fill="#F7A1C0"/><circle cx="${x2}" cy="${y}" r="3.4" fill="#F7A1C0"/>`;
const brilho=(x,y,s=1)=>`<path d="M${x} ${y-6*s}l${1.6*s} ${4.4*s} ${4.4*s} ${1.6*s}-${4.4*s} ${1.6*s}-${1.6*s} ${4.4*s}-${1.6*s}-${4.4*s}-${4.4*s}-${1.6*s} ${4.4*s}-${1.6*s}z" fill="#FFE27A" stroke="#F7A823" stroke-width="1"/>`;
const svg=(corpo,vb='0 0 120 120')=>`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${corpo}</svg>`;

const D={

/* ===== Festa Junina ===== */
bandeirinhas:svg(`<path d="M6 30q54 22 108 0" fill="none" ${T}/>
<path class="p" d="M10 32l9 30 9-26z" fill="#EE4F7B" ${T}/><path class="p" d="M31 39l8 31 10-28z" fill="#F7A823" ${T}/>
<path class="p" d="M53 42l7 31 8-31z" fill="#3FA535" ${T}/><path class="p" d="M72 42l10 28 8-31z" fill="#2490D6" ${T}/>
<path class="p" d="M92 36l9 26 9-30z" fill="#8752C8" ${T}/>
<g fill="#fff" opacity=".7"><circle cx="19" cy="44" r="2"/><circle cx="40" cy="50" r="2"/><circle cx="60" cy="52" r="2"/><circle cx="81" cy="50" r="2"/><circle cx="101" cy="44" r="2"/></g>`),

fogueira:svg(SOMBRA+`<path d="M60 18c10 16 26 24 22 46c-2 14-12 24-22 24s-22-10-22-24c-2-14 8-20 12-30c4 8 4 12 8 14c0-12-2-20 2-30z" fill="#F7A823" ${T}/>
<path d="M60 44c6 10 14 14 12 26c-1 8-6 13-12 13s-12-5-12-13c0-8 5-10 7-16c2 4 2 6 4 7c0-6 0-12 1-17z" fill="#FFE27A" ${t}/>
<g ${T}><rect x="22" y="86" width="76" height="12" rx="6" fill="#A86A3C" transform="rotate(-12 60 92)"/><rect x="22" y="86" width="76" height="12" rx="6" fill="#8C552C" transform="rotate(12 60 92)"/></g>
<g fill="#C9905F"><circle cx="30" cy="96" r="2"/><circle cx="90" cy="96" r="2"/></g>`),

milho:svg(SOMBRA+`<path d="M60 14c14 0 22 22 22 46s-8 40-22 40-22-16-22-40 8-46 22-46z" class="p" fill="#FFD23F" ${T}/>
<g fill="#F7A823" opacity=".85">${[0,1,2,3,4,5,6].map(r=>[0,1,2].map(c=>`<ellipse cx="${50+c*10}" cy="${26+r*10}" rx="3.6" ry="3.2"/>`).join('')).join('')}</g>
<path d="M60 102c-20-6-30-26-26-48c8 10 12 26 26 48z" fill="#3FA535" ${T}/><path d="M60 102c20-6 30-26 26-48c-8 10-12 26-26 48z" fill="#57BE6C" ${T}/>
<path d="M60 102c-2 6-6 8-12 10" fill="none" ${T}/>`),

pipoca:svg(SOMBRA+`<g ${t}>${[[40,34,13],[58,26,14],[76,34,13],[48,46,12],[70,46,12],[60,40,12]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF8E6"/>`).join('')}</g>
<g fill="#FFE27A"><circle cx="44" cy="30" r="3"/><circle cx="62" cy="22" r="3"/><circle cx="74" cy="40" r="3"/></g>
<path class="p" d="M32 50h56l-8 58H40z" fill="#E5484D" ${T}/><path d="M44 50l3 58M60 50v58M76 50l-3 58" stroke="#fff" stroke-width="5"/>
<path d="M32 50h56l-8 58H40z" fill="none" ${T}/>`),

chapeu:svg(SOMBRA+`<ellipse class="p" cx="60" cy="80" rx="52" ry="16" fill="#F2C76B" ${T}/>
<path class="p" d="M34 78c0-30 10-46 26-46s26 16 26 46c-14 6-38 6-52 0z" fill="#F7D98A" ${T}/>
<path d="M35 70c16 5 34 5 50 0l1 8c-16 6-36 6-52 0z" class="p" fill="#E5484D" ${t}/>
<g stroke="#C9973D" stroke-width="1.6" fill="none" opacity=".8"><path d="M44 50q16 6 32 0M40 62q20 6 40 0M20 84q40 12 80 0"/></g>
<path d="M96 76l12-10M100 82l14-4" ${t} fill="none"/>`),

sanfona:svg(SOMBRA+`<rect class="p" x="14" y="34" width="24" height="60" rx="6" fill="#E5484D" ${T}/>
<rect class="p" x="82" y="34" width="24" height="60" rx="6" fill="#E5484D" ${T}/>
<path d="M38 38l7 4 7-4 8 4 8-4 7 4 7-4v52l-7-4-7 4-8-4-8 4-7-4-7 4z" fill="#FFF3D6" ${T}/>
<path d="M45 42v52M52 38v52M60 42v52M68 38v52M75 42v52" stroke="#C9905F" stroke-width="2"/>
<g fill="#fff" ${t}>${[0,1,2,3].map(i=>`<circle cx="26" cy="${46+i*12}" r="3.4"/>`).join('')}</g>
<g fill="#FFE27A" ${t}>${[0,1,2,3].map(i=>`<rect x="88" y="${42+i*12}" width="12" height="7" rx="2"/>`).join('')}</g>`),

pacoca:svg(SOMBRA+`<path class="p" d="M26 50l34-16 34 16v34l-34 16-34-16z" fill="#D9A066" ${T}/>
<path d="M26 50l34 16 34-16M60 66v34" fill="none" ${T}/>
<g fill="#B97A45">${[[40,52],[52,46],[68,46],[80,52],[60,54],[38,74],[46,84],[76,74],[84,82],[70,88]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8"/>`).join('')}</g>`),

canjica:svg(SOMBRA+`<path class="p" d="M18 56h84c0 30-18 48-42 48S18 86 18 56z" fill="#2490D6" ${T}/>
<ellipse cx="60" cy="56" rx="42" ry="10" fill="#FFF8E6" ${T}/>
<g fill="#fff" ${t} stroke-width="1.4">${[[44,54],[56,52],[68,55],[80,53],[50,58],[64,59],[74,58]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="4" ry="3"/>`).join('')}</g>
<path d="M60 52c4-6 2-12-2-16" fill="none" stroke="#C9905F" stroke-width="3" stroke-linecap="round"/>
<g fill="#fff" opacity=".6"><path d="M30 70q4 14 14 20" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>
<path d="M44 28q4-8 0-14M76 30q4-8 0-14" stroke="#B5DFE4" stroke-width="3" fill="none" stroke-linecap="round"/>`),

correio:svg(SOMBRA+`<rect class="p" x="16" y="34" width="88" height="62" rx="8" fill="#FFF3D6" ${T}/>
<path d="M18 38l42 32 42-32" fill="none" ${T}/>
<path class="p" d="M60 62c-6-10-22-6-18 6c2 6 10 12 18 18c8-6 16-12 18-18c4-12-12-16-18-6z" fill="#EE4F7B" ${T}/>`),

peixinho:svg(SOMBRA+`<path class="p" d="M20 64c14-22 46-26 66-8l18-14v44l-18-14c-20 18-52 14-66-8z" fill="#F7A823" ${T}/>
<path d="M66 50q-6 14 0 28" fill="none" ${t}/><circle cx="36" cy="58" r="5" fill="#fff" ${t}/><circle cx="37" cy="58" r="2.4" fill="${K}"/>
<path d="M28 70q6 4 10 2" fill="none" ${t}/><g fill="#fff" opacity=".7"><circle cx="50" cy="62" r="3"/><circle cx="56" cy="72" r="2.4"/></g>
<path d="M44 10v38" stroke="#8C552C" stroke-width="2"/><path d="M44 48q4 4 0 8" fill="none" ${t}/>`),

/* ===== Brinquedos ===== */
peteca:svg(SOMBRA+`<g ${T}><path class="p" d="M58 74C46 52 34 34 30 16q10-4 16 4c4 16 8 36 14 54z" fill="#E5484D"/><path class="p" d="M60 74c-4-22-6-44-4-66q10-2 12 6c0 20-2 40-6 60z" fill="#3FA535"/><path class="p" d="M62 74c6-18 12-38 22-54q10 2 8 12c-8 16-18 30-28 42z" fill="#2490D6"/><path class="p" d="M58 74C46 64 30 56 18 42q4-8 12-4c10 12 20 24 30 34z" fill="#F7A823"/><path class="p" d="M62 74c12-10 26-20 40-28q6 6 0 12c-14 6-26 12-38 18z" fill="#8752C8"/></g>
<path d="M54 76h12v6H54z" fill="#8C552C" ${t}/>
<path class="p" d="M30 92c0-8 14-12 30-12s30 4 30 12-14 14-30 14-30-6-30-14z" fill="#D9A066" ${T}/>
<path d="M36 90q24-8 48 0" fill="none" stroke="#FFF3D6" stroke-width="3" stroke-linecap="round" opacity=".8"/>
<path d="M60 82v22M44 84l-4 18M76 84l4 18" stroke="#8C552C" stroke-width="2" opacity=".6"/>`),

piao:svg(SOMBRA+`<path class="p" d="M22 46c0-12 76-12 76 0c0 18-20 36-38 58c-18-22-38-40-38-58z" fill="#E5484D" ${T}/>
<path d="M24 52c16 8 56 8 72 0" fill="none" stroke="#FFE27A" stroke-width="6"/><path d="M30 66c14 6 46 6 60 0" fill="none" stroke="#fff" stroke-width="5"/>
<path d="M22 46c0-12 76-12 76 0c0 18-20 36-38 58c-18-22-38-40-38-58z" fill="none" ${T}/>
<rect x="54" y="20" width="12" height="20" rx="4" fill="#A86A3C" ${T}/><path d="M60 104v8" ${T}/>
<path d="M66 26q22-8 40 4" fill="none" stroke="#F7A823" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/>`),

pipa:svg(`<path class="p" d="M60 8l34 38-34 46-34-46z" fill="#2490D6" ${T}/>
<path class="p" d="M60 8l34 38H26z" fill="#FFE27A" ${T}/><path d="M60 8v84M26 46h68" fill="none" ${t}/>
<path d="M60 92c-6 6 6 10 0 16" fill="none" ${T}/>
<g ${t}><path class="p" d="M54 98l-8 4 8 4z" fill="#EE4F7B"/><path class="p" d="M66 104l8-4v8z" fill="#3FA535"/></g>
<path d="M94 46q16 30 22 70" fill="none" stroke="#8C9AB8" stroke-width="1.6"/>`),

bilboque:svg(SOMBRA+`<rect class="p" x="52" y="54" width="16" height="54" rx="6" fill="#A86A3C" ${T}/>
<path d="M56 54V40" stroke="#8C552C" stroke-width="5" stroke-linecap="round"/>
<path class="p" d="M36 40c0-10 48-10 48 0c0 6-10 10-24 10S36 46 36 40z" fill="#E5484D" ${T}/>
<path d="M36 40c0-10 48-10 48 0" fill="none" ${T}/>
<path d="M60 56C80 56 96 40 92 22" fill="none" stroke="#8C9AB8" stroke-width="2" stroke-dasharray="3 3"/>
<circle class="p" cx="92" cy="16" r="10" fill="#F7A823" ${T}/><circle cx="89" cy="13" r="3" fill="#fff" opacity=".7"/>`),

amarelinha:svg(`<g ${T}><rect class="p" x="44" y="88" width="32" height="24" rx="3" fill="#FFE27A"/><rect class="p" x="44" y="64" width="32" height="24" rx="3" fill="#7CCBFF"/>
<rect class="p" x="28" y="40" width="32" height="24" rx="3" fill="#F7A1C0"/><rect class="p" x="60" y="40" width="32" height="24" rx="3" fill="#9BD96F"/>
<rect class="p" x="44" y="16" width="32" height="24" rx="3" fill="#C9B3F5"/><path class="p" d="M44 16c0-14 32-14 32 0z" fill="#FFC09F"/></g>
<g font-family="Nunito,Arial Rounded MT Bold,sans-serif" font-weight="900" font-size="15" fill="${K}" text-anchor="middle"><text x="60" y="106">1</text><text x="60" y="82">2</text><text x="44" y="58">3</text><text x="76" y="58">4</text><text x="60" y="34">5</text></g>
<ellipse cx="44" cy="58" rx="8" ry="4" fill="#B8C2CF" ${t} transform="translate(16 46)"/>`),

cincomarias:svg(SOMBRA+`<g ${T}>${[[30,86,'#E5484D'],[58,92,'#3FA535'],[86,84,'#2490D6'],[44,62,'#F7A823'],[74,58,'#8752C8']].map(([x,y,c])=>`<path class="p" d="M${x-12} ${y-6}q12-10 24 0l2 12q-14 8-28 0z" fill="${c}"/><path d="M${x} ${y-10}v-4" />`).join('')}</g>
<g fill="#fff" opacity=".6">${[[26,84],[54,90],[82,82],[40,60],[70,56]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`),

gude:svg(SOMBRA+`${[[40,78,18,'#2490D6'],[78,82,15,'#E5484D'],[62,48,14,'#3FA535']].map(([x,y,r,c])=>`<circle class="p" cx="${x}" cy="${y}" r="${r}" fill="${c}" ${T}/><path d="M${x-r*.7} ${y}q${r*.7} -${r*.9} ${r*1.4} 0" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/><circle cx="${x-r*.4}" cy="${y-r*.45}" r="${r*.22}" fill="#fff" opacity=".9"/>`).join('')}`),

pernadepau:svg(SOMBRA+`<g ${T}><rect class="p" x="32" y="10" width="10" height="100" rx="4" fill="#A86A3C"/><rect class="p" x="78" y="10" width="10" height="100" rx="4" fill="#A86A3C"/>
<rect x="22" y="70" width="20" height="9" rx="3" fill="#F7A823"/><rect x="78" y="70" width="20" height="9" rx="3" fill="#F7A823"/></g>
<path d="M36 20h3M82 20h3" stroke="#8C552C" stroke-width="2"/>`),

corda:svg(SOMBRA+`<path d="M24 40C24 110 96 110 96 40" fill="none" stroke="#F7A823" stroke-width="5" stroke-linecap="round"/>
<path d="M24 40C24 110 96 110 96 40" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 6" stroke-linecap="round"/>
<rect class="p" x="16" y="14" width="16" height="30" rx="7" fill="#E5484D" ${T}/><rect class="p" x="88" y="14" width="16" height="30" rx="7" fill="#2490D6" ${T}/>`),

boneca:svg(SOMBRA+`<path class="p" d="M40 60h40l12 46H28z" fill="#EE4F7B" ${T}/>
<g fill="#fff">${[[46,74],[62,70],[74,82],[50,92],[68,96],[82,98],[38,100]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g>
<path d="M40 64l-14 20M80 64l14 20" fill="none" stroke="#F2C29C" stroke-width="7" stroke-linecap="round"/>
<circle cx="60" cy="40" r="20" fill="#F2C29C" ${T}/>
<path class="p" d="M38 40c-4-20 10-28 22-28s26 8 22 28c-4-10-10-14-22-14s-18 4-22 14z" fill="#F7A823" ${T}/>
<path d="M38 42c-8 6-8 18-2 24M82 42c8 6 8 18 2 24" fill="none" stroke="#F7A823" stroke-width="6" stroke-linecap="round"/>
<g stroke="${K}" stroke-width="2.4" stroke-linecap="round"><path d="M50 40l4 4M54 40l-4 4M66 40l4 4M70 40l-4 4"/></g>${sorriso(60,49,8)}${bochechas(47,73,47)}`),

barquinho:svg(`<path d="M6 92q14-8 27 0t27 0 27 0 27 0v20H6z" fill="#7CCBFF" ${t}/>
<path class="p" d="M20 70h80l-12 20H32z" fill="#F7A823" ${T}/><path class="p" d="M36 70l24-50 24 50z" fill="#FFF8E6" ${T}/><path d="M60 20v50" ${t}/>
<path d="M14 104q10-4 18 0M70 104q10-4 18 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`),

carrinho:svg(SOMBRA+`<path class="p" d="M14 72h80l12-10v14H14z" fill="#3FA535" ${T}/>
<path d="M98 62l10-18" ${T}/><rect x="104" y="38" width="12" height="6" rx="3" fill="#A86A3C" ${t}/>
<path d="M24 72v-14h22v14" fill="none" stroke="#8C552C" stroke-width="3"/>
${[[30,92],[90,92]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12" fill="#B8C2CF" ${T}/><circle cx="${x}" cy="${y}" r="5" fill="#fff" ${t}/>`).join('')}
<path d="M30 76v4M90 76v4" ${T}/>`),

/* ===== Sons ===== */
pandeiro:svg(SOMBRA+`<ellipse cx="60" cy="62" rx="46" ry="44" class="p" fill="#E9A65A" ${T}/>
<ellipse cx="60" cy="60" rx="38" ry="36" fill="#FFF3D6" ${T}/>
<g>${[0,60,120,180,240,300].map(a=>{const r=Math.PI*a/180,x=60+Math.cos(r)*42,y=62+Math.sin(r)*40;return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><rect x="-6" y="-4" width="12" height="8" rx="2" fill="#7A4520" ${t}/><circle cx="-3" r="3.6" fill="#E6E9EF" ${t} stroke-width="1.4"/><circle cx="3" r="3.6" fill="#C9CED8" ${t} stroke-width="1.4"/></g>`}).join('')}</g>
<path d="M40 46q20-14 40 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/>
<g fill="#F7A823" opacity=".7"><circle cx="60" cy="60" r="6"/></g>`),

zabumba:svg(SOMBRA+`<path class="p" d="M18 40v40c0 12 84 12 84 0V40z" fill="#E5484D" ${T}/>
<path d="M18 46l14 32 14-36 14 36 14-36 14 36 14-32" fill="none" stroke="#FFE27A" stroke-width="3" stroke-linejoin="round"/>
<ellipse cx="60" cy="40" rx="42" ry="12" fill="#FFF8E6" ${T}/>
<path d="M18 80c0 12 84 12 84 0" fill="none" stroke="#7A4520" stroke-width="5"/>
<path d="M80 30l26-22" stroke="#A86A3C" stroke-width="5" stroke-linecap="round"/><circle cx="80" cy="32" r="7" fill="#FFF3D6" ${t}/>`),

triangulo:svg(SOMBRA+`<path d="M58 14L22 92h72L66 26" fill="none" stroke="#8C9AB8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M58 14L22 92h72L66 26" fill="none" stroke="#E6E9EF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M58 14v-6" stroke="#E5484D" stroke-width="3" stroke-linecap="round"/><path d="M58 8q-6-2-6-6" fill="none" stroke="#E5484D" stroke-width="3" stroke-linecap="round"/>
<path d="M98 50L64 74" stroke="#8C9AB8" stroke-width="5" stroke-linecap="round"/>
<path d="M100 40q8 6 4 16M106 32q14 12 6 30" fill="none" stroke="#F7A823" stroke-width="2.6" stroke-linecap="round"/>`),

berimbau:svg(SOMBRA+`<path d="M86 8C108 50 100 92 78 112" fill="none" stroke="#A86A3C" stroke-width="7" stroke-linecap="round"/>
<path d="M86 8C108 50 100 92 78 112" fill="none" stroke="#C9905F" stroke-width="2.4" stroke-linecap="round"/>
<path d="M86 10L80 110" stroke="#8C9AB8" stroke-width="1.6"/>
<circle class="p" cx="70" cy="90" r="17" fill="#E9A65A" ${T}/><path d="M62 82q8-6 16 0" fill="none" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>
<path d="M30 40l26 14" stroke="#A86A3C" stroke-width="4" stroke-linecap="round"/>
<path class="p" d="M18 56c0-10 8-18 14-18s8 8 6 16c-2 10-6 16-12 16s-8-6-8-14z" fill="#3FA535" ${T}/>
<path d="M22 50q6-6 12 0" fill="none" stroke="#FFE27A" stroke-width="2.4"/>`),

ganza:svg(SOMBRA+`<rect class="p" x="20" y="44" width="80" height="30" rx="15" fill="#F7A823" ${T} transform="rotate(-20 60 59)"/>
<g transform="rotate(-20 60 59)"><path d="M36 44v30M52 44v30M68 44v30M84 44v30" stroke="#E5484D" stroke-width="4"/><rect x="20" y="44" width="80" height="30" rx="15" fill="none" ${T}/></g>
<path d="M18 42q-8-8-6-18M102 76q8 8 6 18" fill="none" stroke="#2490D6" stroke-width="3" stroke-linecap="round"/>
<path d="M10 52q-6-2-8-8M110 66q6 2 8 8" fill="none" stroke="#2490D6" stroke-width="3" stroke-linecap="round"/>`),

agogo:svg(SOMBRA+`<path d="M30 36q30-30 60 0" fill="none" stroke="#8C9AB8" stroke-width="5" stroke-linecap="round"/>
<path class="p" d="M22 36h22l6 52H16z" fill="#F7C53A" ${T}/><path class="p" d="M76 36h22l4 40H72z" fill="#F7C53A" ${T}/>
<ellipse cx="33" cy="88" rx="17" ry="5" fill="#C9973D" ${T}/><ellipse cx="87" cy="76" rx="15" ry="4.4" fill="#C9973D" ${T}/>
<path d="M28 46l-2 30M82 46l-2 22" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>
<path d="M60 108l30-26" stroke="#A86A3C" stroke-width="5" stroke-linecap="round"/>`),

viola:svg(SOMBRA+`<path d="M60 4h-8v8h-4v6h4v6h-4v6h4v8h16v-8h4v-6h-4v-6h4v-6h-4V4z" fill="#7A4520" ${t}/>
<rect x="54" y="36" width="12" height="34" fill="#A86A3C" ${t}/>
<path class="p" d="M60 62c-14 0-22 6-20 16c1 6 6 8 6 10c0 2-8 6-8 14c0 10 10 14 22 14s22-4 22-14c0-8-8-12-8-14c0-2 5-4 6-10c2-10-6-16-20-16z" fill="#E9A65A" ${T}/>
<circle cx="60" cy="88" r="7" fill="#7A4520" ${t}/><rect x="50" y="102" width="20" height="5" rx="2" fill="#7A4520"/>
<path d="M57 10v94M60 10v94M63 10v94" stroke="#E6E9EF" stroke-width=".9"/>`),

pife:svg(SOMBRA+`<rect class="p" x="8" y="52" width="104" height="14" rx="7" fill="#C9905F" ${T} transform="rotate(-14 60 59)"/>
<g transform="rotate(-14 60 59)" fill="${K}">${[34,48,62,74,86,98].map(x=>`<circle cx="${x}" cy="59" r="2.6"/>`).join('')}<ellipse cx="18" cy="59" rx="3.4" ry="2.6"/></g>
<path d="M80 26q6-8 2-16M92 32q10-8 6-20" fill="none" stroke="#2490D6" stroke-width="2.6" stroke-linecap="round"/>
<path d="M76 14l6-2v14" fill="none" stroke="#8752C8" stroke-width="2.6" stroke-linecap="round"/><circle cx="78" cy="27" r="3.6" fill="#8752C8"/>`),

recoreco:svg(SOMBRA+`<rect class="p" x="44" y="10" width="32" height="96" rx="14" fill="#9BD96F" ${T}/>
<g stroke="#3F8F2E" stroke-width="3">${[0,1,2,3,4,5,6,7].map(i=>`<path d="M48 ${30+i*8}h24"/>`).join('')}</g>
<path d="M92 20L64 70" stroke="#A86A3C" stroke-width="5" stroke-linecap="round"/>`),

/* ===== Lendas ===== */
saci:svg(SOMBRA+`<path d="M58 70v34" stroke="#7A4520" stroke-width="10" stroke-linecap="round"/>
<ellipse cx="62" cy="108" rx="10" ry="4" fill="#7A4520"/>
<path class="p" d="M44 60h28l4 18H40z" fill="#E5484D" ${T}/>
<path d="M44 62q-14 6-18 18M72 62q12 0 20-10" fill="none" stroke="#7A4520" stroke-width="8" stroke-linecap="round"/>
<circle cx="58" cy="40" r="20" fill="#8A5A2B" ${T}/>
<path class="p" d="M38 32c2-20 30-26 44-10c6 6 18 8 20 2c2 10-12 14-22 10c-10-4-28-6-42-2z" fill="#E5484D" ${T}/>
<circle cx="102" cy="24" r="5" fill="#FFE27A" ${t}/>
${olhos(51,66,42,3.6)}<path d="M50 50q8 8 16 0" fill="#fff" ${t}/>`),

curupira:svg(SOMBRA+`<path class="p" d="M42 66h36l6 28H36z" fill="#3FA535" ${T}/>
<g stroke="#F2C29C" stroke-width="8" stroke-linecap="round"><path d="M48 94v8M72 94v8"/><path d="M42 70q-12 8-14 18M78 70q12 8 14 18"/></g>
<g fill="#F2C29C" ${t}><ellipse cx="42" cy="106" rx="10" ry="4.4"/><ellipse cx="78" cy="106" rx="10" ry="4.4"/></g>
<path d="M40 104l-8 2M80 104l8 2" ${t}/>
<path class="p" d="M60 4c6 8 16 6 20 14c8 0 14 10 8 18c6 8-2 18-10 16H42c-8 2-16-8-10-16c-6-8 0-18 8-18c4-8 14-6 20-14z" fill="#F7A823" ${T}/>
<path d="M50 14c4 4 10 2 10-4M68 16c2 6 10 6 12 2" fill="none" stroke="#E5484D" stroke-width="2.6" stroke-linecap="round"/>
<circle cx="60" cy="44" r="18" fill="#F2C29C" ${T}/>${olhos(53,67,44,3.4)}${sorriso(60,51,10)}${bochechas(46,74,50)}
<path d="M38 74l-2 4M44 74l2 4M76 74l-2 4M82 74l2 4" stroke="#FFE27A" stroke-width="2.4"/>`),

iara:svg(`<path d="M6 100q14-8 27 0t27 0 27 0 27 0v14H6z" fill="#7CCBFF" ${t}/>
<path class="p" d="M50 66c-4 16 0 30 14 38c10 4 22 0 28-6c-12 4-24 0-26-10c-2-8 2-16 4-22z" fill="#16A3B0" ${T}/>
<path d="M88 98l14-10-2 16 12 2-18 6z" class="p" fill="#16A3B0" ${T}/>
<g fill="none" stroke="#fff" stroke-width="1.6" opacity=".8"><path d="M56 78q4 2 8 0M58 86q4 2 8 0M64 94q4 2 8 0"/></g>
<path class="p" d="M44 54h28l-2 14H48z" fill="#F7A1C0" ${T}/>
<path d="M44 56q-10 6-12 16M72 56q10 4 14 14" fill="none" stroke="#C98A5A" stroke-width="7" stroke-linecap="round"/>
<path d="M36 34c-2-20 12-28 22-28s24 8 22 28c2 20-4 36-10 40c-2-14-4-28-12-34c-8 6-10 20-12 34c-6-4-12-20-10-40z" fill="#1B2A5E"/>
<circle cx="58" cy="34" r="16" fill="#C98A5A" ${T}/>${olhos(52,64,34,3.2)}${sorriso(58,41,8)}${bochechas(47,69,40)}
<path d="M46 20q12-6 24 0" fill="none" stroke="#1B2A5E" stroke-width="6" stroke-linecap="round"/>
<circle cx="72" cy="24" r="4" fill="#F28AB2" ${t}/>`),

boto:svg(`<path d="M4 98q14-8 28 0t28 0 28 0 28 0v16H4z" fill="#7CCBFF" ${t}/>
<path class="p" d="M14 66c10-24 50-34 74-18c8 6 14 12 22 12c-4 6-12 6-18 4c-4 14-22 26-46 26c-16 0-28-10-32-24z" fill="#F7A1C0" ${T}/>
<path d="M52 40c4-10 14-14 20-12c-4 6-6 12-4 20z" class="p" fill="#F28AB2" ${T}/>
<path d="M10 72l-8-12 4 16-4 10 12-6" class="p" fill="#F28AB2" ${T}/>
<circle cx="80" cy="56" r="3.4" fill="${K}"/><circle cx="81" cy="55" r="1.2" fill="#fff"/>
<path d="M94 64q4 2 8 0" fill="none" ${t}/><circle cx="74" cy="64" r="3.2" fill="#EE4F7B" opacity=".6"/>
<path d="M36 80q16 8 36 0" fill="none" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>`),

vitoriaregia:svg(`<ellipse cx="60" cy="92" rx="56" ry="20" fill="#7CCBFF"/>
<path class="p" d="M8 88c0-12 24-20 52-20s52 8 52 20c0 10-24 18-52 18S8 98 8 88z" fill="#57BE6C" ${T}/>
<path d="M14 84q46 10 92 0" fill="none" stroke="#3F8F2E" stroke-width="2.4"/><path d="M60 86l-24 10M60 86l24 10M60 86v14" stroke="#3F8F2E" stroke-width="1.6"/>
<g ${T}>${[-50,-25,0,25,50].map(a=>`<path class="p" d="M60 74C48 64 48 40 60 28c12 12 12 36 0 46z" fill="#F7A1C0" transform="rotate(${a} 60 74)"/>`).join('')}</g>
<g ${t}>${[-20,0,20].map(a=>`<path d="M60 72C54 64 54 50 60 44c6 6 6 20 0 28z" fill="#fff" transform="rotate(${a} 60 72)"/>`).join('')}</g>
<circle cx="60" cy="70" r="6" fill="#FFE27A" ${t}/>`),

boitata:svg(SOMBRA+`<path d="M16 96c10-20 30-6 40-22s10-34 30-34" fill="none" stroke="#F7A823" stroke-width="24" stroke-linecap="round"/>
<path d="M16 96c10-20 30-6 40-22s10-34 30-34" fill="none" stroke="#FFE27A" stroke-width="10" stroke-linecap="round"/>
<path d="M10 102q-6-8 2-14M22 108q-2-10 6-14" fill="none" stroke="#E5484D" stroke-width="3" stroke-linecap="round"/>
<path class="p" d="M74 34c6-16 30-18 38-4c6 10-2 22-16 22c-10 0-20-6-22-18z" fill="#F7A823" ${T}/>
<path d="M84 24l2-10 6 8 4-10 4 12" fill="#E5484D" ${t}/>
<circle cx="92" cy="34" r="6" fill="#fff" ${t}/><circle cx="93" cy="34" r="3" fill="#2490D6"/><circle cx="94" cy="33" r="1" fill="#fff"/>
<path d="M98 44q6 2 10-2" fill="none" ${t}/>`),

lua:svg(`<circle cx="60" cy="58" r="40" fill="#FFF3B0" ${T}/>
<g fill="#F2DC7A"><circle cx="44" cy="44" r="7"/><circle cx="74" cy="76" r="9"/><circle cx="78" cy="42" r="4"/></g>
${olhos(50,70,58,3.4)}${sorriso(60,67,10)}${bochechas(42,78,66)}
${brilho(14,18,1)}${brilho(106,24,.8)}${brilho(104,96,.7)}`),

onca:svg(SOMBRA+`<ellipse class="p" cx="60" cy="86" rx="34" ry="20" fill="#F7A823" ${T}/>
<circle class="p" cx="60" cy="52" r="28" fill="#F7A823" ${T}/>
<g ${t}><circle class="p" cx="38" cy="30" r="9" fill="#F7A823"/><circle class="p" cx="82" cy="30" r="9" fill="#F7A823"/></g>
<g fill="#F2C29C"><circle cx="38" cy="30" r="4"/><circle cx="82" cy="30" r="4"/></g>
<g fill="#7A4520">${[[40,44],[80,44],[44,92],[76,92],[60,100],[32,80],[88,80],[60,30]].map(([x,y])=>`<circle cx="${x-2.6}" cy="${y}" r="2.2"/><circle cx="${x+2.6}" cy="${y}" r="2.2"/><circle cx="${x}" cy="${y-3}" r="2.2"/>`).join('')}</g>
<ellipse cx="60" cy="62" rx="12" ry="9" fill="#FFF3D6"/>${olhos(50,70,50,3.6)}<path d="M56 58l4 4 4-4z" fill="${K}"/>${sorriso(60,64,8)}`),

/* ===== Sabores ===== */
paodequeijo:svg(SOMBRA+`<ellipse cx="60" cy="98" rx="44" ry="8" fill="#fff" ${T}/>
${[[40,80,18],[78,80,18],[60,56,20]].map(([x,y,r])=>`<circle class="p" cx="${x}" cy="${y}" r="${r}" fill="#F2C76B" ${T}/><path d="M${x-r*.6} ${y-r*.3}q${r*.5} -${r*.5} ${r} -${r*.2}" fill="none" stroke="#FFF3D6" stroke-width="3" stroke-linecap="round"/><g fill="#D99A3D"><circle cx="${x+r*.3}" cy="${y+r*.2}" r="1.6"/><circle cx="${x-r*.3}" cy="${y+r*.3}" r="1.4"/></g>`).join('')}`),

tapioca:svg(SOMBRA+`<path class="p" d="M14 70a46 46 0 0 1 92 0z" fill="#FFF8E6" ${T}/>
<path d="M22 70a38 38 0 0 1 76 0" fill="none" stroke="#F2DFC0" stroke-width="4"/>
<path d="M20 70c10 6 20-4 30 2s20-6 30 0 18-4 26-2" fill="none" stroke="#E5484D" stroke-width="5" stroke-linecap="round"/>
<path d="M18 70c10 2 24 4 42 4s32-2 42-4" fill="none" stroke="#FFE27A" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="60" cy="92" rx="48" ry="9" fill="#C9E8F5" ${T}/>
<g fill="#E9D3AE">${[[40,50],[62,40],[80,54],[50,62]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`),

acaraje:svg(SOMBRA+`<ellipse cx="60" cy="98" rx="46" ry="8" fill="#fff" ${T}/>
<path class="p" d="M14 82c0-26 20-42 46-42s46 16 46 42c-6 8-24 12-46 12s-40-4-46-12z" fill="#D9792B" ${T}/>
<path d="M22 70q38-14 76 0" fill="none" ${T}/>
<path d="M24 70c8 6 14-2 22 4s14-4 22 0 14-2 24-4" fill="#E5484D" ${t}/>
<g ${t}>${[[38,64],[56,60],[74,62]].map(([x,y])=>`<path d="M${x-6} ${y}q6-8 12 0z" fill="#F7A1C0"/>`).join('')}</g>
<path d="M30 74l2 2M48 72l2 2M66 72l2 2M84 74l2 2" stroke="#3FA535" stroke-width="3" stroke-linecap="round"/>`),

brigadeiro:svg(SOMBRA+`${[[38,80],[82,80],[60,56]].map(([x,y])=>`<path class="p" d="M${x-20} ${y+2}l4 18h32l4-18z" fill="#F7A1C0" ${T}/><path d="M${x-14} ${y+4}l2 14M${x} ${y+4}v14M${x+14} ${y+4}l-2 14" stroke="#EE4F7B" stroke-width="2"/><circle cx="${x}" cy="${y-2}" r="15" fill="#6B3A1F" ${T}/>
<g fill="#F7A823">${[[-6,-10],[4,-12],[-10,-2],[8,-4],[0,-6],[-3,4],[7,4]].map(([a,b],k)=>`<rect x="${x+a}" y="${y+b}" width="4" height="2" rx="1" fill="${['#F7A823','#EE4F7B','#2490D6','#3FA535','#FFE27A'][k%5]}" transform="rotate(${k*37} ${x+a} ${y+b})"/>`).join('')}</g>`).join('')}`),

acai:svg(SOMBRA+`<path class="p" d="M18 56h84c0 28-18 46-42 46S18 84 18 56z" fill="#FFF8E6" ${T}/>
<ellipse cx="60" cy="56" rx="42" ry="10" fill="#5B2A6E" ${T}/>
<g ${t}><circle cx="46" cy="52" r="6" fill="#FFE27A"/><path d="M60 46q8-4 14 2q-6 6-14-2z" fill="#F7D98A"/><circle cx="78" cy="56" r="5" fill="#E5484D"/></g>
<g fill="#F2DFC0">${[[36,58],[52,60],[66,58],[88,54]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8"/>`).join('')}</g>
<path d="M70 52l20-30" stroke="#B5DFE4" stroke-width="5" stroke-linecap="round"/>
<path d="M30 70q4 14 14 20" stroke="#E9D3AE" stroke-width="4" fill="none" stroke-linecap="round"/>`),

cuscuz:svg(SOMBRA+`<ellipse cx="60" cy="98" rx="46" ry="8" fill="#fff" ${T}/>
<path class="p" d="M24 94c-4-30 10-52 36-52s40 22 36 52c-10 4-24 6-36 6s-26-2-36-6z" fill="#FFD23F" ${T}/>
<g fill="#F7A823">${Array.from({length:18},(_,k)=>`<circle cx="${32+(k*13)%56}" cy="${54+(k*7)%40}" r="1.8"/>`).join('')}</g>
<path d="M44 52q10-6 20-4" fill="none" stroke="#FFF3B0" stroke-width="4" stroke-linecap="round"/>
<path d="M54 42q-4-14 6-24q10 10 6 24" fill="#FFF8E6" ${t}/>`),

pastel:svg(SOMBRA+`<path class="p" d="M14 74c0-26 20-40 46-40s46 14 46 40c0 6-4 10-10 10H24c-6 0-10-4-10-10z" fill="#F2C76B" ${T}/>
<path d="M18 80q42 8 84 0" fill="none" stroke="#D99A3D" stroke-width="2"/>
<g fill="#D99A3D">${[20,30,40,50,60,70,80,90,100].map(x=>`<circle cx="${x}" cy="80" r="1.8"/>`).join('')}</g>
<g fill="#FFE8B0"><ellipse cx="44" cy="54" rx="6" ry="3"/><ellipse cx="72" cy="50" rx="5" ry="2.4"/><ellipse cx="58" cy="64" rx="4" ry="2"/></g>`),

mandioca:svg(SOMBRA+`<g ${T}><path class="p" d="M20 92C30 60 60 36 96 30c6 2 6 8 2 12C72 60 46 84 28 100c-6 2-10-2-8-8z" fill="#8C552C"/>
<path d="M30 96c16-12 38-34 64-52" fill="none" stroke="#C9905F" stroke-width="2"/></g>
<path d="M96 30l8-10M98 34l12-4M94 28l2-14" stroke="#3FA535" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="26" cy="96" rx="7" ry="5" fill="#FFF8E6" ${t}/>`),

caju:svg(SOMBRA+`<path class="p" d="M34 34c0-12 52-12 52 0c4 24-6 50-26 50S30 58 34 34z" fill="#F7A823" ${T}/>
<path d="M44 40q4 20 14 28" fill="none" stroke="#FFE27A" stroke-width="5" stroke-linecap="round"/>
<path class="p" d="M50 84c-10 4-12 18-2 22c8 4 12-6 20-4c8 2 10-8 2-14c-6-4-12 0-20-4z" fill="#8C9A3B" ${T}/>
<path d="M60 22c0-8 4-12 10-14" fill="none" stroke="#3FA535" stroke-width="4" stroke-linecap="round"/>`),

coco:svg(SOMBRA+`<circle class="p" cx="60" cy="66" r="38" fill="#8C552C" ${T}/>
<path d="M32 48q12-14 30-12M30 70q2 16 12 24M82 46q8 10 6 26" fill="none" stroke="#6B3A1F" stroke-width="2.4"/>
<g fill="#4A2810"><circle cx="50" cy="44" r="4"/><circle cx="64" cy="40" r="4"/><circle cx="58" cy="54" r="4"/></g>
<path d="M70 32l20-24" stroke="#3FA535" stroke-width="3" stroke-linecap="round"/><path d="M78 28l8-22" stroke="#F7A1C0" stroke-width="3" stroke-linecap="round"/>`),

pamonha:svg(SOMBRA+`<path class="p" d="M30 30c20-12 40-12 60 0c8 26 4 52-30 72C26 82 22 56 30 30z" fill="#8FCB5A" ${T}/>
<path d="M42 32q18 30 18 70M78 32q-16 30-18 70" fill="none" stroke="#5FAE3E" stroke-width="2.4"/>
<path d="M44 66q16 8 32 0" fill="none" stroke="#FFE27A" stroke-width="7" stroke-linecap="round"/><path d="M44 66q16 8 32 0" fill="none" ${t}/>
<path d="M60 30c-6-10-4-18 0-22c4 4 6 12 0 22z" fill="#FFE27A" ${t}/>`),

panela:svg(SOMBRA+`<path class="p" d="M22 50h76v34c0 12-10 20-22 20H44c-12 0-22-8-22-20z" fill="#8C9AB8" ${T}/>
<ellipse cx="60" cy="50" rx="38" ry="8" fill="#55628A" ${T}/><path d="M22 58H8M98 58h14" ${T}/>
<path d="M30 66v14q2 10 12 14" fill="none" stroke="#fff" stroke-width="4" opacity=".6" stroke-linecap="round"/>
<path d="M46 36q-6-8 0-16M60 34q-6-10 0-20M74 36q-6-8 0-16" fill="none" stroke="#B5DFE4" stroke-width="3.4" stroke-linecap="round"/>`),

oca:svg(SOMBRA+`<path class="p" d="M14 100C14 60 34 26 60 20c26 6 46 40 46 80z" fill="#D9A066" ${T}/>
<g fill="none" stroke="#B97A45" stroke-width="2.2">${[0,1,2,3,4,5].map(i=>`<path d="M${20+i*2} ${96-i*13}Q60 ${86-i*13} ${100-i*2} ${96-i*13}"/>`).join('')}</g>
<path d="M48 100V76q12-12 24 0v24z" fill="#7A4520" ${T}/>
<path d="M60 20v-10" ${T}/><path d="M18 106q42 6 84 0" fill="none" stroke="#5FAE3E" stroke-width="4" stroke-linecap="round"/>`),

gorroVermelho:svg(SOMBRA+`<path d="M22 86c0-40 30-60 56-52c14 4 24 16 28 6c4 14-8 24-22 20c4 10 6 18 6 26z" fill="#E5484D" ${T}/>
<rect x="16" y="82" width="78" height="16" rx="8" fill="#E5484D" ${T}/><path d="M24 88h62" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round"/>
<circle cx="106" cy="36" r="7" fill="#FFE27A" ${T}/>`),
gorroVerde:svg(SOMBRA+`<path d="M22 86c0-40 30-60 56-52c14 4 24 16 28 6c4 14-8 24-22 20c4 10 6 18 6 26z" fill="#3FA535" ${T}/>
<rect x="16" y="82" width="78" height="16" rx="8" fill="#3FA535" ${T}/><path d="M24 88h62" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round"/>
<circle cx="106" cy="36" r="7" fill="#FFE27A" ${T}/>`),
gorroAzul:svg(SOMBRA+`<path d="M22 86c0-40 30-60 56-52c14 4 24 16 28 6c4 14-8 24-22 20c4 10 6 18 6 26z" fill="#2490D6" ${T}/>
<rect x="16" y="82" width="78" height="16" rx="8" fill="#2490D6" ${T}/><path d="M24 88h62" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round"/>
<circle cx="106" cy="36" r="7" fill="#FFE27A" ${T}/>`),
/* ===== Tatá, o tatu-bola contador de causos (personagem do Baú) ===== */
tata:svg(`<ellipse cx="60" cy="113" rx="40" ry="5" fill="#000" opacity=".13"/>
<path d="M14 92c-4-34 18-58 46-58s50 24 46 58c-2 12-20 18-46 18s-44-6-46-18z" fill="#C9905F" ${T}/>
<g fill="none" stroke="#A86A3C" stroke-width="3" stroke-linecap="round"><path d="M20 70q40-16 80 0"/><path d="M16 84q44-14 88 0"/><path d="M28 56q32-14 64 0"/></g>
<g fill="#E6B884">${[[30,64],[46,60],[60,58],[74,60],[90,64],[26,78],[42,74],[60,72],[78,74],[94,78],[36,92],[54,88],[70,88],[86,92]].map(([x,y])=>`<path d="M${x-5} ${y}q5-6 10 0q-5 4-10 0z"/>`).join('')}</g>
<g class="orelhas" ${T}><ellipse cx="40" cy="28" rx="8" ry="15" fill="#E6B884" transform="rotate(-18 40 28)"/><ellipse cx="80" cy="28" rx="8" ry="15" fill="#E6B884" transform="rotate(18 80 28)"/></g>
<g fill="#F7A1C0"><ellipse cx="40" cy="30" rx="3.4" ry="8" transform="rotate(-18 40 30)"/><ellipse cx="80" cy="30" rx="3.4" ry="8" transform="rotate(18 80 30)"/></g>
<path d="M36 52c0-18 12-26 24-26s24 8 24 26c0 10-6 16-12 20c-4 3-6 10-12 10s-8-7-12-10c-6-4-12-10-12-20z" fill="#E6B884" ${T}/>
<path d="M44 34q16-10 32 0" fill="none" stroke="#C9905F" stroke-width="3" stroke-linecap="round"/>
<g class="ey">${olhos(50,70,50,4.4)}</g>
<g class="ey-joy" fill="none" stroke="${K}" stroke-width="3.4" stroke-linecap="round"><path d="M45 51q5-6 10 0"/><path d="M65 51q5-6 10 0"/></g>
<ellipse cx="60" cy="70" rx="6" ry="4.4" fill="#8C552C" ${t}/><circle cx="58" cy="69" r="1.4" fill="#fff"/>
<path d="M54 76q6 5 12 0" fill="none" ${t} stroke-width="2.6"/>${bochechas(42,78,62)}
<path d="M34 82q26 14 52 0l2 8q-28 14-56 0z" fill="#E5484D" ${t}/>
<g fill="#FFE27A">${[[42,88],[56,92],[70,91],[82,86]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6"/><circle cx="${x}" cy="${y}" r="1" fill="#3FA535"/>`).join('')}</g>
<path d="M82 88l10 12-12-2z" fill="#E5484D" ${t}/>
<g ${T} fill="#E6B884"><ellipse cx="38" cy="106" rx="10" ry="6"/><ellipse cx="82" cy="106" rx="10" ry="6"/></g>
<path d="M33 104v4M38 103v5M43 104v4M77 104v4M82 103v5M87 104v4" stroke="${K}" stroke-width="1.6"/>`),

cordel:svg(SOMBRA+`<g transform="rotate(-6 60 60)"><rect x="24" y="14" width="72" height="90" rx="4" fill="#FFF3D6" ${T}/>
<rect x="32" y="40" width="56" height="44" rx="2" fill="#fff" ${t}/>
<path d="M36 80l14-22 10 12 8-8 16 18z" fill="${K}"/><circle cx="76" cy="50" r="5" fill="${K}"/>
<path d="M34 24h52M40 32h40" stroke="${K}" stroke-width="3.4" stroke-linecap="round"/>
<path d="M36 92h48M42 98h36" stroke="#8C9AB8" stroke-width="2" stroke-linecap="round"/></g>
<path d="M98 30q8 4 10 14M100 18q14 8 16 26" fill="none" stroke="#F7A823" stroke-width="2.4" stroke-linecap="round"/>`),

abacaxi:svg(SOMBRA+`<g ${T}><path d="M60 40L46 6q10 2 14 20q4-18 14-20z" fill="#3FA535"/><path d="M60 40L32 18q12-2 26 18M60 40l28-22q-12-2-26 18" fill="#57BE6C"/></g>
<ellipse class="p" cx="60" cy="74" rx="28" ry="36" fill="#F7C53A" ${T}/>
<g fill="none" stroke="#D99A3D" stroke-width="2.2"><path d="M38 52l44 44M34 70l32 32M46 42l40 40M82 52L38 96M86 70L54 102M74 42L34 82"/></g>
<path d="M44 58q-4 14 2 28" fill="none" stroke="#FFF3B0" stroke-width="4" stroke-linecap="round"/>`),

chuva:svg(`<path class="p" d="M24 56c-12 0-16-18-4-22c0-14 18-20 26-10c6-14 30-14 34 2c14-4 24 10 18 20c8 4 4 16-6 16H28" fill="#CDEBFF" ${T}/>
<path d="M24 56c0 4 2 6 6 6h62" fill="none" ${T}/>
${olhos(50,68,44,3)}${sorriso(59,50,8)}
<g fill="#2490D6" ${t}>${[[32,74],[52,84],[72,74],[92,84],[42,98],[82,98],[62,104]].map(([x,y])=>`<path d="M${x} ${y-8}c4 6 6 9 6 12a6 6 0 0 1-12 0c0-3 2-6 6-12z"/>`).join('')}</g>`),

ovo:svg(SOMBRA+`<path class="p" d="M60 12c18 0 34 30 34 56s-16 40-34 40-34-14-34-40 16-56 34-56z" fill="#FFF8E6" ${T}/>
<path d="M44 40q-8 14-6 30" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
<g fill="#F2DFC0"><circle cx="70" cy="60" r="3"/><circle cx="62" cy="84" r="2.4"/><circle cx="78" cy="78" r="2"/></g>`),

caracol:svg(SOMBRA+`<path d="M14 100c0-8 8-12 20-12h50c12 0 20-6 22-14c2-6 8-6 8 0c0 16-12 30-34 30H22c-6 0-8-2-8-4z" fill="#F7D98A" ${T}/>
<path d="M96 74l2-18M106 72l6-16" ${T}/><circle cx="98" cy="54" r="4" fill="${K}"/><circle cx="112" cy="54" r="4" fill="${K}"/>
<path d="M104 86q4 3 8 0" fill="none" ${t}/>
<circle class="p" cx="56" cy="64" r="32" fill="#E07A2E" ${T}/>
<path d="M56 64m0-6a6 6 0 1 1-6 6a12 12 0 0 1 12-12a18 18 0 0 1 18 18a24 24 0 0 1-24 24" fill="none" stroke="#FFE27A" stroke-width="4" stroke-linecap="round"/>`),

pente:svg(SOMBRA+`<rect class="p" x="12" y="34" width="96" height="22" rx="10" fill="#EE4F7B" ${T}/>
<g fill="#EE4F7B" ${t}>${Array.from({length:11},(_,i)=>`<rect x="${18+i*8.4}" y="54" width="5" height="38" rx="2.4"/>`).join('')}</g>
<path d="M22 42h60" stroke="#fff" stroke-width="3" opacity=".6" stroke-linecap="round"/>`),

gato:svg(SOMBRA+`<path d="M86 96c16 0 22-12 18-24" fill="none" stroke="#F7A823" stroke-width="8" stroke-linecap="round"/>
<path class="p" d="M34 104c-4-22 4-40 26-40s30 18 26 40z" fill="#F7A823" ${T}/>
<path class="p" d="M30 30l6 22h48l6-22-16 10H46z" fill="#F7A823" ${T}/>
<circle class="p" cx="60" cy="52" r="24" fill="#F7A823" ${T}/>
<path d="M30 30l6 22M90 30l-6 22" fill="none" ${t}/><path d="M34 32l10 10M86 32l-10 10" stroke="#F7A1C0" stroke-width="4" stroke-linecap="round"/>
<g fill="none" stroke="#D9792B" stroke-width="3" stroke-linecap="round"><path d="M52 30v8M60 28v8M68 30v8"/><path d="M42 80h10M68 80h10M46 90h8M66 90h8"/></g>
${olhos(51,69,50,4)}<path d="M57 58l3 3 3-3z" fill="#EE4F7B"/><path d="M54 63q6 5 12 0" fill="none" ${t}/>
<path d="M44 58l-14-2M44 62l-14 3M76 58l14-2M76 62l14 3" stroke="${K}" stroke-width="1.4"/>`),

arvore:svg(SOMBRA+`<rect x="52" y="70" width="16" height="40" rx="5" fill="#8C552C" ${T}/>
<g ${T}><circle class="p" cx="60" cy="40" r="28" fill="#3FA535"/><circle class="p" cx="34" cy="62" r="20" fill="#57BE6C"/><circle class="p" cx="86" cy="62" r="20" fill="#57BE6C"/></g>
<g fill="#E5484D"><circle cx="48" cy="34" r="4"/><circle cx="72" cy="44" r="4"/><circle cx="30" cy="60" r="3.4"/><circle cx="90" cy="64" r="3.4"/></g>
<path d="M46 26q8-8 18-6" fill="none" stroke="#9BD96F" stroke-width="4" stroke-linecap="round"/>`),

agua:svg(SOMBRA+`<path class="p" d="M60 10c16 26 32 44 32 64a32 32 0 0 1-64 0c0-20 16-38 32-64z" fill="#7CCBFF" ${T}/>
<path d="M44 70q0 16 14 22" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>
${olhos(52,68,70,3.4)}${sorriso(60,78,8)}`),

galinha:svg(SOMBRA+`<path d="M52 98v10M66 98v10M48 108h8M62 108h8" stroke="#F7A823" stroke-width="4" stroke-linecap="round"/>
<path class="p" d="M22 66c0-18 20-24 32-18c4-16 30-22 38-4c10 20 2 54-30 54c-24 0-40-14-40-32z" fill="#FFF8E6" ${T}/>
<path class="p" d="M22 66c-8-10-6-22 2-26c2 8 6 12 10 14" fill="#FFF8E6" ${T}/>
<path d="M44 74q14 12 30 0" fill="none" stroke="#E6DDF6" stroke-width="5" stroke-linecap="round"/>
<path d="M74 28c0-8 6-10 8-6c2-6 10-4 8 4c6 0 6 8 0 8z" fill="#E5484D" ${t}/>
<path d="M92 44l12 4-12 5z" fill="#F7A823" ${t}/><path d="M86 54q4 8 0 12q-4-4 0-12z" fill="#E5484D" ${t}/>
<circle cx="84" cy="42" r="3.4" fill="${K}"/><circle cx="85" cy="41" r="1.2" fill="#fff"/>`),

prato:svg(SOMBRA+`<ellipse cx="60" cy="74" rx="50" ry="22" fill="#fff" ${T}/><ellipse cx="60" cy="72" rx="36" ry="14" fill="#E6E9EF"/>
<path class="p" d="M30 70c4-10 24-14 30-6c-6 10-24 12-30 6z" fill="#6B3A1F" ${t}/>
<path d="M60 66c8-10 26-8 30 2c-6 8-24 8-30-2z" fill="#FFF8E6" ${t}/>
<g fill="#4A2810">${[[38,66],[44,64],[50,67],[42,70]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.4" ry="1.6"/>`).join('')}</g>
<g fill="#E6DDC6">${[[68,64],[74,66],[80,64],[72,70],[82,69]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2" ry="1.2"/>`).join('')}</g>`),

biscoito:svg(SOMBRA+`${[[44,70,24,'#D9A066'],[76,56,22,'#E9B87A']].map(([x,y,r,c])=>`<circle class="p" cx="${x}" cy="${y}" r="${r}" fill="${c}" ${T}/><g fill="#6B3A1F">${[[-8,-6],[6,-10],[10,4],[-6,8],[0,0]].map(([a,b])=>`<circle cx="${x+a}" cy="${y+b}" r="2.6"/>`).join('')}</g>`).join('')}`),

um:svg(`<rect x="10" y="8" width="100" height="104" rx="20" fill="#fff" ${T}/><text x="60" y="70" font-family="Nunito,Arial Rounded MT Bold,sans-serif" font-weight="900" font-size="58" fill="#EE4F7B" text-anchor="middle">1</text><circle cx="60" cy="90" r="9" fill="#EE4F7B" ${t}/>`),
dois:svg(`<rect x="10" y="8" width="100" height="104" rx="20" fill="#fff" ${T}/><text x="60" y="70" font-family="Nunito,Arial Rounded MT Bold,sans-serif" font-weight="900" font-size="58" fill="#2490D6" text-anchor="middle">2</text><circle cx="44" cy="90" r="9" fill="#2490D6" ${t}/><circle cx="76" cy="90" r="9" fill="#2490D6" ${t}/>`),
tres:svg(`<rect x="10" y="8" width="100" height="104" rx="20" fill="#fff" ${T}/><text x="60" y="70" font-family="Nunito,Arial Rounded MT Bold,sans-serif" font-weight="900" font-size="58" fill="#3FA535" text-anchor="middle">3</text><circle cx="32" cy="90" r="9" fill="#3FA535" ${t}/><circle cx="60" cy="90" r="9" fill="#3FA535" ${t}/><circle cx="88" cy="90" r="9" fill="#3FA535" ${t}/>`),
/* ===== Festas ===== */
mascara:svg(`<path class="p" d="M10 50c10-14 30-16 50-6c20-10 40-8 50 6c-2 22-14 34-30 32c-10-2-14-12-20-12s-10 10-20 12C24 84 12 72 10 50z" fill="#8752C8" ${T}/>
<g fill="#fff" ${t}><ellipse cx="36" cy="56" rx="11" ry="8"/><ellipse cx="84" cy="56" rx="11" ry="8"/></g>
<g ${t}><path class="p" d="M14 48C6 30 10 12 22 6c0 14 4 24 10 32z" fill="#F7A823"/><path class="p" d="M106 48c8-18 4-36-8-42c0 14-4 24-10 32z" fill="#3FA535"/><path class="p" d="M50 42c-4-16 2-30 10-36c8 6 14 20 10 36z" fill="#EE4F7B"/></g>
<g fill="#FFE27A">${[[60,64],[22,68],[98,68],[60,52]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>
<path d="M96 76l4 34" stroke="#A86A3C" stroke-width="4" stroke-linecap="round"/>`),

sombrinha:svg(SOMBRA+`<path d="M60 14v86c0 8-12 8-12 0" fill="none" ${T}/>
<g ${T}><path class="p" d="M60 20L10 58q8-4 14 0z" fill="#E5484D"/><path class="p" d="M60 20L24 58q8-6 16 0z" fill="#F7A823"/><path class="p" d="M60 20L40 58q10-6 20 0z" fill="#FFE27A"/><path class="p" d="M60 20l0 38q10-6 20 0z" fill="#3FA535"/><path class="p" d="M60 20l20 38q8-6 16 0z" fill="#2490D6"/><path class="p" d="M60 20l36 38q6-4 14 0z" fill="#8752C8"/></g>
<circle cx="60" cy="16" r="4" fill="#FFE27A" ${t}/>`),

boi:svg(SOMBRA+`<path class="p" d="M18 50h84l-6 44H24z" fill="#2490D6" ${T}/>
<g fill="none" stroke-width="3">${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${24+i*10} 94v14" stroke="${['#E5484D','#F7A823','#FFE27A','#3FA535','#8752C8'][i%5]}"/>`).join('')}</g>
<g fill="#FFE27A">${[[30,64],[46,76],[62,62],[78,78],[92,64]].map(([x,y])=>`<path d="M${x} ${y-5}l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z"/>`).join('')}</g>
<path d="M18 50h84" fill="none" ${T}/>
<path class="p" d="M80 40c0-14 10-22 20-22s14 8 14 18c0 12-8 18-16 18s-18-4-18-14z" fill="#1B2A5E" ${T}/>
<path d="M88 22c-6-8-6-14-2-18M108 22c6-8 6-14 2-18" fill="none" stroke="#F2E6CC" stroke-width="5" stroke-linecap="round"/>
<circle cx="94" cy="34" r="3" fill="#fff"/><circle cx="106" cy="34" r="3" fill="#fff"/><ellipse cx="100" cy="46" rx="6" ry="4" fill="#F7A1C0"/>
<path d="M18 50c-6-6-10-4-12 2" fill="none" ${T}/>`),

confete:svg(`${Array.from({length:22},(_,k)=>{const x=10+(k*37)%100,y=10+(k*53)%96,c=['#E5484D','#F7A823','#FFE27A','#3FA535','#2490D6','#8752C8','#EE4F7B'][k%7];return k%3?`<circle cx="${x}" cy="${y}" r="4" fill="${c}"/>`:`<rect x="${x}" y="${y}" width="8" height="4" rx="1.4" fill="${c}" transform="rotate(${k*29} ${x} ${y})"/>`}).join('')}
<path d="M14 90c10-30 30 10 40-20s30 4 36-24 20-6 22-30" fill="none" stroke="#EE4F7B" stroke-width="4" stroke-linecap="round"/>
<path d="M10 40c14 10 20-14 34-4s18-8 28 2" fill="none" stroke="#2490D6" stroke-width="4" stroke-linecap="round"/>`),

estrela:svg(`<path d="M60 44V8" stroke="#A86A3C" stroke-width="0"/>
<path d="M60 112V70" stroke="#A86A3C" stroke-width="6" stroke-linecap="round"/>
<path class="p" d="M60 10l11 24 26 3-19 18 5 26-23-13-23 13 5-26-19-18 26-3z" fill="#FFD23F" ${T}/>
<g fill="none" stroke-width="3" stroke-linecap="round"><path d="M44 70c-6 10-2 22 4 28" stroke="#E5484D"/><path d="M76 70c6 10 2 22-4 28" stroke="#2490D6"/><path d="M52 74c-2 10 0 18 4 22" stroke="#3FA535"/><path d="M68 74c2 10 0 18-4 22" stroke="#F7A823"/></g>
<circle cx="60" cy="48" r="7" fill="#fff" opacity=".7"/>`),

coroa:svg(SOMBRA+`<path class="p" d="M18 92L12 36l26 24 22-36 22 36 26-24-6 56z" fill="#FFD23F" ${T}/>
<rect class="p" x="16" y="88" width="88" height="14" rx="4" fill="#F7A823" ${T}/>
<g ${t}><circle cx="12" cy="34" r="5" fill="#E5484D"/><circle cx="60" cy="22" r="6" fill="#2490D6"/><circle cx="108" cy="34" r="5" fill="#3FA535"/>
<circle cx="38" cy="95" r="3.4" fill="#E5484D"/><circle cx="60" cy="95" r="3.4" fill="#2490D6"/><circle cx="82" cy="95" r="3.4" fill="#3FA535"/></g>
<path d="M30 76q30-8 60 0" fill="none" stroke="#fff" stroke-width="3" opacity=".7" stroke-linecap="round"/>`),

ciranda:svg(`<ellipse cx="60" cy="96" rx="52" ry="12" fill="#9BD96F"/>
${[[60,40,'#E5484D','#8A5A2B'],[24,62,'#2490D6','#F2C29C'],[96,62,'#F7A823','#C98A5A'],[40,86,'#3FA535','#F2C29C'],[80,86,'#8752C8','#8A5A2B']].map(([x,y,c,pele])=>`<g><path class="p" d="M${x-9} ${y+4}h18l4 16h-26z" fill="${c}" ${t}/><circle cx="${x}" cy="${y-4}" r="9" fill="${pele}" ${t}/><circle cx="${x-3}" cy="${y-5}" r="1.4" fill="${K}"/><circle cx="${x+3}" cy="${y-5}" r="1.4" fill="${K}"/><path d="M${x-3} ${y-1}q3 3 6 0" fill="none" stroke="${K}" stroke-width="1.4" stroke-linecap="round"/></g>`).join('')}
<path d="M51 48Q36 52 33 58M69 48q15 4 18 10M30 72q2 8 4 10M90 72q-2 8-4 10M49 94h22" fill="none" stroke="#F2C29C" stroke-width="4" stroke-linecap="round"/>`),

/* ===== Personagens e cenário ===== */
bau:svg(`<ellipse cx="60" cy="108" rx="48" ry="6" fill="#000" opacity=".13"/>
<path class="p" d="M16 56c0-24 88-24 88 0z" fill="#B46A33" ${T}/>
<path d="M44 34v22M76 34v22" stroke="#F7C53A" stroke-width="7"/><path d="M16 56c0-24 88-24 88 0z" fill="none" ${T}/>
<path class="p" d="M16 56h88v42q0 6-6 6H22q-6 0-6-6z" fill="#9A5B2C" ${T}/>
<path d="M44 56v48M76 56v48" stroke="#F7C53A" stroke-width="7"/><path d="M16 56h88v42q0 6-6 6H22q-6 0-6-6z" fill="none" ${T}/>
<rect x="50" y="62" width="20" height="18" rx="4" fill="#F7C53A" ${T}/><circle cx="60" cy="70" r="2.6" fill="${K}"/><path d="M60 71v5" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/>`),

bauaberto:svg(`<ellipse cx="60" cy="108" rx="48" ry="6" fill="#000" opacity=".13"/>
<ellipse cx="60" cy="50" rx="44" ry="26" fill="#FFE27A" opacity=".55"/>
<path d="M16 58l10-40q44-14 78 0l-0 40z" fill="#B46A33" ${T} transform="rotate(-6 60 58)"/>
<path class="p" d="M16 56h88v42q0 6-6 6H22q-6 0-6-6z" fill="#9A5B2C" ${T}/>
<path d="M44 56v48M76 56v48" stroke="#F7C53A" stroke-width="7"/><path d="M16 56h88v42q0 6-6 6H22q-6 0-6-6z" fill="none" ${T}/>
<rect x="50" y="62" width="20" height="18" rx="4" fill="#F7C53A" ${T}/>
${brilho(30,40,1.1)}${brilho(92,34,.9)}${brilho(60,24,1.2)}`),

caixa:svg(`<rect x="14" y="20" width="92" height="84" rx="16" fill="#8752C8" ${T}/>
<rect x="22" y="28" width="76" height="68" rx="11" fill="#A576E0"/>
<text x="60" y="80" font-family="Nunito,Arial Rounded MT Bold,sans-serif" font-weight="900" font-size="52" fill="#FFE27A" text-anchor="middle" stroke="${K}" stroke-width="2.4" paint-order="stroke">?</text>`)
};

/* Fadinha Lumi (a mesma guia do portal) */
D.lumi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 0 152 160" aria-hidden="true"><g class="asa-e"><g transform="translate(58 66) scale(1.4) translate(-58 -66)"><path d="M58 64C30 28 4 38 16 62C24 76 46 74 58 64z" fill="#CDEFFF" stroke="#7FCBEF" stroke-width="2.5"/><path d="M58 70C36 76 22 98 38 102C50 104 56 88 58 70z" fill="#E6D4FF" stroke="#B394F0" stroke-width="2.5"/><circle cx="30" cy="54" r="3" fill="#fff"/><circle cx="42" cy="90" r="2.4" fill="#fff"/></g></g><g transform="translate(120 0) scale(-1 1)"><g class="asa-d"><g transform="translate(58 66) scale(1.4) translate(-58 -66)"><path d="M58 64C30 28 4 38 16 62C24 76 46 74 58 64z" fill="#CDEFFF" stroke="#7FCBEF" stroke-width="2.5"/><path d="M58 70C36 76 22 98 38 102C50 104 56 88 58 70z" fill="#E6D4FF" stroke="#B394F0" stroke-width="2.5"/><circle cx="30" cy="54" r="3" fill="#fff"/><circle cx="42" cy="90" r="2.4" fill="#fff"/></g></g></g><path d="M34 56Q32 26 60 24Q88 26 86 56Q90 80 80 90L40 90Q30 80 34 56z" fill="#F2B33D"/><g stroke="#FFD9B8" stroke-width="6" stroke-linecap="round"><path d="M54 128v16"/><path d="M66 128v16"/></g><ellipse cx="52" cy="148" rx="7" ry="4.5" fill="#EE4F7B"/><ellipse cx="68" cy="148" rx="7" ry="4.5" fill="#EE4F7B"/><path d="M47 90h26l18 40q-31 9-62 0z" fill="#F28AB2"/><path d="M29 130q31 9 62 0l2 5q-33 10-66 0z" fill="#EE4F7B"/><rect x="47" y="80" width="26" height="16" rx="6" fill="#EE4F7B"/><g fill="#fff"><circle cx="50" cy="112" r="2"/><circle cx="64" cy="104" r="2"/><circle cx="72" cy="120" r="2"/><circle cx="42" cy="124" r="1.8"/><circle cx="58" cy="124" r="1.8"/></g><g fill="none" stroke="#F2C29C" stroke-width="6" stroke-linecap="round"><g class="a-idle"><g class="a-wave"><path d="M49 86q-16-2-21-17"/><path d="M28 69l-6-16" stroke="#8A5A2B" stroke-width="3"/><path d="M22 41l2.6 5.4 6 .8-4.3 4.2 1 5.9-5.3-2.8-5.3 2.8 1-5.9-4.3-4.2 6-.8z" fill="#FFD25A" stroke="#F7A823" stroke-width="1.5"/></g><path d="M71 86q14 6 16 18"/></g><g class="a-up"><path d="M49 84q-18-12-17-32"/><path d="M71 84q18-12 17-32"/><path d="M32 52l-3-12" stroke="#8A5A2B" stroke-width="3"/><path d="M28 28l2.6 5.4 6 .8-4.3 4.2 1 5.9-5.3-2.8-5.3 2.8 1-5.9-4.3-4.2 6-.8z" fill="#FFD25A" stroke="#F7A823" stroke-width="1.5"/></g></g><circle cx="60" cy="56" r="21" fill="#FFD9B8"/><path d="M38 54Q38 30 60 30Q82 30 82 54Q74 40 62 44Q56 36 48 44Q42 46 38 54z" fill="#F7C04A"/><circle cx="60" cy="25" r="8" fill="#F2B33D"/><g><circle cx="46" cy="36" r="3.6" fill="#EE4F7B"/><circle cx="54" cy="32" r="3.6" fill="#FFFFFF"/><circle cx="66" cy="32" r="3.6" fill="#A576E0"/><circle cx="74" cy="36" r="3.6" fill="#EE4F7B"/></g><g class="ey"><circle cx="52" cy="58" r="5" fill="#1F2A44"/><circle cx="68" cy="58" r="5" fill="#1F2A44"/><circle cx="53.6" cy="56.4" r="1.8" fill="#fff"/><circle cx="69.6" cy="56.4" r="1.8" fill="#fff"/></g><g class="ey-joy" fill="none" stroke="#1F2A44" stroke-width="4" stroke-linecap="round"><path d="M47 60q5-7 10 0"/><path d="M63 60q5-7 10 0"/></g><path d="M53 66q7 7 14 0" fill="none" stroke="#C2185B" stroke-width="3.5" stroke-linecap="round"/><circle cx="45" cy="65" r="3.8" fill="#F7A1C0"/><circle cx="75" cy="65" r="3.8" fill="#F7A1C0"/></svg>`;

/* silhueta: a mesma figura, toda em uma cor */
D.sombra=(nome)=>(D[nome]||'').replace('<svg ','<svg class="silhueta" ');

window.DESENHOS=D;
})();
