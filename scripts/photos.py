"""Turns full-size pictures into the web versions in public/images.

    python3 scripts/photos.py <folder with the originals> [words from a file name ...]

An original is matched by the words in its name (src/data/images.js); its number and file type don't matter. Each one:
  1. loses the Gemini sparkle, if it has one. The sparkle is white laid over the picture at 30%, always in the same spot,
     so it is subtracted and the real pixels underneath come back. Nothing is cropped, blurred or painted over.
  2. is saved as AVIF, with WebP for older browsers, at its own size, plus a smaller AVIF where it is shown small.
     It gets the lowest quality that still measures at least 0.978 (SSIM, 1 is identical) against the original.
  3. gets a tiny blurred preview in src/data/photo-info.json, which the page shows until the picture is in.
Needs Pillow 11.3 or newer and numpy.
"""
import base64, hashlib, io, json, re, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import numpy as np
from PIL import Image, ImageCms, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT, INFO = ROOT / 'public/images', ROOT / 'src/data/photo-info.json'
SMALL, GOOD = 800, .978
STAR = np.asarray(Image.open(Path(__file__).with_name('gemini-star.png'))).astype(np.float32) / 255 * .3
EDGE = 96  # distance from the sparkle to the right and bottom edges, for pictures of about 1 megapixel


def load(path):
    im = ImageOps.exif_transpose(Image.open(path))
    if icc := im.info.get('icc_profile'):
        im = ImageCms.profileToProfile(im, ImageCms.ImageCmsProfile(io.BytesIO(icc)), ImageCms.createProfile('sRGB'), outputMode='RGB')
    return im.convert('RGB')


def unstar(im):
    """The picture without the sparkle, and whether there was one: only then does subtracting it make the spot calmer."""
    n, a = len(STAR), STAR[..., None]
    at = (im.width - EDGE - n, im.height - EDGE - n)
    if min(at) < 0:
        return im, False
    was = np.asarray(im.crop((*at, at[0] + n, at[1] + n))).astype(np.float32)
    now = (was - a * 255) / (1 - a)
    gx, gy = np.abs(np.diff(STAR, axis=1)) > .05, np.abs(np.diff(STAR, axis=0)) > .05
    rough = lambda p: np.abs(np.diff(p, axis=1))[gx].mean() + np.abs(np.diff(p, axis=0))[gy].mean()
    if rough(now) >= rough(was):
        return im, False
    im = im.copy()
    im.paste(Image.fromarray(now.round().clip(0, 255).astype(np.uint8)), at)
    return im, True


def grey(im):
    return np.asarray(im.convert('L')).astype(np.float32)


def box(a):
    c = np.pad(a, ((1, 0), (1, 0))).cumsum(0, dtype=np.float64).cumsum(1)
    return (c[8:, 8:] - c[:-8, 8:] - c[8:, :-8] + c[:-8, :-8]) / 64


def ssim(a, b):
    mx, my = box(a), box(b)
    vx, vy, cv = box(a * a) - mx ** 2, box(b * b) - my ** 2, box(a * b) - mx * my
    return (((2 * mx * my + 6.5025) * (2 * cv + 58.5225)) / ((mx ** 2 + my ** 2 + 6.5025) * (vx + vy + 58.5225))).mean()


def encode(im, kind):
    """The smallest file that is good enough, found by halving the range of qualities."""
    ref, best = grey(im), None
    plain = np.abs(np.diff(ref, axis=1)).mean() < 2.5  # an even sky shows bands before the measure notices, so it never goes low
    steps = range(76 if plain else 64, 93, 2) if kind == 'avif' else range(88 if plain else 80, 97, 2)
    lo, hi = 0, len(steps) - 1
    while lo <= hi:
        mid, b = (lo + hi) // 2, io.BytesIO()
        im.save(b, kind, quality=steps[mid], **(dict(speed=5, subsampling='4:4:4') if kind == 'avif' else dict(method=5)))
        score = ssim(ref, grey(Image.open(b)))
        if score >= GOOD or best is None or best[2] < GOOD and score > best[2]:
            best = b.getvalue(), steps[mid], score
        if score >= GOOD:
            hi = mid - 1
        else:
            lo = mid + 1
    return best


def make(job):
    path, stem, small, black_and_white = job
    im, star = unstar(load(path))
    files = {f'{stem}.avif': encode(im, 'avif'), f'{stem}.webp': encode(im, 'webp')}
    if small and im.width > SMALL * 1.25:
        files[f'{stem}-{SMALL}.avif'] = encode(im.resize((SMALL, round(im.height * SMALL / im.width)), Image.LANCZOS), 'avif')
    for name, (data, *_) in files.items():
        (OUT / name).write_bytes(data)
    tiny, b = im.resize((24, round(24 * im.height / im.width)), Image.LANCZOS), io.BytesIO()
    (ImageOps.grayscale(tiny) if black_and_white else tiny).save(b, 'webp', quality=50, method=6)
    info = dict(w=im.width, h=im.height, v=hashlib.sha256(files[f'{stem}.avif'][0]).hexdigest()[:8], tiny=base64.b64encode(b.getvalue()).decode())
    return info, star, ', '.join(f'{Path(n).suffix[1:]}{" small" if str(SMALL) in n else ""} {len(d) // 1024} KB (q{q}, {s:.3f})' for n, (d, q, s) in files.items())


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    js = "import('./src/data/images.js').then(m => console.log(JSON.stringify(m.ORDER.map(s => [s, m.num(s), !!m.PHOTOS[s].small, !!m.PHOTOS[s].grey]))))"
    known = {s: rest for s, *rest in json.loads(subprocess.run(['node', '-e', js], cwd=ROOT, check=True, capture_output=True, text=True).stdout)}
    slug = lambda p: m[1].lower() if (m := re.fullmatch(r'(?:\d+-)?([a-z0-9-]+?)(?:-%d)?\.(jpe?g|png|webp|avif)' % SMALL, p.name, re.I)) else None
    jobs = {s: p for p in sorted(Path(sys.argv[1]).rglob('*')) if (s := slug(p)) in known and (not sys.argv[2:] or s in sys.argv[2:])}
    if not jobs:
        sys.exit('No picture in that folder matches a name in IMAGE-PROMPTS.md')
    OUT.mkdir(exist_ok=True)
    for old in OUT.iterdir():
        if slug(old) in jobs:
            old.unlink()
    info = json.loads(INFO.read_text()) if INFO.exists() else {}
    with ProcessPoolExecutor() as pool:
        todo = {s: pool.submit(make, (p, f'{known[s][0]}-{s}', known[s][1], known[s][2])) for s, p in jobs.items()}
        for s, f in sorted(todo.items(), key=lambda j: known[j[0]][0]):
            info[s], star, sizes = f.result()
            print(f"{known[s][0]:>2} {s}: {'sparkle removed' if star else 'no sparkle found'}; {sizes}", flush=True)
    INFO.write_text(json.dumps({s: info[s] for s in known if s in info}, indent=1) + '\n')


if __name__ == '__main__':
    main()
