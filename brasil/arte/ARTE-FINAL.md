# Arte final do Viajando pelo Brasil (técnica do guia de arte, seção 11)

Cada ilustração: Canva generate-image → remove-background (só itens) → create-design com a imagem → export PNG
→ `python3 -I brasil/arte/processar.py <png> <id> [item|fundo]` → `brasil/img/<id>.webp`
→ uma linha em `brasil/arte/final-<grupo>.js`: `BR_ARTE['<id>'] = '/brasil/img/<id>.webp';`

Prompt base (sempre):
"Children's picture-book illustration, 2.5D cartoon style, slightly elevated three-quarter view, soft natural morning
light from the upper right, gentle contact shadows, rounded organic shapes, cheerful harmonious colors, high detail,
professional educational game asset. [DESCRIÇÃO]. No letters, no text, no numbers anywhere. Isolated on a plain white
background, the whole subject visible, centered."
Fundos: mesmo começo, sem "isolated…": "[DESCRIÇÃO]. Wide panoramic landscape, open empty foreground ground area in the
lower half for placing objects later, no characters, no letters, no text."

Os carimbos do passaporte continuam em SVG (aparência de carimbo de borracha).
