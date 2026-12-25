#!/usr/bin/env python3
"""Monta as páginas das trilhas de Guardiões Mirins da Natureza.

base.html  = motor das trilhas (o mesmo de Brincando com as Letras)
comum.js   = desenhos e brincadeiras que servem a todas as trilhas da natureza
tN-*.js    = conteúdo de cada trilha (brincadeiras, fichas, textos)

Uso:  python3 natureza/_fonte/montar.py      (gera natureza/<id>.html)
"""
import json, os, re, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
SAIDA = os.path.dirname(AQUI)




def troca(s, velho, novo, n=1):
    c = s.count(velho)
    if c != n:
        sys.exit(f'esperava {n} ocorrência(s), achei {c}: {velho[:70]!r}')
    return s.replace(velho, novo)


def corta(s, ini, fim, novo=''):
    i = s.index(ini)
    j = s.index(fim, i)
    return s[:i] + novo + s[j:]


def montar(arq):
    js = open(os.path.join(AQUI, arq), encoding='utf-8').read()
    m = re.search(r'/\*@meta(.*?)@\*/', js, re.S)
    meta = json.loads(m.group(1))
    comum = open(os.path.join(AQUI, 'comum.js'), encoding='utf-8').read()
    noto = open(os.path.join(AQUI, 'noto.json'), encoding='utf-8').read()
    comum = comum.replace('/*@@NOTO@@*/{}', noto)
    js = js + "\nconst BNCC=Object.fromEntries(Object.entries(BNCC_ALL).filter(([k])=>F.some(f=>f.b.includes(k))));\nif(/[?&]teste\\b/.test(location.search))window.__nat={cur:()=>cur,openGame:id=>openGame(id),GAMES,setNIV,leave:()=>leave()};\n"
    s = open(os.path.join(AQUI, 'base.html'), encoding='utf-8').read()

    # ---- tira o conteúdo das letras e põe o da trilha
    s = corta(s, 'const ETAPAS=', '\nfunction spline')
    s = corta(s, 'const FALAS=', '\nsfx.giggle')
    s = corta(s, 'const BNCC={', 'const TABS')
    s = corta(s, "if(tab==='uso'){", "  if(tab==='fichas'){", USO)
    s = corta(s, 'const GAMES=[', '\n\n/* ---------- trilha', '/* ===== natureza: comum ===== */\n' + comum + '\n/* ===== natureza: trilha ===== */\n' + js)

    # ---- mascote: fadinha Lumi
    i = s.index('const RAB=`'); j = s.index('`;', i)
    masc = open(os.path.join(AQUI, meta.get('mascote', 'lumi') + '.svg'), encoding='utf-8').read().strip()
    s = s[:i] + 'const RAB=`' + masc + s[j:]
    s = troca(s, 'function E(ch,cls){return IMG[ek(ch)]?', 'function E(ch,cls){return (IMG[ek(ch)]||XIMG[ek(ch)])?')
    s = troca(s, "[...'Letras'].forEach((ch,i)=>wm.append", "[...'Natureza'].forEach((ch,i)=>wm.append")
    s = troca(s, "t.append('Brincando com as ');[...'Letras']", "t.append('Guardiões Mirins da ');[...'Natureza']")

    # ---- cabeçalho e textos fixos
    s = troca(s, '<title>Bichos do Jardim</title>', f'<title>{meta["titulo"]} · Guardiões Mirins da Natureza</title>')
    s = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{meta["descricao"]}">', s, count=1)
    s = re.sub(r'<link rel="icon" href="[^"]*">', '<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 100\'%3E%3Crect width=\'100\' height=\'100\' rx=\'22\' fill=\'%233FA535\'/%3E%3Cpath d=\'M50 84V46M50 60Q26 58 22 30Q46 30 50 56M50 52Q54 24 80 22Q78 50 50 52\' fill=\'%23fff\' stroke=\'%23fff\' stroke-width=\'5\' stroke-linejoin=\'round\'/%3E%3C/svg%3E">', s, count=1)
    s = troca(s, '<span>Brincando com as <span id="wordmark"></span></span><small>Bichos do Jardim</small>',
              f'<span>Guardiões Mirins da <span id="wordmark"></span></span><small>{meta["titulo"]}</small>')
    s = troca(s, 'aria-label="Brincando com as Letras"', 'aria-label="Guardiões Mirins da Natureza"')
    s = troca(s, '<p class="sub">Siga a trilha, do portão até a árvore do jardim!</p>', f'<p class="sub">{meta["sub"]}</p>')
    s = troca(s, 'aria-label="Nina"', 'aria-label="@@NOME@@"', 2)
    s = troca(s, 'aria-label="Pedir ajuda à Nina"', 'aria-label="Pedir ajuda à @@NOME@@"')
    s = troca(s, '<p>Oi! Eu sou a Nina, a joaninha.</p>', '<p>Oi! Eu sou @@QUEM@@.</p>')
    s = troca(s, '<script src="premium-site.js"></script>', '')
    s = troca(s, '</head>', '<link rel="stylesheet" href="/comum/mundo.css">\n<script src="/comum/mundo.js"></script>\n</head>')

    # ---- falas da trilha
    s = troca(s, "speak(`Parabéns, ${nm()}! Você chegou à árvore e completou a trilha do jardim!`)", "speak(`Parabéns, ${nm()}! `+TR.fimFala)")
    s = troca(s, "'Você chegou à árvore do jardim!'", "TR.fimCurto")
    s = troca(s, "speak(`Olá${S.nome?', '+nm():''}! Eu sou a Nina, a joaninha. Vamos conhecer os bichos do jardim? Toque na brincadeira que está piscando!`)",
              "speak(`Olá${S.nome?', '+nm():''}! Eu sou @@QUEM@@. `+TR.convite+' Toque na brincadeira que está piscando!')")
    s = troca(s, "speak('Oi! Eu sou a Nina, a joaninha. Como você se chama? Toque nas letras para montar o seu nome!')",
              "speak('Oi! Eu sou @@QUEM@@. Como você se chama? Toque nas letras para montar o seu nome!')")
    s = troca(s, "speak(`Olá, ${nm()}! Eu sou a Nina. Vamos conhecer os bichos do jardim?`)", "speak(`Olá, ${nm()}! Eu sou a @@NOME@@. `+TR.convite)")
    s = troca(s, "speak(`Olá${S.nome?', '+nm():''}! Eu sou a Nina. Esta é a formiga. Formiga começa com a letra F.`)",
              "speak(`Olá${S.nome?', '+nm():''}! Eu sou a @@NOME@@. Vamos cuidar da natureza juntos?`)")
    s = troca(s, "const EL=[E(nextK<0?'🏆':'🌳'),nextK<0?'Chegou!':'Árvore']", "const EL=[E(nextK<0?'🏆':TR.fim[0]),nextK<0?'Chegou!':TR.fim[1]]")
    s = troca(s, "$('#hpB').append(E('🌳'))", "$('#hpB').append(E(TR.fim[0]))")
    s = re.sub(r"\$\('#hDeco'\)\.append\(E\('☀️','hd sun'\),E\('☁️','hd c1'\),E\('☁️','hd c2'\),E\('🌳','hd t1'\),E\('🌷','hd f1'\),E\('🌼','hd f2'\)\);",
               "$('#hDeco').append(E('☀️','hd sun'),E('☁️','hd c1'),E('☁️','hd c2'),E(TR.deco[0],'hd t1'),E(TR.deco[1],'hd f1'),E(TR.deco[2],'hd f2'));", s, count=1)
    s = troca(s, "'progB'", "'progN_" + meta['id'] + "'", 3)
    s = troca(s, "'As 16 atividades, na ordem da progressão.", "'As '+F.length+' atividades, na ordem da progressão.")
    s = troca(s, "el('p',{},'Atividade “Bichos do Jardim”, de Brincando com as Letras, Coleção Mundo Encantado.')",
              "el('p',{},'Atividade “'+TR.titulo+'”, de Guardiões Mirins da Natureza, Coleção Mundo Encantado.')")
    s = troca(s, "'A mascote Nina, o bichinho inventado e os cenários do jardim foram desenhados para esta página.'",
              "'A tartaruguinha Tuca, a fadinha Lumi, as crianças, as lixeiras, os cenários e os demais desenhos foram feitos para esta coleção.'")
    s = troca(s, "A mascote Nina, os cenários do jardim e os demais desenhos foram feitos para esta página.", "A tartaruguinha Tuca, a fadinha Lumi, os cenários e os demais desenhos foram feitos para esta coleção.")
    i = s.index("el('ul',{class:'refs'},["); j = s.index("].map(t=>el('li',{},t)))", i)
    s = s[:i] + "el('ul',{class:'refs'},[...REFS" + s[j:]

    s = s.replace('@@QUEM@@', meta['quem']).replace('@@NOME@@', meta['nome'])
    open(os.path.join(SAIDA, meta.get('arquivo', meta['id']) + '.html'), 'w', encoding='utf-8').write(s)
    print('ok', meta['id'] + '.html', len(s) // 1024, 'KB')


USO = r"""if(tab==='uso'){
    const tg=el('input',{type:'checkbox',id:'livreChk',checked:S.livre||null});tg.onchange=()=>{S.livre=tg.checked;store.set('livre',S.livre)};
    const de=S.nome?' de '+nm():'';
    const rs=el('button',{class:'btn sm soft',type:'button'},'Recomeçar a trilha'+de);let arm=false;
    rs.onclick=()=>{if(!arm){arm=true;rs.textContent='Confirmar: apagar estrelas e figurinhas'+de+'?';return}S.stars={};S.total=0;S.bug=null;saveProg();walkK=null;rs.textContent='Trilha recomeçada';rs.disabled=true};
    const trilhaPanel=el('div',{class:'panel'},el('h3',{},'Como a trilha avança'),el('p',{},'A criança começa na primeira parada. As outras ficam apagadas, com um cadeado, e se acendem uma a uma. O avanço fica guardado neste aparelho, separado pelo nome de cada criança. Nada é enviado pela internet.'),
      el('label',{class:'chk',for:'livreChk'},tg,' Trilha livre: deixar todas as paradas abertas (para a roda com a turma ou para escolher uma atividade).'),el('p',{style:'margin-top:10px'},rs));
    body.append(el('div',{class:'sec'},
      el('div',{class:'quote'},TR.frase),
      trilhaPanel,
      el('div',{},el('h2',{},'A progressão'),el('p',{},TR.progressao),
        el('ol',{class:'steps'},ETAPAS.map(([n,t,d,c])=>el('li',{style:`--sc:var(--${c})`},el('b',{},n),d)))),
      el('div',{class:'two'},
        el('div',{class:'panel'},el('h3',{},'No tablet ou no computador'),li(['Um adulto digita o primeiro nome da criança ao abrir a página. É o mesmo nome usado nas outras atividades da Coleção Mundo Encantado.','A criança toca, arrasta e escolhe. Cada pergunta é lida em voz alta, e o botão de som repete.',...TR.tela,'Cada acerto vale uma estrela e uma comemoração. Ao terminar uma brincadeira, a criança ganha uma figurinha para o álbum.','Quando a criança erra, a @@NOME@@ explica e convida a tentar de novo. Não há contagem de erros nem tempo.','Depois de dois erros, a @@NOME@@ oferece ajuda: tocar nela ou no botão Ajuda faz piscar a resposta certa.'])),
        el('div',{class:'panel'},el('h3',{},'Projetada para a turma'),li(['Digite o nome da criança da vez. O botão com o nome, no topo, troca a qualquer momento.',...TR.turma,'Em cada jogo, abra “Dica para o adulto” para ver como conduzir e os objetivos da BNCC envolvidos.']))),
      el('div',{class:'panel'},el('h3',{},'Escolhas pedagógicas'),li([...TR.escolhas,...ESCOLHAS]))))}
"""

if __name__ == '__main__':
    for a in sorted(os.listdir(AQUI)):
        if re.match(r't\d+-.*\.js$', a):
            montar(a)
