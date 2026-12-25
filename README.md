**Live site: https://ltd-2005.github.io/honk/**

# honk

A made-up drive-thru chain run by a goose. One main page with nine sections, plus twelve nested pages.

- `npm install`, then `npm run dev` to work on it, `npm run build` to make `dist/`. Every push to `main` builds the site and publishes it to the `gh-pages` branch.
- Photos: see `IMAGES.md` for the slots and `IMAGE-PROMPTS.md` for every image prompt. The slots are in `src/data/images.js`, and the build stops if one is unused or used twice.
- `npm run placeholders` redraws every placeholder file and overwrites whatever is in `public/images`. Add numbers to redraw only those: `npm run placeholders -- 14 20`.
- Backgrounds: every texture is a small seamless tile drawn by `npm run textures` (see `scripts/textures.mjs`) and placed in `src/css/textures.css`. Eight of them can be swapped for real photos: see `IMAGE-PROMPTS.md`.
- Words, menu, prices and towns: `src/data/menu.js`, `src/pages/home.js`, `src/pages/inner.js`.
- Motion: `src/js/home.js` (main page), `src/js/pages.js` (nested pages), `src/js/burger.js` (3D burger), `src/js/liquid.js` (fizz).
- Footer: `src/pages/foot.js`, `src/css/foot.css` and `src/js/foot.js`. The bun is a render (see the next line). The pond is one photo, `public/images/footer-pond.jpg`, moved and reflected by a small shader. `node scripts/footer-placeholder.mjs` redraws its stand-in.
- 3D food: every burger, drink and side is sculpted in code with Blender (`scripts/3d`, how-to in `scripts/3d/README.md`). The live burger is `public/models/burger.glb`, with `burger-lite.glb` for phones and slower computers. The cut-outs are in `public/food`, and the fizz cup is a stack of rendered layers (`public/models/cup-*.webp`) with live liquid between them. None of these count as photo slots.
- Speed: the 3D model loads first, then the photos, nearest first. A slow graphics chip gets a simpler shadow and a calmer footer pond, never a blurrier picture. `?quality=0`, `1` or `2` forces a level. `public/sw.js` keeps models, food and textures on the visitor's device: change the number in it after replacing one of those files. `?nosw` turns it off.
- Type: Anybody for headlines, Gabarito for everything else. Both are open licensed and self-hosted.
- The order flow is pretend: it keeps the tray in the visitor's own browser and sends nothing.
