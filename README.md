**Live site: https://ltd-2005.github.io/honk/**

# honk

A made-up drive-thru chain run by a goose. One main page with nine sections, plus twelve nested pages.

- `npm install`, then `npm run dev` to work on it, `npm run build` to make `dist/`. Every push to `main` builds the site and publishes it to the `gh-pages` branch.
- Photos: every prompt is in `IMAGE-PROMPTS.md`, grouped into batches that are made in one sitting. File names start with the photo's number, counted in batch order from 1 with no gaps, then say what it shows. The list and the batches are in `src/data/images.js` and the prompts in `src/data/prompts.js`. After changing either, run `npm run prompts`: it renames the files to their new numbers and rewrites `IMAGE-PROMPTS.md`. The build stops if a photo is missing, unused or used twice.
- To add or replace photos, put the originals in any folder and run `npm run photos -- <folder>` (needs Python with Pillow 11.3 or newer and numpy). It finds each one by the words in its name, takes the Gemini sparkle out of the corner by undoing the overlay, and writes the web versions to `public/images`: AVIF, WebP for older browsers, and a smaller AVIF for the ones that are shown small. Quality is measured against the original, not guessed. Originals are not kept in the repo.
- `npm run placeholders` draws a stand-in for any photo that has no file yet. It never touches real ones.
- Backgrounds: every texture is a small seamless tile drawn by `npm run textures` (see `scripts/textures.mjs`) and placed in `src/css/textures.css`. Eight of them give way to a real photo when one is in `public/images`, and all eight are.
- Words, menu, prices and towns: `src/data/menu.js`, `src/pages/home.js`, `src/pages/inner.js`.
- Motion: `src/js/home.js` (main page), `src/js/pages.js` (nested pages), `src/js/burger.js` (3D burger), `src/js/liquid.js` (fizz).
- Footer: `src/pages/foot.js`, `src/css/foot.css` and `src/js/foot.js`. The bun is a render (see the next line). The pond is one photo, `pondbury-drive-thru-across-the-pond`, moved and reflected by a small shader. `node scripts/footer-placeholder.mjs` draws a stand-in if that photo is missing.
- 3D food: every burger, drink and side is sculpted in code with Blender (`scripts/3d`, how-to in `scripts/3d/README.md`). The live burger is `public/models/burger.glb`, with `burger-lite.glb` for phones and slower computers. The cut-outs are in `public/food`, and the fizz cup is a stack of rendered layers (`public/models/cup-*.webp`) with live liquid between them. None of these count as photo slots.
- Speed: the 3D model loads first, then every photo on the page, nearest first, long before it is scrolled to. A tiny blurred preview holds its place. A slow graphics chip gets a simpler shadow and a calmer footer pond, never a blurrier picture. `?quality=0`, `1` or `2` forces a level. `public/sw.js` keeps models, food, textures and photos on the visitor's device: change the number in it after replacing a model, food or texture file. Photos look after themselves. `?nosw` turns it off.
- Type: Anybody for headlines, Gabarito for everything else. Both are open licensed and self-hosted.
- The order flow is pretend: it keeps the tray in the visitor's own browser and sends nothing.
