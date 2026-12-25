# Viajando pelo Brasil — desenhos

Todos os desenhos ficam num registro global, para poderem ser trocados depois pela arte final
(SVG mais rico ou WebP/PNG transparente) sem mexer nos jogos:

```js
window.BR_ARTE = window.BR_ARTE || {};
BR_ARTE['boto'] = `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">…</svg>`;
```

Para trocar um desenho pela arte final basta pôr `BR_ARTE['boto'] = 'arte/final/boto.webp'`
(um texto terminado em .webp/.png/.svg vira <img>).

## Regras dos desenhos provisórios
- Itens: `viewBox="0 0 200 200"`, fundo transparente, o objeto centrado, ocupando ~85% da área, apoiado perto da base (y≈190).
- Fundos (`fundo_<regiao>`): `viewBox="0 0 1200 640"`, preenchem tudo. Céu em cima (0–300), horizonte ≈ 300,
  chão/água de 300 a 640 sem objetos grandes (os itens são colocados por cima pelo jogo).
- Ids de gradientes/filtros com prefixo do item (ex.: `id="boto-g1"`) para não colidir.
- Sem texto dentro do desenho (o jogo fala e escreve os nomes). Sem emoji.
- Pessoas com tons de pele variados; roupas sem caricatura.
- Contorno arredondado (stroke-linejoin/linecap round), cores alegres, olhos expressivos nos bichos.

## Lista
Comum: lele (ararinha-azul guia; grupos `class="asa"` e `class="olhos"`), brinquedo_peteca, brinquedo_piao,
brinquedo_gude, brinquedo_pipa, brinquedo_pernadepau, brinquedo_bilboque,
carimbo_norte, carimbo_nordeste, carimbo_centrooeste, carimbo_sudeste, carimbo_sul.

Norte: fundo_norte, boto, preguica, tucano, peixeboi, vitoria, acaizeiro, castanheira, canoa, palafita, cidade_no,
tacaca, ing_tucupi, ing_jambu, ing_goma, ing_camarao, curimbo, maraca, banjo, danca_carimbo, danca_boibumba.

Nordeste: fundo_nordeste, tatubola, carcara, asabranca, tartaruga, mandacaru, cajueiro, coqueiro, jangada, cordel,
cidade_ne, baiao, ing_arroz, ing_feijaoverde, ing_queijocoalho, ing_coentro, sanfona, zabumba, triangulo,
danca_frevo, danca_forro.

Centro-Oeste: fundo_centrooeste, tuiuiu, onca, capivara, jacare, ipe, pequizeiro, buriti, chalana, cachoeira, cidade_co,
arrozpequi, ing_pequi, ing_frango, ing_cheiroverde, violacocho, ganza, mocho, danca_siriri, danca_cururu.

Sudeste: fundo_sudeste, mico, sabia, quati, loboguara, cafeeiro, jabuticabeira, manaca, trem, casario, cidade_se,
paodequeijo, ing_polvilho, ing_queijominas, ing_leite, ing_ovo, pandeiro, surdo, cuica, danca_samba, danca_congada.

Sul: fundo_sul, gralha, queroquero, ovelha, pinguim, araucaria, ervamate, videira, cataratas, enxaimel, cidade_su,
cuca, ing_farinha, ing_acucar, ing_banana, gaita, violao, bumbo, danca_pezinho, danca_fandango.
