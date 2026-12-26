// The art: the goose, hand-drawn as SVG with a thick ink outline, and the food, rendered from 3D models.
const K = '#1B100C', CR = '#FFF3DC';
const svg = (vb, s, cls = '') => `<svg class="${cls}" viewBox="${vb}" aria-hidden="true" fill="none" stroke="${K}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;

const HATS = {
  cap: c => `<path fill="${c}" d="M96 30C98 2 168-6 180 26L212 30C216 36 208 41 198 40L96 42Z"/><circle cx="138" cy="4" r="6" fill="${CR}"/>`,
  chef: () => `<path fill="#fff" d="M104 30C74 22 82-12 108-8C116-34 162-34 168-8C196-10 200 22 174 30L172 42H106Z"/><path d="M124 12v14M150 12v14"/>`,
  headset: c => `<path stroke-width="10" d="M96 54C92-4 182-10 186 40"/><rect x="82" y="38" width="24" height="36" rx="11" fill="${c}"/><path d="M96 74C98 98 132 100 152 88"/><circle cx="154" cy="87" r="5" fill="${K}"/>`,
  shades: () => `<path fill="${K}" d="M116 34H184L180 56C176 64 160 64 156 54L152 46 146 56C140 66 122 64 120 54Z"/><path stroke="#fff" stroke-width="4" d="M126 42l8 0M160 42l7 0"/>`,
  crown: () => `<path fill="#FFB71B" d="M98 34L94-6 116 12 136-16 156 12 180-8 176 32Z"/>`,
  beanie: c => `<path fill="${c}" d="M94 38C90-14 184-18 182 32Z"/><path fill="${CR}" d="M88 28Q136 10 188 22V40Q136 28 92 46Z"/><circle cx="136" cy="-14" r="11" fill="${CR}"/>`,
  bow: c => `<path fill="${c}" d="M132 130L98 112V152ZM132 130L168 112V152Z"/><circle cx="132" cy="131" r="9" fill="${c}"/>`,
  none: () => '',
};
export function goose({ hat = 'none', c = '#F0371E', body = CR, open = true, wink = false, scarf = '' } = {}) {
  const eye = (x, y, r = 14) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke-width="6"/><g class="pupil"><circle cx="${x + 3}" cy="${y + 1}" r="6.5" fill="${K}" stroke="none"/><circle cx="${x + 5.5}" cy="${y - 2}" r="2" fill="#fff" stroke="none"/></g>`;
  return svg('0 -40 250 365', `
  <g class="legs"><path stroke="${K}" stroke-width="16" d="M98 284v28M142 284v28"/><path stroke="#FF8A1F" stroke-width="7" d="M98 284v28M142 284v28"/><path fill="#FF8A1F" d="M84 320l14-14 22 14ZM128 320l14-14 22 14Z"/></g>
  <path fill="${body}" d="M94 58C90 26 114 8 140 9C170 10 186 34 181 60C177 82 165 96 165 124C165 152 208 168 213 216C218 264 176 293 122 293C64 293 20 270 14 220C12 200 26 190 40 200C56 210 72 206 83 190C98 168 98 104 94 58Z"/>
  ${scarf ? `<path fill="${scarf}" d="M92 112Q130 132 168 108L170 132Q130 154 90 134Z"/><path fill="${scarf}" d="M106 138L98 182 122 184 126 142Z"/>` : ''}
  <path class="wing" fill="${body}" d="M72 216C96 196 146 204 164 228C154 258 104 270 78 250C66 240 64 224 72 216Z"/><path d="M104 244q14 2 24-6M84 236q8 4 16 0"/>
  <g class="beak">${open ? `<path class="jaw" fill="#E8640C" d="M172 72C194 76 214 84 220 96C202 104 178 96 166 80Z"/>` : ''}<path fill="#FF8A1F" d="M170 44C194 36 226 48 242 62C228 72 200 76 168 72C160 62 162 50 170 44Z"/><path stroke-width="5" d="M196 52l7 1"/></g>
  ${eye(124, 46)}${wink ? `<path d="M146 46q10-10 20 0"/>` : eye(156, 43, 13)}
  <g class="hat" transform="translate(0 ${hat === "shades" || hat === "bow" ? 0 : -9})">${HATS[hat](c)}</g>`, 'goose');
}
// The food is modelled in 3D and rendered as cut-outs (scripts/3d). Two widths each, in public/food, AVIF first and WebP for older browsers.
const DISH = { cup: { '#FF9A1F': 'cup-amber', '#3FAE3A': 'cup-lime', '#2367E8': 'cup-blue', '': 'cup-cherry' }, shake: { '#FF9EC7': 'shake-pink', '': 'shake-choc' } }, ROOT = typeof document === 'undefined' ? '/' : './';
export const food = (name, c, sizes = '130px', load = 'lazy') => { const f = ROOT + 'food/' + (DISH[name] ? DISH[name][c] || DISH[name][''] : name); return `<picture class="fp"><source type="image/avif" srcset="${f}-288.avif 288w, ${f}-880.avif 880w" sizes="${sizes}"><img class="food" src="${f}-288.webp" srcset="${f}-288.webp 288w, ${f}-880.webp 880w" sizes="${sizes}" width="288" height="288" alt="" loading="${load}" decoding="async"></picture>`; };
export const HATLIST = Object.keys(HATS);
export const icon = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  horn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10v4h4l7 5V5L7 10ZM18 9q2 3 0 6M21 6q3.5 6 0 12"/></svg>',
};
