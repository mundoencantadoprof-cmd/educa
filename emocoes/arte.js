/* O Jardim das Emoções: as flores, as carinhas e as cenas.
   Tudo é desenho vetorial (SVG) feito aqui, para ficar nítido em qualquer tela. */
'use strict';

const INK = '#1B2A5E';

/* As seis flores do jardim. Cada uma mostra uma emoção. */
const EMO = {
  alegria:  { nome: 'Alegria',  flor: 'Sol',     a: 'a', cor: '#F7A823', rosto: '#FFE08A', fala: 'Eu sou a Sol. Eu estou alegre!',       adj: 'alegre',    som: 'alegria' },
  tristeza: { nome: 'Tristeza', flor: 'Gotinha', a: 'a', cor: '#4FB3E8', rosto: '#CFEBFF', fala: 'Eu sou a Gotinha. Eu estou triste.',    adj: 'triste',    som: 'tristeza' },
  raiva:    { nome: 'Raiva',    flor: 'Brasa',   a: 'a', cor: '#E5484D', rosto: '#FFC9C4', fala: 'Eu sou a Brasa. Eu estou com raiva!',   adj: 'com raiva', som: 'raiva' },
  medo:     { nome: 'Medo',     flor: 'Violeta', a: 'a', cor: '#8752C8', rosto: '#E6D7FA', fala: 'Eu sou a Violeta. Eu estou com medo.',  adj: 'com medo',  som: 'medo' },
  surpresa: { nome: 'Surpresa', flor: 'Rosinha', a: 'a', cor: '#F28AB2', rosto: '#FFD7E6', fala: 'Eu sou a Rosinha. Que surpresa!',       adj: 'surpresa',  som: 'surpresa' },
  margarida:{ nome: 'Margarida', flor: 'Margarida', a: 'a', cor: '#FFFFFF', rosto: '#FFE08A', fala: 'Eu sou a Margarida, amiga de todo mundo!', adj: '', som: 'alegria' },
  calma:    { nome: 'Calma',    flor: 'Brisa',   a: 'a', cor: '#2BB3A3', rosto: '#CFF3EC', fala: 'Eu sou a Brisa. Eu estou calma.',       adj: 'calma',     som: 'calma' },
};
const EMOS = ['alegria', 'tristeza', 'raiva', 'medo', 'surpresa', 'calma'];
const BASICAS = ['alegria', 'tristeza', 'raiva', 'medo'];

/* ---------- carinhas (centro 0,0, raio ~24) ---------- */
const OLHOS = {
  feliz: `<g fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"><path d="M-13 -3q4.5 -6 9 0"/><path d="M4 -3q4.5 -6 9 0"/></g>`,
  normal: `<ellipse cx="-8.5" cy="-3" rx="3.3" ry="4" fill="${INK}"/><ellipse cx="8.5" cy="-3" rx="3.3" ry="4" fill="${INK}"/><circle cx="-7.4" cy="-4.6" r="1.3" fill="#fff"/><circle cx="9.6" cy="-4.6" r="1.3" fill="#fff"/>`,
  grande: `<ellipse cx="-8.5" cy="-3" rx="5.4" ry="6.4" fill="#fff" stroke="${INK}" stroke-width="2"/><ellipse cx="8.5" cy="-3" rx="5.4" ry="6.4" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="-8.5" cy="-2" r="2.6" fill="${INK}"/><circle cx="8.5" cy="-2" r="2.6" fill="${INK}"/><circle cx="-7.6" cy="-3" r=".9" fill="#fff"/><circle cx="9.4" cy="-3" r=".9" fill="#fff"/>`,
  redondo: `<circle cx="-8.5" cy="-4" r="4.6" fill="${INK}"/><circle cx="8.5" cy="-4" r="4.6" fill="${INK}"/><circle cx="-7" cy="-5.8" r="1.6" fill="#fff"/><circle cx="10" cy="-5.8" r="1.6" fill="#fff"/>`,
  fechado: `<g fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"><path d="M-13 -3q4.5 4.5 9 0"/><path d="M4 -3q4.5 4.5 9 0"/></g>`,
};
const SOBR = {
  nada: '',
  triste: `<g stroke="${INK}" stroke-width="2.6" stroke-linecap="round"><path d="M-14 -10l7 -3.5"/><path d="M14 -10l-7 -3.5"/></g>`,
  brava: `<g stroke="${INK}" stroke-width="3.4" stroke-linecap="round"><path d="M-15 -15l10 5"/><path d="M15 -15l-10 5"/></g>`,
  alta: `<g fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"><path d="M-13 -14q4.5 -4 9 -1"/><path d="M13 -14q-4.5 -4 -9 -1"/></g>`,
  preocupada: `<g stroke="${INK}" stroke-width="2.6" stroke-linecap="round"><path d="M-14 -11l8 -4"/><path d="M14 -11l-8 -4"/></g>`,
};
const BOCA = {
  sorriso: `<path d="M-10 6q10 13 20 0z" fill="#C2185B" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M-5 11.5q5 3 10 0q-5 -3 -10 0z" fill="#FF8FB1"/>`,
  sorrisinho: `<path d="M-6.5 8q6.5 6 13 0" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>`,
  triste: `<path d="M-8 13q8 -7.5 16 0" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>`,
  brava: `<path d="M-9 13q9 -6 18 0v2.5h-18z" fill="#fff" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M-3 10.5v5M3 10.5v5" stroke="${INK}" stroke-width="1.4"/>`,
  tremida: `<path d="M-9 11q2.25 -3.5 4.5 0t4.5 0t4.5 0t4.5 0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
  oh: `<ellipse cx="0" cy="10" rx="4.6" ry="6" fill="#C2185B" stroke="${INK}" stroke-width="2.4"/>`,
  reta: `<path d="M-6 10h12" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>`,
};
const BOCHECHA = `<ellipse cx="-15" cy="4" rx="4" ry="2.6" fill="#FF6F91" opacity=".5"/><ellipse cx="15" cy="4" rx="4" ry="2.6" fill="#FF6F91" opacity=".5"/>`;
const PARTES = {
  alegria:  { o: 'feliz',   s: 'nada',       b: 'sorriso' },
  tristeza: { o: 'normal',  s: 'triste',     b: 'triste' },
  raiva:    { o: 'normal',  s: 'brava',      b: 'brava' },
  medo:     { o: 'grande',  s: 'preocupada', b: 'tremida' },
  surpresa: { o: 'redondo', s: 'alta',       b: 'oh' },
  calma:    { o: 'fechado', s: 'nada',       b: 'sorrisinho' },
  neutro:   { o: 'normal',  s: 'nada',       b: 'reta' },
};
function extras(em) {
  if (em === 'tristeza') return `<path class="lagrima" d="M-12 3q3 5 0 8q-3 -3 0 -8z" fill="#5BC0F8" stroke="${INK}" stroke-width="1.2"/>`;
  if (em === 'medo') return `<path d="M17 -16q3 5 0 8q-3 -3 0 -8z" fill="#9AD8FF" stroke="${INK}" stroke-width="1.2"/>`;
  if (em === 'raiva') return `<g class="vapor" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"><path d="M-30 -14q-5 -4 0 -8t0 -8"/><path d="M30 -14q5 -4 0 -8t0 -8"/></g>`;
  if (em === 'surpresa') return `<g stroke="${INK}" stroke-width="2" stroke-linecap="round"><path d="M-22 -24l-3 -4M0 -30v-4M22 -24l3 -4"/></g>`;
  return '';
}
/* rosto a partir de partes (para o jogo "Monte a carinha") */
function rostoPartes(o, s, b, em) {
  return `<g class="rosto">${(em === 'raiva' || em === 'alegria' || em === 'calma' || !em) ? BOCHECHA : ''}${SOBR[s] || ''}${OLHOS[o] || ''}${BOCA[b] || ''}${em ? extras(em) : ''}</g>`;
}
function rosto(em) { const p = PARTES[em] || PARTES.neutro; return rostoPartes(p.o, p.s, p.b, em === 'neutro' ? '' : em); }

