// Finds the files of a picture in public/images by its slug: `npm run photos` writes <n>-<slug>.avif, .webp and
// sometimes a smaller <n>-<slug>-800.avif. A single jpg, png, webp or avif works too. The number in front doesn't matter.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { PHOTOS, fileName } from '../data/images.js';
export const DIR = 'public/images';
const INFO = 'src/data/photo-info.json', info = existsSync(INFO) ? JSON.parse(readFileSync(INFO, 'utf8')) : {}, found = {};
for (const f of existsSync(DIR) ? readdirSync(DIR) : []) {
  const m = f.match(/^(?:\d+-)?([a-z0-9-]+?)(-\d{3,4})?\.(jpe?g|png|webp|avif)$/i), slug = m?.[1].toLowerCase();
  if (!PHOTOS[slug]) { console.warn(`${DIR}/${f} does not match any picture in IMAGE-PROMPTS.md, so it is not used`); continue; }
  const set = found[slug] ||= {}, ext = m[3].toLowerCase(), kind = m[2] ? 'small' : ext === 'avif' || ext === 'webp' ? ext : 'plain';
  if (set[kind] || (kind === 'plain' ? set.avif || set.webp : set.plain)) throw new Error(`Two versions of one picture: ${set[kind] || set.plain || set.avif || set.webp} and ${f}. Keep one in ${DIR}, or run npm run photos on the new original`);
  set[kind] = f;
}
export const photoFiles = slug => Object.values(found[slug] || {});
export const hasPhoto = slug => !!found[slug];
// addresses end in the picture's fingerprint, so a replaced picture is never confused with a stored copy
export const photo = slug => {
  const f = found[slug], i = info[slug], { w, h } = i || PHOTOS[slug], url = n => n && `/images/${n}${i ? `?v=${i.v}` : ''}`;
  if (!f) throw new Error(`Missing picture: ${DIR}/${fileName(slug)}`);
  return { src: url(f.webp || f.plain || f.avif), avif: url(f.avif), small: url(f.small), smallW: f.small?.match(/-(\d+)\.\w+$/)[1], w, h, tiny: i && `data:image/webp;base64,${i.tiny}` };
};
// phones with three pixels to a point get the file for two: at arm's length nobody can tell, and it is half the size
const sharp = s => s.replace(/\(max-width:900px\) (\d+)vw/, (m, w) => `(max-width:900px) and (min-resolution:2.5dppx) ${Math.round(w * 2 / 3)}vw, ${m}`);
// the picture itself: AVIF where the browser knows it, WebP elsewhere
export const picture = (slug, attrs) => {
  const p = photo(slug), { alt, small, focus } = PHOTOS[slug];
  return `<picture>${p.avif ? `<source type="image/avif" srcset="${p.small ? `${p.small} ${p.smallW}w, ${p.avif} ${p.w}w" sizes="${sharp(small)}` : p.avif}">` : ''}<img src="${p.src}" width="${p.w}" height="${p.h}" alt="${alt}"${focus ? ` style="object-position:${focus} 50%"` : ''} ${attrs}></picture>`;
};
