// Hand-drawn SVG art: the goose and the food. Thick ink outline, flat colour.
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
const bun = '#E39A45', bunD = '#C97A2B';
const seeds = `<g fill="${CR}" stroke="none"><ellipse cx="70" cy="50" rx="7" ry="4" transform="rotate(-24 70 50)"/><ellipse cx="102" cy="38" rx="7" ry="4"/><ellipse cx="134" cy="52" rx="7" ry="4" transform="rotate(24 134 52)"/><ellipse cx="92" cy="62" rx="6" ry="3.5"/><ellipse cx="118" cy="66" rx="6" ry="3.5"/></g>`;
const burger = ({ patty = '#5A2A17', leaf = '#4DB052', dbl = false, mid = '' }) => svg('0 0 200 200', `
  <path fill="${bunD}" d="M26 ${dbl ? 156 : 146}h148v10q0 22-24 22H50q-24 0-24-22Z"/>
  ${dbl ? `<rect x="20" y="136" width="160" height="22" rx="11" fill="${patty}"/><path fill="#FFB71B" d="M24 126h152l-22 12-14 12-16-12Z"/>` : ''}
  <rect x="20" y="${dbl ? 106 : 118}" width="160" height="${dbl ? 22 : 28}" rx="11" fill="${patty}"/>
  <path fill="#FFB71B" d="M22 ${dbl ? 98 : 106}h156l-30 14-16 16-18-16Z"/>${mid}
  <path fill="${leaf}" d="M16 92q12-12 24 0t24 0 24 0 24 0 24 0 24 0 24 0q4 14-10 14H24q-14 0-8-14Z"/>
  <path fill="${bun}" d="M24 86C24 42 58 22 100 22s76 20 76 64q0 6-8 6H32q-8 0-8-6Z"/>${seeds}<path stroke="#fff" stroke-width="5" opacity=".6" d="M38 72q4-18 18-28"/>`);