/* ---------- flor completa ---------- */
function petalas(cor, n, raio, rx, ry) {
  let a = '', b = '';
  for (let i = 0; i < n; i++) {
    const g = i * 360 / n;
    a += `<ellipse cx="0" cy="${-raio}" rx="${rx}" ry="${ry}" transform="rotate(${g})" fill="${cor}" stroke="${INK}" stroke-width="2.4"/>`;
    b += `<ellipse cx="0" cy="${-raio}" rx="${rx - 2.4}" ry="${ry - 2.4}" transform="rotate(${g})" fill="${cor}"/>`;
  }
  // brilho nas pétalas de cima
  return a + b + `<ellipse cx="-6" cy="${-raio - 4}" rx="3" ry="5" fill="#fff" opacity=".35" transform="rotate(-20)"/>`;
}
/* em = emoção mostrada no rosto (pode ser 'neutro'); cor vem de quem é a flor */
function flor(quem, em, op = {}) {
  const d = EMO[quem] || EMO.alegria, rost = em || quem;
  const n = quem === 'margarida' ? 14 : quem === 'alegria' ? 12 : quem === 'raiva' ? 9 : quem === 'medo' ? 6 : quem === 'calma' ? 7 : 8;
  const rx = n >= 14 ? 7.5 : n >= 12 ? 9 : n <= 6 ? 15 : 12, ry = n >= 12 ? 16 : n <= 6 ? 17 : 16;
  const haste = op.haste === false ? '' :
    `<path d="M0 22Q6 62 0 104" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M0 22Q6 62 0 104" stroke="#3FA535" stroke-width="4.6" fill="none" stroke-linecap="round"/>
     <path d="M2 80q24 -2 30 -24q-22 -2 -30 24z" fill="#4DB843" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M8 72q10 -6 16 -12" stroke="#2E8A2A" stroke-width="1.6" fill="none" stroke-linecap="round"/>
     <path d="M2 64q-22 -4 -26 -22q20 0 26 22z" fill="#5CC24F" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`;
  const vb = op.haste === false ? '-56 -56 112 112' : '-56 -56 112 164';
  const cls = 'flor flor-' + quem + ' em-' + rost + (op.cls ? ' ' + op.cls : '');
  const lbl = op.label ? ` role="img" aria-label="${op.label}"` : ' aria-hidden="true"';
  return `<svg class="${cls}" viewBox="${vb}"${lbl}>${haste}<g class="cabeca">${petalas(d.cor, n, 30, rx, ry)}<circle r="24" fill="${d.rosto}" stroke="${INK}" stroke-width="2.6"/>${rosto(rost)}</g></svg>`;
}
/* só a carinha redonda (cartas, botões) */
function carinha(em, op = {}) {
  const d = EMO[em] || { cor: '#FFD25A', rosto: '#FFF1C1' };
  const lbl = op.label ? ` role="img" aria-label="${op.label}"` : ' aria-hidden="true"';
  return `<svg class="carinha em-${em}" viewBox="-34 -34 68 68"${lbl}><circle r="30" fill="${d.cor}" stroke="${INK}" stroke-width="2.6"/><circle r="24" fill="${d.rosto}"/>${rosto(em)}</svg>`;
}

