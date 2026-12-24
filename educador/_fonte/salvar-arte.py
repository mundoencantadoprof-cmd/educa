# Recorta a sobra transparente, centraliza num quadrado e salva em WebP 800 px.
# Uso: python3 salvar-arte.py entrada.png saida.webp [tamanho]
import sys
from PIL import Image
i = Image.open(sys.argv[1]).convert('RGBA')
i = i.crop(i.getbbox())
s = max(i.size)
c = Image.new('RGBA', (s, s), (0, 0, 0, 0))
c.paste(i, ((s - i.width) // 2, (s - i.height) // 2))
n = int(sys.argv[3]) if len(sys.argv) > 3 else 800
c.resize((n, n), Image.LANCZOS).save(sys.argv[2], 'WEBP', quality=88)
