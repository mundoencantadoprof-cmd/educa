"""Prepara uma ilustração exportada do Canva para o jogo.
Uso:  python3 -I processar.py <entrada.png> <id> [item|fundo]
item : recorta no desenho, centraliza num quadrado transparente (apoiado embaixo), 640 px, WebP
fundo: corta para 1200x640 (proporção do jogo), 1600x853, WebP
Saída: brasil/img/<id>.webp"""
import sys, os
from PIL import Image
src, ident = sys.argv[1], sys.argv[2]
tipo = sys.argv[3] if len(sys.argv) > 3 else 'item'
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'img', ident + '.webp')
im = Image.open(src)
if tipo == 'fundo':
    im = im.convert('RGB'); W, H = im.size; alvo = 1200 / 640
    if W / H > alvo: nw = int(H * alvo); im = im.crop(((W - nw) // 2, 0, (W - nw) // 2 + nw, H))
    else: nh = int(W / alvo); im = im.crop((0, (H - nh) // 2, W, (H - nh) // 2 + nh))
    im = im.resize((1600, 853), Image.LANCZOS); im.save(out, 'WEBP', quality=84, method=6)
else:
    im = im.convert('RGBA'); a = im.getchannel('A').point(lambda v: 255 if v > 24 else 0); bb = a.getbbox()
    if not bb: sys.exit('imagem vazia')
    im = im.crop(bb); w, h = im.size; S = 640; esc = min(S * .92 / w, S * .92 / h)
    im = im.resize((max(1, int(w * esc)), max(1, int(h * esc))), Image.LANCZOS)
    q = Image.new('RGBA', (S, S), (0, 0, 0, 0)); q.paste(im, ((S - im.width) // 2, int(S * .96) - im.height), im)
    q.save(out, 'WEBP', quality=88, method=6)
print(out, os.path.getsize(out) // 1024, 'KB')