/* ---------- objetos e cenas (viewBox 0 0 100 100) ---------- */
const SV = (inner, lbl) => `<svg class="obj" viewBox="0 0 100 100"${lbl ? ` role="img" aria-label="${lbl}"` : ' aria-hidden="true"'}>${inner}</svg>`;
const st = `stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
const OBJ = {
  presente: `<rect x="16" y="42" width="68" height="46" rx="5" fill="#EE4F7B" ${st}/><rect x="11" y="30" width="78" height="16" rx="4" fill="#FF7EA0" ${st}/><path d="M44 30h12v58H44z" fill="#FFD43B" ${st}/><path d="M50 30c-6-14-26-14-22-3 3 6 16 4 22 3zM50 30c6-14 26-14 22-3-3 6-16 4-22 3z" fill="#FFD43B" ${st}/>`,
  sorvete: `<path d="M14 84q8-10 26-8q22-6 34 4q12 4 10 10H12q-4-2 2-6z" fill="#F9C6D8" ${st}/><path d="M8 58l44-14 4 16z" fill="#E9B26B" ${st}/><path d="M18 56l30-9M24 61l28-9M30 48l6 10M40 46l6 10" stroke="#B9782F" stroke-width="2"/><circle cx="62" cy="70" r="20" fill="#FF9EC0" ${st}/><circle cx="55" cy="63" r="5" fill="#fff" opacity=".6"/><g fill="#EE4F7B"><rect x="66" y="62" width="5" height="2.4" rx="1" transform="rotate(30 68 63)"/><rect x="58" y="76" width="5" height="2.4" rx="1"/><rect x="70" y="74" width="5" height="2.4" rx="1" transform="rotate(-40 72 75)"/></g><path d="M84 40l6-6M88 52h8M76 34l2-8" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`,
  balao: `<path d="M56 52q-2 18 -10 26t-6 14" stroke="${INK}" stroke-width="2" fill="none"/><ellipse cx="56" cy="30" rx="20" ry="24" fill="#E5484D" ${st}/><path d="M52 54l4 -2 4 2-4 3z" fill="#E5484D" ${st}/><ellipse cx="48" cy="22" rx="4.5" ry="8" fill="#fff" opacity=".5" transform="rotate(20 48 22)"/><path d="M16 82q6 -4 12 0M10 70q5 -3 10 0" stroke="#7CCBFF" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  trovao: `<path d="M22 54a16 16 0 0 1 6-30a22 22 0 0 1 40 -2a16 16 0 0 1 12 32z" fill="#8C97B3" ${st}/><path d="M52 50l-12 22h12l-8 20 22-28H54l8-14z" fill="#FFD43B" ${st}/><path d="M24 70l-4 8M78 66l-4 8M32 84l-3 6" stroke="#4FB3E8" stroke-width="3" stroke-linecap="round"/>`,
  bolo: `<rect x="18" y="52" width="64" height="34" rx="6" fill="#FFD7E6" ${st}/><path d="M18 62q8 8 16 0t16 0 16 0 16 0" fill="none" stroke="#EE4F7B" stroke-width="4"/><rect x="12" y="84" width="76" height="6" rx="3" fill="#B5DFE4" ${st}/><rect x="47" y="30" width="6" height="22" rx="2" fill="#4FB3E8" ${st}/><path d="M50 16q6 7 0 12q-6 -5 0 -12z" fill="#FFB020" ${st}/><g fill="#FFD43B"><circle cx="30" cy="74" r="3"/><circle cx="50" cy="76" r="3"/><circle cx="70" cy="74" r="3"/></g>`,
  torre: `<rect x="14" y="70" width="22" height="18" rx="3" fill="#4FB3E8" ${st}/><rect x="40" y="72" width="22" height="16" rx="3" fill="#3FA535" ${st} transform="rotate(14 51 80)"/><rect x="64" y="66" width="20" height="20" rx="3" fill="#F7A823" ${st} transform="rotate(-22 74 76)"/><rect x="30" y="46" width="20" height="18" rx="3" fill="#E5484D" ${st} transform="rotate(-30 40 55)"/><path d="M58 40l6 -6M66 50l8 -3M52 34l1 -8" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`,
  escuro: `<rect x="6" y="6" width="88" height="88" rx="14" fill="#25306A"/><path d="M62 22a20 20 0 1 0 14 30a16 16 0 0 1 -14 -30z" fill="#FFE27A" ${st}/><g fill="#fff"><circle cx="24" cy="26" r="2"/><circle cx="40" cy="16" r="1.6"/><circle cx="20" cy="56" r="1.6"/><circle cx="82" cy="20" r="1.8"/></g><g fill="#FFE27A"><circle cx="30" cy="76" r="3.2"/><circle cx="44" cy="76" r="3.2"/></g>`,
  caixa: `<rect x="22" y="56" width="56" height="34" rx="4" fill="#8752C8" ${st}/><path d="M22 56l-8-12 56 0 8 12" fill="#A576E0" ${st}/><path d="M50 56q-10 -10 0 -18t0 -16" fill="none" stroke="${INK}" stroke-width="3"/><circle cx="50" cy="18" r="12" fill="#FFD43B" ${st}/><circle cx="46" cy="16" r="1.8" fill="${INK}"/><circle cx="54" cy="16" r="1.8" fill="${INK}"/><path d="M45 21q5 4 10 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M26 30l-6-4M74 30l6-4M24 44l-7 0M76 44l7 0" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`,
  coracao: `<path d="M50 86C20 66 10 50 14 34c4-16 26-20 36-4c10-16 32-12 36 4c4 16-6 32-36 52z" fill="#EE4F7B" ${st}/><ellipse cx="32" cy="36" rx="6" ry="9" fill="#fff" opacity=".45" transform="rotate(-30 32 36)"/>`,
  chuva: `<path d="M20 50a15 15 0 0 1 6-28a21 21 0 0 1 38 -3a15 15 0 0 1 12 31z" fill="#B8C7DE" ${st}/><g fill="#4FB3E8" stroke="${INK}" stroke-width="1.6"><path d="M30 62q4 7 0 11q-4 -4 0 -11z"/><path d="M50 70q4 7 0 11q-4 -4 0 -11z"/><path d="M70 60q4 7 0 11q-4 -4 0 -11z"/></g>`,
  bola: `<circle cx="50" cy="54" r="32" fill="#fff" ${st}/><path d="M50 22a32 32 0 0 1 0 64" fill="#E5484D"/><path d="M50 22a32 32 0 0 0 0 64" fill="#4FB3E8"/><circle cx="50" cy="54" r="32" fill="none" ${st}/><path d="M18 54h64" stroke="#fff" stroke-width="8"/><path d="M18 54h64" stroke="${INK}" stroke-width="2"/><circle cx="38" cy="40" r="5" fill="#fff" opacity=".5"/>`,
  ursinho: `<circle cx="28" cy="26" r="11" fill="#C98A52" ${st}/><circle cx="72" cy="26" r="11" fill="#C98A52" ${st}/><circle cx="28" cy="26" r="5" fill="#F2C9A0"/><circle cx="72" cy="26" r="5" fill="#F2C9A0"/><ellipse cx="50" cy="76" rx="26" ry="20" fill="#C98A52" ${st}/><ellipse cx="50" cy="78" rx="14" ry="11" fill="#F2C9A0"/><circle cx="50" cy="42" r="24" fill="#C98A52" ${st}/><ellipse cx="50" cy="50" rx="10" ry="8" fill="#F2C9A0"/><ellipse cx="50" cy="46" rx="4" ry="3" fill="${INK}"/><circle cx="41" cy="38" r="3" fill="${INK}"/><circle cx="59" cy="38" r="3" fill="${INK}"/><path d="M46 53q4 3 8 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M44 66l6 4 6-4-6 -3z" fill="#EE4F7B" ${st}/>`,
  agua: `<path d="M28 20h44l-6 68H34z" fill="#E3F6FF" ${st}/><path d="M31 44h38l-4 42H35z" fill="#7CCBFF"/><path d="M28 20h44l-6 68H34z" fill="none" ${st}/><path d="M40 52q2 12 0 26" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`,
  livro: `<path d="M50 28q-18 -10 -38 -4v58q20 -6 38 4z" fill="#4FB3E8" ${st}/><path d="M50 28q18 -10 38 -4v58q-20 -6 -38 4z" fill="#F7A823" ${st}/><path d="M20 36q12 -3 22 2M20 46q12 -3 22 2M58 38q10 -5 22 -2M58 48q10 -5 22 -2" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
  lapis: `<path d="M22 80l8-24 44-44 16 16-44 44z" fill="#FFD43B" ${st}/><path d="M22 80l8-24 16 16z" fill="#F2C9A0" ${st}/><path d="M22 80l3-9 6 6z" fill="${INK}"/><path d="M66 20l16 16" stroke="${INK}" stroke-width="2.6"/><path d="M70 16l6-6 16 16-6 6z" fill="#EE4F7B" ${st}/><path d="M14 92q20 -6 40 -2t36 -4" stroke="#8752C8" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  musica: `<path d="M38 74V26l40-10v48" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M38 26l40-10v12l-40 10z" fill="${INK}"/><ellipse cx="30" cy="76" rx="11" ry="8" fill="#8752C8" ${st}/><ellipse cx="70" cy="66" rx="11" ry="8" fill="#EE4F7B" ${st}/>`,
  respirar: `<circle cx="50" cy="50" r="38" fill="#CFF3EC" ${st}/><path d="M22 42q14 -10 28 0t28 0M22 56q14 -10 28 0t28 0M30 70q10 -7 20 0t20 0" stroke="#2BB3A3" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  abraco: `<circle cx="34" cy="34" r="14" fill="#F3C39B" ${st}/><circle cx="66" cy="34" r="14" fill="#A9704A" ${st}/><path d="M14 92q0-34 20-38q20 4 20 38z" fill="#4FB3E8" ${st}/><path d="M46 92q0-34 20-38q20 4 20 38z" fill="#F7A823" ${st}/><path d="M24 66q22 14 50 -2M26 74q24 12 48 -2" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M50 18c-3-5-11-4-11 2 0 5 6 8 11 12 5-4 11-7 11-12 0-6-8-7-11-2z" fill="#EE4F7B" ${st}/><g fill="${INK}"><circle cx="30" cy="34" r="2"/><circle cx="38" cy="34" r="2"/><circle cx="62" cy="34" r="2"/><circle cx="70" cy="34" r="2"/></g>`,
  gritar: `<circle cx="40" cy="50" r="30" fill="#FFC9C4" ${st}/><g stroke="${INK}" stroke-width="3.2" stroke-linecap="round"><path d="M22 34l10 5M58 34l-10 5"/></g><circle cx="30" cy="44" r="3.4" fill="${INK}"/><circle cx="50" cy="44" r="3.4" fill="${INK}"/><ellipse cx="40" cy="62" rx="10" ry="9" fill="#C2185B" ${st}/><path d="M76 34l12-8M80 50h14M76 66l12 8" stroke="#E5484D" stroke-width="5" stroke-linecap="round"/>`,
  chutar: `<path d="M30 20h18v40l26 6q10 3 10 14v6H30z" fill="#E5484D" ${st}/><path d="M30 80h54" stroke="${INK}" stroke-width="2.6"/><path d="M30 86h54v6H30z" fill="#fff" ${st}/><path d="M8 40h14M4 54h16M8 68h14" stroke="#8C97B3" stroke-width="4" stroke-linecap="round"/>`,
  jogar: `<rect x="50" y="22" width="30" height="30" rx="4" fill="#F7A823" ${st} transform="rotate(20 65 37)"/><path d="M12 66q20 -20 34 -26M14 80q24 -16 36 -22M22 92q22 -10 30 -16" stroke="#8C97B3" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M70 64l8 10M82 58l12 4M60 70l0 12" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`,
  empurrar: `<path d="M20 30h26a6 6 0 0 1 0 12H34v4h16a6 6 0 0 1 0 12H34v4h12a6 6 0 0 1 0 12H20z" fill="#F3C39B" ${st}/><path d="M20 26v52" stroke="${INK}" stroke-width="2.6"/><path d="M62 30l16 0M66 50h22M62 70h16" stroke="#E5484D" stroke-width="5" stroke-linecap="round"/>`,
  dividir: `<path d="M26 34q-14 0-14 18t20 28q4-24 -6-46z" fill="#E5484D" ${st}/><path d="M74 34q14 0 14 18t-20 28q-4-24 6-46z" fill="#E5484D" ${st}/><path d="M20 30q6-8 12 0M68 30q6-8 12 0" stroke="#3FA535" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="#FFE27A"><circle cx="22" cy="50" r="1.8"/><circle cx="28" cy="60" r="1.8"/><circle cx="78" cy="50" r="1.8"/><circle cx="72" cy="60" r="1.8"/></g><path d="M44 52h12M50 46v12" stroke="#3FA535" stroke-width="5" stroke-linecap="round"/>`,
  esperar: `<path d="M28 12h44M28 88h44" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M32 14q0 22 18 36q-18 14 -18 36h36q0 -22 -18 -36q18 -14 18 -36z" fill="#E3F6FF" ${st}/><path d="M38 24h24q-2 12 -12 20q-10 -8 -12 -20zM36 84q2 -14 14 -18q12 4 14 18z" fill="#F7A823"/>`,
  conversar: `<path d="M10 18h46a8 8 0 0 1 8 8v20a8 8 0 0 1 -8 8H30l-12 12v-12h-8a8 8 0 0 1 -8 -8V26a8 8 0 0 1 8 -8z" fill="#FFE27A" ${st}/><path d="M44 46h40a8 8 0 0 1 8 8v18a8 8 0 0 1 -8 8h-4v12l-12 -12H44a8 8 0 0 1 -8 -8V54a8 8 0 0 1 8 -8z" fill="#7CCBFF" ${st}/><g fill="${INK}"><circle cx="22" cy="36" r="3"/><circle cx="33" cy="36" r="3"/><circle cx="44" cy="36" r="3"/><circle cx="54" cy="63" r="3"/><circle cx="64" cy="63" r="3"/><circle cx="74" cy="63" r="3"/></g>`,
  desculpa: `<path d="M50 86C20 66 10 50 14 34c4-16 26-20 36-4c10-16 32-12 36 4c4 16-6 32-36 52z" fill="#F28AB2" ${st}/><rect x="28" y="40" width="44" height="16" rx="8" fill="#FFE2B8" ${st} transform="rotate(-25 50 48)"/><g fill="#E0B07A" transform="rotate(-25 50 48)"><circle cx="46" cy="46" r="1.6"/><circle cx="54" cy="46" r="1.6"/><circle cx="46" cy="51" r="1.6"/><circle cx="54" cy="51" r="1.6"/></g>`,
  adulto: `<circle cx="50" cy="26" r="14" fill="#D9A070" ${st}/><path d="M36 22q2 -14 14 -14t14 14q-6 -6 -14 -6t-14 6z" fill="#4A2E1A" ${st}/><path d="M24 92q0 -40 26 -46q26 6 26 46z" fill="#2BB3A3" ${st}/><circle cx="45" cy="26" r="2" fill="${INK}"/><circle cx="55" cy="26" r="2" fill="${INK}"/><path d="M45 32q5 4 10 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M76 40l4 -10M82 50l10 -4" stroke="#F7A823" stroke-width="4" stroke-linecap="round"/>`,
  balanco: `<path d="M14 92L28 12M86 92L72 12M24 14h52" stroke="#B9782F" stroke-width="6" stroke-linecap="round"/><path d="M40 16v50M60 16v50" stroke="${INK}" stroke-width="2.4"/><rect x="34" y="64" width="32" height="8" rx="3" fill="#E5484D" ${st}/>`,
  fila: `<g>${[0, 1, 2].map(i => `<circle cx="${22 + i * 28}" cy="40" r="10" fill="${['#F3C39B', '#A9704A', '#D9A070'][i]}" ${st}/><path d="M${10 + i * 28} 86q0 -30 12 -34q12 4 12 34z" fill="${['#EE4F7B', '#4FB3E8', '#3FA535'][i]}" ${st}/>`).join('')}</g><path d="M6 92h88" stroke="${INK}" stroke-width="2.6"/>`,
  machucado: `<path d="M20 88q4 -40 30 -40t30 40z" fill="#F3C39B" ${st}/><rect x="34" y="60" width="32" height="13" rx="6.5" fill="#FFE2B8" ${st} transform="rotate(-15 50 66)"/><path d="M30 26q10 -6 20 0t20 0" stroke="#E5484D" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M50 12v8M38 16l3 6M62 16l-3 6" stroke="#F7A823" stroke-width="3.4" stroke-linecap="round"/>`,
  medalha: `<path d="M34 8l16 30 16-30z" fill="#4FB3E8" ${st}/><circle cx="50" cy="62" r="26" fill="#FFD43B" ${st}/><circle cx="50" cy="62" r="18" fill="#FFE27A" stroke="#E0A800" stroke-width="2"/><path d="M50 50l4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1z" fill="#F7A823" ${st}/>`,
  aranha: `<g stroke="${INK}" stroke-width="3.2" stroke-linecap="round" fill="none"><path d="M40 50l-18-14-8 6M40 56l-22-2-8 8M42 62l-16 12-4 10M60 50l18-14 8 6M60 56l22-2 8 8M58 62l16 12 4 10"/></g><path d="M50 6v30" stroke="${INK}" stroke-width="1.6"/><ellipse cx="50" cy="56" rx="16" ry="14" fill="#5B4A8A" ${st}/><circle cx="50" cy="40" r="10" fill="#6E5CA3" ${st}/><circle cx="46" cy="38" r="3.4" fill="#fff"/><circle cx="54" cy="38" r="3.4" fill="#fff"/><circle cx="46" cy="38.6" r="1.6" fill="${INK}"/><circle cx="54" cy="38.6" r="1.6" fill="${INK}"/>`,
  festa: `<path d="M6 16q44 22 88 0" stroke="${INK}" stroke-width="2" fill="none"/>${[0, 1, 2, 3, 4].map(i => { const x = 12 + i * 19, y = 18 + Math.sin((i + .5) / 5 * Math.PI) * 9; return `<path d="M${x - 7} ${y}h14l-7 14z" fill="${['#EE4F7B', '#F7A823', '#3FA535', '#4FB3E8', '#8752C8'][i]}" ${st}/>`; }).join('')}<ellipse cx="34" cy="62" rx="12" ry="15" fill="#F7A823" ${st}/><ellipse cx="64" cy="58" rx="12" ry="15" fill="#2BB3A3" ${st}/><path d="M34 77q2 8 -2 16M64 73q-2 10 2 20" stroke="${INK}" stroke-width="1.6" fill="none"/><g fill="#EE4F7B"><circle cx="18" cy="86" r="2.4"/><circle cx="84" cy="84" r="2.4"/><rect x="48" y="84" width="4" height="4"/></g>`,
  morango: `<path d="M50 30q26 0 24 22t-24 38q-22-16-24-38t24-22z" fill="#E5484D" ${st}/><path d="M36 30q6-14 14-2q8-12 14 2q-6 6-14 2q-8 4-14-2z" fill="#3FA535" ${st}/><g fill="#FFE27A"><circle cx="40" cy="48" r="2.2"/><circle cx="58" cy="46" r="2.2"/><circle cx="50" cy="60" r="2.2"/><circle cx="40" cy="68" r="2.2"/><circle cx="60" cy="66" r="2.2"/></g>`,
  luz: `<path d="M50 10a26 26 0 0 0 -14 48v10h28v-10a26 26 0 0 0 -14 -48z" fill="#FFE27A" ${st}/><rect x="36" y="70" width="28" height="14" rx="4" fill="#B8C2CF" ${st}/><path d="M42 90h16" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M10 36h-6M96 36h-6M20 12l-4-4M80 12l4-4" stroke="#F7A823" stroke-width="4" stroke-linecap="round"/>`,
  sozinho: `<rect x="6" y="6" width="88" height="88" rx="14" fill="#DCE3EE"/><circle cx="50" cy="44" r="12" fill="#F3C39B" ${st}/><path d="M34 86q0 -26 16 -30q16 4 16 30z" fill="#8C97B3" ${st}/><path d="M45 48q5 -3 10 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/><g fill="${INK}"><circle cx="45" cy="42" r="1.8"/><circle cx="55" cy="42" r="1.8"/></g>`,
  puxar: `<circle cx="50" cy="50" r="18" fill="#F7A823" ${st}/><path d="M8 50h16M76 50h16" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M14 36l-8 14 8 14M86 36l8 14-8 14" stroke="#E5484D" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  castelo: `<path d="M18 88V46h14v-10h8v10h20v-10h8v10h14v42z" fill="#FFE2B8" ${st}/><path d="M42 88V66a8 8 0 0 1 16 0v22z" fill="#B9782F" ${st}/><path d="M10 92h80" stroke="#E0B07A" stroke-width="8" stroke-linecap="round"/><path d="M50 36V16l12 5-12 5" fill="#EE4F7B" ${st}/>`,
  rir: `<circle cx="38" cy="52" r="28" fill="#FFE08A" ${st}/><g fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"><path d="M24 46q5 -6 10 0"/><path d="M42 46q5 -6 10 0"/></g><path d="M26 58q12 16 24 0z" fill="#C2185B" ${st}/><path d="M72 22l6 0M66 34h20" stroke="none"/><text x="70" y="36" font-family="Nunito,Arial,sans-serif" font-weight="900" font-size="15" fill="#E5484D">HA</text><text x="66" y="56" font-family="Nunito,Arial,sans-serif" font-weight="900" font-size="15" fill="#E5484D">HA</text><path d="M62 70l14 14M76 84l-4 -10M76 84l-10 -4" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
  joia: `<circle cx="50" cy="50" r="42" fill="#D4F3E0" ${st}/><path d="M30 46h10l12-22q8 0 6 12l-2 8h14a6 6 0 0 1 5 7l-5 20a8 8 0 0 1-8 6H40l-10-4z" fill="#F3C39B" ${st}/><rect x="22" y="44" width="12" height="32" rx="3" fill="#3FA535" ${st}/>`,
  naojoia: `<circle cx="50" cy="50" r="42" fill="#FFE6E0" ${st}/><g transform="rotate(180 50 52)"><path d="M30 46h10l12-22q8 0 6 12l-2 8h14a6 6 0 0 1 5 7l-5 20a8 8 0 0 1-8 6H40l-10-4z" fill="#F3C39B" ${st}/><rect x="22" y="44" width="12" height="32" rx="3" fill="#E5484D" ${st}/></g>`,
  vela: `<rect x="38" y="44" width="24" height="46" rx="4" fill="#FFE2B8" ${st}/><path d="M44 54h12M44 64h12" stroke="#F28AB2" stroke-width="3"/><path d="M50 44v-6" stroke="${INK}" stroke-width="2.4"/><path class="chama" d="M50 8q12 14 0 28q-12 -14 0 -28z" fill="#FFB020" ${st}/><path class="chama" d="M50 18q5 7 0 14q-5 -7 0 -14z" fill="#FFE27A"/>`,
  leao: `<circle cx="50" cy="52" r="34" fill="#F7A823" ${st}/><circle cx="50" cy="54" r="22" fill="#FFD25A" ${st}/><circle cx="42" cy="50" r="3" fill="${INK}"/><circle cx="58" cy="50" r="3" fill="${INK}"/><ellipse cx="50" cy="60" rx="5" ry="3.6" fill="${INK}"/><path d="M42 66q8 6 16 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
};
const OBJNOME = {
  presente: 'um presente', sorvete: 'um sorvete no chão', balao: 'um balão voando', trovao: 'um trovão', bolo: 'um bolo de aniversário',
  torre: 'uma torre que caiu', escuro: 'o quarto escuro', caixa: 'uma caixa surpresa', coracao: 'um coração', chuva: 'chuva', bola: 'uma bola',
  ursinho: 'o ursinho', agua: 'um copo de água', livro: 'um livro', lapis: 'desenhar', musica: 'música', respirar: 'respirar fundo', abraco: 'um abraço',
  gritar: 'gritar', chutar: 'chutar', jogar: 'jogar coisas', empurrar: 'empurrar', dividir: 'dividir', esperar: 'esperar a vez', conversar: 'conversar',
  desculpa: 'pedir desculpas', adulto: 'chamar um adulto', balanco: 'o balanço', fila: 'a fila', machucado: 'um machucado', medalha: 'uma medalha',
  aranha: 'uma aranha', festa: 'uma festa', morango: 'um morango', luz: 'acender a luz', sozinho: 'ficar sozinho', puxar: 'puxar o brinquedo', castelo: 'um castelo de areia', rir: 'dar risada dele', joia: 'legal', naojoia: 'não é legal', vela: 'uma vela', leao: 'um leão de pelúcia',
};
function obj(k, lbl) { return SV(OBJ[k] || '', lbl === undefined ? OBJNOME[k] : lbl); }

/* decoração do jardim */
function florzinha(x, y, c, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0v16" stroke="#3D8B2E" stroke-width="3"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${(Math.cos(a * Math.PI / 180) * 6).toFixed(1)}" cy="${(Math.sin(a * Math.PI / 180) * 6 - 2).toFixed(1)}" r="5" fill="${c}"/>`).join('')}<circle cy="-2" r="4" fill="#F7A823"/></g>`;
}
function borboleta(x, y, c = '#F28AB2', s = 1, cls = 'borb') {
  return `<g class="${cls}" transform="translate(${x} ${y}) scale(${s})"><g class="asas"><path d="M0 0C-14 -18 -26 -6 -16 4C-24 14 -10 18 0 4z" fill="${c}" stroke="${INK}" stroke-width="1.6"/><path d="M0 0C14 -18 26 -6 16 4C24 14 10 18 0 4z" fill="${c}" stroke="${INK}" stroke-width="1.6"/></g><path d="M0 -6v14" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>`;
}
function arvore(x, y, r) {
  return `<g transform="translate(${x} ${y})"><ellipse cy="${r}" rx="${r * .9}" ry="4" fill="#2E7A2A" opacity=".25"/><rect x="-4" y="0" width="8" height="${r}" rx="3" fill="#8A5A32"/><circle cy="-4" r="${r}" fill="#3FA535"/><circle cx="${-r * .3}" cy="${-r * .4}" r="${r * .6}" fill="#5CC24F"/><circle cx="${r * .35}" cy="${-r * .05}" r="${r * .22}" fill="#EE4F7B"/><circle cx="${-r * .2}" cy="${r * .25}" r="${r * .18}" fill="#EE4F7B"/><circle cx="${-r * .45}" cy="${-r * .6}" r="${r * .18}" fill="#fff" opacity=".35"/></g>`;
}

/* ---------- Bento, o ursinho acolhedor (guia do Jardim das Emoções) ---------- */
const BENTO_SVG = `<svg class="bento" viewBox="0 0 120 150" role="img" aria-label="Bento, o ursinho">
<ellipse cx="60" cy="146" rx="34" ry="4" fill="#000" opacity=".12"/>
<ellipse cx="40" cy="134" rx="14" ry="9" fill="#A86A3C" stroke="${INK}" stroke-width="2.6"/><ellipse cx="80" cy="134" rx="14" ry="9" fill="#A86A3C" stroke="${INK}" stroke-width="2.6"/>
<path d="M30 132q-6-44 30-50q36 6 30 50z" fill="#C98A52" stroke="${INK}" stroke-width="2.6"/><ellipse cx="60" cy="112" rx="18" ry="16" fill="#F2C9A0"/>
<g class="b-braco"><path d="M32 98q-16 6-14 22q8 4 16-6" fill="#C98A52" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/></g>
<path d="M88 98q16 6 10 22q-10 2-14-8" fill="#C98A52" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M46 112c-4-6-14-5-14 2 0 6 8 9 14 14 6-5 14-8 14-14 0-7-10-8-14-2z" fill="#EE4F7B" stroke="${INK}" stroke-width="2.2" transform="translate(14 -4)"/>
<circle cx="30" cy="30" r="13" fill="#C98A52" stroke="${INK}" stroke-width="2.6"/><circle cx="90" cy="30" r="13" fill="#C98A52" stroke="${INK}" stroke-width="2.6"/><circle cx="30" cy="30" r="6" fill="#F2C9A0"/><circle cx="90" cy="30" r="6" fill="#F2C9A0"/>
<circle cx="60" cy="52" r="32" fill="#C98A52" stroke="${INK}" stroke-width="2.6"/><ellipse cx="60" cy="63" rx="14" ry="11" fill="#F2C9A0"/>
<ellipse cx="60" cy="58" rx="5.5" ry="4" fill="${INK}"/><path d="M54 67q6 5 12 0" stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<g class="b-olho"><ellipse cx="48" cy="46" rx="3.6" ry="4.4" fill="${INK}"/><ellipse cx="72" cy="46" rx="3.6" ry="4.4" fill="${INK}"/><circle cx="49.2" cy="44.6" r="1.3" fill="#fff"/><circle cx="73.2" cy="44.6" r="1.3" fill="#fff"/></g>
<ellipse cx="40" cy="58" rx="5" ry="3" fill="#FF6F91" opacity=".45"/><ellipse cx="80" cy="58" rx="5" ry="3" fill="#FF6F91" opacity=".45"/>
<path d="M34 80q26 12 52 0l2 8q-28 12-56 0z" fill="#3FA535" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M76 86l6 20 8-4-4-18" fill="#3FA535" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
</svg>`;

/* Bento ilustrado (img/bento.webp), com o desenho SVG como reserva */
const BENTO = `<img class="bento bento-img" src="img/bento.webp" alt="Bento, o ursinho" draggable="false" decoding="async" onerror="this.outerHTML=BENTO_SVG">`;

/* ---------- lugares do jardim (desenhos provisórios das 10 atrações) ---------- */
const sl = `stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
const LUGAR = {
  arco: `<path d="M18 92V50a32 32 0 0 1 64 0v42" fill="none" stroke="#3FA535" stroke-width="10"/><path d="M18 92V50a32 32 0 0 1 64 0v42" fill="none" stroke="${INK}" stroke-width="2.4"/>${[[18, 70], [20, 46], [32, 26], [50, 18], [68, 26], [80, 46], [82, 70]].map(([x, y], k) => `<circle cx="${x}" cy="${y}" r="7" fill="${['#EE4F7B', '#F7A823', '#F28AB2', '#FFD43B', '#A576E0', '#4FB3E8', '#EE4F7B'][k]}" stroke="${INK}" stroke-width="1.8"/><circle cx="${x}" cy="${y}" r="2.4" fill="#FFE27A"/>`).join('')}<path d="M8 94h84" stroke="#7FC85A" stroke-width="6" stroke-linecap="round"/>`,
  lago: `<ellipse cx="50" cy="62" rx="42" ry="22" fill="#7CCBFF" ${sl}/><ellipse cx="50" cy="62" rx="30" ry="13" fill="none" stroke="#fff" stroke-width="2.4" opacity=".7" class="onda"/><ellipse cx="38" cy="56" rx="10" ry="3" fill="#fff" opacity=".7"/><circle cx="70" cy="60" r="8" fill="#5CC24F" ${sl}/><path d="M70 52v8" stroke="${INK}" stroke-width="2"/><path d="M26 40q2-14 0-26M32 42q4-12 6-22" stroke="#3FA535" stroke-width="4" stroke-linecap="round"/><ellipse cx="26" cy="14" rx="3" ry="7" fill="#8A5A32"/>`,
  casinha: `<path d="M50 54v40" stroke="#8A5A32" stroke-width="7"/><path d="M28 40h44v30H28z" fill="#F7A823" ${sl}/><path d="M22 42L50 16l28 26" fill="#E5484D" ${sl}/><circle cx="50" cy="52" r="8" fill="#5A3A20" ${sl}/><path d="M44 66h12" stroke="${INK}" stroke-width="3"/><g transform="translate(66 22)"><ellipse rx="9" ry="7" fill="#4FB3E8" ${sl}/><circle cx="4" cy="-2" r="1.6" fill="${INK}"/><path d="M9 0l5 1-5 2z" fill="#F7A823"/></g>`,
  ponte: `<path d="M4 76q46-40 92 0" fill="none" stroke="#B9782F" stroke-width="12"/><path d="M4 76q46-40 92 0" fill="none" stroke="${INK}" stroke-width="2.4"/>${[16, 30, 44, 58, 72, 86].map(x => `<path d="M${x} ${76 - Math.sin((x - 4) / 92 * Math.PI) * 20}v-16" stroke="#8A5A32" stroke-width="4" stroke-linecap="round"/>`).join('')}<path d="M10 56q40-30 80 0" fill="none" stroke="#8A5A32" stroke-width="4"/><path d="M0 90q25 6 50 0t50 0" stroke="#7CCBFF" stroke-width="6" fill="none"/>`,
  borboletas: `${'<g></g>'}<path d="M50 50C30 20 12 36 24 54C12 70 34 76 50 56z" fill="#F28AB2" ${sl}/><path d="M50 50C70 20 88 36 76 54C88 70 66 76 50 56z" fill="#A576E0" ${sl}/><path d="M50 36v34" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M50 36q-6-10-12-12M50 36q6-10 12-12" stroke="${INK}" stroke-width="2" fill="none"/><path d="M80 82q4-6 0-12v18M86 86V70l6 2" stroke="${INK}" stroke-width="2.6" fill="none"/><circle cx="78" cy="84" r="4" fill="${INK}"/>`,
  banco: `<path d="M14 54h72v10H14z" fill="#B9782F" ${sl}/><path d="M16 36h68v12H16z" fill="#C98A52" ${sl}/><path d="M22 64v22M78 64v22M22 48v6M78 48v6" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><circle cx="64" cy="30" r="9" fill="#C98A52" ${sl}/><circle cx="58" cy="22" r="4" fill="#C98A52" ${sl}/><circle cx="70" cy="22" r="4" fill="#C98A52" ${sl}/><circle cx="61" cy="29" r="1.4" fill="${INK}"/><circle cx="67" cy="29" r="1.4" fill="${INK}"/>`,
  torre: `<rect x="34" y="70" width="32" height="20" rx="3" fill="#4FB3E8" ${sl}/><rect x="38" y="52" width="26" height="18" rx="3" fill="#3FA535" ${sl}/><rect x="36" y="34" width="28" height="18" rx="3" fill="#F7A823" ${sl}/><rect x="42" y="16" width="18" height="18" rx="3" fill="#E5484D" ${sl} transform="rotate(10 51 25)"/><path d="M70 22l8-4M72 32h8" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`,
  arbustos: `<circle cx="28" cy="64" r="20" fill="#5CC24F" ${sl}/><circle cx="56" cy="56" r="24" fill="#3FA535" ${sl}/><circle cx="78" cy="68" r="16" fill="#7FD36A" ${sl}/>${[[20, 58, '#EE4F7B'], [34, 70, '#FFD43B'], [52, 46, '#F28AB2'], [64, 62, '#fff'], [80, 64, '#A576E0']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${c}" stroke="${INK}" stroke-width="1.4"/>`).join('')}<path d="M44 26c-3-5-11-4-11 2 0 5 6 8 11 12 5-4 11-7 11-12 0-6-8-7-11-2z" fill="#EE4F7B" ${sl}/>`,
  pedras: `${[[20, 76, 14], [44, 66, 12], [66, 74, 13], [84, 60, 10], [32, 50, 9], [58, 44, 10]].map(([x, y, r], k) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .7}" fill="${['#C9D2DE', '#B8C2CF', '#D8DEE6'][k % 3]}" ${sl}/>`).join('')}<path d="M70 22h18l-4 8 4 8H70" fill="#3FA535" ${sl}/><path d="M70 18v40" stroke="${INK}" stroke-width="3"/>`,
  arvore: `<path d="M44 94q4-24 0-40h12q-4 16 0 40z" fill="#8A5A32" ${sl}/><path d="M50 62C16 44 6 24 14 12c8-12 28-10 36 6c8-16 28-18 36-6c8 12-2 32-36 50z" fill="#EE4F7B" ${sl}/><path d="M50 52C28 40 20 28 26 20" fill="none" stroke="#fff" stroke-width="3" opacity=".4" stroke-linecap="round"/>${[[30, 24], [64, 22], [48, 40], [74, 34]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#FFE27A"/>`).join('')}`,
};
/* Arte final: ilustrações em img/<lugar>.webp. O desenho SVG acima fica como reserva se a imagem não carregar. */
const ARTE_LUGAR = { arco: 1, lago: 1, casinha: 1, ponte: 1, borboletas: 1, banco: 1, torre: 1, arbustos: 1, pedras: 1, arvore: 1 };
function lugarSVG(k) { return `<svg class="lugar" viewBox="0 0 100 100" aria-hidden="true">${LUGAR[k] || ''}</svg>`; }
function lugar(k) {
  if (!ARTE_LUGAR[k]) return lugarSVG(k);
  return `<img class="lugar ilus" src="img/${k}.webp" alt="" draggable="false" decoding="async" onerror="this.outerHTML=lugarSVG('${k}')">`;
}
