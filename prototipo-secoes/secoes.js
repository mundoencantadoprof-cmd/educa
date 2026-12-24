/* Mundo Encantado: desenhos (SVG autoral) e comportamento da parte de baixo da página inicial.
   - LV.arte: cada função devolve um desenho SVG em texto. Luz do alto à direita, contorno na cor
     mais escura do próprio objeto (guia de arte, seções 4 e 5).
   - Elementos com data-arte="nome" recebem o desenho sozinhos (ex.: <span data-arte="pedra:2">).
   - LV.objetivos(MUNDOS, OBJ) monta o caderno de objetivos da BNCC com os dados do index.html.
   - LV.abas(seletor) liga abas acessíveis (setas do teclado, aria-selected, hidden).
   Para trocar um desenho, mude só a função dele aqui. */
(function(){
'use strict';
let n=0;const u=p=>'lv'+p+(++n);
const A={};

/* ---------- ícones do menu (40 x 40) ---------- */
A.mapa=()=>{const g=u('m');return `<svg viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="${g}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6DD"/><stop offset="1" stop-color="#EFD39C"/></linearGradient></defs>
<ellipse cx="20" cy="35.5" rx="15" ry="2.4" fill="#7A5A2A" opacity=".18"/>
<path d="M5 11.2 14 7.6l12 3.6 9-3.4v22.6l-9 3.4-12-3.6-9 3.4z" fill="url(#${g})" stroke="#C0904B" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M14 7.8 26 11.4v22.4L14 30.2z" fill="#E3C58A" opacity=".5"/><path d="M14 7.8v22.4M26 11.4v22.4" stroke="#C99A55" stroke-width="1.2"/>
<path d="M8.6 18.6c.8-2.4 3.6-2.8 4.6-.8 1.6-.4 2.4 1.6 1 2.6H9.2c-1 0-1.2-1.2-.6-1.8z" fill="#7CC64A" stroke="#4E9E3A" stroke-width=".9"/>
<path d="M8 27.4c3-4.6 6-2 9-5.6s6-1.4 9-4.2 3.6-2.6 5.4-3.4" fill="none" stroke="#EE4F7B" stroke-width="1.9" stroke-dasharray="2.2 2.6" stroke-linecap="round"/>
<path d="M31.4 14V5.4" stroke="#8A5A2B" stroke-width="1.5" stroke-linecap="round"/><path d="M31.6 5.2c2.2.6 3.6-.6 5.2.4-1.2 1.2-3 .2-5.2 1.8z" fill="#EE4F7B" stroke="#B52A52" stroke-width=".8" stroke-linejoin="round"/></svg>`;};

A.livro=()=>{const a=u('l'),b=u('l');return `<svg viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="${a}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5DB6F0"/><stop offset="1" stop-color="#2179BE"/></linearGradient><linearGradient id="${b}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CC7F5"/><stop offset="1" stop-color="#2D8AD0"/></linearGradient></defs>
<ellipse cx="20" cy="35" rx="15.5" ry="2.4" fill="#1B4A7A" opacity=".16"/>
<path d="M3.6 12.2c5.2-2.2 11.4-2 16.4 1.6v19c-5-3.2-11.2-3.2-16.4-1.2z" fill="url(#${a})" stroke="#1A5F98" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M36.4 12.2c-5.2-2.2-11.4-2-16.4 1.6v19c5-3.2 11.2-3.2 16.4-1.2z" fill="url(#${b})" stroke="#1A5F98" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M6 12.8c4.4-1.4 9.4-1 13 1.4V30c-3.6-2-8.6-2.2-13-1.2z" fill="#FFFDF5"/><path d="M34 12.8c-4.4-1.4-9.4-1-13 1.4V30c3.6-2 8.6-2.2 13-1.2z" fill="#FFF6E3"/>
<path d="M8.6 17.6c2.6-.6 5.4-.4 7.6.4M8.6 21.2c2.6-.6 5.4-.4 7.6.4M8.6 24.8c2.6-.6 4.4-.4 6 .2" stroke="#B9CDE0" stroke-width="1.2" stroke-linecap="round" fill="none"/>
<path d="M27.6 18.4l1.1 2.3 2.5.3-1.8 1.7.5 2.5-2.3-1.2-2.2 1.2.4-2.5-1.8-1.7 2.5-.3z" fill="#F7A823" stroke="#C97C0C" stroke-width=".7" stroke-linejoin="round"/>
<path d="M23.4 13.4v8.4l1.8-1.4 1.8 1.4v-9.2" fill="#EE4F7B" stroke="#B52A52" stroke-width=".8" stroke-linejoin="round"/></svg>`;};

A.broto=()=>{const v=u('b'),f=u('b');return `<svg viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="${v}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F59A62"/><stop offset="1" stop-color="#D2683A"/></linearGradient><radialGradient id="${f}" cx=".7" cy=".25" r=".9"><stop offset="0" stop-color="#B7E86E"/><stop offset=".6" stop-color="#6DBB4A"/><stop offset="1" stop-color="#3F8F2F"/></radialGradient></defs>
<ellipse cx="20" cy="36" rx="11" ry="2.2" fill="#5A3010" opacity=".2"/>
<path d="M11.4 22.4h17.2l-2.1 11c-.2 1-1 1.7-2 1.7h-9c-1 0-1.8-.7-2-1.7z" fill="url(#${v})" stroke="#A9532B" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M10.6 20h18.8c.8 0 1.3.6 1.3 1.3v1.4c0 .7-.5 1.3-1.3 1.3H10.6c-.7 0-1.3-.6-1.3-1.3v-1.4c0-.7.6-1.3 1.3-1.3z" fill="#EE8550" stroke="#A9532B" stroke-width="1.4"/>
<path d="M25.6 26.4c-.4 2.4-.8 4.4-1.4 6" stroke="#FFC9A6" stroke-width="1.3" stroke-linecap="round" fill="none" opacity=".8"/>
<path d="M20 20c0-4.2.4-7.2 1.2-10" stroke="#3F8F2F" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M20.6 13.4C17.2 8.2 11 8 8.4 10.6c2.4 4.8 8.6 6 12.2 2.8z" fill="url(#${f})" stroke="#3F8F2F" stroke-width="1.3" stroke-linejoin="round"/>
<path d="M21.2 10.2c2.6-5.2 8.4-6.8 11.4-4.6-1.6 5.2-7.4 7.2-11.4 4.6z" fill="url(#${f})" stroke="#3F8F2F" stroke-width="1.3" stroke-linejoin="round"/>
<path d="M19.6 12.8c-3-1.8-6.2-2.2-9.4-1.8M22.2 9.6c2.8-1.6 5.4-2.6 8.4-3.2" stroke="#D8F5A8" stroke-width="1" fill="none" stroke-linecap="round"/></svg>`;};

A.escola=()=>{const p=u('e'),t=u('e');return `<svg viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="${p}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8EA"/><stop offset="1" stop-color="#EFD9BA"/></linearGradient><linearGradient id="${t}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F57A5C"/><stop offset="1" stop-color="#C9412F"/></linearGradient></defs>
<ellipse cx="20" cy="35.4" rx="15.5" ry="2.4" fill="#5A3010" opacity=".18"/>
<path d="M8.6 19.4h22.8v14.2c0 .7-.5 1.2-1.2 1.2H9.8c-.7 0-1.2-.5-1.2-1.2z" fill="url(#${p})" stroke="#BE966A" stroke-width="1.4"/>
<path d="M17.2 10.6V6.2h5.6v4.4" fill="#FFF3DE" stroke="#BE966A" stroke-width="1.2"/><path d="M16.2 6.6 20 3.2l3.8 3.4z" fill="url(#${t})" stroke="#9E2F25" stroke-width="1.1" stroke-linejoin="round"/><path d="M18.8 9.6a1.2 1.2 0 0 1 2.4 0z" fill="#F7A823"/>
<path d="M4.8 21 20 8.6 35.2 21c.6.5.2 1.4-.6 1.3C28 21 12 21 5.4 22.3c-.8.1-1.2-.8-.6-1.3z" fill="url(#${t})" stroke="#9E2F25" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M12 17.4c3-2.4 5.4-4.4 8-6.4" stroke="#FFB49E" stroke-width="1.2" stroke-linecap="round" fill="none"/>
<path d="M17 34.8v-6.4a3 3 0 0 1 6 0v6.4z" fill="#B87A3E" stroke="#7A4B24" stroke-width="1.2"/><circle cx="21.6" cy="31.4" r=".7" fill="#F7D46A"/>
<circle cx="12.8" cy="26" r="2.5" fill="#BFE9F7" stroke="#2BA7B8" stroke-width="1.3"/><circle cx="27.2" cy="26" r="2.5" fill="#BFE9F7" stroke="#2BA7B8" stroke-width="1.3"/>
<path d="M2.6 35c0-3.2 3.2-4.6 5.2-3 1.2-2.6 5.4-1.8 5.2 1.4l-.4 1.6z" fill="#6DBB4A" stroke="#4E9E3A" stroke-width="1"/><path d="M31 35c-.4-2.8 2.6-4.2 4.4-2.6 1.6-1 3.6.6 2.8 2.6z" fill="#7CC64A" stroke="#4E9E3A" stroke-width="1"/></svg>`;};

A.sacola=()=>{const g=u('s');return `<svg viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="${g}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC75A"/><stop offset="1" stop-color="#E9921B"/></linearGradient></defs>
<ellipse cx="20" cy="36" rx="13" ry="2.3" fill="#7A4A10" opacity=".18"/>
<path d="M14.6 15.6v-3.4a5.4 5.4 0 0 1 10.8 0v3.4" fill="none" stroke="#B26A10" stroke-width="2" stroke-linecap="round"/>
<path d="M9.4 14.2h21.2l1.6 18.8c.1 1.2-.8 2.2-2 2.2H9.8c-1.2 0-2.1-1-2-2.2z" fill="url(#${g})" stroke="#B26A10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M20 30c-3.6-2.6-5.6-4.6-5.6-6.8 0-1.8 1.4-3 3-3 1.2 0 2 .6 2.6 1.6.6-1 1.4-1.6 2.6-1.6 1.6 0 3 1.2 3 3 0 2.2-2 4.2-5.6 6.8z" fill="#EE4F7B" stroke="#B52A52" stroke-width="1.1" stroke-linejoin="round"/></svg>`;};

A.somLigado=()=>`<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 16.4c0-1 .8-1.8 1.8-1.8h5l7.4-6.2c1.2-1 3-.2 3 1.4v20.4c0 1.6-1.8 2.4-3 1.4l-7.4-6.2h-5c-1 0-1.8-.8-1.8-1.8z" fill="#F7A823" stroke="#B26A10" stroke-width="1.6" stroke-linejoin="round"/><path d="M28.4 14.6c2.8 3 2.8 7.8 0 10.8M32.2 10.8c5 5.2 5 13.2 0 18.4" fill="none" stroke="#2490D6" stroke-width="2.6" stroke-linecap="round"/></svg>`;
A.somDesligado=()=>`<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 16.4c0-1 .8-1.8 1.8-1.8h5l7.4-6.2c1.2-1 3-.2 3 1.4v20.4c0 1.6-1.8 2.4-3 1.4l-7.4-6.2h-5c-1 0-1.8-.8-1.8-1.8z" fill="#E7D7BC" stroke="#9C8460" stroke-width="1.6" stroke-linejoin="round"/><path d="M28.6 15.4l7 9.2M35.6 15.4l-7 9.2" stroke="#9C8460" stroke-width="2.6" stroke-linecap="round"/></svg>`;

/* ---------- peças das seções ---------- */
const PEDRAS=[['#FF9DB6','#E2416C','#B52A52'],['#FFD37A','#EB9A16','#B26A10'],['#9FE07A','#4FA83A','#357F2B'],['#8FD0F7','#2D8AD0','#1A5F98'],['#C5A3F0','#8752C8','#5E3699']];
A.pedra=i=>{const [c1,c2,b]=PEDRAS[(+i-1)%5],g=u('p');return `<svg viewBox="0 0 66 56" aria-hidden="true"><defs><radialGradient id="${g}" cx=".66" cy=".28" r=".85"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient></defs>
<ellipse cx="32" cy="50.5" rx="26" ry="4.6" fill="#5A3A10" opacity=".2"/>
<path d="M7.6 30.4C5 18.4 16.4 7 31.4 6.2 46.6 5.4 59.4 13.4 59.4 26.6c0 12-11.4 20.6-27.2 20.6C18.4 47.2 10 41 7.6 30.4z" fill="url(#${g})" stroke="${b}" stroke-width="2"/>
<path d="M18.4 15.8c5.2-5 13.8-6 20.8-4.2" stroke="#fff" stroke-opacity=".6" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M50.6 37.4c-3 3-7.2 4.6-11.4 5.2" stroke="${b}" stroke-opacity=".35" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M9 36.4c1.6-3.4 4.6-3.6 6.2-1.4 1.2-1.4 3.2-.8 3.4 1" fill="#7CC64A" stroke="#4E9E3A" stroke-width="1"/></svg>`;};

A.seta=()=>`<svg class="lv-seta" viewBox="0 0 92 56" aria-hidden="true"><path d="M4 42C22 14 52 8 80 20" fill="none" stroke="#D9A863" stroke-width="2.6" stroke-dasharray="3 6" stroke-linecap="round"/><path d="M70 12.6 81.6 20.4 69.4 25.6" fill="none" stroke="#D9A863" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

A.borboleta=(c)=>{const cores={rosa:['#FFC2D6','#EE4F7B','#B5306A'],azul:['#BFE6FF','#3E9FEA','#1D5F9E'],laranja:['#FFE29A','#F7A823','#B26A10']}[c||'rosa'],a=u('w');
return `<svg viewBox="0 0 44 44" aria-hidden="true"><defs><radialGradient id="${a}" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="${cores[0]}"/><stop offset="1" stop-color="${cores[1]}"/></radialGradient></defs>
<g class="lv-asa"><path d="M21 21C15.6 9 4.4 7.6 4.2 14.8c-.2 5.4 6 8.4 16.8 8.2z" fill="url(#${a})" stroke="${cores[2]}" stroke-width="1.1"/><path d="M21 23.6C12.4 24.4 7 30.4 9.8 34.2c2.8 3.2 9-1.6 11.2-8.6z" fill="url(#${a})" stroke="${cores[2]}" stroke-width="1.1"/>
<path d="M23 21C28.4 9 39.6 7.6 39.8 14.8c.2 5.4-6 8.4-16.8 8.2z" fill="url(#${a})" stroke="${cores[2]}" stroke-width="1.1"/><path d="M23 23.6c8.6.8 14 6.8 11.2 10.6-2.8 3.2-9-1.6-11.2-8.6z" fill="url(#${a})" stroke="${cores[2]}" stroke-width="1.1"/>
<ellipse cx="11" cy="15" rx="2.6" ry="2" fill="#fff" opacity=".6"/><ellipse cx="33" cy="15" rx="2.6" ry="2" fill="#fff" opacity=".6"/></g>
<path d="M22 14.4c-1.4 0-1.9 2-1.9 3.8v10c0 2 .8 3.4 1.9 3.4s1.9-1.4 1.9-3.4v-10c0-1.8-.5-3.8-1.9-3.8z" fill="#5B3A6E"/><path d="M21.2 14.6c-.8-3-2.8-5-4.8-5.6M22.8 14.6c.8-3 2.8-5 4.8-5.6" stroke="#5B3A6E" stroke-width="1.1" fill="none" stroke-linecap="round"/></svg>`;};

/* desenhos de cada mundo (120 x 120): aparecem no caderno de objetivos e nas abas */
const blocoSVG=(x,y,s,cor,esc,txt)=>{const g=u('k');return `<g transform="translate(${x} ${y}) scale(${s})"><defs><linearGradient id="${g}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cor[0]}"/><stop offset="1" stop-color="${cor[1]}"/></linearGradient></defs>
<path d="M4 18 24 8l20 10v26L24 54 4 44z" fill="${cor[1]}" stroke="${esc}" stroke-width="2" stroke-linejoin="round"/>
<path d="M4 18 24 28v26L4 44z" fill="url(#${g})" stroke="${esc}" stroke-width="2" stroke-linejoin="round"/>
<path d="M24 28 44 18v26L24 54z" fill="${cor[1]}" opacity=".85" stroke="${esc}" stroke-width="2" stroke-linejoin="round"/>
<path d="M4 18 24 8l20 10-20 10z" fill="${cor[0]}" stroke="${esc}" stroke-width="2" stroke-linejoin="round"/>
<path d="M12 18.4l12-6" stroke="#fff" stroke-opacity=".6" stroke-width="2.4" stroke-linecap="round"/>
<text x="14" y="36" transform="skewY(26.57)" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="20" fill="#fff" text-anchor="middle" stroke="${esc}" stroke-width="1" paint-order="stroke">${txt}</text></g>`;};
A.mundo={
 letras:()=>`<svg class="lv-desenho" viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="62" cy="108" rx="44" ry="7" fill="#5A3A10" opacity=".16"/>${blocoSVG(14,40,1.15,['#FF9DB6','#E2416C'],'#9E2350','A')}${blocoSVG(58,22,1,['#8FD0F7','#2D8AD0'],'#1A5F98','B')}${blocoSVG(62,58,.95,['#FFD37A','#EB9A16'],'#A8600C','C')}</svg>`,
 numeros:()=>`<svg class="lv-desenho" viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="108" rx="44" ry="7" fill="#5A3A10" opacity=".16"/>${blocoSVG(10,52,1.05,['#9FE07A','#4FA83A'],'#2F6E24','1')}${blocoSVG(60,52,1.05,['#C5A3F0','#8752C8'],'#4F2A8A','2')}${blocoSVG(36,14,1.05,['#FFD37A','#EB9A16'],'#A8600C','3')}</svg>`,
 bau:()=>{const a=u('c'),b=u('c');return `<svg class="lv-desenho" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="${a}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D99A5C"/><stop offset="1" stop-color="#9C6234"/></linearGradient><linearGradient id="${b}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE48A"/><stop offset="1" stop-color="#E0A21E"/></linearGradient></defs>
<ellipse cx="60" cy="106" rx="46" ry="7" fill="#5A3A10" opacity=".18"/>
<path d="M30 30c12-14 48-14 60 0" fill="none" stroke="#EE4F7B" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/>
<path d="M18 56h84v40c0 4-3 7-7 7H25c-4 0-7-3-7-7z" fill="url(#${a})" stroke="#6E4420" stroke-width="2.4"/>
<path d="M16 56c0-18 10-28 44-28s44 10 44 28z" fill="url(#${a})" stroke="#6E4420" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M30 70c18 2 40 2 62-1M28 86c20 2 42 2 64-1" stroke="#6E4420" stroke-opacity=".3" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<path d="M36 30v73M84 30v73" stroke="url(#${b})" stroke-width="7"/><path d="M36 30v73M84 30v73" stroke="#A8700C" stroke-width="1" opacity=".5"/>
<path d="M50 52h20v18c0 3-2 5-5 5h-10c-3 0-5-2-5-5z" fill="url(#${b})" stroke="#A8700C" stroke-width="2"/><path d="M60 59v7" stroke="#6E4420" stroke-width="3" stroke-linecap="round"/>
<path d="M28 42c8-6 22-8 30-8" stroke="#F2C08A" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>
<path d="M92 22l2.2 4.6 5 .6-3.6 3.4 1 5-4.6-2.4-4.4 2.4.8-5-3.6-3.4 5-.6z" fill="#FFD23F" stroke="#C98A0C" stroke-width="1"/>
<path d="M22 26l1.4 3 3.2.4-2.4 2.2.6 3.2-2.8-1.6-2.8 1.6.6-3.2-2.4-2.2 3.2-.4z" fill="#8FD0F7" stroke="#2D8AD0" stroke-width="1"/></svg>`;},
 ambiente:()=>{const a=u('f'),d=u('f');return `<svg class="lv-desenho" viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="${a}" cx=".7" cy=".25" r=".9"><stop offset="0" stop-color="#B7E86E"/><stop offset=".6" stop-color="#5DB843"/><stop offset="1" stop-color="#2F7A2A"/></radialGradient><radialGradient id="${d}" cx=".62" cy=".3" r=".8"><stop offset="0" stop-color="#E4FBFF"/><stop offset=".5" stop-color="#7FE3EC"/><stop offset="1" stop-color="#2BA7B8"/></radialGradient></defs>
<ellipse cx="58" cy="108" rx="40" ry="6" fill="#5A3A10" opacity=".16"/>
<path d="M24 98C14 62 34 22 96 16c4 50-20 84-72 82z" fill="url(#${a})" stroke="#2F7A2A" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M24 98C40 74 58 52 88 26M44 72c-4-8-4-16-2-24M56 58c8-2 16-2 24 0M64 46c-2-6-2-12 0-18" stroke="#D8F5A8" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<path d="M96 60c-6 9-10 14-10 20a10 10 0 0 0 20 0c0-6-4-11-10-20z" fill="url(#${d})" stroke="#1E8A9C" stroke-width="2"/><path d="M92 78c0 3 1.6 5 4 6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;},
 emocoes:()=>{const p=u('o'),c=u('o');return `<svg class="lv-desenho" viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="${p}" cx=".6" cy=".3" r=".8"><stop offset="0" stop-color="#FFD0E0"/><stop offset="1" stop-color="#EE6F98"/></radialGradient><radialGradient id="${c}" cx=".62" cy=".3" r=".8"><stop offset="0" stop-color="#FFF3A6"/><stop offset="1" stop-color="#F7B523"/></radialGradient></defs>
<ellipse cx="60" cy="110" rx="30" ry="5" fill="#5A3A10" opacity=".16"/>
<path d="M60 108c0-16 0-30 1-44" stroke="#3F8F2F" stroke-width="4" stroke-linecap="round"/><path d="M60 92c-12-10-26-8-30-2 8 8 22 8 30 2zM61 84c10-12 24-12 30-6-8 9-20 10-30 6z" fill="#6DBB4A" stroke="#3F8F2F" stroke-width="1.8" stroke-linejoin="round"/>
${[0,60,120,180,240,300].map(r=>`<path transform="rotate(${r} 60 46)" d="M60 46c-12-6-14-24 0-30 14 6 12 24 0 30z" fill="url(#${p})" stroke="#C73E6E" stroke-width="1.8"/>`).join('')}
<circle cx="60" cy="46" r="15" fill="url(#${c})" stroke="#C98A0C" stroke-width="1.8"/>
<path d="M53 44q2-3 4 0M63 44q2-3 4 0" stroke="#7A4510" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M54 50q6 6 12 0" stroke="#7A4510" stroke-width="2" fill="#E2546B" stroke-linecap="round"/>
<ellipse cx="51" cy="50" rx="2.6" ry="1.6" fill="#FF8E8E" opacity=".7"/><ellipse cx="69" cy="50" rx="2.6" ry="1.6" fill="#FF8E8E" opacity=".7"/></svg>`;},
 saude:()=>{const m=u('a'),f=u('a');return `<svg class="lv-desenho" viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="${m}" cx=".66" cy=".3" r=".85"><stop offset="0" stop-color="#FF8A80"/><stop offset=".6" stop-color="#E5484D"/><stop offset="1" stop-color="#A82430"/></radialGradient><radialGradient id="${f}" cx=".7" cy=".25" r=".9"><stop offset="0" stop-color="#B7E86E"/><stop offset="1" stop-color="#3F8F2F"/></radialGradient></defs>
<ellipse cx="60" cy="108" rx="38" ry="6" fill="#5A3A10" opacity=".18"/>
<path d="M60 36c-10-8-36-8-40 18-4 26 12 50 28 52 6 1 8-2 12-2s6 3 12 2c16-2 32-26 28-52-4-26-30-26-40-18z" fill="url(#${m})" stroke="#931E2A" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M60 36c0-8 2-14 6-20" stroke="#7A4B24" stroke-width="4" stroke-linecap="round" fill="none"/>
<path d="M64 26c6-12 22-14 30-8-6 12-20 14-30 8z" fill="url(#${f})" stroke="#2F7A2A" stroke-width="2"/><path d="M66 25c8-3 16-5 24-6" stroke="#D8F5A8" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<path d="M82 50c5 4 7 10 7 16" stroke="#FFD0CC" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/><ellipse cx="80" cy="44" rx="3" ry="2" fill="#fff" opacity=".7"/>
<path d="M45 64q3-4 6 0M69 64q3-4 6 0" stroke="#6E1420" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M52 74q8 7 16 0" stroke="#6E1420" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`;}
};

/* o que a rede recebe (34 x 34) */
A.recebe={
 tela:()=>`<svg viewBox="0 0 34 34" aria-hidden="true"><ellipse cx="17" cy="31.4" rx="12" ry="1.8" fill="#3A2A60" opacity=".16"/><path d="M11 27l-2.4 4M23 27l2.4 4" stroke="#6E4420" stroke-width="2" stroke-linecap="round"/><path d="M4.4 7.6c0-1.6 1.2-2.8 2.8-2.8h19.6c1.6 0 2.8 1.2 2.8 2.8v16.2c0 1.6-1.2 2.8-2.8 2.8H7.2c-1.6 0-2.8-1.2-2.8-2.8z" fill="#8752C8" stroke="#5E3699" stroke-width="1.5"/><path d="M7.4 8.6c0-.6.4-1 1-1h17.2c.6 0 1 .4 1 1v13.6c0 .6-.4 1-1 1H8.4c-.6 0-1-.4-1-1z" fill="#BFE9F7"/><path d="M7.4 19.4c4-3 8-3 10-1.4s6-3 9.2-1.6v4.8c0 .6-.4 1-1 1H8.4c-.6 0-1-.4-1-1z" fill="#7CC64A"/><circle cx="21.6" cy="12.6" r="2.6" fill="#FFD23F" stroke="#E0A21E" stroke-width=".8"/></svg>`,
 prancheta:()=>`<svg viewBox="0 0 34 34" aria-hidden="true"><ellipse cx="17" cy="31.6" rx="11" ry="1.8" fill="#1F4A20" opacity=".16"/><path d="M7 7.4c0-1.4 1-2.4 2.4-2.4h15.2c1.4 0 2.4 1 2.4 2.4v20.8c0 1.4-1 2.4-2.4 2.4H9.4C8 30.6 7 29.6 7 28.2z" fill="#C98A4B" stroke="#8A5A2B" stroke-width="1.4"/><path d="M9.6 8.4h14.8v19.6H9.6z" fill="#FFFEF6"/><path d="M13 3.6h8c.8 0 1.4.6 1.4 1.4v2.6h-10.8V5c0-.8.6-1.4 1.4-1.4z" fill="#3FA535" stroke="#2F7A2A" stroke-width="1.2"/><path d="M12 14l1.4 1.4 2.6-2.8M12 20l1.4 1.4 2.6-2.8" stroke="#3FA535" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 14.4h4M18 20.4h4M12 25.4h10" stroke="#B9CDE0" stroke-width="1.6" stroke-linecap="round"/></svg>`,
 livros:()=>`<svg viewBox="0 0 34 34" aria-hidden="true"><ellipse cx="17" cy="31.4" rx="13" ry="1.8" fill="#5A1A30" opacity=".16"/><path d="M5 23.6h22c.8 0 1.4.6 1.4 1.4v3.6c0 .8-.6 1.4-1.4 1.4H5z" fill="#EE4F7B" stroke="#B5306A" stroke-width="1.3"/><path d="M5 25.2h20M5 28h20" stroke="#FFE0EA" stroke-width="1"/><path d="M7.4 17.6h20c.6 0 1 .4 1 1V22c0 .6-.4 1-1 1h-20z" fill="#2D8AD0" stroke="#1A5F98" stroke-width="1.3" transform="rotate(-3 17 20)"/><path d="M6.6 11.4h19c.6 0 1 .4 1 1v3.6c0 .6-.4 1-1 1h-19z" fill="#F7A823" stroke="#B26A10" stroke-width="1.3" transform="rotate(2 17 14)"/><path d="M24.6 2.6l3.6 3.6-9.4 9.4-4.4.8.8-4.4z" fill="#FFD23F" stroke="#B26A10" stroke-width="1.1" stroke-linejoin="round"/><path d="M15.2 12l-.8 4.4 4.4-.8" fill="#F5D7B5"/></svg>`,
 broto:()=>A.broto().replace('viewBox="0 0 40 40"','viewBox="2 0 36 38"'),
 vila:()=>`<svg viewBox="0 0 34 34" aria-hidden="true"><ellipse cx="17" cy="31.4" rx="14" ry="1.8" fill="#1A3A5A" opacity=".16"/><path d="M2.6 31c4-6 9-8 14.4-8s10.4 2 14.4 8z" fill="#8FD15F" stroke="#4E9E3A" stroke-width="1.2"/><path d="M5 18.6 10 14l5 4.6V26H5z" fill="#FFF3DE" stroke="#BE966A" stroke-width="1.2" stroke-linejoin="round"/><path d="M3.8 19.4 10 13.4l6.2 6" fill="none" stroke="#2D8AD0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 15.6l6-5.6 6 5.6V25H18z" fill="#FFF3DE" stroke="#BE966A" stroke-width="1.2" stroke-linejoin="round"/><path d="M16.6 16.6 24 9.4l7.4 7.2" fill="none" stroke="#E4573F" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.6 26v-3.4h2.8V26M22.6 25v-4h2.8v4" fill="#B87A3E"/><path d="M27 4.6c0 2.6-3 5.6-3 5.6s-3-3-3-5.6a3 3 0 0 1 6 0z" fill="#EE4F7B" stroke="#B5306A" stroke-width="1.1"/><circle cx="24" cy="4.6" r="1.1" fill="#fff"/></svg>`,
 cadeado:()=>`<svg viewBox="0 0 34 34" aria-hidden="true"><ellipse cx="17" cy="31.6" rx="10" ry="1.8" fill="#0E4A50" opacity=".16"/><path d="M11 14.4V10a6 6 0 0 1 12 0v4.4" fill="none" stroke="#7E8DA6" stroke-width="2.8" stroke-linecap="round"/><path d="M11 10a6 6 0 0 1 4-5.6" stroke="#D5DCE8" stroke-width="1.2" fill="none" stroke-linecap="round"/><path d="M6.4 16.6c0-1.4 1-2.4 2.4-2.4h16.4c1.4 0 2.4 1 2.4 2.4v10.6c0 1.6-1.2 3-2.8 3H9.2c-1.6 0-2.8-1.4-2.8-3z" fill="#16A3B0" stroke="#0E737C" stroke-width="1.4"/><path d="M17 26.4c-2.6-1.8-4-3.2-4-4.8 0-1.2 1-2.2 2.2-2.2.8 0 1.4.4 1.8 1.2.4-.8 1-1.2 1.8-1.2 1.2 0 2.2 1 2.2 2.2 0 1.6-1.4 3-4 4.8z" fill="#FFF8EC"/><path d="M24.4 17.4v8" stroke="#7FE3EC" stroke-width="1.4" stroke-linecap="round" opacity=".8"/></svg>`
};

A.placa=()=>{const t=u('q'),p=u('q');return `<svg viewBox="0 0 96 118" aria-hidden="true"><defs><linearGradient id="${t}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C98A4B"/><stop offset="1" stop-color="#9C6234"/></linearGradient><linearGradient id="${p}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6E4420"/><stop offset=".45" stop-color="#A06A38"/><stop offset="1" stop-color="#7A4B24"/></linearGradient></defs>
<ellipse cx="48" cy="111" rx="26" ry="5" fill="#2E4A14" opacity=".22"/>
<path d="M43 42h10v67c0 2-2 3.4-5 3.4s-5-1.4-5-3.4z" fill="url(#${p})"/>
<path d="M10 14c0-4 3-7 7-7h62c4 0 7 3 7 7v24c0 4-3 7-7 7H17c-4 0-7-3-7-7z" fill="url(#${t})" stroke="#6E4420" stroke-width="2.4"/>
<path d="M17 13.4c14-2 32 1.6 46-.6M19 38c16 1.6 34-.8 52 .8" stroke="#6E4420" stroke-opacity=".3" stroke-width="1.4" fill="none" stroke-linecap="round"/>
<path d="M72 11c4 .4 7 1.6 8.6 3.6" stroke="#E7B27A" stroke-width="2" fill="none" stroke-linecap="round"/>
<circle cx="17.4" cy="26" r="1.8" fill="#5A3A1A"/><circle cx="78.6" cy="26" r="1.8" fill="#5A3A1A"/>
<path d="M33 111c2-6 4-8 6.4-9M39.6 111c0-5 1-8 3-10M56.4 111c0-5-1-8-3-10M63 111c-2-6-4-8-6.4-9" stroke="#4E9E3A" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`;};

A.estrada=()=>`<svg class="lv-estrada" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 14C150 2 300 28 500 16S850 4 1000 14V30C850 20 700 40 500 32S150 22 0 30z" fill="#F3D9A4" stroke="#D9A863" stroke-width="2" vector-effect="non-scaling-stroke"/><path d="M40 22h14M200 25h12M360 24h10M560 22h14M740 20h12M900 22h12" stroke="#C99A55" stroke-width="3" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity=".6"/></svg>`;

A.envelope=()=>{const a=u('v'),b=u('v');return `<svg viewBox="0 0 150 120" aria-hidden="true"><defs><linearGradient id="${a}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7B8"/><stop offset="1" stop-color="#F2C677"/></linearGradient><linearGradient id="${b}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1D2"/><stop offset="1" stop-color="#F6D28F"/></linearGradient></defs>
<ellipse cx="75" cy="112" rx="58" ry="6" fill="#5A3A10" opacity=".15"/>
<path d="M14 46c0-4 3-7 7-7h108c4 0 7 3 7 7v52c0 4-3 7-7 7H21c-4 0-7-3-7-7z" fill="url(#${a})" stroke="#C08A3E" stroke-width="2.2"/>
<g class="lv-voa" style="animation-duration:5s"><path d="M30 20c0-3 2-5 5-5h78c3 0 5 2 5 5v52H30z" fill="#FFFFFF" stroke="#D9C6A5" stroke-width="2"/>
<path d="M42 30h46M42 40h62M42 50h36" stroke="#CFE3F1" stroke-width="3.4" stroke-linecap="round"/>
<path d="M100 46l1.8 3.6 4 .5-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.5z" fill="#F7A823" stroke="#C97C0C" stroke-width=".9"/></g>
<path d="M15 45 66 79c5 3.2 13 3.2 18 0l51-34v53c0 4-3 7-7 7H22c-4 0-7-3-7-7z" fill="url(#${b})" stroke="#C08A3E" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M17 101 60 74M133 101 90 74" stroke="#C08A3E" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>
<path d="M75 72c-4.4-6.4-15-4.4-12.8 4 1.2 5.2 12.8 11.4 12.8 11.4s11.6-6.2 12.8-11.4c2.2-8.4-8.4-10.4-12.8-4z" fill="#EE4F7B" stroke="#B52A52" stroke-width="1.6"/>
<path d="M68 74.6c1-1.6 2.6-2.2 4-1.8" stroke="#FFC2D6" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`;};

/* flores e capim na beira do rodapé */
A.canteiro=()=>{const c=[['#FFC2D6','#EE4F7B','#B5306A'],['#FFE29A','#F7A823','#B26A10'],['#D9C4FA','#8752C8','#5E3699'],['#FFFFFF','#EAF2FF','#A9B8D8']];let s='';
 const fl=(x,y,k,r)=>{const [c1,c2,b]=c[k];const g=u('t');return `<g transform="translate(${x} ${y})"><defs><radialGradient id="${g}" cx=".6" cy=".3" r=".8"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient></defs><path d="M0 0c0-8 .6-14 1.4-20" stroke="#3F8F2F" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M.6-8c-4-4-8-3-9-1 3 3 6 3 9 1z" fill="#6DBB4A"/>${[0,72,144,216,288].map(a=>`<ellipse cx="1.4" cy="${-20-r}" rx="${r*.62}" ry="${r}" transform="rotate(${a} 1.4 -20)" fill="url(#${g})" stroke="${b}" stroke-width=".9"/>`).join('')}<circle cx="1.4" cy="-20" r="${r*.55}" fill="#FFD23F" stroke="#C98A0C" stroke-width=".8"/></g>`;};
 for(let i=0;i<34;i++){const x=20+i*42+(i*37%17),y=50;s+=`<path d="M${x-14} ${y}c1-8 3-12 5-14M${x-10} ${y}c0-6 1-10 2-12M${x+16} ${y}c-1-7-2-10-4-12" stroke="#4E9E3A" stroke-width="2" fill="none" stroke-linecap="round"/>`;if(i%3!==1)s+=fl(x,y,i%4,5+(i*7%3));}
 return `<svg viewBox="0 0 1440 50" preserveAspectRatio="xMidYMax slice" width="100%" height="50" aria-hidden="true">${s}</svg>`;};

/* ---------- comportamento ---------- */
const LV={arte:A};
LV.pintar=(raiz)=>{(raiz||document).querySelectorAll('[data-arte]').forEach(el=>{const [nome,arg]=el.dataset.arte.split(':');let f=A[nome];if(nome.includes('.')){const [a,b]=nome.split('.');f=A[a]&&A[a][b];}if(f)el.innerHTML=f(arg);});};

LV.abas=(lista)=>{const abas=[...lista.querySelectorAll('[role=tab]')];const vert=lista.getAttribute('aria-orientation')==='vertical';
 const abrir=t=>abas.forEach(a=>{const on=a===t;a.setAttribute('aria-selected',on);a.tabIndex=on?0:-1;document.getElementById(a.getAttribute('aria-controls')).hidden=!on;});
 abas.forEach((a,i)=>{a.addEventListener('click',()=>abrir(a));a.addEventListener('keydown',e=>{const k=e.key;let j=null;
  if(k==='ArrowRight'||k==='ArrowDown')j=(i+1)%abas.length;else if(k==='ArrowLeft'||k==='ArrowUp')j=(i+abas.length-1)%abas.length;else if(k==='Home')j=0;else if(k==='End')j=abas.length-1;
  if(j!==null){e.preventDefault();abrir(abas[j]);abas[j].focus();}});});
 return abrir;};

LV.objetivos=(MUNDOS,OBJ)=>{const abas=document.getElementById('lvAbasMundo'),folha=document.getElementById('lvFolha');if(!abas||!folha)return;
 abas.innerHTML=MUNDOS.map((m,i)=>`<button type="button" role="tab" id="lvAba-${m.id}" aria-controls="lvObj-${m.id}" aria-selected="${i===0}" ${i?'tabindex="-1"':''} style="--mc:${m.cor}">${A.mundo[m.id]().replace('class="lv-desenho"','')}<span>${m.titulo}</span></button>`).join('');
 folha.insertAdjacentHTML('beforeend',MUNDOS.map((m,i)=>{const o=OBJ[m.id];return `<article class="lv-obj" role="tabpanel" id="lvObj-${m.id}" aria-labelledby="lvAba-${m.id}" style="--mc:${m.cor}" ${i?'hidden':''}>
<p class="lv-tema">${m.tema}</p><h3>${m.titulo}</h3>${A.mundo[m.id]()}
<ul class="lv-carimbos" aria-label="Campos de experiência">${o.campos.map(c=>`<li>${c}</li>`).join('')}</ul>
<ul class="lv-metas">${o.metas.map(([t,c])=>`<li>${t}${c?` <span class="lv-cod">${c}</span>`:''}</li>`).join('')}</ul></article>`;}).join(''));
 LV.abas(abas);};

LV.iniciar=()=>{
 try{if(localStorage.getItem('me:calmo')==='1')document.documentElement.dataset.calmo='1';}catch(e){}
 LV.pintar();
 document.querySelectorAll('.lv-marcadores').forEach(LV.abas);
 /* menu: marca a seção que está na tela */
 const links=[...document.querySelectorAll('.lv-menu a[href^="#"]')];
 if('IntersectionObserver' in window&&links.length){const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')==='#'+e.target.id?'true':'false'));}});},{rootMargin:'-45% 0px -50% 0px'});
  links.forEach(a=>{const s=document.querySelector(a.getAttribute('href'));if(s)io.observe(s);});}
};
window.LV=LV;
})();
