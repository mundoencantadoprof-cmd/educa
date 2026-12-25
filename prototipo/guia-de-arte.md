# Mundo Encantado: proposta visual e guia de arte

Versão 1, 24/12/2026. Vale para o mapa principal e, depois da validação, para todos os mundos.
Público: crianças de 4 e 5 anos (Pré I e Pré II).

## 1. Proposta de composição do mapa principal

Uma paisagem contínua de manhã ensolarada, vista de cima e um pouco de lado (perspectiva elevada, isométrica suavizada), como a entrada de um parque mágico. Proporção de referência 16:9 (1600 x 900).

| Camada | O que tem |
|---|---|
| 1. Céu | Degradê azul para creme no horizonte, sol sorridente com halo suave (canto superior direito), nuvens volumosas, arco-íris atrás das montanhas, dois balões de ar quente, passarinhos |
| 2. Paisagem distante | Três faixas de montanhas e colinas, cada uma mais clara e azulada quanto mais longe (profundidade atmosférica), bosques pequenos, cachoeira que desce da montanha |
| 3. Terreno | Gramado em faixas de verdes diferentes, morrinhos, riacho turquesa que sai da cachoeira, passa por um lago com peixinhos e desce até a borda; duas pontes de madeira; caminho de terra clara com pedrinhas, pegadas e estrelas; cercas, canteiros, pedras, arbustos, cogumelos, joaninhas, coelho, borboletas e passarinhos. Arbustos e flores grandes nas bordas de baixo fazem o primeiro plano |
| 4. Mundos | Seis atrações integradas ao chão (sem ilhas flutuantes): Castelo das Letras, Parque dos Números, Vila das Tradições, Floresta dos Guardiões, Jardim das Emoções e Vila do Bem-Estar, ligadas pelo caminho nessa ordem. Cada uma tem placa de madeira |
| 5. Interface | Logotipo original sem fundo, integrado ao céu. Botões redondos e discretos no canto: som, tela cheia, início, passaporte, acessibilidade (menos animação e som) e "Para adultos" |

Disposição (tela larga): Letras à esquerda no alto, Números no centro alto, Tradições à direita no alto; Bem-Estar à esquerda embaixo, Emoções no centro embaixo, Guardiões à direita embaixo. O riacho corta o mapa entre o centro e a direita; o caminho atravessa o riacho pelas duas pontes.

Tela de celular em pé: o mapa não encolhe inteiro. Ele vira uma paisagem alta, com os mundos em zigue-zague, dois por andar, e a criança rola para baixo. Os mundos e as placas mantêm o tamanho de toque (mínimo 64 px).

## 2. Recursos gráficos necessários

Todos feitos em SVG próprio (curvas Bézier, degradês, recortes), sem emojis e sem bancos de imagens:

- Céu: sol com rosto, nuvem volumosa (3 tamanhos), arco-íris, balão de ar quente, passarinho.
- Paisagem: montanhas em 3 tons, colinas, bosque distante, cachoeira animada.
- Terreno: riacho, lago, peixinho, ponte de madeira, caminho com pedrinhas, pegadas e estrelas, cerca, canteiro, pedra, arbusto, cogumelo, flor (4 cores), árvore redonda, pinheiro, árvore com frutas.
- Bichinhos: borboleta, joaninha, coelho, passarinho, peixe.
- Mundos: castelo, roda-gigante e barraquinhas, vila de festa com bandeirinhas e baú, casa-maçã e horta, jardim de flores com caras, casa na árvore com regador e mudas.
- Mascotes: Lumi (guia), Lola (corujinha leitora, Letras), Nino (coelhinho, Números), Tatá (tatu-bola, Baú das Tradições), Lelé (ararinha, Viajando pelo Brasil), Bento (ursinho, Emoções), Tuca (tartaruguinha, Natureza), Pipa (maçãzinha, Bem-Estar; nome provisório).
- Interface: placa de madeira, faixa "Em construção", botões redondos com ícones desenhados.
- Logotipo: o original, só com o fundo branco retirado (arquivo logo-ceu.webp).

## 3. Cores

Base (já da marca): rosa #EE4F7B, laranja #F7A823, verde #3FA535, azul #2490D6, roxo #8752C8, turquesa #16A3B0, azul-tinta #1B2A5E.

Natureza:
- Céu: #4FAEF0 no alto, #A9DDFB no meio, #FFF4D6 no horizonte.
- Montanhas: longe #C9D3F2, meio #A8C9E8, perto #8FCB9E.
- Grama: #8FD15F (claro), #6DBB4A (médio), #4E9E3A (sombra).
- Água: #5FD3E0 com brilhos #DFFBFF e borda #2BA7B8.
- Terra do caminho: #F3D9A4 com borda #D9A863.
- Madeira: #C98A4B, sombra #8A5A2B, veio #A86A3C.

Regra: no máximo 3 cores fortes por objeto; o resto em tons da mesma família.

## 4. Luz e sombra

