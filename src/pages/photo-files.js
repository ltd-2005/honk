// Finds a picture in public/images by its slug. The number in front and the file type don't matter, so
// 7-neon-goose.jpg, neon-goose.png and 12-neon-goose.webp are all the same picture.
import { existsSync, readdirSync } from 'node:fs';
import { PHOTOS, fileName } from '../data/images.js';
export const DIR = 'public/images';
const found = {};
for (const f of existsSync(DIR) ? readdirSync(DIR) : []) {
  const m = f.match(/^(?:\d+-)?([a-z0-9-]+)\.(jpe?g|png|webp|avif)$/i), slug = m?.[1].toLowerCase();
  if (!PHOTOS[slug]) { console.warn(`${DIR}/${f} does not match any picture in IMAGE-PROMPTS.md, so it is not used`); continue; }
  if (found[slug]) throw new Error(`Two files for one picture: ${found[slug]} and ${f}. Delete the old one from ${DIR}`);
  found[slug] = f;
}
export const findPhoto = slug => found[slug];
export const photoFile = slug => { if (!found[slug]) throw new Error(`Missing picture: ${DIR}/${fileName(slug)}`); return found[slug]; };
