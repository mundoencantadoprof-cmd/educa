# Guia de estilo dos desenhos (Coleção Mundo Encantado)

Público: crianças de 4 a 6 anos. Desenhos ORIGINAIS (nada de personagens, logos ou marcas existentes).

- SVG puro, escrito à mão, um arquivo por desenho, sem imagens embutidas, sem <text>, sem fontes, sem filtros, sem scripts, sem IDs repetidos entre arquivos (se usar gradiente/clipPath, prefixe o id com o nome do arquivo). Prefira não usar gradientes.
- Contorno: TODA forma visível tem stroke="#1B2A5E" (azul-marinho), stroke-width 2 a 3.5 (no viewBox 160x150) ou 3 a 5 (no viewBox 200x200), stroke-linejoin="round" stroke-linecap="round".
- Paleta: rosa #EE4F7B, laranja #F7A823, amarelo #FFD23F, verde #3FA535, verde-claro #8BD45A, azul #2490D6, azul-claro #9CCBEF, roxo #8752C8, lilás #CDB5F0, turquesa #16A3B0, pele em vários tons (#F9D3B4, #E8B48A, #C68642, #8D5524, #5C3A21), marrom #A86A3C.
- Sombras: formas extras mais escuras com class="sombra" (sem contorno). Brilhos: pequenas formas brancas com class="brilho" (sem contorno).
- Detalhes que devem continuar escuros na versão para colorir (pupilas, boca, sobrancelhas): class="tinta" com fill="#1B2A5E".
- A versão preto e branco (para colorir) é feita por script: tudo vira branco com contorno marinho, "sombra" e "brilho" somem, "tinta" fica escura. Então o desenho precisa ser legível SÓ PELOS CONTORNOS: nada de partes importantes desenhadas apenas por cor.
- Personagens fofos: olhos grandes com brilho, bochechas rosadas, sorriso. Diversidade de tons de pele e cabelos quando houver pessoas.
- Capriche nos detalhes (texturas, pequenos elementos, folhinhas, estrelinhas), mas sem poluir.
