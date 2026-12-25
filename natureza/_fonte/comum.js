/* =====================================================================
   Guardiões Mirins da Natureza: figuras e brincadeiras comuns
   (este arquivo entra no lugar das brincadeiras de Brincando com as Letras)
   ===================================================================== */
const NOTO=/*@@NOTO@@*/{};
for(const k in NOTO){const kk=ek(k);if(!IMG[kk]&&!XIMG[kk])XIMG[kk]='data:image/svg+xml,'+encodeURIComponent(NOTO[k])}

/* ---------- desenhos próprios (144 x 144, mesmo traço dos bichos) ---------- */
const SOLO=(w=50)=>`<ellipse cx="72" cy="131" rx="${w}" ry="9" fill="#000" opacity=".12"/><path d="M${72-w} 130q${w} -26 ${w*2} 0z" fill="#9B6234"/><path d="M${72-w*.7} 126q${w*.7} -15 ${w*1.4} 0" fill="none" stroke="#7A4A22" stroke-width="2.4" stroke-linecap="round"/><g fill="#7A4A22"><circle cx="${72-w*.4}" cy="122" r="2"/><circle cx="${72+w*.36}" cy="121" r="2.4"/><circle cx="76" cy="125" r="1.6"/></g>`;
const FOLHA=(x,y,a,s=1,c='#4FA83D')=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0q14-16 32-6q-16 18-32 6z" fill="${c}"/><path d="M2 -1q14-4 26-4" fill="none" stroke="${DK(c,-.25)}" stroke-width="1.8" stroke-linecap="round"/></g>`;
const CARA=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${BE(-9,0,5.6)}${BE(9,0,5.6)}${BSM(0,8,5)}${BC(-16,8,3.4)}${BC(16,8,3.4)}</g>`;
const MAT={
 papel:`<path d="M-11 -14h16l7 7v21h-23z" fill="#2490D6"/><path d="M5 -14v7h7" fill="#7CC3F0"/><path d="M-7 -4h12M-7 2h14M-7 8h10" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`,
 plastico:`<path d="M-4 -17h8v4q6 3 6 10v19q0 3-3 3h-14q-3 0-3-3v-19q0-7 6-10z" fill="#E8352E"/><rect x="-5" y="-20" width="10" height="5" rx="2" fill="#B71C1C"/><path d="M-5 -2h10" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`,
 vidro:`<path d="M-4 -18h8v7q8 5 8 14v13q0 3-3 3h-18q-3 0-3-3v-13q0-9 8-14z" fill="#2E9E46"/><path d="M-6 2v10" stroke="#fff" stroke-opacity=".7" stroke-width="2.6" stroke-linecap="round"/>`,
 metal:`<rect x="-11" y="-15" width="22" height="31" rx="4" fill="#E0A21A"/><ellipse cx="0" cy="-15" rx="11" ry="3.6" fill="#F7C948"/><path d="M-11 -4h22M-11 6h22" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>`,
 organico:`<path d="M0 -10q-14-6-14 8q0 16 14 16q14 0 14-16q0-14-14-8z" fill="#8A5A2B"/><path d="M0 -10q0-6 5-9" stroke="#5A3A1A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M2 -14q7-6 11 0q-6 4-11 0z" fill="#4FA83D"/>`,
 seco:`<g fill="none" stroke="#3FA535" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"><path d="M-3 -13l-8 13M-13 6h15M11 2l-6-11"/></g><g fill="#3FA535"><path d="M-1 -17l5 6-8 1z"/><path d="M5 9l-6 5v-10z"/><path d="M14 6l-6-3 7-4z"/></g>`,
 rejeito:`<path d="M-12 -8h24l-3 24h-18z" fill="#6B7280"/><rect x="-14" y="-13" width="28" height="6" rx="2" fill="#4B5563"/><path d="M-4 -3v14M4 -3v14" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>`};
