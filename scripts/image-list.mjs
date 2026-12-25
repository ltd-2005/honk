import { writeFileSync } from 'node:fs';
import { IMAGES } from '../src/data/images.js';
writeFileSync('IMAGES.md', `# The 50 photos\n\nSave each photo as a JPEG with the exact file name below and drop it into \`public/images/\`, replacing the placeholder. Nothing else needs changing. Shapes are cropped to fit, so keep the subject away from the edges.\n\n| File | Page and section | Size | What it should show |\n|---|---|---|---|\n${IMAGES.map(([w, h, p, t], i) => `| img-${String(i + 1).padStart(2, '0')}.jpg | ${p} | ${w} x ${h} | ${t} |`).join('\n')}\n`);
