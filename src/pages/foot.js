import { goose } from './helpers.js';
import { PAGES } from '../data/menu.js';
import { PHOTOS } from '../data/images.js';
import { photoFile } from './photo-files.js';
// The footer: a giant bun covers the screen, gets bitten away, and leaves a pond at night.
// Page links sit on the ripples around the goose. Paths and sizes are filled in by src/js/foot.js.
const slug = Object.keys(PHOTOS).find(s => PHOTOS[s].kind === 'footer'), { w, h, alt } = PHOTOS[slug], file = photoFile(slug);
const swan = () => goose({ hat: 'crown', open: true });
export const foot = () => `<footer class="foot"><div class="foot-st">
  <div class="pond">
    <canvas class="pond-gl" aria-hidden="true"></canvas>
    <img class="pond-ph" src="/images/${file}" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async">
    <svg class="pond-sky"><path id="sky-a" fill="none"/><path id="sky-b" fill="none"/><text><textPath href="#sky-a">a made-up restaurant from a made-up town.</textPath></text><text><textPath href="#sky-b">the hunger is real.</textPath></text></svg>
    <div class="pond-g" aria-hidden="true"><div class="pond-r">${swan()}</div><div class="pond-u">${swan()}</div></div>
    <nav aria-label="All pages, on the water"><svg class="pond-t">${PAGES.map(([p, n, d]) => `<a href="${p}.html" data-d="${d}"><text><textPath>${n}</textPath></text></a>`).join('')}</svg></nav>
    <div class="pond-say"><p><span>Find me at 1 Reedmace Road, Pondbury.</span><span>hello@honk.example</span></p></div>
  </div>
  <canvas class="bun" aria-hidden="true"></canvas>
</div></footer>`;
