// Draws the stand-in for the footer picture in public/images. Replace that file with a real photo of the same name.
import { chromium } from 'playwright-core';
import { goose, food } from '../src/js/art.js';
import { PHOTOS, fileName } from '../src/data/images.js';
import { hasPhoto } from '../src/pages/photo-files.js';
const slug = Object.keys(PHOTOS).find(s => PHOTOS[s].kind === 'footer'), { w: W, h: H } = PHOTOS[slug], file = fileName(slug); if (hasPhoto(slug)) throw new Error('The footer already has its picture: move that file out of public/images first'); let s = 9; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
const stars = Array.from({ length: 170 }, () => `<circle cx="${r() * W}" cy="${r() * H * .5}" r="${.8 + r() * r() * 3.4}" fill="#FFF3DC" opacity="${.35 + r() * .65}"/>`).join('');
const cloud = (x, y, w, c, o) => `<path fill="${c}" opacity="${o}" d="M${x} ${y}q${w * .1}-34 ${w * .24}-18 ${w * .1}-52 ${w * .28}-26 ${w * .12}-34 ${w * .24} 4 ${w * .16}-20 ${w * .24} 40Z"/>`;
const ridge = (y, a, n, c) => { let d = `M0 ${H}V${y}`; for (let i = 1; i <= n; i++) { const x = W / n * i; d += `Q${x - W / n / 2} ${y - a * (.3 + r())} ${x} ${y - a * .25 * r()}`; } return `<path fill="${c}" d="${d}V${H}Z"/>`; };
const pines = (x0, x1, y, h, c) => { let o = ''; for (let x = x0; x < x1; x += 20 + r() * 26) { const k = h * (.5 + r() * .7), w = k * .22; o += `<path fill="${c}" d="M${x} ${y - k}l${w * .5} ${k * .36}h-${w * .2}l${w * .5} ${k * .32}h-${w * .22}l${w * .5} ${k * .36}h-${w * 2.16}l${w * .5}-${k * .36}h-${w * .22}l${w * .5}-${k * .32}h-${w * .2}Z"/>`; } return o; };
const reeds = Array.from({ length: 150 }, () => { const x = r() * W, h = 16 + r() * 44; return `<path stroke="#0B0512" stroke-width="${2 + r() * 2.5}" d="M${x} ${H}q${r() * 6 - 3}-${h * .6} ${r() * 18 - 9}-${h}"/>`; }).join('');
const lamp = (x, y) => `<circle cx="${x}" cy="${y}" r="58" fill="url(#lamp)"/><path stroke="#120A14" stroke-width="7" d="M${x} ${y}V${H}"/><circle cx="${x}" cy="${y}" r="9" fill="#FFF0C2"/>`;
const bulbs = Array.from({ length: 23 }, (_, i) => { const t = i / 22, x = 1500 + t * 676, y = 640 + Math.sin(t * Math.PI * 3) ** 2 * -0 + (((t * 3) % 1) * (1 - (t * 3) % 1)) * 120; return `<circle cx="${x}" cy="${y}" r="5.5" fill="#FFE3A0"/><circle cx="${x}" cy="${y}" r="17" fill="#FFB71B" opacity=".25"/>`; }).join('');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" fill="none"><defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#160A2B"/><stop offset=".34" stop-color="#3A1A66"/><stop offset=".6" stop-color="#7A2E8A"/><stop offset=".78" stop-color="#D43C55"/><stop offset=".9" stop-color="#FF6A24"/><stop offset="1" stop-color="#FFB13B"/></linearGradient>
<radialGradient id="lamp"><stop stop-color="#FFE7A8" stop-opacity=".75"/><stop offset="1" stop-color="#FFB13B" stop-opacity="0"/></radialGradient><radialGradient id="glow"><stop stop-color="#FFD166" stop-opacity=".85"/><stop offset="1" stop-color="#FF6A24" stop-opacity="0"/></radialGradient>
<linearGradient id="win" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#FFF6D8"/><stop offset="1" stop-color="#FFC64A"/></linearGradient>
<filter id="gr"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1.4 -.55"/></filter></defs>
<rect width="${W}" height="${H}" fill="url(#sky)"/>${stars}
${cloud(140, 430, 620, '#A6377F', .5)}${cloud(900, 330, 480, '#5A2580', .8)}${cloud(1240, 560, 700, '#FF7A4A', .45)}${cloud(300, 640, 520, '#FF8A3C', .45)}${cloud(1880, 380, 460, '#7E2C86', .8)}
${ridge(800, 130, 6, '#5B1F55')}${ridge(870, 100, 9, '#34123F')}${pines(-20, 1430, 950, 170, '#1D0A2A')}${pines(2260, 2420, 950, 220, '#1D0A2A')}<rect y="930" width="${W}" height="70" fill="#130819"/>
<ellipse cx="1880" cy="850" rx="640" ry="260" fill="url(#glow)"/>
<rect x="1500" y="700" width="640" height="240" fill="#FFF3DC"/><rect x="1500" y="700" width="640" height="240" fill="#F0371E" opacity=".16"/><rect x="1470" y="660" width="700" height="64" rx="8" fill="#F0371E"/><rect x="1470" y="712" width="700" height="12" fill="#8E1A0B"/>
<rect x="1540" y="764" width="250" height="110" rx="6" fill="url(#win)"/><path stroke="#1B100C" stroke-width="8" d="M1665 764v110M1540 764h250v110h-250Z"/><path fill="#1B100C" d="M1580 874v-46q0-26 22-26t22 26v46Z"/><circle cx="1602" cy="790" r="15" fill="#1B100C"/><path fill="#1B100C" d="M1585 786q2-20 18-20 16 0 17 14l14 3v5h-49Z"/>
<rect x="1840" y="764" width="86" height="176" rx="6" fill="#1E7A46"/><rect x="1854" y="780" width="58" height="60" rx="4" fill="url(#win)"/><rect x="1970" y="764" width="130" height="86" rx="6" fill="url(#win)"/><path stroke="#1B100C" stroke-width="8" d="M1970 764h130v86h-130Z"/>
${Array.from({ length: 8 }, (_, i) => `<path fill="${i % 2 ? '#FFF3DC' : '#F0371E'}" d="M${1520 + i * 36} 738h36v26q0 14-18 14t-18-14Z"/>`).join('')}
<g transform="translate(1690 470) scale(1.02)">${food('burger').replace('<svg', '<svg width="200" height="200"')}</g>
<path stroke="#120A14" stroke-width="22" d="M2290 940V700"/><circle cx="2290" cy="610" r="190" fill="url(#glow)" opacity=".6"/><rect x="2180" y="510" width="220" height="190" rx="22" fill="#FFB71B" stroke="#1B100C" stroke-width="9"/><g transform="translate(2220 516)">${goose({ open: true }).replace('<svg', '<svg width="126" height="180"')}</g>
<path stroke="#1B100C" stroke-width="4" d="M1500 640Q1626 700 1753 640T2006 640 2176 640" opacity=".7"/>${bulbs}
<path fill="#2367E8" stroke="#120A14" stroke-width="8" stroke-linejoin="round" d="M1190 932v-34q0-16 18-18l44-6 34-40h104l42 40 40 8q16 4 16 18v32Z"/><path fill="#FFD98A" d="M1268 872l26-30h40v30ZM1346 842h36l32 30h-68Z"/><circle cx="1254" cy="936" r="24" fill="#120A14"/><circle cx="1428" cy="936" r="24" fill="#120A14"/><circle cx="1196" cy="900" r="8" fill="#FF3B20"/><circle cx="1196" cy="900" r="26" fill="#FF3B20" opacity=".35"/>
${lamp(1070, 760)}${lamp(620, 800)}${lamp(180, 780)}<rect y="940" width="${W}" height="60" fill="#0F0616"/>${reeds}<rect width="${W}" height="${H}" filter="url(#gr)" opacity=".2" style="mix-blend-mode:overlay"/></svg>`;
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--no-sandbox'] }), p = await b.newPage({ viewport: { width: W, height: H } });
await p.setContent(`<style>*{margin:0}svg{overflow:visible}</style>${svg}`); await p.screenshot({ path: 'public/images/' + file, type: 'jpeg', quality: 82 }); await b.close();
