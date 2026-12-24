# Padrão dos mundos (base comum)

Todo mundo novo usa a pasta `comum/` do repositório educa. Ela guarda o progresso da criança
**só no aparelho** (localStorage, chave `me:passaporte`) e o passaporte lê tudo de lá.
Regras: sem ranking, sem vidas, sem punição, sem competição. Só se ganha, nunca se perde.

## 1. Incluir na página do mundo (ex.: `numeros/index.html`)

```html
<link rel="stylesheet" href="/comum/mundo.css">
<script src="/comum/mundo.js"></script>
<script src="/comum/ajustes.js"></script>  <!-- engrenagem do adulto, opcional -->
<script>
  Mundo.iniciar('numeros');      // id = nome da pasta (lista em Mundo.MUNDOS)
  Mundo.botaoAjustes();          // engrenagem do adulto (com continha antes)
  Mundo.botaoRepetir();          // "ouvir de novo"
</script>
```

## 2. Durante e no fim de cada atividade

```js
Mundo.parei('pescaria', { titulo: 'Pescaria Encantada' });   // ao abrir a atividade
Mundo.estrela();                                              // cada acerto: +1 estrela
Mundo.terminei('pescaria', {                                  // ao terminar
  titulo: 'Pescaria Encantada',
  figurinha: { id: 'peixe-dourado', img: '/numeros/figurinhas/peixe-dourado.webp', nome: 'Peixe dourado' },
  descoberta: 'Eu contei 5 peixinhos!'                         // vai para "Minhas descobertas"
});
Mundo.favorita('pescaria', { titulo: 'Pescaria Encantada' }); // coração (liga/desliga)
```

- Figurinha: use desenho próprio (`img`: WebP/PNG transparente, ou `svg`: texto do SVG), como pede o
  guia de arte. `emoji` só como reserva. `terminei` devolve true se a figurinha é nova.
- Figurinha com região/grupo (Brasil Encantado): `figurinha:{ id:'boto', img:'/brasil/figurinhas/boto.webp', nome:'Boto', grupo:'norte' }`.
  Com figurinhas em `norte, nordeste, centro-oeste, sudeste, sul` a medalha Viajante do Brasil chega sozinha.
- Medalhas do catálogo (`Mundo.MEDALHAS`) chegam sozinhas pelo que a criança fez. Para dar uma direto: `Mundo.medalha('id')`.
- `Mundo.progresso()` devolve o que a criança já fez neste mundo (para acender paradas no mapa do mundo).

## 3. Pré I e Pré II

```js
if (Mundo.pre2()) { /* mais quantidades, mais alternativas, comandos de 2 etapas */ }
// ou só no CSS: class="me-so-pre1" / class="me-so-pre2"; html[data-nivel="pre2"]
```

## 4. Som, voz e sensibilidade sensorial

```js
Mundo.botaoRepetir();                       // botão grande laranja "ouvir de novo" (canto de baixo)
Mundo.orientar('Toque no peixinho azul.');  // narra a orientação e guarda para repetir
Mundo.falar('Muito bem!');                  // fala sem guardar como orientação
efeito.gain.value = 0.6 * Mundo.volume();   // todo som do mundo passa pelo volume (0 a 1; 0 = sem som)
if (Mundo.musica()) tocarMusicaDeFundo();   // falso com som desligado ou baixa estimulação
```

- `Mundo.calmo()` true = menos movimento. O CSS comum já corta animações em `html.me-calmo`;
  use `class="me-so-animado"` para o que só existe animado.
- `Mundo.baixoEstimulo()` true = baixa estimulação: sem música, sem brilhos, cores calmas.
  Marque enfeites que piscam ou brilham com `class="me-enfeite"` (somem nesse modo).
- A engrenagem do adulto (`Mundo.botaoAjustes()`) tem: turma, menos movimento, som, volume e baixa estimulação.
- Valem em todos os mundos e nas Letras (menos movimento e som usam `bcl:acc` e `bcl:som`).

## 5. Regras que todo mundo segue

- **Feito para quem ainda não lê.** Toda orientação é narrada (`Mundo.orientar`) e o botão
  "ouvir de novo" fica sempre na tela. Texto para a criança em LETRAS MAIÚSCULAS, curto.
- **Botões grandes:** área de toque de no mínimo 64 px (72 px para os principais), com espaço entre eles.
- **Toque primeiro:** tudo funciona só com toques; nada depende de passar o mouse, de duplo clique
  ou de gestos difíceis.
- **Arrastar e soltar sempre tem alternativa:** tocar no objeto e depois tocar no lugar faz a mesma coisa.
- **Sem punição:** errar não tira estrela, não faz barulho de "errado" forte, não tem vidas nem placar.
  O mascote encoraja e, depois de dois erros, mostra uma dica (a resposta certa pisca devagar).
- **Sem tempo obrigatório:** nenhum relógio, contagem regressiva ou atividade que acaba sozinha.
- **Sem ranking e sem competição** entre crianças. Só estrelas, figurinhas e medalhas que se ganham.
- **Pré I e Pré II:** cada atividade tem os dois níveis (seção 3).
- **Pouco movimento ao mesmo tempo:** no máximo uma animação principal e duas ou três discretas;
  nada pisca rápido. Respeite `Mundo.calmo()` e `Mundo.baixoEstimulo()`.
- **Arte:** desenhos próprios, sem emojis como ilustração (ver guia-de-arte.md).

## 6. Ouvir mudanças (mostrar comemoração de figurinha ou medalha)

```js
addEventListener('mundo:mudou', e => { if (e.detail.tipo === 'medalha') mostrarMedalha(e.detail.dados); });
```

## 7. Carimbo do mundo no passaporte

Cada mundo pode ter um carimbo próprio (SVG ou WebP redondo, fundo transparente) e avisar:
`Mundo.iniciar('numeros', { selo: '/numeros/selo.svg' })`. Sem isso, o passaporte desenha um carimbo com o nome do mundo.

## Importante
- A criança é a mesma das Letras (nome em `bcl:nome`). O progresso antigo das Letras (`bcl:prog*`)
  não é mexido: o passaporte só lê.
- Não guarde nada fora do aparelho, nem nome nem foto.
- Passaporte: `/passaporte/` (avatar, mundos visitados, estrelas, álbum, medalhas, descobertas,
  favoritas, continuar de onde parei, certificado).

## 8. A criança (personagem) nos mundos
As crianças são 8 ilustrações em `comum/criancas/` (menino e menina com 10 poses em `comum/criancas/poses/`; as outras 6 só acenando, e aparecem acenando com balanço leve no lugar das poses)
(bracos-abertos, acenando, apontando, voando, pulando, joinha, pensando, livro, estrela, apresentando).
Para mostrar a criança que está brincando, com a cor de roupa que ela escolheu:
`Mundo.avatarSVG(Mundo.resumo().perfil.avatar, {pose:'pulando'})` (devolve o texto de um SVG).
Sem `pose`: a figura principal; `{busto:true}` ou `{rosto:true}` para recortes.
