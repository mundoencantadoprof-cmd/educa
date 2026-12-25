/* Protótipo: os mundos em slides, apresentados pela fadinha Lumi.
   Mesmas preferências do mapa e das Letras: bcl:som, bcl:vol, bcl:acc.calmo. */
(function(){
const MUNDOS=[
 {id:'letras',placa:'Castelo das Letras',nome:'Brincando com as Letras',img:'img/castelo-letras-completo.webp',cor:'#EE4F7B',href:'../letras/index.html',pose:'apontando',
  fala:'Este é o Castelo das Letras! A corujinha Lola adora ler. Aqui a gente brinca com o nosso nome e descobre as letras.',
  telas:['Escolha da trilha','Trilha do Meu Nome']},
 {id:'numeros',placa:'Parque dos Números',nome:'O Reino dos Números',img:'img/parque-numeros-completo.webp',cor:'#2490D6',href:null,pose:'explicando',
  fala:'O Parque dos Números está quase pronto! O coelhinho Nino conta as cabines da roda-gigante, os vagões do trenzinho e os peixinhos da pescaria.',
  telas:['O coelhinho Nino','As atrações do parque']},
 {id:'tradicoes',placa:'Vila das Tradições',nome:'Baú das Tradições',img:'img/vila-tradicoes-completo.webp',cor:'#8752C8',href:null,pose:'livro',
  fala:'Que baú cheio de surpresas! Tem pião, peteca, pipa e boneca de pano. O tatu-bola Tatá vai abrir o baú com a gente.',
  telas:['O caminho da vila','Lendas e brincadeiras']},
 {id:'natureza',placa:'Floresta dos Guardiões',nome:'Guardiões Mirins da Natureza',img:'img/floresta-guardioes-completo.webp',cor:'#3FA535',href:null,pose:'acenando',
  fala:'Na Floresta dos Guardiões a gente planta, rega e cuida dos bichos. A tartaruguinha Tuca já está esperando!',
  telas:['A Tuca diz oi','A trilha da Tuca']},
 {id:'emocoes',placa:'Jardim das Emoções',nome:'O Jardim das Emoções',img:'img/jardim-emocoes-completo.webp',cor:'#E0609A',href:null,pose:'incentivando',
  fala:'No Jardim das Emoções as flores sentem como a gente: alegria, tristeza, medo, raiva, surpresa e calma. O ursinho Bento vai contar tudo!',
  telas:['A entrada do jardim','O ursinho Bento']},
 {id:'bem-estar',placa:'Vila do Bem-Estar',nome:'Turminha do Bem-Estar',img:'img/vila-bem-estar-completo.webp',cor:'#E5484D',href:null,pose:'comemorando',
  fala:'Na Vila do Bem-Estar a casa é uma maçã! Com a Mimi a gente aprende a comer bem, beber água, escovar os dentes e descansar.',
  telas:['A turminha','As atrações da vila']}
];
const TEMPO=11000;
const $=s=>document.querySelector(s);
const ler=(k,d)=>{try{const v=localStorage.getItem('bcl:'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},gravar=(k,v)=>{try{localStorage.setItem('bcl:'+k,JSON.stringify(v))}catch(e){}};
const calmo=()=>!!(ler('acc',{})||{}).calmo||matchMedia('(prefers-reduced-motion: reduce)').matches;
const somLigado=()=>ler('som',true)!==false;
let volume=+ler('vol',0.7);
const embutido=window.top!==window;
if(embutido)document.documentElement.classList.add('embutido');

/* voz feminina em português, igual ao mapa */
let voz=null;const VOZ_FEM=/francisca|thalita|maria|luciana|leila|yara|vit[oó]ria|brenda|elza|fernanda|giovanna|manuela|let[ií]cia|raquel|camila|joana|google portugu[eê]s|female|feminin|mulher/i,VOZ_MASC=/daniel|ant[oô]nio|felipe|val[eé]rio|humberto|donato|f[aá]bio|julio|nicolau|male|masculin|homem/i;
function acharVoz(){const v=('speechSynthesis' in window)?speechSynthesis.getVoices():[];const br=v.filter(x=>/^pt[-_]BR/i.test(x.lang)),pt=v.filter(x=>/^pt/i.test(x.lang));const PREF=['francisca','thalita','google','luciana','maria'],nota=x=>{const n=x.name.toLowerCase(),i=PREF.findIndex(p=>n.includes(p));return (i<0?9:i)-(/natural|online|neural/.test(n)?.5:0);},fem=l=>l.filter(x=>VOZ_FEM.test(x.name)&&!/\bmale\b/i.test(x.name)).sort((a,b)=>nota(a)-nota(b))[0]||null,neutra=l=>l.find(x=>!VOZ_MASC.test(x.name))||null;voz=fem(br)||fem(pt)||neutra(br)||neutra(pt)||null;}
if('speechSynthesis' in window){acharVoz();speechSynthesis.onvoiceschanged=acharVoz;}
let tocou=false;
function falar(t){if(!tocou||!somLigado()||!('speechSynthesis' in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='pt-BR';if(voz)u.voice=voz;u.rate=.92;u.pitch=voz&&VOZ_FEM.test(voz.name)?1.15:1.35;u.volume=volume;
 const g=lumis[atual];if(g){u.onstart=()=>g.el&&g.el.classList.add('lm-falando');u.onend=()=>g.el&&g.el.classList.remove('lm-falando');}speechSynthesis.speak(u);}

/* monta os slides */
const trilho=$('#trilho'),indice=$('#indice'),lumis=[];
MUNDOS.forEach((m,i)=>{
 const s=document.createElement('section');s.className='slide';s.id='slide-'+m.id;s.setAttribute('role','tabpanel');s.setAttribute('aria-roledescription','slide');s.setAttribute('aria-label',`${i+1} de ${MUNDOS.length}: ${m.placa}`);s.style.setProperty('--cor',m.cor);
 const acao=m.href?`<a class="entrar" href="${m.href}">Entrar no castelo <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M12 5l7 7-7 7" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></a>`
  :`<span class="breve"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20h18M6 20V9l6-5 6 5v11" fill="#FFE39A" stroke="#C98A0A" stroke-width="2" stroke-linejoin="round"/><path d="M9 20v-6h6v6" fill="#fff" stroke="#C98A0A" stroke-width="2"/></svg>Em construção, logo abre!</span>`;
 s.innerHTML=`<div class="cena"><div class="brilho"></div><img class="mundo" src="${m.img}" alt="${m.placa}" ${i?'loading="lazy"':''}><div class="placa">${m.placa}</div></div>
 <div class="lado"><h2 class="titulo">${m.nome}</h2>
  <div class="fala"><div class="guia" aria-hidden="true"></div><p class="bal">${m.fala}</p></div>
  <div class="estado">${acao}</div>
  <p class="dentro">Veja como é por dentro</p>
  <div class="telas">${m.telas.map((t,k)=>`<button class="tela" type="button" data-src="img/telas/${m.id}-${k+1}.webp" data-legenda="${m.placa}: ${t}" aria-label="Ver maior: ${t}"><img src="img/telas/${m.id}-${k+1}.webp" alt="" loading="lazy"></button>`).join('')}</div>
 </div>`;
 trilho.appendChild(s);
 lumis.push(window.Lumi?Lumi.criar(s.querySelector('.guia'),{pose:m.pose,aoTocar:()=>{tocou=true;falar(m.fala);}}):null);
 const b=document.createElement('button');b.className='ind';b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-controls',s.id);b.style.setProperty('--c',m.cor);
 b.innerHTML=`<img src="${m.img}" alt=""><span>${m.placa}</span><b class="prog"><i></i></b>`;b.setAttribute('aria-label',m.placa);
 b.addEventListener('click',()=>{tocou=true;ir(i,true);});indice.appendChild(b);
});

/* navegação */
let atual=-1,timer=null,pausado=false;
const slides=[...trilho.children],inds=[...indice.children],palco=$('#palco');
function ir(n,doUsuario){n=(n+MUNDOS.length)%MUNDOS.length;const antes=atual;atual=n;
 slides.forEach((s,i)=>{s.classList.toggle('ativo',i===n);s.classList.toggle('atras',antes>=0&&i===antes&&((n>antes&&!(antes===0&&n===MUNDOS.length-1))||(antes===MUNDOS.length-1&&n===0)));s.setAttribute('aria-hidden',String(i!==n));s.inert=i!==n;});
 inds.forEach((b,i)=>{b.setAttribute('aria-current',String(i===n));b.setAttribute('aria-selected',String(i===n));b.tabIndex=i===n?0:-1;});
 const g=lumis[n];if(g&&!calmo())g.pose(MUNDOS[n].pose);
 falar(MUNDOS[n].fala);
 if(doUsuario&&!pausado)reiniciar();
 palco.classList.remove('correndo');void palco.offsetWidth;if(!pausado&&!calmo())palco.classList.add('correndo');
}
function reiniciar(){clearInterval(timer);timer=null;if(pausado||calmo())return;timer=setInterval(()=>{if(!document.hidden)ir(atual+1);},TEMPO);}
palco.style.setProperty('--tempo',TEMPO+'ms');
$('#ant').addEventListener('click',()=>{tocou=true;ir(atual-1,true);});
$('#prox').addEventListener('click',()=>{tocou=true;ir(atual+1,true);});
document.addEventListener('keydown',e=>{if(!$('#zoom').hidden){if(e.key==='Escape')fechar();return;}if(e.key==='ArrowRight'){tocou=true;ir(atual+1,true);}else if(e.key==='ArrowLeft'){tocou=true;ir(atual-1,true);}});
/* arrastar com o dedo */
let x0=null;trilho.addEventListener('pointerdown',e=>{x0=e.clientX;});trilho.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>50){tocou=true;ir(atual+(dx<0?1:-1),true);}});
/* para de passar enquanto o adulto lê ou mexe */
palco.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearInterval(timer);palco.classList.remove('correndo');}});
palco.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!pausado&&!calmo()){reiniciar();palco.classList.remove('correndo');void palco.offsetWidth;palco.classList.add('correndo');}});

