# Protótipo das seções da página inicial

Parte de baixo da página inicial (para os adultos), o menu do topo e o rodapé, refeitos com a
estética de livro ilustrado. O `index.html` publicado **não** foi alterado.

Abrir: `/prototipo-secoes/` (o lugar do mapa é só um espaço reservado).

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | Página de teste com menu, as 4 seções e o rodapé |
| `secoes.css` | Todo o visual, com prefixo `lv-` para não se misturar com o mapa |
| `secoes.js` | Desenhos em SVG próprio (`LV.arte`), abas acessíveis e o caderno de objetivos |
| `img/*.webp` | Ilustrações feitas no Canva, com fundo transparente: livro aberto, família, roda e escola |

Trocar uma ilustração: substitua o `.webp` com o mesmo nome. Trocar um desenho pequeno: mude só a
função dele em `secoes.js`.

## Como juntar no index.html (tarefa do mapa principal)

1. Incluir `prototipo-secoes/secoes.css` e `prototipo-secoes/secoes.js` (ou mover para `comum/`).
2. Trocar o `<header class="topo-site">` pelo `<header class="lv-topo">`. Os ids `som`, `abrirCarrinho`
   e `qtd` foram mantidos, então o código do som e do carrinho continua funcionando.
3. Trocar as seções `sec-bloco` de `<main>` pelas seções `lv-sec` (`#colecao`, `#orientacoes`,
   `#objetivos`, `#redes`). Os ids das âncoras e das abas (`abaFam`, `abaProf`, `pFam`, `pProf`)
   são os mesmos. Pôr `class="lv-livro"` no `<main>`.
4. A seção `#loja`, a gaveta do carrinho e o Pix **ficam como estão** (escondidos por `venda:false`
   no `config.js`). Itens só da venda usam `class="lv-so-venda"`.
5. No fim do script do index.html: `LV.iniciar(); LV.objetivos(MUNDOS, OBJ);` usando os dados
   que já existem lá, e apagar o bloco antigo de `objs.innerHTML` e o das abas antigas.
6. Trocar o `<footer class="rodape">` pelo `<footer class="lv-rodape">` (textos legais iguais ao PR 4).
7. Apagar do `<style>` do index.html as regras antigas que não forem mais usadas (`.ideias`,
   `.passos`, `.abas`, `.objs`, `.obj`, `.app`, `.rodape`, `.rd-*`, `.tchip`, `.topo-site`).

## Regras seguidas

- Nenhum texto pedagógico, dado da BNCC, link, e-mail ou texto legal foi inventado ou mudado de sentido.
  Os dados de `MUNDOS` e `OBJ` são cópia exata do index.html.
- Sem emojis. Ícones e enfeites são desenhos SVG próprios com degradê, sombra de contato e contorno
  na cor do objeto (guia de arte).
- Modo calmo (`localStorage me:calmo = "1"`) e "reduzir movimento" do aparelho param as animações.
- Contraste dos textos conferido (4,5:1 ou mais nos textos comuns).
- Testado em 1920x1080, 1366x768, 1280x720, 1024x768, 768x1024, 390x844 e 360x800: sem rolagem
  para o lado, sem imagens cortadas, sem erros no console.