const LIXC={seco:'#3FA535',papel:'#2490D6',plastico:'#E8352E',vidro:'#2E9E46',metal:'#F2B21A',organico:'#8A5A2B',rejeito:'#6B7280'};
const LIX=k=>{const c=LIXC[k];return `${BSH(72,139,46)}<path d="M28 50h88l-9 80q-1 8-9 8H46q-8 0-9-8z" fill="${c}"/><path d="M72 50h44l-9 80q-1 8-9 8H72z" fill="${DK(c,-.16)}"/>
<path d="M44 58l5 70" stroke="#fff" stroke-opacity=".28" stroke-width="5" stroke-linecap="round"/><rect x="20" y="34" width="104" height="19" rx="8" fill="${DK(c,-.26)}"/><rect x="24" y="36" width="96" height="6" rx="3" fill="#fff" opacity=".2"/><rect x="56" y="22" width="32" height="14" rx="6" fill="${DK(c,-.36)}"/>
${BE(58,66,6.4)}${BE(86,66,6.4)}${BSM(72,78,6,'#1F2A44')}${BC(46,78,4)}${BC(98,78,4)}<circle cx="72" cy="108" r="21" fill="#fff"/><g transform="translate(72 108)">${MAT[k]}</g>`};
const TORN=aberta=>`<rect x="0" y="44" width="40" height="22" fill="#9AA8BC"/><rect x="0" y="40" width="10" height="30" rx="3" fill="#7B8AA2"/><rect x="34" y="34" width="50" height="38" rx="12" fill="#C9D3E0"/><rect x="38" y="38" width="42" height="9" rx="4.5" fill="#fff" opacity=".45"/>
<path d="M70 52h30q16 0 16 16v12h-22v-6q0-4-4-4H70z" fill="#B8C4D4"/><rect x="92" y="78" width="26" height="8" rx="3" fill="#9AA8BC"/><rect x="55" y="20" width="10" height="16" fill="#9AA8BC"/>
${aberta?`<g transform="rotate(-22 60 18)"><rect x="30" y="10" width="60" height="14" rx="7" fill="#2490D6"/><circle cx="60" cy="17" r="6" fill="#7CC3F0"/></g><path d="M95 86h20l4 52H91z" fill="#7CCBF2"/><path d="M100 90v44" stroke="#fff" stroke-opacity=".7" stroke-width="3.4" stroke-linecap="round"/><g fill="#7CCBF2"><path d="M84 112q-4 7 0 9q4-2 0-9z"/><path d="M128 120q-4 7 0 9q4-2 0-9z"/></g>`
:`<rect x="30" y="10" width="60" height="14" rx="7" fill="#2490D6"/><circle cx="60" cy="17" r="6" fill="#7CC3F0"/><g fill="#FFD25A"><path d="M120 96l2.4 5 5 2.4-5 2.4-2.4 5-2.4-5-5-2.4 5-2.4z"/><path d="M94 108l1.6 3.4 3.4 1.6-3.4 1.6-1.6 3.4-1.6-3.4-3.4-1.6 3.4-1.6z"/></g>`}`;
const ND={
'lix-seco':LIX('seco'),'lix-papel':LIX('papel'),'lix-plastico':LIX('plastico'),'lix-vidro':LIX('vidro'),'lix-metal':LIX('metal'),'lix-organico':LIX('organico'),'lix-rejeito':LIX('rejeito'),
'torneira-aberta':TORN(1),'torneira-fechada':TORN(0),
'regador':`${BSH(70,134,46)}<path d="M98 66l30-30" stroke="#2E8B3D" stroke-width="10" stroke-linecap="round"/><path d="M120 26l18 18-10 6-14-14z" fill="#3FA535"/><g fill="#2E8B3D"><circle cx="128" cy="35" r="1.6"/><circle cx="132" cy="40" r="1.6"/><circle cx="124" cy="31" r="1.6"/></g>
<path d="M40 40q-26 4-24 34q2 22 22 26" fill="none" stroke="#2E8B3D" stroke-width="9" stroke-linecap="round"/><path d="M30 58h78l-6 70q-1 6-7 6H43q-6 0-7-6z" fill="#3FA535"/><path d="M72 58h36l-6 70q-1 6-7 6H72z" fill="#2E8B3D"/><rect x="24" y="50" width="90" height="12" rx="6" fill="#57B85A"/>
<path d="M46 68l3 56" stroke="#fff" stroke-opacity=".3" stroke-width="5" stroke-linecap="round"/>${CARA(70,92,1.05)}`,
'semente':`${BSH(72,120,34)}<g transform="rotate(-18 72 88)"><ellipse cx="72" cy="88" rx="34" ry="25" fill="#A8672A"/><path d="M72 64q-8 24 0 48" fill="none" stroke="#7A4A1C" stroke-width="3" opacity=".5"/><path d="M48 76q8-10 20-11" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/></g>${CARA(76,90,.95)}`,
'broto':`${SOLO(48)}<path d="M72 120V84" stroke="#3E8E3A" stroke-width="7" stroke-linecap="round"/>${FOLHA(72,86,-160,1.2)}${FOLHA(72,84,-20,1.2)}<ellipse cx="72" cy="78" rx="7" ry="9" fill="#9FD86C"/>`,
'muda':`${SOLO(50)}<path d="M72 122V52" stroke="#3E8E3A" stroke-width="7" stroke-linecap="round"/>${FOLHA(72,100,-165,1.3)}${FOLHA(72,96,-15,1.3)}${FOLHA(72,74,-150,1.15,'#57B85A')}${FOLHA(72,70,-30,1.15,'#57B85A')}${FOLHA(72,54,-110,.95)}${FOLHA(72,54,-70,.95,'#57B85A')}`,
'plantaflor':`${SOLO(52)}<path d="M72 122V48" stroke="#3E8E3A" stroke-width="7" stroke-linecap="round"/>${FOLHA(72,104,-165,1.35)}${FOLHA(72,98,-15,1.35)}${FOLHA(72,78,-155,1.15,'#57B85A')}${FOLHA(72,74,-25,1.15,'#57B85A')}
<g fill="#EE4F7B">${[0,1,2,3,4,5].map(k=>{const a=k*Math.PI/3;return `<circle cx="${(72+17*Math.cos(a)).toFixed(1)}" cy="${(36+17*Math.sin(a)).toFixed(1)}" r="12"/>`}).join('')}</g><circle cx="72" cy="36" r="13" fill="#FFD25A"/><circle cx="67" cy="34" r="2" fill="#8A5E30"/><circle cx="77" cy="34" r="2" fill="#8A5E30"/><path d="M67 40q5 5 10 0" fill="none" stroke="#8A5E30" stroke-width="2.4" stroke-linecap="round"/>`,
'murcha':`${SOLO(48)}<path d="M72 122V80q0-22 22-26" fill="none" stroke="#9A9A3A" stroke-width="7" stroke-linecap="round"/>${FOLHA(72,108,-200,1.2,'#B8B04A')}${FOLHA(72,104,20,1.2,'#B8B04A')}${FOLHA(88,58,60,.9,'#A89A3A')}
<g fill="#C98AA0">${[0,1,2,3,4].map(k=>{const a=k*1.2+.6;return `<ellipse cx="${(100+12*Math.cos(a)).toFixed(1)}" cy="${(66+12*Math.sin(a)).toFixed(1)}" rx="8" ry="10"/>`}).join('')}</g><circle cx="100" cy="66" r="9" fill="#D9B44A"/>`,
'terra':`${SOLO(56)}<path d="M20 130q52-40 104 0" fill="#A8672A"/><g fill="#7A4A22"><circle cx="52" cy="118" r="3"/><circle cx="86" cy="112" r="2.6"/><circle cx="70" cy="122" r="2"/></g>`,
'garrafa':`${BSH(72,138,22)}<rect x="62" y="10" width="20" height="12" rx="3" fill="#2490D6"/><path d="M60 22h24v10q16 8 16 26v70q0 8-8 8H52q-8 0-8-8V58q0-18 16-26z" fill="#BFE6FF" stroke="#7CC3F0" stroke-width="3"/>
<rect x="44" y="70" width="56" height="26" fill="#EE4F7B"/><path d="M52 64v62" stroke="#fff" stroke-opacity=".8" stroke-width="5" stroke-linecap="round"/><path d="M44 110q28 8 56 0" fill="none" stroke="#7CC3F0" stroke-width="2.4"/>`,
'lata':`${BSH(72,136,32)}<rect x="42" y="26" width="60" height="106" rx="10" fill="#E8352E"/><ellipse cx="72" cy="28" rx="30" ry="9" fill="#D7DDE6"/><ellipse cx="72" cy="28" rx="22" ry="5.6" fill="#B8C4D4"/><rect x="64" y="22" width="16" height="6" rx="3" fill="#9AA8BC"/>
<rect x="42" y="118" width="60" height="12" fill="#D7DDE6"/><path d="M52 40v72" stroke="#fff" stroke-opacity=".4" stroke-width="6" stroke-linecap="round"/><path d="M60 74q12-14 24 0q-12 14-24 0z" fill="#fff"/>`,
'papel':`${BSH(72,134,38)}<path d="M30 92q-6-34 24-48q14-14 36-4q26 6 26 34q8 26-14 40q-18 14-42 6q-28-6-30-28z" fill="#F4F6FA" stroke="#C9D3E0" stroke-width="3"/>
<g fill="none" stroke="#B8C4D4" stroke-width="2.6" stroke-linecap="round"><path d="M50 58l16 18 20-26M46 92l22-14 14 22M88 84l20 4M64 108l10-10"/></g>`,
'pote':`${BSH(72,138,34)}<rect x="44" y="18" width="56" height="18" rx="5" fill="#F2B21A"/><path d="M44 34h56q8 6 8 18v74q0 10-10 10H46q-10 0-10-10V52q0-12 8-18z" fill="#DDF3E8" stroke="#8FD4B0" stroke-width="3"/><path d="M50 50v72" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M38 70h68" stroke="#8FD4B0" stroke-width="2.4"/>`,
'vidro':`${BSH(72,138,22)}<rect x="62" y="6" width="20" height="10" rx="3" fill="#F2B21A"/><path d="M63 16h18v26q20 8 20 32v54q0 8-8 8H51q-8 0-8-8V74q0-24 20-32z" fill="#2E9E46"/><path d="M53 76v50" stroke="#fff" stroke-opacity=".55" stroke-width="6" stroke-linecap="round"/><rect x="43" y="88" width="58" height="22" fill="#F4E6D0"/>`,
'casca':`${BSH(72,134,40)}<path d="M72 46q-6-14 0-24" stroke="#6B4A1A" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M72 44q-30 6-44 54q14-4 26-26q-2 40-10 52q22-10 26-52q6 44 26 52q-8-12-10-52q12 22 26 26q-14-48-40-54z" fill="#FFD43B"/>
<path d="M72 50q-2 30 0 46" stroke="#E0A21A" stroke-width="3" fill="none"/><g fill="#8A5E30"><circle cx="40" cy="92" r="2.6"/><circle cx="104" cy="94" r="2.6"/><circle cx="58" cy="118" r="2.4"/></g>`,
'miolo':`${BSH(72,134,22)}<path d="M72 30q-4-12 4-18" stroke="#6B4A1A" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M76 20q12-10 22-2q-12 8-22 2z" fill="#4FA83D"/><path d="M50 32q22 6 44 0q-12 20-8 46q4 26 8 46q-22 8-44 0q4-20 8-46q4-26-8-46z" fill="#FFF3DC" stroke="#E8352E" stroke-width="5" stroke-linejoin="round"/>
<g fill="#5A3A1A"><ellipse cx="66" cy="76" rx="3" ry="5"/><ellipse cx="78" cy="76" rx="3" ry="5"/></g>`,
'sacola':`${BSH(72,138,40)}<path d="M50 42q0-30 22-30t22 30" fill="none" stroke="#C9D3E0" stroke-width="7"/><path d="M34 42h76l8 86q1 10-10 10H36q-11 0-10-10z" fill="#F4F6FA" stroke="#C9D3E0" stroke-width="3"/><path d="M44 52q28 10 56 0M40 80l8 48M104 80l-8 48" fill="none" stroke="#DCE3EC" stroke-width="3" stroke-linecap="round"/>`,
'copo':`${BSH(72,138,30)}<path d="M38 30h68l-10 102q-1 6-7 6H55q-6 0-7-6z" fill="#FDE2EC" stroke="#F28AB2" stroke-width="3"/><path d="M42 56h60" stroke="#F28AB2" stroke-width="3"/><path d="M52 40l6 88" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M84 30l14-26" stroke="#2490D6" stroke-width="6" stroke-linecap="round"/>`,
'vasogarrafa':`${BSH(72,138,36)}<path d="M40 70h64v58q0 10-10 10H50q-10 0-10-10z" fill="#BFE6FF" stroke="#7CC3F0" stroke-width="3"/><path d="M42 84h60v44q0 8-8 8H50q-8 0-8-8z" fill="#9B6234"/><path d="M50 76v52" stroke="#fff" stroke-opacity=".8" stroke-width="5" stroke-linecap="round"/>
<path d="M72 86V44" stroke="#3E8E3A" stroke-width="6" stroke-linecap="round"/>${FOLHA(72,66,-160,1.1)}${FOLHA(72,62,-20,1.1)}<g fill="#F7A823">${[0,1,2,3,4].map(k=>{const a=k*Math.PI*2/5;return `<circle cx="${(72+11*Math.cos(a)).toFixed(1)}" cy="${(34+11*Math.sin(a)).toFixed(1)}" r="8"/>`}).join('')}</g><circle cx="72" cy="34" r="7" fill="#FFE08A"/>`,
'carrinho':`${BSH(72,136,52)}<rect x="22" y="62" width="100" height="44" rx="6" fill="#D9A46A"/><path d="M22 74h100" stroke="#B9824A" stroke-width="3"/><rect x="40" y="36" width="56" height="30" rx="6" fill="#E3B47C"/><rect x="48" y="42" width="18" height="16" rx="3" fill="#BFE6FF"/><rect x="72" y="42" width="18" height="16" rx="3" fill="#BFE6FF"/>
<g><circle cx="46" cy="110" r="16" fill="#E8352E"/><circle cx="46" cy="110" r="7" fill="#fff"/><circle cx="100" cy="110" r="16" fill="#2490D6"/><circle cx="100" cy="110" r="7" fill="#fff"/></g><circle cx="118" cy="84" r="5" fill="#FFD25A"/>`,
'binoculo':`${BSH(72,132,46)}<rect x="24" y="40" width="40" height="84" rx="8" fill="#E3B47C"/><rect x="80" y="40" width="40" height="84" rx="8" fill="#E3B47C"/><path d="M24 56h40M80 56h40M24 108h40M80 108h40" stroke="#B9824A" stroke-width="3"/><rect x="60" y="70" width="24" height="16" fill="#EE4F7B"/>
<ellipse cx="44" cy="40" rx="20" ry="7" fill="#8A5E30"/><ellipse cx="100" cy="40" rx="20" ry="7" fill="#8A5E30"/><path d="M34 70v30M90 70v30" stroke="#fff" stroke-opacity=".4" stroke-width="5" stroke-linecap="round"/>`,
'portalapis':`${BSH(72,136,32)}<path d="M52 66l-10-50M66 62l-2-54M80 64l8-50M92 68l16-44" stroke-width="8" stroke-linecap="round" fill="none" stroke="#F7A823"/><g fill="#1F2A44"><circle cx="42" cy="16" r="3"/><circle cx="64" cy="8" r="3"/><circle cx="88" cy="14" r="3"/><circle cx="108" cy="24" r="3"/></g>
<path d="M52 66l-10-50" stroke="#EE4F7B" stroke-width="8" stroke-linecap="round"/><path d="M80 64l8-50" stroke="#2490D6" stroke-width="8" stroke-linecap="round"/><rect x="40" y="58" width="64" height="76" rx="8" fill="#8752C8"/><ellipse cx="72" cy="58" rx="32" ry="8" fill="#B394F0"/><g fill="#FFD25A"><circle cx="56" cy="92" r="6"/><circle cx="76" cy="104" r="5"/><circle cx="90" cy="84" r="4"/></g>`,
'colmeia':`<path d="M72 4v18" stroke="#8A5E30" stroke-width="5"/>${BSH(72,138,40)}<g fill="#F7B500"><ellipse cx="72" cy="38" rx="26" ry="16"/><ellipse cx="72" cy="62" rx="38" ry="18"/><ellipse cx="72" cy="88" rx="46" ry="20"/><ellipse cx="72" cy="112" rx="40" ry="18"/></g>
<g fill="none" stroke="#D48A00" stroke-width="3"><path d="M46 50q26 8 52 0M34 74q38 10 76 0M28 100q44 12 88 0"/></g><ellipse cx="72" cy="104" rx="11" ry="9" fill="#5A3A1A"/>`,
'casinha':`${BSH(72,138,54)}<rect x="28" y="66" width="88" height="70" fill="#F7A823"/><path d="M16 72L72 26L128 72" fill="#E8352E" stroke="#B71C1C" stroke-width="6" stroke-linejoin="round"/><path d="M52 136v-30q0-20 20-20t20 20v30z" fill="#7A4A22"/><rect x="58" y="52" width="28" height="12" rx="4" fill="#fff"/><path d="M28 92h88" stroke="#D48A00" stroke-width="3"/>`,
'formigueiro':`<path d="M8 136q64-110 128 0z" fill="#B5763A"/><path d="M28 136q44-84 88 0z" fill="#C98A4A"/><ellipse cx="72" cy="66" rx="10" ry="6" fill="#5A3A1A"/><g fill="#9B6234"><circle cx="46" cy="110" r="4"/><circle cx="96" cy="104" r="3.4"/><circle cx="70" cy="96" r="3"/><circle cx="84" cy="124" r="4"/></g>`,
'lagoa':`<ellipse cx="72" cy="96" rx="68" ry="34" fill="#C9A66B"/><ellipse cx="72" cy="94" rx="62" ry="29" fill="#4FB5EC"/><path d="M28 86q8-4 16 0M84 106q8-4 16 0M60 80q6-3 12 0" stroke="#fff" stroke-opacity=".8" stroke-width="3" fill="none" stroke-linecap="round"/>
<g transform="translate(104 88)"><path d="M0 0m-15 0a15 8 0 1 0 30 0a15 8 0 1 0 -30 0" fill="#4FA83D"/><path d="M0 0L15 -3L15 3Z" fill="#4FB5EC"/></g><g stroke="#3E8E3A" stroke-width="3" stroke-linecap="round"><path d="M14 96V58M22 100V66M8 100V70"/></g><g fill="#8A5E30"><rect x="12" y="50" width="5" height="14" rx="2.5"/><rect x="20" y="58" width="5" height="12" rx="2.5"/></g>`,
'ovinhos':`${FOLHA(14,108,-24,3.6,'#57B85A')}<g fill="#FFF3C4" stroke="#E0C26A" stroke-width="2"><circle cx="58" cy="78" r="8"/><circle cx="76" cy="72" r="8"/><circle cx="70" cy="88" r="8"/><circle cx="88" cy="84" r="8"/></g><g fill="#fff"><circle cx="55" cy="75" r="2.4"/><circle cx="73" cy="69" r="2.4"/><circle cx="67" cy="85" r="2.4"/><circle cx="85" cy="81" r="2.4"/></g>`,
'casulo':`<path d="M10 14h124" stroke="#8A5E30" stroke-width="8" stroke-linecap="round"/><path d="M72 14v14" stroke="#8A5E30" stroke-width="3"/><path d="M72 26q-26 10-24 52q2 40 24 56q22-16 24-56q2-42-24-52z" fill="#7CBF4A"/><path d="M52 60q20 8 40 0M50 82q22 8 44 0M54 104q18 8 36 0" fill="none" stroke="#5A9A32" stroke-width="3"/><path d="M60 40q-6 20-4 40" stroke="#fff" stroke-opacity=".4" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="#FFD25A"><circle cx="64" cy="48" r="2.4"/><circle cx="80" cy="48" r="2.4"/></g>`,
'ovosapo':`<ellipse cx="72" cy="100" rx="64" ry="30" fill="#4FB5EC"/><g fill="#E6F6FF" stroke="#BFE6FF" stroke-width="2" opacity=".95">${[[42,90],[58,84],[74,88],[90,84],[104,92],[50,104],[66,102],[82,104],[98,106],[60,118],[78,118]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9"/>`).join('')}</g><g fill="#1F2A44">${[[42,90],[58,84],[74,88],[90,84],[104,92],[50,104],[66,102],[82,104],[98,106],[60,118],[78,118]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.4"/>`).join('')}</g>`,
'girino':`<ellipse cx="72" cy="104" rx="64" ry="28" fill="#4FB5EC" opacity=".7"/><path d="M78 74q30 0 50 20q-24-4-30 12q-6-14-24-12z" fill="#3E6B3A"/><circle cx="62" cy="80" r="26" fill="#4A7A44"/><path d="M44 72q6-10 16-12" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/>${BE(54,76,6.6)}${BE(72,76,6.6)}${BSM(63,88,5,'#1F2A44')}`,
'sapinho':`<ellipse cx="72" cy="112" rx="62" ry="24" fill="#4FB5EC" opacity=".7"/><path d="M100 98q22 6 30 18q-18-2-30-8z" fill="#3E9A3A"/><ellipse cx="66" cy="96" rx="32" ry="22" fill="#57B84F"/><g fill="none" stroke="#3E9A3A" stroke-width="6" stroke-linecap="round"><path d="M44 104q-8 10-14 10M88 104q8 10 14 10"/></g><circle cx="52" cy="76" r="12" fill="#57B84F"/><circle cx="80" cy="76" r="12" fill="#57B84F"/>${BE(52,75,7.4)}${BE(80,75,7.4)}${BSM(66,96,7,'#2B6B2A')}`,
'composteira':`${BSH(72,138,56)}<rect x="18" y="52" width="108" height="84" rx="6" fill="#A86A3C"/><g fill="#C98A4A"><rect x="18" y="56" width="108" height="16"/><rect x="18" y="84" width="108" height="16"/><rect x="18" y="112" width="108" height="16"/></g><path d="M30 52q8-28 22-14q8-22 22-6q12-20 24 4q16-10 18 16z" fill="#6B8E3A"/>
<path d="M40 44q6-6 12 0M84 40q6-6 12 0" stroke="#4A6A24" stroke-width="3" fill="none"/><path d="M60 30q4-14 14-16q-2 10-8 18z" fill="#FFD43B"/><circle cx="96" cy="34" r="7" fill="#E8352E"/>`,
'adubo':`${BSH(72,136,56)}<path d="M14 134q58-90 116 0z" fill="#5A3A1A"/><path d="M30 134q42-64 84 0z" fill="#6E4826"/><g fill="#3E2614"><circle cx="50" cy="112" r="3.4"/><circle cx="88" cy="104" r="3"/><circle cx="70" cy="122" r="2.6"/><circle cx="96" cy="124" r="3"/><circle cx="62" cy="96" r="2.4"/></g>
<path d="M72 64V44" stroke="#3E8E3A" stroke-width="5" stroke-linecap="round"/>${FOLHA(72,48,-160,.9)}${FOLHA(72,46,-20,.9)}`,
'gelo':`${BSH(72,132,42)}<path d="M34 54l38-16 38 16v54l-38 18-38-18z" fill="#BFE6FF" stroke="#7CC3F0" stroke-width="3" stroke-linejoin="round"/><path d="M34 54l38 16 38-16M72 70v56" fill="none" stroke="#7CC3F0" stroke-width="3" stroke-linejoin="round"/><path d="M44 64l18 8M44 76v20" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${CARA(92,88,.75)}`,
'poca':`<ellipse cx="72" cy="104" rx="62" ry="22" fill="#7CCBF2"/><ellipse cx="72" cy="102" rx="54" ry="17" fill="#A6DDF7"/><path d="M38 98q10-5 20 0M84 108q10-5 20 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>${CARA(72,98,.8)}`,
'macieira':`${BSH(72,138,40)}${treeS(72,138,1.7,'#E8352E')}`,
'laranjeira':`${BSH(72,138,40)}${treeS(72,138,1.7,'#F7861A')}`,
'bananeira':`${BSH(72,138,30)}<path d="M66 138q2-50 0-74h12q-4 26 0 74z" fill="#8A9A3A"/><path d="M66 70q-30-30-58-16q30 4 58 26z" fill="#4FA83D"/><path d="M78 70q30-30 58-16q-30 4-58 26z" fill="#57B85A"/><path d="M72 66q-12-40 4-58q8 26-4 58z" fill="#3E9A3A"/><path d="M68 72q-24 4-42 40q24-14 42-28z" fill="#3E9A3A"/><path d="M78 72q24 4 42 40q-24-14-42-28z" fill="#4FA83D"/>
<g fill="#FFD43B" stroke="#E0A21A" stroke-width="1.6"><path d="M80 80q14 4 14 22q-10-6-14-20z"/><path d="M84 78q16 0 20 16q-12-2-20-14z"/><path d="M78 82q8 10 2 26q-6-10-2-24z"/></g>`,
'milho':`${SOLO(40)}<path d="M72 126V20" stroke="#5A9A32" stroke-width="7" stroke-linecap="round"/><path d="M72 110q-30-10-46-40q24 8 46 28z" fill="#6CC25A"/><path d="M72 90q30-12 48-42q-26 10-48 30z" fill="#57B85A"/><path d="M72 60q-22-10-30-36q16 10 30 24z" fill="#6CC25A"/>
<g transform="translate(86 70) rotate(18)"><path d="M-10 0q-2-30 10-38q12 8 10 38q-10 8-20 0z" fill="#FFD43B"/><g fill="#F2B21A"><circle cx="-4" cy="-26" r="2.4"/><circle cx="4" cy="-26" r="2.4"/><circle cx="-5" cy="-16" r="2.4"/><circle cx="4" cy="-16" r="2.4"/><circle cx="-5" cy="-6" r="2.4"/><circle cx="4" cy="-6" r="2.4"/></g><path d="M-12 2q-4-20 2-34M12 2q4-20-2-34" fill="none" stroke="#7CBF4A" stroke-width="5"/></g>`,
'morangueiro':`${SOLO(52)}<path d="M50 122q-10-30 4-50M72 122V60M96 122q8-30-6-50" stroke="#3E8E3A" stroke-width="5" fill="none" stroke-linecap="round"/>${FOLHA(50,74,-130,1.1)}${FOLHA(72,62,-90,1.1,'#57B85A')}${FOLHA(92,72,-50,1.1)}${FOLHA(60,96,-170,1)}${FOLHA(84,96,-10,1,'#57B85A')}
${[[38,104],[106,100],[70,108]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M-10 -6q10-6 20 0q0 16-10 22q-10-6-10-22z" fill="#E8352E"/><path d="M-8 -8l4 4 4-6 4 6 4-4" fill="#3FA535"/><g fill="#FFE08A"><circle cx="-4" cy="2" r="1.2"/><circle cx="4" cy="2" r="1.2"/><circle cx="0" cy="8" r="1.2"/></g></g>`).join('')}`,
'mangueira':`${BSH(60,136,40)}<path d="M20 130q-10-30 20-34t30-30q0-24 24-28" fill="none" stroke="#3FA535" stroke-width="12" stroke-linecap="round"/><rect x="88" y="28" width="22" height="16" rx="4" fill="#F7A823" transform="rotate(-20 99 36)"/><g fill="#7CCBF2"><path d="M112 24q14-8 28-4q-14 4-26 12z"/><path d="M114 34q16 0 26 10q-14-4-26-2z"/><circle cx="132" cy="58" r="4"/><circle cx="138" cy="72" r="3"/></g>`,
'nuvem':`<g fill="#DCEEFB"><ellipse cx="72" cy="88" rx="62" ry="24"/></g><g fill="#fff"><ellipse cx="72" cy="82" rx="62" ry="24"/><circle cx="42" cy="66" r="26"/><circle cx="80" cy="52" r="34"/><circle cx="112" cy="72" r="22"/></g>${CARA(76,76,1)}`,
'sol':`<g stroke="#FFC629" stroke-width="8" stroke-linecap="round">${[...Array(12)].map((_,i)=>`<path d="M72 14V4" transform="rotate(${i*30} 72 72)"/>`).join('')}</g><circle cx="72" cy="72" r="44" fill="#FFD25A"/><circle cx="72" cy="72" r="34" fill="#FFE590"/>${CARA(72,72,1.3)}`,
'tampinha':`${BSH(72,120,30)}<ellipse cx="72" cy="96" rx="34" ry="12" fill="#B71C1C"/><rect x="38" y="70" width="68" height="26" fill="#E8352E"/><ellipse cx="72" cy="70" rx="34" ry="12" fill="#F25C54"/><path d="M44 74v20M56 76v22M68 76v22M80 76v22M92 76v20" stroke="#B71C1C" stroke-width="2.4"/>`,
'racao':`${BSH(72,132,52)}<path d="M20 90h104l-10 34q-2 8-10 8H40q-8 0-10-8z" fill="#2490D6"/><path d="M20 90h104" stroke="#1B6FAE" stroke-width="6" stroke-linecap="round"/><g fill="#B5763A"><circle cx="44" cy="84" r="8"/><circle cx="62" cy="80" r="9"/><circle cx="80" cy="82" r="8"/><circle cx="98" cy="84" r="8"/><circle cx="54" cy="72" r="7"/><circle cx="72" cy="70" r="7.4"/><circle cx="90" cy="72" r="7"/></g><path d="M60 110l4-6 4 6M76 110l4-6 4 6" stroke="#fff" stroke-width="3" fill="none"/>`,
'potagua':`${BSH(72,132,52)}<path d="M20 90h104l-10 34q-2 8-10 8H40q-8 0-10-8z" fill="#EE4F7B"/><ellipse cx="72" cy="90" rx="52" ry="10" fill="#7CCBF2"/><path d="M20 90h104" stroke="#C2185B" stroke-width="6" stroke-linecap="round"/><path d="M48 88q8-4 16 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`,
'escova':`${BSH(72,128,50)}<rect x="14" y="78" width="80" height="18" rx="9" fill="#F7A823" transform="rotate(-20 54 87)"/><rect x="86" y="44" width="40" height="18" rx="5" fill="#fff" stroke="#C9D3E0" stroke-width="3" transform="rotate(-20 106 53)"/><g stroke="#7CC3F0" stroke-width="5" stroke-linecap="round" transform="rotate(-20 106 53)"><path d="M92 44v-12M102 44v-12M112 44v-12M122 44v-12"/></g><circle cx="44" cy="62" r="10" fill="#fff" opacity=".9"/><circle cx="30" cy="54" r="6" fill="#fff" opacity=".9"/>`
};
for(const k in ND)XIMG[k]='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 144">${ND[k]}</svg>`);
/* som de cada figura nova */
Object.assign(EMOSND,{'garrafa':'pop','lata':'tick','papel':'scratch','pote':'chime','vidro':'chime','casca':'pop','miolo':'pop','sacola':'whoosh','copo':'pop','regador':'rustle','semente':'pop','broto':'chime','muda':'rustle','plantaflor':'chime','torneira-aberta':'whoosh','torneira-fechada':'tick','gelo':'chime','poca':'pop','nuvem':'whoosh','sol':'chime','tampinha':'tick'});
for(const k of ['seco','papel','plastico','vidro','metal','organico','rejeito'])EMOSND['lix-'+k]='boing';