/* telas de dentro, em tamanho grande */
const zoom=$('#zoom');let voltarFoco=null;
trilho.addEventListener('click',e=>{const t=e.target.closest('.tela');if(!t)return;voltarFoco=t;zoom.querySelector('img').src=t.dataset.src;zoom.querySelector('figcaption').textContent=t.dataset.legenda;zoom.hidden=false;clearInterval(timer);palco.classList.remove('correndo');zoom.querySelector('button').focus();});
function fechar(){zoom.hidden=true;if(voltarFoco)voltarFoco.focus();reiniciar();}
zoom.addEventListener('click',e=>{if(e.target===zoom||e.target.closest('button'))fechar();});

/* botões (no site ficam na faixa bege) */
const bSom=$('#bSom'),bCalmo=$('#bCalmo'),bPausa=$('#bPausa');
function atualizar(){bSom.setAttribute('aria-pressed',String(somLigado()));bCalmo.setAttribute('aria-pressed',String(!!(ler('acc',{})||{}).calmo));document.documentElement.classList.toggle('me-calmo',calmo());bPausa.setAttribute('aria-pressed',String(pausado));bPausa.setAttribute('aria-label',pausado?'Continuar passando os mundos':'Pausar a passagem dos mundos');bPausa.title=pausado?'Continuar':'Pausar';$('#vol').value=volume;}
bSom.addEventListener('click',()=>{gravar('som',!somLigado());if(!somLigado()&&'speechSynthesis' in window)speechSynthesis.cancel();else{tocou=true;falar('Som ligado!');}atualizar();});
bCalmo.addEventListener('click',()=>{const a=ler('acc',{})||{};a.calmo=!a.calmo;gravar('acc',a);atualizar();reiniciar();if(calmo())palco.classList.remove('correndo');});
bPausa.addEventListener('click',()=>{pausado=!pausado;atualizar();if(pausado){clearInterval(timer);palco.classList.remove('correndo');}else{reiniciar();palco.classList.add('correndo');}});
$('#bOuvir').addEventListener('click',()=>{tocou=true;falar(MUNDOS[atual].fala);});
$('#vol').addEventListener('input',e=>{volume=+e.target.value;gravar('vol',volume);});
$('#bTela').addEventListener('click',()=>{const f=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();if(f&&f.catch)f.catch(()=>{});});
if(embutido){const a=document.querySelector('.adultos');if(a){a.href='pagina-slides.html#orientacoes';a.target='_top';}
 document.querySelectorAll('a.entrar').forEach(a=>a.target='_top');}
document.addEventListener('pointerdown',()=>{tocou=true;},{once:true,capture:true});
atualizar();ir(0);reiniciar();
})();
