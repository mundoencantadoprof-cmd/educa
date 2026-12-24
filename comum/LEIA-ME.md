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
  Mundo.botaoAjustes();          // Pré I/Pré II, menos movimento, som (com continha do adulto)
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

## 4. Sensibilidade sensorial

- `Mundo.calmo()` true = menos movimento. O CSS comum já corta animações em `html.me-calmo`;
  use `class="me-so-animado"` para enfeites que somem nesse modo. Não toque sons fortes nem pisque.
- `Mundo.som()` false = sem som. Use `Mundo.falar('texto')` para a voz: já respeita o som.
- Valem em todos os mundos e nas Letras (mesmas chaves `bcl:acc` e `bcl:som`).

## 5. Ouvir mudanças (mostrar comemoração de figurinha ou medalha)

```js
addEventListener('mundo:mudou', e => { if (e.detail.tipo === 'medalha') mostrarMedalha(e.detail.dados); });
```

## Importante
- A criança é a mesma das Letras (nome em `bcl:nome`). O progresso antigo das Letras (`bcl:prog*`)
  não é mexido: o passaporte só lê.
- Não guarde nada fora do aparelho, nem nome nem foto.
- Passaporte: `/passaporte/` (avatar, mundos visitados, estrelas, álbum, medalhas, descobertas,
  favoritas, continuar de onde parei, certificado).
