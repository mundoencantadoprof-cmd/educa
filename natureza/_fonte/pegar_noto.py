#!/usr/bin/env python3
"""Separa, do pacote @iconify-json/noto (Apache 2.0), as figuras Noto usadas nas trilhas
que ainda não existem no motor. Rodar com: python3 pegar_noto.py /caminho/icons.json /caminho/chars.json"""
import json, os, re, sys
AQUI = os.path.dirname(os.path.abspath(__file__))
icons = json.load(open(sys.argv[1]))['icons']; chars = json.load(open(sys.argv[2]))
base = open(os.path.join(AQUI, 'base.html'), encoding='utf-8').read()
m = re.search(r'const IMG=\{(.*?)\};\nconst ek', base, re.S)
tem = set(k.replace('\ufe0f', '') for k in re.findall(r'"([^"]{1,8})":"', m.group(1)))
txt = ''.join(open(os.path.join(AQUI, f), encoding='utf-8').read() for f in sorted(os.listdir(AQUI)) if f.endswith('.js'))
usados = set(re.findall(r"'([\U0001F000-\U0001FFFF\u2600-\u27BF][\ufe0f\u200d\U0001F000-\U0001FFFF]*)'", txt))
out = {}
for e in sorted(usados):
    e2 = e.replace('\ufe0f', '')
    if e2 in tem: continue
    k = '-'.join('%x' % ord(c) for c in e2)
    n = chars.get(k) or chars.get(k + '-fe0f')
    if not n: print('sem figura:', e); continue
    out[e2] = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">{icons[n]["body"]}</svg>'
json.dump(out, open(os.path.join(AQUI, 'noto.json'), 'w'), ensure_ascii=False)
print(len(out), 'figuras:', ' '.join(out))