Object.assign(ND,{
'lampada-acesa':`<g stroke="#FFD25A" stroke-width="6" stroke-linecap="round"><path d="M72 6v12M24 26l9 8M120 26l-9 8M10 70h12M122 70h12"/></g><circle cx="72" cy="66" r="40" fill="#FFF3A6" opacity=".55"/><path d="M72 32q-28 0-28 30q0 16 12 26q4 4 4 12h24q0-8 4-12q12-10 12-26q0-30-28-30z" fill="#FFE066" stroke="#F2B21A" stroke-width="3"/><path d="M64 84q8-16 16 0" fill="none" stroke="#F7A823" stroke-width="3"/><rect x="58" y="100" width="28" height="22" rx="5" fill="#9AA8BC"/><path d="M58 108h28M58 115h28" stroke="#7B8AA2" stroke-width="2.4"/><rect x="64" y="122" width="16" height="7" rx="3" fill="#7B8AA2"/>`,
'lampada-apagada':`<path d="M72 32q-28 0-28 30q0 16 12 26q4 4 4 12h24q0-8 4-12q12-10 12-26q0-30-28-30z" fill="#E6ECF2" stroke="#B8C4D4" stroke-width="3"/><path d="M64 84q8-16 16 0" fill="none" stroke="#B8C4D4" stroke-width="3"/><rect x="58" y="100" width="28" height="22" rx="5" fill="#9AA8BC"/><path d="M58 108h28M58 115h28" stroke="#7B8AA2" stroke-width="2.4"/><rect x="64" y="122" width="16" height="7" rx="3" fill="#7B8AA2"/>`,
'tv-ligada':`${BSH(72,136,46)}<path d="M50 108l-12 26M94 108l12 26" stroke="#55628A" stroke-width="6" stroke-linecap="round"/><rect x="12" y="30" width="120" height="82" rx="12" fill="#3A4466"/><rect x="20" y="38" width="104" height="66" rx="6" fill="#7CCBF2"/><path d="M20 84q30-22 52-6t52-10v36H20z" fill="#6CC25A"/><circle cx="102" cy="54" r="9" fill="#FFD25A"/><path d="M58 18l14 12 14-12" fill="none" stroke="#55628A" stroke-width="4" stroke-linecap="round"/>`,
'tv-desligada':`${BSH(72,136,46)}<path d="M50 108l-12 26M94 108l12 26" stroke="#55628A" stroke-width="6" stroke-linecap="round"/><rect x="12" y="30" width="120" height="82" rx="12" fill="#3A4466"/><rect x="20" y="38" width="104" height="66" rx="6" fill="#1F2A44"/><path d="M30 48l20 0M30 56l10 0" stroke="#fff" stroke-opacity=".18" stroke-width="4" stroke-linecap="round"/><path d="M58 18l14 12 14-12" fill="none" stroke="#55628A" stroke-width="4" stroke-linecap="round"/>`,
'geladeira-aberta':`${BSH(60,140,40)}<rect x="22" y="8" width="76" height="130" rx="10" fill="#E9F4FB" stroke="#B8C4D4" stroke-width="3"/><rect x="28" y="14" width="64" height="118" rx="6" fill="#FFFBE6"/><path d="M28 54h64M28 92h64" stroke="#DCE3EC" stroke-width="4"/><circle cx="44" cy="44" r="8" fill="#E8352E"/><rect x="58" y="32" width="12" height="20" rx="3" fill="#FFF" stroke="#7CC3F0" stroke-width="2"/><rect x="40" y="70" width="30" height="20" rx="4" fill="#F7A823"/><circle cx="78" cy="118" r="8" fill="#6CC25A"/>
<path d="M98 10l38 12v108l-38 8z" fill="#DCE3EC" stroke="#B8C4D4" stroke-width="3"/><path d="M106 60v30" stroke="#9AA8BC" stroke-width="5" stroke-linecap="round"/><g fill="#BFE6FF" opacity=".9"><path d="M18 20q-10 4-14 0M14 40q-10 4-12 0"/></g><g stroke="#7CC3F0" stroke-width="3" stroke-linecap="round" fill="none"><path d="M10 30q6-4 10 0M6 56q6-4 10 0M12 82q6-4 10 0"/></g>`,
'geladeira-fechada':`${BSH(72,140,40)}<rect x="34" y="8" width="76" height="130" rx="10" fill="#E9F4FB" stroke="#B8C4D4" stroke-width="3"/><path d="M34 54h76" stroke="#B8C4D4" stroke-width="3"/><path d="M98 22v22M98 66v34" stroke="#9AA8BC" stroke-width="5" stroke-linecap="round"/><rect x="46" y="70" width="18" height="14" rx="3" fill="#FFD25A" transform="rotate(-8 55 77)"/><circle cx="58" cy="30" r="5" fill="#EE4F7B"/>`,
'chuveiro-ligado':`<path d="M20 4v30q0 10 10 10h40" fill="none" stroke="#9AA8BC" stroke-width="8" stroke-linecap="round"/><path d="M56 40h40l10 16H46z" fill="#C9D3E0" stroke="#9AA8BC" stroke-width="3"/><g stroke="#7CCBF2" stroke-width="4" stroke-linecap="round">${[52,62,72,82,92,100].map((x,k)=>`<path d="M${x} 62l${(x-76)/5} ${60+k%2*12}"/>`).join('')}</g><g fill="#7CCBF2"><circle cx="40" cy="132" r="4"/><circle cx="104" cy="136" r="4"/></g>`,
'chuveiro-desligado':`<path d="M20 4v30q0 10 10 10h40" fill="none" stroke="#9AA8BC" stroke-width="8" stroke-linecap="round"/><path d="M56 40h40l10 16H46z" fill="#C9D3E0" stroke="#9AA8BC" stroke-width="3"/><g fill="#9AA8BC"><circle cx="62" cy="52" r="1.6"/><circle cx="72" cy="52" r="1.6"/><circle cx="82" cy="52" r="1.6"/><circle cx="92" cy="52" r="1.6"/></g>`,
'sacolapano':`${BSH(72,138,42)}<path d="M50 50q0-34 22-34t22 34" fill="none" stroke="#C98A4A" stroke-width="8" stroke-linecap="round"/><path d="M28 50h88l-6 80q-1 8-9 8H43q-8 0-9-8z" fill="#F3E3B8"/><path d="M28 50h88" stroke="#C98A4A" stroke-width="5"/><g transform="translate(72 96)"><path d="M0 14q-22-14-10-26q6-6 10 2q4-8 10-2q12 12-10 26z" fill="#6CC25A"/></g><path d="M40 62l4 64" stroke="#fff" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/>`,
'rolinho':`${BSH(72,132,30)}<rect x="46" y="24" width="52" height="104" rx="6" fill="#D9A46A"/><ellipse cx="72" cy="24" rx="26" ry="9" fill="#B9824A"/><ellipse cx="72" cy="24" rx="17" ry="5.4" fill="#7A4A22"/><path d="M46 52l52 22M46 84l52 22" stroke="#B9824A" stroke-width="3"/>`,
'papelverso':`${BSH(72,136,48)}<rect x="24" y="22" width="96" height="110" rx="6" fill="#fff" stroke="#C9D3E0" stroke-width="3"/><path d="M34 40h60M34 52h70M34 64h50" stroke="#B8C4D4" stroke-width="4" stroke-linecap="round"/><path d="M40 112q10-26 24-10t26-14" fill="none" stroke="#EE4F7B" stroke-width="6" stroke-linecap="round"/><circle cx="96" cy="94" r="10" fill="#FFD25A"/><path d="M110 30l18-18" stroke="#F7A823" stroke-width="8" stroke-linecap="round"/>`,
'brinquedoconserto':`${BSH(72,136,40)}<path d="M38 58q-24 0-22-22q16-6 26 10M106 58q24 0 22-22q-16-6-26 10" fill="#B5763A"/><circle cx="72" cy="66" r="34" fill="#C98A4A"/><ellipse cx="72" cy="112" rx="30" ry="26" fill="#C98A4A"/><ellipse cx="72" cy="116" rx="18" ry="16" fill="#F3E3B8"/>${CARA(72,64,1.1)}<path d="M96 94l20 20M100 110l14-12" stroke="#EE4F7B" stroke-width="5" stroke-linecap="round"/><path d="M40 98q-4 6 2 10" stroke="#fff" stroke-width="3" stroke-dasharray="3 3" fill="none"/>`
});
for(const k of ['lampada-acesa','lampada-apagada','tv-ligada','tv-desligada','geladeira-aberta','geladeira-fechada','chuveiro-ligado','chuveiro-desligado','sacolapano','rolinho','papelverso','brinquedoconserto','lix-seco'])XIMG[k]='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 144">${ND[k]}</svg>`);
const CASA=`<svg class="bgs" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="200" fill="#FFF1DC"/><g fill="#FBE3C2">${[...Array(16)].map((_,i)=>`<rect x="${i*20+2}" y="0" width="8" height="150"/>`).join('')}</g><rect x="0" y="146" width="320" height="54" fill="#C98A4A"/><g stroke="#B5763A" stroke-width="2">${[...Array(8)].map((_,i)=>`<path d="M${i*44} 146v54"/>`).join('')}</g><rect x="0" y="142" width="320" height="6" fill="#E3B47C"/>
<rect x="118" y="20" width="84" height="64" rx="6" fill="#7CCBF2" stroke="#fff" stroke-width="6"/><path d="M160 20v64M118 52h84" stroke="#fff" stroke-width="4"/>${sunS(184,38,9)}${cloudS(138,64,.35)}<rect x="110" y="84" width="100" height="8" rx="3" fill="#E3B47C"/>
<rect x="20" y="104" width="70" height="42" rx="4" fill="#B5763A"/><rect x="24" y="108" width="62" height="12" rx="2" fill="#C98A4A"/><path d="M226 146v-34h70v34" fill="#8752C8"/><rect x="222" y="104" width="78" height="14" rx="7" fill="#A576E0"/></svg>`;
/* ---------- níveis: Pré I (4 anos) e Pré II (5 anos) ---------- */
const MB=window.Mundo||null;   /* base comum dos mundos (/comum/mundo.js): progresso, passaporte e nível */
const NIV=()=>{try{if(MB)return MB.pre2()?2:1}catch(e){}return store.get('nivel',1)===2?2:1};
const setNIV=n=>{store.set('nivel',n);try{if(MB)MB.ajustar({nivel:n===2?'pre2':'pre1'})}catch(e){}try{const c=document.getElementById('btnNivel');if(c)c.replaceChildren(el('span',{class:'adult'},'Nível: '),el('b',{},n===1?'Pré I':'Pré II'))}catch(e){}};
const porNivel=(a,b)=>NIV()===1?a:b;
{const b=el('button',{class:'chip nivel',id:'btnNivel',type:'button',title:'Trocar o nível'});const upd=()=>{b.replaceChildren(el('span',{class:'adult'},'Nível: '),el('b',{},NIV()===1?'Pré I':'Pré II'))};upd();
 b.onclick=()=>{setNIV(NIV()===1?2:1);upd();sfx.tap();speak(NIV()===1?'Nível Pré um, para quatro anos.':'Nível Pré dois, para cinco anos.');if(view==='game'&&cur)openGame(cur.g.id)};
 const ta=$('.top-act');ta.insertBefore(b,$('#btnNome'))}
