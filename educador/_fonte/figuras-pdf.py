# Gera figuras/pdf/<id>.png (480 px, 256 cores) a partir de figuras/<id>.webp, para os PDFs coloridos não ficarem pesados.
# Uso: python3 figuras-pdf.py   (rodar dentro de _fonte/, depois node gerar.js)
import glob, os
from PIL import Image
os.makedirs('figuras/pdf', exist_ok=True)
for f in glob.glob('figuras/*.webp'):
    n = os.path.basename(f)[:-5]
    i = Image.open(f).convert('RGBA').resize((480, 480), Image.LANCZOS)
    i.quantize(colors=256, method=Image.FASTOCTREE).save(f'figuras/pdf/{n}.png', optimize=True)