const cup = c => svg('0 0 200 200', `<path stroke-width="13" d="M112 50L122 8 146 4"/><path stroke="${CR}" stroke-width="5" d="M112 50L122 8 146 4"/><path fill="${CR}" d="M48 60h104l-12 122q-1 8-9 8H69q-8 0-9-8Z"/><path fill="${c}" d="M52 96q24-10 48 0t48 0l-6 62q-22 10-42 0t-42 0Z"/><path fill="${CR}" d="M40 44h120q8 0 8 8v10H32V52q0-8 8-8Z"/><g fill="${CR}" stroke="none"><circle cx="82" cy="122" r="6"/><circle cx="112" cy="136" r="8"/><circle cx="122" cy="112" r="4"/></g>`);
const fry = (x, y, h, r) => `<rect x="${x}" y="${y}" width="17" height="${h}" rx="2" fill="#FFC93D" transform="rotate(${r} ${x + 8} ${y + h})"/>`;
export const FOOD = {
  burger: () => burger({ dbl: true }), slider: () => burger({}),
  veg: () => burger({ patty: '#8A5A2B', leaf: '#2F9E4B' }), burger2: () => burger({ patty: '#D9822B', leaf: '#F2E6C4' }),
  melt: () => svg('0 0 200 200', `<path fill="${bun}" d="M22 130q-10-22 12-32L150 60q26-6 30 18t-14 30L52 152q-22 6-30-22Z"/><path fill="#FFB71B" d="M30 128L176 82l-4 28-14 6-4 22-14-14-26 10-6 26-16-20-38 14Z"/><rect x="28" y="124" width="146" height="18" rx="9" fill="#5A2A17" transform="rotate(-17 100 133)"/><path fill="${bunD}" d="M30 158q-6-16 10-22L160 98q18-4 22 10t-10 22L58 176q-20 4-28-18Z"/>`),
  cup, shake: c => svg('0 0 200 200', `<path stroke-width="14" d="M106 60L132 6"/><path stroke="#F0371E" stroke-width="6" d="M106 60L132 6"/><path fill="${CR}" d="M54 72q-6-30 22-30 8-24 34-14 26-4 24 20 20 6 12 24Z"/><path fill="${c}" d="M50 72h100l-14 108q-1 10-10 10H74q-9 0-10-10Z"/><path fill="${CR}" d="M44 66h112v16H44Z"/><circle cx="92" cy="26" r="11" fill="#F0371E"/><path stroke="#fff" stroke-width="6" opacity=".55" d="M66 98l8 62"/>`),
  fries: () => svg('0 0 200 200', `${fry(50, 38, 90, -10)}${fry(68, 22, 100, -5)}${fry(88, 34, 90, 0)}${fry(104, 16, 104, 3)}${fry(122, 30, 96, 8)}${fry(138, 48, 80, 13)}<path fill="#F0371E" d="M38 86q62 34 124 0l-14 96q-1 8-9 8H61q-8 0-9-8Z"/><circle cx="100" cy="146" r="20" fill="${CR}"/><path stroke-width="5" d="M94 142a4 4 0 1 1 .1 0M102 146l14 3-14 5"/>`),
  waffle: () => svg('0 0 200 200', `<path fill="#FFC93D" d="M100 14C152 12 188 50 186 102S150 188 98 186 12 150 14 98 48 16 100 14Z"/><g fill="#B8690F"><rect x="52" y="48" width="24" height="24" rx="4"/><rect x="90" y="44" width="24" height="24" rx="4"/><rect x="128" y="50" width="22" height="24" rx="4"/><rect x="46" y="88" width="24" height="24" rx="4"/><rect x="86" y="86" width="26" height="26" rx="4"/><rect x="128" y="90" width="26" height="24" rx="4"/><rect x="54" y="128" width="22" height="22" rx="4"/><rect x="90" y="130" width="24" height="24" rx="4"/><rect x="128" y="130" width="20" height="20" rx="4"/></g>`),
  pond: () => svg('0 0 200 200', `${fry(48, 40, 70, -20)}${fry(74, 28, 80, -8)}${fry(104, 26, 84, 6)}${fry(130, 42, 70, 18)}<path fill="#8A4B1D" d="M20 96q80-34 160 0-10 20-80 20T20 96Z"/><circle cx="74" cy="96" r="10" fill="${CR}"/><circle cx="118" cy="92" r="12" fill="${CR}"/><path fill="#2367E8" d="M14 98q86 34 172 0-4 80-60 86H74Q18 178 14 98Z"/>`),
  hoops: () => svg('0 0 200 200', [[66, 130, 44], [132, 122, 40], [98, 62, 46]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" stroke-width="35"/><circle cx="${x}" cy="${y}" r="${r}" stroke="#F0982B" stroke-width="22"/><circle cx="${x}" cy="${y}" r="${r}" stroke="#FFC56B" stroke-width="6" stroke-dasharray="3 22"/>`).join('')),
  tenders: () => svg('0 0 200 200', `<path fill="#F0982B" d="M30 120C16 92 26 34 52 24s30 26 28 52 0 60-18 66-24-4-32-22ZM84 108c-10-40 4-86 28-90s28 34 22 64-4 58-24 60-20-10-26-34ZM132 128c-4-36 14-80 36-76s20 44 8 68-8 44-26 44-16-14-18-36Z"/><path stroke-width="5" d="M44 58l8 8M46 92l10-6M106 48l8 8M104 86l10-6M158 84l8 8"/><path fill="${CR}" d="M56 142h88l-10 42q-2 6-10 6H76q-8 0-10-6Z"/><path fill="#F0371E" d="M56 142q44-20 88 0-44 18-88 0Z"/>`),
  pie: () => svg('0 0 200 200', `<path fill="${bun}" d="M22 74q-2-16 14-18l116-20q16-2 20 14l12 62q2 16-14 20L56 154q-16 2-20-14Z"/><path fill="#F0371E" d="M66 92l18-3 4 20-18 3ZM102 86l18-3 4 20-18 3ZM138 79l14-3 4 20-14 3Z"/><path fill="#F6A800" d="M14 128l96-18 12 68-88 16q-10 0-12-10Z"/><path stroke="${CR}" stroke-width="8" d="M36 146l62-12M42 168l62-12"/>`),
  cone: () => svg('0 0 200 200', `<path fill="${CR}" d="M50 96q-14-24 16-32-6-24 22-28 4-24 22-22-4 16 10 20 22 8 16 28 28 10 14 34Z"/><path stroke-width="5" d="M66 70q34 10 62-8M80 42q20 6 38-4"/><path fill="#FF7A1F" d="M44 96h112l-46 90q-10 10-20 0Z"/><path fill="${CR}" d="M60 122h80l-10 20H70Z"/>`),
};
export const food = (name, c) => FOOD[name](c);
export const HATLIST = Object.keys(HATS);
export const icon = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  horn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10v4h4l7 5V5L7 10ZM18 9q2 3 0 6M21 6q3.5 6 0 12"/></svg>',
};