document.head.append(el('style',{},'.chip.nivel b{color:var(--c3)}'));

/* ---------- estilos das brincadeiras da natureza ---------- */
document.head.append(el('style',{},`
.nrow{display:flex;flex-wrap:wrap;gap:clamp(10px,2.4vw,18px);justify-content:center;align-items:stretch}
.nfig{font-size:clamp(70px,15vw,104px);line-height:0}
.nfig .tw{width:1em;height:1em}
.pic .fig .tw{width:clamp(70px,15vw,96px);height:clamp(70px,15vw,96px)}
.pic.big .fig .tw{width:clamp(90px,19vw,128px);height:clamp(90px,19vw,128px)}
.pic.sel{outline:6px solid var(--c2);outline-offset:3px}
.pic.gone{visibility:hidden}
.pile{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;min-height:120px;margin-bottom:14px}
.pile .pic{min-width:104px;padding:10px 8px;cursor:grab;touch-action:none}
.pile .pic .fig .tw{width:clamp(62px,13vw,84px);height:clamp(62px,13vw,84px)}
.bins{display:flex;flex-wrap:wrap;gap:clamp(8px,2vw,16px);justify-content:center}
.bin{--bc:var(--c4);text-transform:uppercase;position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;min-width:clamp(110px,22vw,150px);padding:10px 10px 12px;border:4px solid var(--bc);border-radius:24px;background:color-mix(in srgb,var(--bc) 14%,#fff);box-shadow:0 6px 0 color-mix(in srgb,var(--bc) 55%,#000);font:900 clamp(14px,2.6vw,18px)/1.15 var(--display);color:#1B2A5E;cursor:pointer;text-align:center}
.bin .tw{width:clamp(76px,16vw,110px);height:clamp(76px,16vw,110px)}
.bin.on{transform:translateY(-4px) scale(1.04)}
.bin .cnt{display:flex;flex-wrap:wrap;justify-content:center;gap:2px;min-height:28px;max-width:150px}
.bin .cnt .tw{width:28px;height:28px}
.bin.yay{animation:yay .5s ease}
.thumbs{display:flex;gap:clamp(14px,4vw,34px);justify-content:center;margin-top:14px}
.thumb{text-transform:uppercase;display:flex;flex-direction:column;align-items:center;gap:4px;min-width:clamp(120px,26vw,170px);padding:12px 14px;border:0;border-radius:26px;font:900 clamp(16px,3vw,21px)/1.1 var(--display);color:#fff;cursor:pointer;box-shadow:0 7px 0 rgba(0,0,0,.25)}
.thumb .tw{width:clamp(56px,11vw,72px);height:clamp(56px,11vw,72px)}
.thumb.sim{background:linear-gradient(#5CC24F,#3FA535)}.thumb.nao{background:linear-gradient(#F26B6B,#E5484D)}
.thumb:active{transform:translateY(4px);box-shadow:0 3px 0 rgba(0,0,0,.25)}
.thumb.ok{outline:6px solid #FFD25A;outline-offset:3px}
.cuidaw{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}.cside{display:flex;flex-direction:column;align-items:center}
.atit{position:relative;width:min(100%,560px);margin:0 auto;border-radius:28px;overflow:hidden;border:5px solid #fff;box-shadow:var(--sh);aspect-ratio:16/10;container-type:inline-size}
.atit>svg.bgs{position:absolute;inset:0;width:100%;height:100%}
.atit .ap{position:absolute;bottom:6%;translate:-50% 0;line-height:0}
.atit .ap .tw{width:1em;height:1em}
.atit .ap.k{font-size:30cqw}
.atit .ap .pers{font-size:inherit}
.atit .ap.f{font-size:20cqw}
.atit .ap.s{font-size:14cqw}
.atit .ap.x{font-size:10cqw}
.atit .mark{position:absolute;right:3%;top:4%;font-size:16cqw;line-height:0;animation:tpop .4s ease both}
.atit .mark .tw{width:1em;height:1em}
.alegenda{margin:12px auto 0;max-width:560px;text-align:center;font:800 clamp(17px,3vw,22px)/1.3 var(--display);color:#1B2A5E}
.nscene{position:relative;width:min(100%,820px);margin:0 auto;aspect-ratio:16/10;border-radius:26px;overflow:hidden;border:5px solid #fff;box-shadow:var(--sh);container-type:inline-size;touch-action:none}
.nscene>.bgs,.atit>.bgs{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}.cside .alegenda{background:rgba(255,255,255,.92);border-radius:20px;padding:8px 14px;box-shadow:var(--sh)}.kimg img{width:100%;height:100%;object-fit:contain;object-position:50% 100%;display:block}.bd .bdimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:inherit}.bd .bdveu{position:absolute;inset:0;border-radius:inherit;background:linear-gradient(rgba(255,255,255,.18),rgba(255,255,255,.38))}.bd-mesa .bdveu{background:rgba(255,248,236,.5)}.bgs.sujo{filter:sepia(.45) saturate(.75) hue-rotate(-15deg) brightness(.92)}img.tw{object-fit:contain}
.nscene .ob{position:absolute;translate:-50% 0;line-height:0;border:0;background:none;padding:0;cursor:pointer}
.nscene .ob .tw{width:1em;height:1em}
.nscene .ob.tp{animation:sprtap .6s ease}
.nscene .ob.got{animation:fly2 .6s ease forwards;pointer-events:none}
@keyframes fly2{to{transform:translateY(-40cqw) scale(.3);opacity:0}}
.nscene .ob.feito::after{content:"";position:absolute;inset:-6%;border-radius:50%;box-shadow:0 0 0 .7cqw #5CC24F}
.cont{text-transform:uppercase;display:inline-flex;align-items:center;gap:8px;margin:10px auto 0;padding:6px 16px;border-radius:999px;background:#fff;box-shadow:var(--sh);font:900 20px/1 var(--display);color:#1B2A5E}
.cont .tw{width:34px;height:34px}
.cont-w{text-align:center}
.drag{z-index:20;cursor:grabbing}
.ntool{position:absolute;line-height:0;touch-action:none;cursor:grab;z-index:5;filter:drop-shadow(0 6px 0 rgba(0,0,0,.18))}
.ntool .tw{width:1em;height:1em}
.ntool.drag{filter:drop-shadow(0 12px 6px rgba(0,0,0,.25))}
.pulse{animation:pulse 1s ease-in-out infinite}
.gota{position:absolute;width:3cqw;height:4cqw;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#4FB5EC;animation:cai 1.1s linear forwards}
@keyframes cai{from{transform:translateY(0)}to{transform:translateY(38cqw);opacity:.2}}
.medidor{position:absolute;left:3%;top:6%;width:5cqw;height:40%;border-radius:3cqw;background:#fff;box-shadow:inset 0 0 0 .6cqw #BFE6FF;overflow:hidden}
.medidor i{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(#7CCBF2,#2490D6);transition:height .3s}
.passos{display:flex;gap:8px;justify-content:center;margin:0 0 10px}
.passos span{width:16px;height:16px;border-radius:50%;background:#DCE3EC}
.passos span.on{background:var(--c3)}
.passos span.ok{background:var(--ok)}
.parte{cursor:pointer}
.parte.ok{animation:yay .5s ease}
.parte:hover{filter:brightness(1.06)}
.ptag{position:absolute;translate:-50% -50%;padding:4px 12px;border-radius:12px;background:#fff;color:#1B2A5E;font:900 clamp(13px,2.4cqw,20px)/1.2 var(--display);box-shadow:0 3px 0 rgba(27,42,94,.15);pointer-events:none;animation:tpop .35s ease both}
.builder{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:16px;align-items:start;width:min(100%,860px);margin:0 auto}
@media (max-width:640px){.builder{grid-template-columns:1fr}}
.bprev{position:relative;aspect-ratio:1;border-radius:26px;background:url(img/oficina.webp) 30% 60%/cover;border:5px solid #fff;box-shadow:var(--sh)}
.bprev svg{position:absolute;inset:4%;width:92%;height:92%}
.bpanel{display:flex;flex-direction:column;gap:10px}
.bgrp b{text-transform:uppercase;display:block;font:900 16px/1.2 var(--display);color:#1B2A5E;margin-bottom:6px}
.bopts{display:flex;flex-wrap:wrap;gap:8px}
.bop{width:72px;height:72px;padding:4px;border-radius:18px;border:4px solid #DCE3EC;background:#fff;cursor:pointer}
.bop svg{width:100%;height:100%}
.bop.on{border-color:var(--c3);box-shadow:0 0 0 3px color-mix(in srgb,var(--c3) 30%,transparent)}
.silh .tw{filter:brightness(0) opacity(.82)}
.silh.rev .tw{filter:none;transition:filter .4s}
/* telas baixas e largas (notebook): tudo cabe sem rolar */
@media (min-aspect-ratio:1/1) and (max-height:1100px){
#ptext{font-size:clamp(18px,2.9vh,24px)}.talk{gap:10px;margin-bottom:6px}.talk .masc{width:72px}
.nscene{width:min(100%,820px,calc((100vh - 370px)*1.6))}
.cuidaw{flex-direction:row;align-items:center;justify-content:center}
.cuidaw .atit{width:min(62%,calc((100vh - 290px)*1.6));margin:0}
.cside{flex:0 1 340px}.cside .thumbs{gap:12px}.cside .thumb{min-width:120px}
#stage .pile .pic,#stage .nrow .pic{font-size:15px;padding:6px 10px;min-width:96px}
#stage .pile .pic .fig,#stage .nrow .pic .fig{font-size:clamp(48px,9vh,80px)}
#stage .memo{width:min(100%,620px,calc((100vh - 520px)*1.6))}#stage .memo:has(>:nth-child(9)){grid-template-columns:repeat(6,1fr);width:min(100%,820px,calc((100vh - 520px)*2.4))}
.builder{width:min(100%,1000px);grid-template-columns:auto minmax(0,1fr)}
.bpanel{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px 14px}
.bgrp b{font-size:14px;margin-bottom:3px}.bop{width:60px;height:60px}.bpanel>.btn{grid-column:1/-1}
.pile{min-height:0;margin-bottom:8px;gap:8px}.pile .pic{min-width:88px;padding:6px}.pile .pic .fig .tw{width:56px;height:56px}
.bin{min-width:100px;padding:6px 8px 8px}.bin .tw{width:64px;height:64px}
.thumbs{margin-top:8px}.thumb{padding:8px 12px}.thumb .tw{width:52px;height:52px}
.bprev{width:calc(100vh - 450px);max-width:380px;min-width:220px}
}
`));

