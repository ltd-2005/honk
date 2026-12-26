"""Splits each font in two: the letters the site itself uses, and the accented rest.

    python3 scripts/fonts.py          (needs: pip install fonttools brotli)

Every page fetches the first file. The browser fetches the second (…-more.woff2) only when a page shows one of its letters,
such as an accented name typed into the order form. The ranges are repeated in the @font-face rules in src/css/base.css.
"""
from pathlib import Path
from fontTools import subset

ROOT = Path(__file__).resolve().parent.parent
FROM = {'anybody': 'anybody/files/anybody-latin-standard-normal.woff2', 'gabarito': 'gabarito/files/gabarito-latin-wght-normal.woff2'}
MAIN = 'U+20-7E,U+A0,U+A9,U+B0,U+B7,U+D7,U+2013-2014,U+2018-2019,U+201C-201D,U+2026'
MORE = 'U+A1-A8,U+AA-AF,U+B1-B6,U+B8-D6,U+D8-FF,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+2022,U+2039-203A,U+2044,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215'

for name, path in FROM.items():
    for tail, letters in ('', MAIN), ('-more', MORE):
        out = ROOT / f'public/fonts/{name}{tail}.woff2'
        subset.main([str(ROOT / 'node_modules/@fontsource-variable' / path), f'--unicodes={letters}', '--layout-features=ccmp,liga,calt,kern,mark,locl,tnum', '--flavor=woff2', f'--output-file={out}'])
        print(out.name, out.stat().st_size // 1024, 'KB')
