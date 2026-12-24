# Portal do Educador: como refazer

Tudo em `educador/` é gerado por estes arquivos.

- `node gerar.js` refaz as páginas (`educador/index.html`, `bncc.html`, `letras/index.html`, `letras/fichas.html`), os 14 PDFs de `letras/pdf/` e as prévias de `letras/img/`. Precisa do Playwright com Chromium. `node gerar.js --sem-pdf` refaz só as páginas.
- Textos pedagógicos: `textos-letras.json` (sequências, planos Pré I e Pré II, inclusão, observação, famílias, brincadeiras, projetos).
- Fichas dos jogos: `letras.json`, extraído das 10 trilhas de `/letras/`.
- BNCC: `bncc_oficial.json`, os 32 objetivos EI03 conferidos no site oficial da BNCC (basenacionalcomum.mec.gov.br) em 24/12/2026.
- Mundos: `mundos.json` (os 30 mundos, mesmos ids de `comum/mundo.js`).
- Ilustrações do site: `educador/img/arte/*.webp`, feitas no Canva no acabamento do guia de arte (prompts em `arte-canva.json`; `salvar-arte.py` recorta e salva).
- Desenhos dos PDFs: `desenhos/` (SVG com contorno, que viram desenho para colorir na versão preto e branco por `pb.js`). `figuras/` guarda as 34 figuras 2.5D do Canva. Os PDFs coloridos usam `figuras/pdf/*.png` (versão leve, feita por `figuras-pdf.py`); os PDFs em preto e branco continuam com o SVG para colorir.
- Folhas para imprimir: `folhas.js`. Estilo: `educador.css`.