/* ---------- peças das brincadeiras ---------- */

const fala=w=>low(w).replace(/-/g,' ');
/* cartão com desenho e palavra (o nome aparece em letra bastão; a voz sempre lê) */
function npic(w,e,o={}){const b=pic(w,e,o);if(o.big)b.classList.add('big');b.dataset.w=w;return b}
/* 1) escolher a figura certa */
function escolha(r,o={}){
  api.prompt(r.p);if(r.top)stage.append(typeof r.top==='function'?r.top():r.top);
  const row=el('div',{class:'nrow'}),ok=r.ok[0];
  shuffle([r.ok,...r.no]).forEach(([w,e,why])=>{const b=npic(w,e,{big:o.big});if(w===ok)cur.hint=()=>b;
    b.onclick=()=>{if(w===ok){b.classList.add('ok');emoSnd(e);api.win(r.win,b)}else{emoSnd(e);api.miss(b,why||r.dica||`Esse é ${fala(w)}. Tente outro.`)}};row.append(b)});
  stage.append(row)}
/* 2) tocar em todas as figuras certas */
function varias(r){
  api.prompt(r.p);const row=el('div',{class:'nrow'}),alvo=r.itens.filter(x=>x[2]).length;let n=0;
  shuffle(r.itens).forEach(([w,e,sim,why])=>{const b=npic(w,e);if(sim)b.dataset.alvo=1;
    b.onclick=()=>{if(b.classList.contains('ok'))return;emoSnd(e);
      if(sim){b.classList.add('ok');n++;if(n>=alvo)api.win(r.win,b);else{api.good(b);speak(Cap(fala(w))+'!',true)}}
      else api.miss(b,why||`${Cap(fala(w))} não. Procure outro.`)};row.append(b)});
  cur.hint=()=>$$('.pic',row).find(b=>b.dataset.alvo&&!b.classList.contains('ok'));stage.append(row)}
