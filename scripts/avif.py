"""Makes the AVIF next to every WebP in public/food and public/models: the same picture in about two thirds of the size, half for the cup.

    python3 scripts/avif.py [part of a name ...]      (after scripts/3d/cutouts.mjs; needs Pillow 11.3 or newer and numpy)

Each gets the lowest quality that still measures as good as asked for against the WebP, laid on the brand red so the see-through edges count too.
Browsers that don't know AVIF keep getting the WebP.
"""
import io, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from PIL import Image
from photos import ROOT, grey, ssim


def on_red(im):
    im = im.convert('RGBA')
    return grey(Image.alpha_composite(Image.new('RGBA', im.size, '#F0371E'), im))


def make(path):
    im = Image.open(path)
    im = im.convert('RGBA' if 'A' in im.getbands() else 'RGB')
    ref, good, steps = on_red(im), .979 if path.stem == 'crust' else .99, range(54, 91, 3)
    # the footer bun is on every page: slower to make, colour at half the sharpness, a fifth smaller
    how = {'speed': 2, 'subsampling': '4:2:0'} if path.stem.startswith('crust') else {'speed': 4, 'subsampling': '4:4:4'}
    lo, hi, best = 0, len(steps) - 1, None
    while lo <= hi:
        mid, b = (lo + hi) // 2, io.BytesIO()
        im.save(b, 'avif', quality=steps[mid], **how)
        score = ssim(ref, on_red(Image.open(b)))
        if score >= good or mid == len(steps) - 1:
            best, hi = (b.getvalue(), steps[mid], score), mid - 1
        else:
            lo = mid + 1
    path.with_suffix('.avif').write_bytes(best[0])
    return f'{path.stem}: {path.stat().st_size // 1024} KB -> {len(best[0]) // 1024} KB (q{best[1]}, {best[2]:.3f})'


if __name__ == '__main__':
    todo = [p for d in ('food', 'models') for p in sorted((ROOT / 'public' / d).glob('*.webp')) if not sys.argv[1:] or any(a in p.stem for a in sys.argv[1:])]
    with ProcessPoolExecutor() as pool:
        for line in pool.map(make, todo):
            print(line, flush=True)
