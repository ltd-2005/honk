import { PHOTOS } from '../data/images.js';
import { photo, picture } from './photo-files.js';
import { goose, food, icon } from '../js/art.js';
export { goose, food, icon };
export const used = [];
export const img = (slug, cls = '', extra = '') => {
  const { w, h, grey } = PHOTOS[slug], { tiny } = photo(slug);
  used.push(slug);
  return `<figure class="ph ${cls}${grey ? ' duo' : ''}" style="--r:${w}/${h}${tiny ? `;--tiny:url(${tiny})` : ''}" data-ph ${extra}>${picture(slug, 'loading="lazy" fetchpriority="low" decoding="async"')}</figure>`;
};
export const btn = (label, href, cls = '') => `<a class="btn ${cls}" href="${href}"><span class="roll" data-t="${label}"><span>${label}</span></span></a>`;
export const bbtn = (label, attrs = '', cls = '') => `<button type="button" class="btn ${cls}" ${attrs}><span class="roll" data-t="${label}"><span>${label}</span></span></button>`;
export const add = (id, cls = '') => bbtn('add to tray', `data-add="${id}"`, cls);
// Extruded word: a stack of slices, front face last
export const x3 = (word, n = 13) => `<span class="x3" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i style="--i:${i - n + 1}"${i === n - 1 ? ' class="f"' : ''}>${word}</i>`).join('')}</span>`;
export const tape = (words, cls = '') => { const run = words.map(([w, a, c]) => `<span>${w}</span><i>${food(a, c)}</i>`).join(''); return `<div class="tape ${cls}" data-tape aria-hidden="true"><div class="tape-in">${run}${run}${run}${run}</div></div>`; };
export const wave = c => `<svg class="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path fill="var(--${c})" d="M0 90V40Q120-10 240 40T480 40 720 40 960 40 1200 40 1440 40V90Z"/></svg>`;