/* 3) separar: arrastar (ou tocar na figura e depois no lugar) */
function separar(r){
  api.prompt(r.p);let sel=null,left=r.itens.length;
  const bins=el('div',{class:'bins'}),pile=el('div',{class:'pile'});
  const B=r.lugares.map(([k,w,e,c])=>{const b=el('button',{class:'bin',type:'button','data-k':k,'aria-label':fala(w),style:`--bc:${c||'var(--c4)'}`},E(e),el('span',{},w),el('span',{class:'cnt'}));b.onclick=()=>{if(sel)solta(sel,b);else{emoSnd(e);speak(fala(w)+'.')}};bins.append(b);return b});
  const solta=(t,bin)=>{if(!bin)return;const it=t._it,k=bin.dataset.k;t.classList.remove('sel');sel=null;
    if(it[2]===k){t.classList.add('gone');$('.cnt',bin).append(E(it[1]));bin.classList.remove('yay');void bin.offsetWidth;bin.classList.add('yay');left--;emoSnd(it[1]);
      const msg=it[3]||`${Cap(fala(it[0]))} vai ${r.prep||'no'} ${fala(r.lugares.find(x=>x[0]===k)[1])}.`;
      if(left)api.good(bin,msg);else api.win(r.win,bin)}
    else api.miss(t,it[4]||r.dica||`Ops! ${Cap(fala(it[0]))} não vai aí. Tente outro lugar.`)};
  shuffle(r.itens).forEach(it=>{const t=npic(it[0],it[1]);t._it=it;
    tapOnly(t,()=>{if(t.classList.contains('gone'))return;$$('.pic',pile).forEach(x=>x.classList.remove('sel'));sel=t;t.classList.add('sel');emoSnd(it[1]);speak(fala(it[0])+'. Onde vai?')});
    draggable(t,b=>solta(t,b),'.bin');pile.append(t)});
  cur.hint=()=>{const t=sel||$$('.pic',pile).find(x=>!x.classList.contains('gone'));if(!t)return null;return B.find(b=>b.dataset.k===t._it[2])};
  stage.append(pile,bins)}