- A luz vem do sol, no alto à direita. Brilho sempre em cima e à direita; sombra embaixo e à esquerda.
- Volume: degradê suave do claro (alto/direita) para o médio. Nunca degradê muito forte.
- Sombra de contato: elipse escura e borrada embaixo de tudo que toca o chão (opacidade 0,18 a 0,28).
- Sombra projetada: uma forma mais longa para a esquerda, opacidade 0,12.
- Profundidade: quanto mais longe, mais claro, mais azulado e com menos contraste. Objetos do primeiro plano são os mais saturados.

## 5. Traço

- Contorno na cor mais escura do próprio objeto (ex.: telhado vermelho com contorno vinho), espessura 2 a 3 px na escala do mapa. Nada de contorno preto grosso.
- Detalhes internos finos (veios da madeira, nervuras de folhas, costuras) com 1 a 1,5 px.
- Pontas arredondadas (stroke-linecap e linejoin round).
- Formas orgânicas: evitar círculos e retângulos puros; preferir curvas.

## 6. Lumi

- Cabelo loiro dourado (#F5B731) com franja, coroa dourada com pedra rosa, olhos grandes com dois brilhos, bochechas rosadas, sorriso aberto.
- Vestido rosa em degradê (#F9B4CF a #EE5F8A) com barra ondulada e estrelinhas, laço dourado na cintura.
- Asas azul-claras e lilás, translúcidas, com brilhinhos. Varinha com estrela.
- Contorno azul-tinta #1B2A5E fino (2,2). Ela é a única personagem com esse contorno, para se destacar.
- No mapa ela é grande (cerca de 1/9 da altura da tela), voa entre os mundos, acena e reage ao toque.

## 7. O que cada mundo precisa ter

- Uma construção ou elemento central marcante.
- Um personagem mascote exclusivo.
- Elementos decorativos secundários.
- Vegetação ou ambientação própria.
- Objetos ligados ao conteúdo pedagógico.
- Sombras projetadas e iluminação igual à do mapa.
- Uma animação principal e duas ou três secundárias discretas.
- Uma reação visual ao toque.
- Uma placa ilustrada com o nome.
- Uma entrada animada para as atividades.
- SVG em grupos separados (para animar cada parte), com curvas Bézier, degradês, máscaras, recortes, detalhes internos e sombras.

Mundo que ainda não abriu: aparece completo, com uma faixa "Em construção", cone, andaime pequeno e o mascote de capacete trabalhando (martelando, carregando tijolo).

## 8. Restrições

Não usar: emojis como ilustração; ícones genéricos como elemento principal; desenhos rudimentares; formas geométricas sem acabamento; personagens feitos só de círculos e retângulos; fundos chapados ou vazios; contornos pretos grossos; degradês muito fortes; excesso de brilho; cards de sistema; excesso de texto; imagens esticadas; personagens de franquias; ilustrações de banco de imagens.

## 9. Movimento e som

- Animações suaves e lentas (2 a 8 segundos), sem piscar rápido.
- Botão de acessibilidade liga o modo calmo: para as animações contínuas e baixa os sons. Também respeita a preferência "reduzir movimento" do aparelho. Fica salvo no aparelho (localStorage "me:calmo" = "1"; som em "me:som").
- Toda reação ao toque tem som curto e suave, e a Lumi fala uma frase curta.

## 10. Componentes reutilizáveis

Ficam em prototipo/arte.js (no repositório educa): funções que devolvem SVG, como nuvem(), arvore(), pinheiro(), arbusto(), flor(), cogumelo(), pedra(), cerca(), ponte(), borboleta(), joaninha(), coelho(), passarinho(), balao(), sombra(), placa(), obra() (faixa de construção) e lumi(). Os mundos novos devem usar essas mesmas peças.

## 11. Como as ilustrações são produzidas (técnica híbrida)

- Cenários grandes, construções e mascotes dentro das cenas: ilustração gerada no Canva (generate-image), sem textos, letras ou números dentro da imagem. Depois: remove-background (fundo transparente), colocar sozinha numa página quadrada (create-design) e exportar em PNG transparente 1600 px (export-design). Salvar em WebP (qualidade 85 a 90) em `<mundo>/img/`.
- Prompt base para manter o mesmo estúdio: "Children's picture-book illustration, 2.5D cartoon style, slightly elevated three-quarter view, soft natural morning light from the upper right, gentle contact shadows, rounded organic shapes, cheerful harmonious colors, high detail, professional educational game asset. [descrição]. No letters, no text, no numbers anywhere. Isolated on a plain white background, the whole scene visible, centered."
- Letras, números e tudo que precisa ser exato: SVG ou HTML por cima da imagem (ex.: cabines 1 a 10 da roda-gigante, blocos A B C do castelo).
- Partes que se mexem sozinhas (roda girando, flores com rosto piscando, Lumi): SVG autoral em grupos separados.
- Cada imagem é um arquivo separado: dá para trocar qualquer ilustração sem mexer no código.
- Peças SVG prontas: prototipo/arte.js. Exemplo de ilustração: prototipo/img/castelo-letras.webp. Rascunho da Lumi: prototipo/lumi-rascunho.svg (branch claude/project-thread-tywbin).
