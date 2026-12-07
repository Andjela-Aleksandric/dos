"""Sužava fontove na znakove koji se pojavljuju u tekstu sajta.

Originalni fajlovi su u tools/fontovi-izvor. Posle izmene sadržaja pokrenite
    python3 tools/fontovi.py
i zatim node tools/sw.mjs. Znak koga nema u fontu prikazuje se sistemskim fontom.
"""
import glob, os, re
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, 'dist')
IZVOR = os.path.join(ROOT, 'tools', 'fontovi-izvor')

tekst = set()
for f in glob.glob(os.path.join(DIST, '**', '*.*'), recursive=True):
    if f.endswith(('.js', '.html', '.css', '.json', '.webmanifest')) and '/vendor/' not in f:
        s = open(f, encoding='utf8').read()
        s = re.sub(r'\\u([0-9a-fA-F]{4})', lambda m: chr(int(m.group(1), 16)), s)
        tekst.update(s)
# uvek: osnovni ASCII, srpska slova i uobičajena tipografija
tekst.update(chr(c) for c in range(0x20, 0x7f))
tekst.update('čćšžđČĆŠŽĐ„“”‘’–—…·−×÷≈≤≥±°%‰€§•→←↑↓▲▼√∑∞')
kodovi = sorted(ord(c) for c in tekst if ord(c) >= 0x20)

for src in sorted(glob.glob(os.path.join(IZVOR, '*.woff2'))):
    font = TTFont(src)
    imaju = set(font.getBestCmap())
    trazi = [c for c in kodovi if c in imaju]
    opt = subset.Options()
    opt.flavor = 'woff2'
    opt.layout_features = ['*']
    opt.name_IDs = ['*']
    opt.notdef_outline = True
    s = subset.Subsetter(opt)
    s.populate(unicodes=trazi)
    s.subset(font)
    cilj = os.path.join(DIST, 'fonts', os.path.basename(src))
    font.flavor = 'woff2'
    font.save(cilj)
    print(f'{os.path.basename(src):34s} {os.path.getsize(src):6d} -> {os.path.getsize(cilj):6d}  znakova {len(trazi)}')