/* 4) cuida ou não cuida? */
const KIDS=[{k:'menina',s:1,h:1,st:'chiquinhas',c:2},{k:'menino',s:3,h:0,st:'cachos',c:3},{k:'menina',s:4,h:0,st:'cachos',c:4},{k:'menino',s:0,h:3,st:'topete',c:1},{k:'menina',s:2,h:2,st:'rabo',c:5},{k:'menino',s:2,h:1,st:'curto',c:0}];
function quadro(bg,figs,mark){const q=el('div',{class:'atit',html:bg||SCN.jardim});
  figs.forEach(([f,x,cls,st])=>{const n=el('span',{class:'ap '+(cls||'f'),style:`left:${x}%;${st||''}`},typeof f==='object'?P(f):E(f));q.append(n)});
  if(mark)q.append(el('span',{class:'mark'},E(mark)));return q}
function cuida(r,i){
  api.prompt((i===0?(r.intro||'Olhe a cena e escute. ')+' ':'')+r.p);
  const q=quadro(r.bg,r.figs),leg=el('p',{class:'alegenda'},r.p),th=el('div',{class:'thumbs'});
  const resp=sim=>{const b=sim?bs:bn;if(sim===r.sim){b.classList.add('ok');q.append(el('span',{class:'mark'},E(sim?'👍':'👎')));api.win(r.pq,b)}else api.miss(b,r.dica||'Pense de novo: isso cuida da natureza?')};
  const bs=el('button',{class:'thumb sim',type:'button'},E('👍'),r.lsim||'Cuida'),bn=el('button',{class:'thumb nao',type:'button'},E('👎'),r.lnao||'Não cuida');
  bs.onclick=()=>resp(true);bn.onclick=()=>resp(false);cur.hint=()=>r.sim?bs:bn;th.append(bs,bn);stage.append(el('div',{class:'cuidaw'},q,el('div',{class:'cside'},leg,th)))}
/* 5) colocar em ordem */
function emOrdem(r){api.prompt(r.p);const [box,pile]=ordenar(r.m,r.fim,k=>r.dica?r.dica(k):`Ainda não. Qual vem ${k===0?'primeiro':'depois'}?`);stage.append(box,pile)}
/* 6) memória */
function memoria(pares,o={}){let abertas=[],left=pares.length,lock=false;
  api.prompt(o.p||'Jogo da memória! Vire duas cartas e ache os pares.');
  const grid=el('div',{class:'memo'});
  const cards=shuffle(pares.flatMap((p,j)=>[[j,p[0],p[1]],[j,p[2]||p[0],p[3]||p[1]]])).map(([j,w,e])=>{const b=el('button',{class:'mcard',type:'button','aria-label':'carta'},el('span',{class:'mc-b'},E(o.verso||'🍃')),el('span',{class:'mc-f'},E(e),el('span',{class:'mc-w',style:`--n:${Math.max(5,w.length)}`},el('b',{},w[0]),w.slice(1))));b.dataset.k=j;
    b.onclick=()=>{if(lock||b.classList.contains('open'))return;b.classList.add('open');sfx.page();speak(fala(w)+'.');abertas.push(b);if(abertas.length<2)return;
      const [p,q]=abertas;abertas=[];
      if(p.dataset.k===q.dataset.k){p.classList.add('ok');q.classList.add('ok');left--;const fr=o.par&&o.par(pares[+p.dataset.k]);if(left)api.good(q,fr);else api.win(o.win||'Você achou todos os pares!',grid)}
      else{lock=true;api.later(()=>{p.classList.remove('open');q.classList.remove('open');lock=false},1200)}};grid.append(b);return b});
  cur.hint=()=>{if(lock)return null;const op=cards.find(c=>c.classList.contains('open')&&!c.classList.contains('ok'));return op?cards.find(c=>c!==op&&c.dataset.k===op.dataset.k):cards.find(c=>!c.classList.contains('ok'))};
  stage.append(grid)}
/* 7) cena: achar e tocar */
function cenaN(bg,obs){const s=el('div',{class:'nscene',html:bg});const bs=obs.map(o=>{const [f,x,y,sz]=o,b=el('button',{class:'ob',type:'button','aria-label':o[4]||'figura',style:`left:${x}%;bottom:${y}%;font-size:${sz}cqw`},E(f));b._o=o;s.append(b);return b});return [s,bs]}
/* contador com figurinha */
const contador=(e,n,tot)=>{const c=el('div',{class:'cont'},E(e),el('span',{},`${n} de ${tot}`));c.set=k=>{c.lastChild.textContent=`${k} de ${tot}`};return el('div',{class:'cont-w'},c)};
/* arrastar uma ferramenta livre dentro de uma cena, avisando por onde passa */
function ferramenta(box,e,x,y,sz,over,drop){const t=el('span',{class:'ntool',style:`left:${x}%;top:${y}%;font-size:${sz}cqw`},E(e));let pid=null,ox=0,oy=0;
  t.addEventListener('pointerdown',ev=>{if(stage.classList.contains('locked'))return;pid=ev.pointerId;const r=t.getBoundingClientRect();ox=ev.clientX-r.left;oy=ev.clientY-r.top;t.classList.add('drag');try{t.setPointerCapture(pid)}catch(x){}ev.preventDefault()});
  t.addEventListener('pointermove',ev=>{if(pid!==ev.pointerId)return;const b=box.getBoundingClientRect();t.style.left=((ev.clientX-b.left-ox)/b.width*100)+'%';t.style.top=((ev.clientY-b.top-oy)/b.height*100)+'%';if(over){t.style.visibility='hidden';const u=document.elementFromPoint(ev.clientX,ev.clientY);t.style.visibility='';over(u,ev)}});
  const end=ev=>{if(pid!==ev.pointerId)return;pid=null;t.classList.remove('drag');if(drop){t.style.visibility='hidden';const u=document.elementFromPoint(ev.clientX,ev.clientY);t.style.visibility='';drop(u,ev)}};
  t.addEventListener('pointerup',end);t.addEventListener('pointercancel',end);box.append(t);return t}

/* ---------- cenários da natureza (320 x 200) ---------- */
const RIO=(sujo)=>`<svg class="bgs" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="rc${sujo?1:0}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CCBF2"/><stop offset="1" stop-color="#D4EEFF"/></linearGradient><linearGradient id="ra${sujo?1:0}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sujo?'#8AA39A':'#5CC1F0'}"/><stop offset="1" stop-color="${sujo?'#6E8A7E':'#2E9BE0'}"/></linearGradient></defs>
<rect width="320" height="90" fill="url(#rc${sujo?1:0})"/>${cloudS(60,24,.55)}${cloudS(230,16,.44)}${sunS(288,26,12)}<path d="M0 70Q70 52 150 66T320 60V100H0Z" fill="#B9E88C"/>${treeS(30,92,.8)}${treeS(60,96,.6,'#F7A823')}${treeS(292,92,.75)}
<rect y="86" width="320" height="114" fill="#8FD46B"/><path d="M-10 118Q80 92 170 104T330 112V170Q240 186 160 176T-10 178Z" fill="url(#ra${sujo?1:0})"/><path d="M-10 118Q80 92 170 104T330 112" fill="none" stroke="#E9F7FF" stroke-width="3"/>
<g stroke="#fff" stroke-opacity="${sujo?.25:.7}" stroke-width="1.6" fill="none" stroke-linecap="round"><path d="M40 136q7 -4 14 0M120 124q7 -4 14 0M214 132q7 -4 14 0M270 150q7 -4 14 0M90 160q7 -4 14 0M190 162q7 -4 14 0"/></g>
<g stroke="#3E8E3A" stroke-width="2.6" stroke-linecap="round"><path d="M10 118V92M17 122V98M300 114V88M308 118V94"/></g>${flowerS(54,104,'#EE4F7B',.7)}${flowerS(210,98,'#FFD25A',.7)}${flowerS(262,104,'#8752C8',.7)}${flowerS(40,192,'#fff',.8)}${flowerS(280,194,'#EE4F7B',.8)}</svg>`;
const PIA=`<svg class="bgs" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="200" fill="#E9F4FB"/><g fill="#D4E7F3">${[...Array(12)].map((_,i)=>[...Array(8)].map((_,j)=>`<rect x="${i*28+2}" y="${j*28+2}" width="24" height="24" rx="3"/>`).join('')).join('')}</g>
<rect x="0" y="128" width="320" height="72" fill="#C9A66B"/><rect x="0" y="124" width="320" height="10" fill="#E3C38A"/><path d="M70 124q90 34 180 0" fill="#fff" stroke="#C9D3E0" stroke-width="3"/><ellipse cx="160" cy="128" rx="90" ry="10" fill="#DCE3EC"/><rect x="262" y="70" width="44" height="50" rx="6" fill="#BFE6FF" stroke="#fff" stroke-width="4"/><path d="M270 80l28 32" stroke="#fff" stroke-width="3" opacity=".7"/></svg>`;
const QUINTAL=`<svg class="bgs" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="qc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CCBF2"/><stop offset="1" stop-color="#E1F4FF"/></linearGradient></defs><rect width="320" height="200" fill="url(#qc)"/>${cloudS(70,30,.6)}${cloudS(240,22,.5)}
<path d="M0 104Q80 84 160 98T320 92V200H0Z" fill="#B9E88C"/><rect y="132" width="320" height="68" fill="#8FD46B"/>${fenceS(0,320,108)}${treeS(40,140,1.1)}${treeS(286,140,1.2,'#F7A823')}<path d="M110 200Q130 160 170 150T220 132H236Q240 156 214 170T200 200Z" fill="#F3E3B8"/></svg>`;
const CEU=`<svg class="bgs" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="ce" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CCBF2"/><stop offset="1" stop-color="#E1F4FF"/></linearGradient></defs><rect width="320" height="200" fill="url(#ce)"/><path d="M0 162Q80 146 160 158T320 152V200H0Z" fill="#8FD46B"/><path d="M0 176Q90 166 170 176T320 172V200H0Z" fill="#6CC25A"/>${flowerS(30,190,'#EE4F7B',.9)}${flowerS(290,192,'#FFD25A',.9)}</svg>`;
const TERRA=`<svg class="bgs" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="tc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CCBF2"/><stop offset="1" stop-color="#E1F4FF"/></linearGradient></defs><rect width="320" height="200" fill="url(#tc)"/>${cloudS(60,28,.55)}${cloudS(250,20,.45)}
<path d="M0 96Q80 80 160 92T320 88V200H0Z" fill="#B9E88C"/>${fenceS(0,320,80)}<rect y="120" width="320" height="80" fill="#8FD46B"/><path d="M40 200Q30 150 160 146T280 200Z" fill="#9B6234"/><path d="M60 200Q60 160 160 158T260 200Z" fill="#A8723E"/></svg>`;
const FUNDOS={rio:RIO(0),riosujo:RIO(1),pia:PIA,quintal:QUINTAL,ceu:CEU,terra:TERRA,jardim:SCN.jardim,lagoa:SCN.lagoa,noite:SCN.noite,casa:CASA};
/* fundo ilustrado atrás das brincadeiras (parque lá fora, oficina na mesa) */
{const _sb=setBd;setBd=function(k){_sb(k);const b=$('#bd');const n={fora:'parque',mesa:'oficina'}[k];if(!n||b.querySelector('.bdimg'))return;b.innerHTML='';b.append(el('img',{class:'bdimg',src:`img/${n}.webp`,alt:'',draggable:'false'}),el('div',{class:'bdveu'}))}}
/* crianças ilustradas (P() desenha as pessoas em SVG; quando a criança tem imagem, usa a imagem) */
{const _P=P;P=function(p,cls){if(p&&p.img)return el('span',{class:'pers kimg '+(cls||'')},el('img',{src:p.img,alt:'',draggable:'false'}));return _P(p,cls)}}
/* enfeites do mapa da trilha com as ilustrações */
{const _rm=renderMap;let feito=false;const V=(lst,w,h,dy=26)=>{let i=0;return (x,y,s)=>{const n=lst[i++%lst.length];return `<g class="tap" transform="translate(${x},${y}) scale(${s})"><image href="img/${n}.webp" x="${-w/2}" y="${dy-h}" width="${w}" height="${h}"/></g>`}};
 renderMap=function(){if(!feito){feito=true;try{DECO[0]=V(['arvore','arvore-fruta','ipe'],96,104);DECO[1]=V(['pinheiro'],64,88);DECO[2]=V(['arbusto-flor','arbusto','bromelia'],62,50,18);DECO[3]=V(['flor','girassol','capim'],26,30,20);DECO[4]=V(['pedra'],36,26,18);DECO[5]=V(['cogumelo'],30,30,18)}catch(e){}}return _rm.apply(this,arguments)}}
