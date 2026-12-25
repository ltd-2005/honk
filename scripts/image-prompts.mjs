// Writes IMAGE-PROMPTS.md from src/data/images.js and src/data/prompts.js, and renames the files in public/images to their current numbers.
import { renameSync, writeFileSync } from 'node:fs';
import { BATCHES, ORDER, PHOTOS, fileName, num } from '../src/data/images.js';
import { PROMPTS } from '../src/data/prompts.js';
import { DIR, photoFiles } from '../src/pages/photo-files.js';

for (const s of ORDER) for (const f of photoFiles(s)) { const to = fileName(s).replace(/\.jpg$/, f.match(/(-\d{3,4})?\.\w+$/)[0]); if (f !== to) { renameSync(`${DIR}/${f}`, `${DIR}/${to}`); console.log(`${f} is now ${to}`); } }

const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;
const range = b => { const a = num(b.photos[0]), z = num(b.photos.at(-1)); return a === z ? `photo ${a}` : `photos ${a} ${z === a + 1 ? 'and' : 'to'} ${z}`; };
const fill = t => t.replace(/\{([\w-]+)\}/g, (_, s) => { if (!num(s)) throw new Error(`No picture called ${s}`); return `photo ${num(s)}`; });
const cap = t => t[0].toUpperCase() + t.slice(1), nums = f => ORDER.filter(f).map(num);
const gcd = (a, b) => b ? gcd(b, a % b) : a, shape = ({ w, h }) => { const g = gcd(w, h), r = `${w / g}:${h / g}`; return r === '8:5' ? '16:10' : r; };
const main = ORDER.filter(s => PHOTOS[s].kind !== 'surface'), extra = ORDER.filter(s => PHOTOS[s].kind === 'surface'), foot = ORDER.find(s => PHOTOS[s].kind === 'footer');
const none = ORDER.filter(s => !PROMPTS[s]); if (none.length) throw new Error(`No prompt written for: ${none.join(', ')}`);

const EDGE = 'EDGE TO EDGE: the photo fills the canvas to all four edges and runs off every side.';
const AVOID = 'AVOID: mirrored halves, a centred subject, matching pairs, tidy rows, a one-point straight-on view, a catalogue-perfect look, plastic-looking surfaces, illustration or 3D-render look, HDR glow, faces, invented words, a white or coloured border, frame, mat, rounded corners, drop shadow, letterbox bars, vignette, watermark, logo, sparkle or text in a corner, a photo of a printed or framed picture.';
const quote = t => t.split('\n').map(l => ('> ' + l).trimEnd()).join('\n');
const prompt = s => {
  const p = PROMPTS[s], size = `${PHOTOS[s].w} x ${PHOTOS[s].h}`;
  if (p.text) return p.text.includes('AVOID:') ? p.text : `${p.text}\n\n${AVOID}`;
  return [p.shot, `COMPOSITION: ${p.comp}`, `LIGHT: ${p.light}`, p.who, EDGE, `STYLE: real photograph, ${p.lens}, natural contrast, rich but believable colour, small signs of wear. Aspect ratio ${shape(PHOTOS[s])}, ${size}.`, AVOID].join('\n\n');
};
const entry = s => {
  const p = PROMPTS[s], o = PHOTOS[s];
  return `## ${num(s)}. \`${fileName(s)}\`\n\n**Shows:** ${o.alt}.\n\n**Where:** ${p.where}${p.crop ? ' ' + p.crop : ''}${o.grey ? ' Black and white until hovered.' : ''}\n\n**Size:** ${o.w} x ${o.h}, ${shape(o)}.\n\n${p.use ? `**How it is used:**\n${p.use}\n\n` : ''}${quote(prompt(s))}\n`;
};
const at = s => `photo ${num(s)}`;

