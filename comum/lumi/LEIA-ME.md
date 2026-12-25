# Fadinha Lumi (componente comum)

Vitrine com todas as poses: `/comum/lumi/` (abre `index.html`).

## Como usar numa página

```html
<link rel="stylesheet" href="/comum/lumi/lumi.css">
<script src="/comum/lumi/lumi.js"></script>
<div id="guia" style="position:absolute;left:10%;top:20%;--lm-largura:220px"></div>
<script>
  const lumi = Lumi.criar(document.getElementById('guia'), {
    pose: 'boas-vindas',      // pose inicial
    balao: 'direita',         // direita | esquerda | cima | baixo (se não couber, troca sozinho)
    fala: 'Olá! Toque num mundo.',
    aoTocar: l => {}          // toque na Lumi: pulinho + repete a última fala
  });
  lumi.pose('apontando', { espelhar: true });  // espelhar = apontar para a esquerda
  lumi.falar('Vamos para o castelo?');         // balão em MAIÚSCULAS + narração
  lumi.falar('Toque no peixe azul.', { orientar: true }); // usa Mundo.orientar (botão "ouvir de novo")
  lumi.voarAte('55%', '18%', { depois: 'acenando' });     // voa (pose voando, vira para o lado certo)
  Lumi.preCarregar();                          // baixa as imagens antes
  Lumi.imagem('livro');                        // ilustração inteira, para usar num <img>
</script>
```

Poses (`Lumi.POSES`): `boas-vindas`, `acenando`, `apontando`, `voando`, `comemorando`,
`incentivando`, `pensando`, `livro`, `estrela`, `explicando`.

Tamanho: variável CSS `--lm-largura` (a altura segue a proporção). Fonte do balão: `--lm-fonte`.
Largura máxima do balão: `--lm-balao-largura`.

## O que se mexe

- Asas: batem devagar (rápido no voo). Arquivo `img/asa.webp`, usado espelhado dos dois lados.
- Olhos: piscam em intervalos aleatórios (pálpebra em SVG por cima da ilustração).
- Mãos: acenando (aceno), apontando (aponta), explicando (gesto), comemorando (mão e varinha).
  São recortes da própria ilustração (`img/<pose>-base.webp` + `img/<pose>-mao.webp`).
- Corpo: flutua, balança, pula (comemorando) ou voa. Brilhos marcados com `me-enfeite`.
- Falando: a Lumi balança a cabeça de leve enquanto a voz fala.

Menos movimento (`html.me-calmo`, `bcl:acc.calmo` ou "reduzir movimento" do aparelho): tudo para.
Baixa estimulação (`html.me-baixo`): somem os brilhos. Voz: usa `Mundo.falar`/`Mundo.orientar`
quando a base comum (`/comum/mundo.js`) está na página; senão fala sozinha e respeita `bcl:som`.
A voz é sempre feminina em português (a mesma escolha da base comum); se o aparelho só tiver voz
masculina, o tom sobe.

## Trocar um desenho

Cada pose é um arquivo em `img/` (626 x 860, fundo transparente, mesma escala e mesmo chão).
Para trocar, gere a imagem nova no mesmo quadro e com o mesmo nome. Se mudar o rosto de lugar,
ajuste `olhos` e `ang` da pose em `lumi.js`; se mudar a mão, refaça o recorte (`partes`).
Os prompts usados estão em `prompts.md`.