/* arte final: ilustrações em natureza/img (cada uma é um arquivo; trocar a imagem não mexe no código) */
const IMGF=n=>`<img class="bgs" src="img/${n}.webp" alt="" draggable="false">`;
Object.assign(FUNDOS,{rio:IMGF('rio'),riosujo:IMGF('rio').replace('class="bgs"','class="bgs sujo"'),quintal:IMGF('quintal'),jardim:IMGF('parque'),casa:IMGF('casa'),pia:IMGF('banheiro'),oficina:IMGF('oficina'),lagoa:IMGF('lagoa')});
for(const k of ['lix-seco','lix-papel','lix-plastico','lix-vidro','lix-metal','lix-organico','lix-rejeito','garrafa','lata','papel','pote','vidro','casca','miolo','sacola','copo','tampinha','adubo','broto','composteira','vasogarrafa','carrinho','binoculo','portalapis','sacolapano','papelverso','brinquedoconserto','torneira-aberta','torneira-fechada','lampada-acesa','lampada-apagada','tv-ligada','tv-desligada','geladeira-aberta','geladeira-fechada','chuveiro-ligado','chuveiro-desligado'])XIMG[k]=`img/${k}.webp`;
KIDS.forEach((k,i)=>{k.img=`img/crianca-${[1,4,2,3,5,6][i]}.webp`});
for(const [e,n] of [['📦','caixa'],['🥫','enlatado'],['📰','jornal'],['🍞','pao'],['🍂','folhas'],['🥕','cenoura'],['🪨','pedra'],['🍄','cogumelo'],['🌷','flor'],['🐞','joaninha'],['🦋','borboleta'],['🐟','peixe'],['🦆','pato'],['🐸','sapinho'],['🌻','girassol'],['🪱','minhoca'],['🐝','abelha'],['🤖','robo'],['🌍','planeta'],['🃏','reciclar'],['♻️','reciclar']])XIMG[ek(e)]=`img/${n}.webp`;

/* referências e escolhas comuns às trilhas da natureza */
const REFS=['BRASIL. Ministério da Educação. Base Nacional Comum Curricular. Brasília, DF: MEC, 2018.',
 'BRASIL. Conselho Nacional de Educação. Câmara de Educação Básica. Resolução nº 5, de 17 de dezembro de 2009. Fixa as Diretrizes Curriculares Nacionais para a Educação Infantil. Diário Oficial da União: seção 1, Brasília, DF, 18 dez. 2009.',
 'BRASIL. Lei nº 9.795, de 27 de abril de 1999. Dispõe sobre a educação ambiental, institui a Política Nacional de Educação Ambiental e dá outras providências. Diário Oficial da União, Brasília, DF, 28 abr. 1999.',
 'BRASIL. Lei nº 12.305, de 2 de agosto de 2010. Institui a Política Nacional de Resíduos Sólidos. Diário Oficial da União, Brasília, DF, 3 ago. 2010.',
 'CONSELHO NACIONAL DO MEIO AMBIENTE (CONAMA). Resolução nº 275, de 25 de abril de 2001. Estabelece o código de cores para os diferentes tipos de resíduos. Diário Oficial da União, Brasília, DF, 19 jun. 2001.',
 'TIRIBA, Léa. Educação infantil como direito e alegria: em busca de pedagogias ecológicas, populares e libertárias. Rio de Janeiro: Paz e Terra, 2018.',
 'BARROS, Maria Isabel Amando de (org.). Desemparedamento da infância: a escola como lugar de encontro com a natureza. 2. ed. Rio de Janeiro: Alana, 2018.',
 'LOUV, Richard. A última criança na natureza: resgatando nossas crianças do transtorno do déficit de natureza. São Paulo: Aquariana, 2016.'];
const ESCOLHAS=['A tela é um apoio de poucos minutos. Cada ficha traz a mesma proposta com o corpo, com material concreto e com uma roda de conversa, de preferência ao ar livre.',
 'As informações são simples e verdadeiras, e partem do que a criança vê no dia a dia: o canteiro, a torneira, a lixeira, o pátio, os bichos do quintal.',
 'O foco é a atitude de cuidado. Em vez de proibir, a Lumi explica o porquê e convida a criança a fazer junto.',
 'As palavras aparecem em letra bastão maiúscula, mas nada exige leitura: a voz lê tudo, e a criança responde tocando ou arrastando.',
 'Nenhuma atividade mede tempo nem conta erros. Na Educação Infantil, a BNCC organiza o trabalho pelas interações e pela brincadeira.'];
const BNCC_ALL={
EI03EO03:'Ampliar as relações interpessoais, desenvolvendo atitudes de participação e cooperação.',
EI03EO01:'Demonstrar empatia pelos outros, percebendo que as pessoas têm diferentes sentimentos, necessidades e maneiras de pensar e agir.',
EI03CG05:'Coordenar suas habilidades manuais no atendimento adequado a seus interesses e necessidades em situações diversas.',
EI03TS02:'Expressar-se livremente por meio de desenho, pintura, colagem, dobradura e escultura, criando produções bidimensionais e tridimensionais.',
EI03TS03:'Reconhecer as qualidades do som (intensidade, duração, altura e timbre), utilizando-as em suas produções sonoras e ao ouvir músicas e sons.',
EI03EF01:'Expressar ideias, desejos e sentimentos sobre suas vivências, por meio da linguagem oral e escrita (escrita espontânea), de fotos, desenhos e outras formas de expressão.',
EI03ET01:'Estabelecer relações de comparação entre objetos, observando suas propriedades.',
EI03ET02:'Observar e descrever mudanças em diferentes materiais, resultantes de ações sobre eles, em experimentos envolvendo fenômenos naturais e artificiais.',
EI03ET03:'Identificar e selecionar fontes de informações, para responder a questões sobre a natureza, seus fenômenos, sua conservação.',
EI03ET05:'Classificar objetos e figuras de acordo com suas semelhanças e diferenças.',
EI03ET07:'Relacionar números às suas respectivas quantidades e identificar o antes, o depois e o entre em uma sequência.'};

/* ---------- ligação com a base comum (estrelas, figurinhas, continuar de onde parei) ---------- */
const figSvg=k=>{k=ek(k);if(ND[k])return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 144">${ND[k]}</svg>`;if(NOTO[k])return NOTO[k];return ''};
if(MB){try{MB.iniciar('natureza')}catch(e){}
 const _win=api.win;api.win=function(){const r=_win.apply(this,arguments);try{MB.estrela()}catch(e){}return r};
 const _open=openGame;openGame=function(id){const g=GAMES.find(x=>x.id===id);try{if(g)MB.parei(id,{titulo:g.t})}catch(e){}return _open(id)};
 const _fin=finish;finish=function(){const g=cur&&cur.g;const r=_fin.apply(this,arguments);try{if(g)MB.terminei(g.id,{titulo:g.t,figurinha:(/^img\//.test(XIMG[ek(g.fig)]||'')?{id:'natureza-'+g.id,img:'/natureza/'+XIMG[ek(g.fig)],nome:g.t}:{id:'natureza-'+g.id,svg:figSvg(g.fig),emoji:figSvg(g.fig)?'':g.fig,nome:g.t}),descoberta:g.desc||''})}catch(e){}return r};
 addEventListener('mundo:mudou',e=>{if(e.detail&&e.detail.tipo==='ajustes'){try{$('#btnNivel').replaceChildren(el('span',{class:'adult'},'Nível: '),el('b',{},NIV()===1?'Pré I':'Pré II'))}catch(x){}}})}