writeFileSync('IMAGE-PROMPTS.md', `# honk: every image prompt in one file

${ORDER.length} pictures in ${BATCHES.length} batches. Photos 1 to ${main.length} are the ones the site needs, and ${at(foot)} is the moving picture in the footer. Photos ${num(extra[0])} to ${num(extra.at(-1))} are optional backgrounds.

## How to use it

1. Copy the whole quoted block under a picture into your image tool. Each block works on its own.
2. Save the result under the file name in its heading, for example \`${fileName(main[0])}\`.
3. Send it in the project at full size, or run \`npm run photos -- <folder>\` on the folder it is in. That takes the Gemini sparkle out of the corner and makes the sharp, light versions the site uses.

**File names:** each one starts with its number in this file, followed by what it shows. The numbers run from 1 to ${ORDER.length} with no gaps, so it is easy to see which pictures are still missing. The site goes by the words and ignores the number, so \`${fileName(main[0])}\` and \`${main[0]}.jpg\` both work. JPG, PNG, WebP and AVIF all work.

Sizes are the smallest that look sharp. Larger is fine in the same shape, and there is no need to compress anything first.

## Batches

Make each batch in one sitting, with the same tool and settings, so its pictures belong together.

| Batch | Photos | What must match |
|---|---|---|
${BATCHES.map((b, i) => `| ${i + 1}. ${b.name}${PHOTOS[b.photos[0]].kind === 'surface' ? ' (optional)' : ''} | ${range(b).replace(/^photos? /, '')} | ${cap(fill(b.note))} |`).join('\n')}

## How the pictures are cropped

Most photos are shown whole, in the shape given, with slightly rounded corners added by the site. These are different, and their prompts already allow for it:

- **Photos ${list([num('whole-menu-from-above'), num('motorway-goose-sign-at-night')].sort((a, b) => a - b))}** fill the whole screen. A phone shows only the middle 26% of the width of ${at('whole-menu-from-above')} and the 29% around the sign in ${at('motorway-goose-sign-at-night')}, and giant words cover the lower left.
- **Photos ${list([num('the-pondbury-window-at-3-am'), num('kitchen-line-at-full-speed')].sort((a, b) => a - b))}** run the full width and lose a little at the top and bottom on wide screens.
- **${cap(at(foot))}** shows its full width but only about the lower 60% of its height on wide screens. Phones show the full height and roughly the part from 40% to 90% of the width.
- **Photos ${num(extra[0])} to ${num(extra.at(-1))}** fill the whole screen behind words and moving objects. A phone shows about the middle 30% of the width, so they are surfaces with no single subject that could be cut in half. A thin veil of the section's colour goes over each one.

Photos ${list(nums(s => PHOTOS[s].grey))} appear in black and white first, then turn to colour under the pointer. On a phone they stay black and white. Make them in full colour, but with strong light and dark shapes.

## Rules for the edges

- The photo runs off all four sides: no border, frame, mat, rounded corners, drop shadow, letterbox bars or vignette. It must never look like a photo of a printed picture.
- A prompt cannot remove a mark that the tool itself stamps in a corner. The Gemini sparkle is the exception: \`npm run photos\` takes it out cleanly. For any other mark, make the picture again or use another tool.

## Rules for people and words

- Nobody faces the camera and no face is visible, not even a blurred one. There are people in photos ${list(nums(s => PROMPTS[s].people === 'people'))}, and only hands in photos ${list(nums(s => PROMPTS[s].people === 'hands'))}.
- Leave all signs, cups and cartons blank. Image tools misspell, and the site already says honk everywhere.

${BATCHES.map((b, i) => `---\n\n# Batch ${i + 1}: ${b.name} (${range(b)})\n\n${PHOTOS[b.photos[0]].kind === 'surface' ? 'Optional. The site already has a drawn texture here, and the photo replaces it as soon as the file is in place.\n\n' : ''}**What must match:** ${fill(b.note)}\n\n${b.photos.map(entry).join('\n')}`).join('\n')}`);
console.log(`${ORDER.length} prompts written`);
