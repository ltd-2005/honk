// Every picture on the site. A picture is known by its slug. Its number comes from BATCHES below, so
// moving a slug there renumbers everything: run `npm run prompts` afterwards to rename the files and rewrite IMAGE-PROMPTS.md.
// w, h: shape. page, alt: where it is and what it shows. grey: black and white until hovered.
// focus: the part to keep, left to right, where a narrow screen cuts the sides off. The middle if left out.
// small: how wide it is shown, for the pictures that never fill the screen. They also get a smaller file.
// kind 'footer' is the pond picture. kind 'surface' is an optional photo that takes over from a baked texture:
// css is the section it fills, veil is laid over it so the words stay readable.
// opens: the page whose first screen it fills, where it is fetched right away.
export const PHOTOS = {
  'the-pondbury-window-at-3-am': { w: 1800, h: 1000, page: 'the night shift', alt: 'The Pondbury window at 3 am, light on the road' },
  'drive-thru-lane-at-2-am': { w: 1500, h: 1000, page: 'home, tunnel', alt: 'Drive-thru lane at 2 am, wet tarmac', grey: true },
  'car-at-the-speaker-post': { w: 1600, h: 1000, page: 'drive-thru', alt: 'A car at the speaker post, tail lights on', small: '(max-width:900px) 92vw, 54vw' },
  'cook-passing-a-bag-out-of-the-window': { w: 1500, h: 1000, page: 'home, tunnel', alt: 'Cook seen from behind, passing a bag out of the window', grey: true },
  'taxi-light-by-the-order-speaker': { w: 1500, h: 1000, page: 'home, tunnel', alt: 'Taxi roof light beside the order speaker', grey: true },
  'neon-goose-sign-half-lit': { w: 1500, h: 1000, page: 'home, tunnel', alt: 'Neon goose sign, half lit', grey: true },
  'two-friends-eating-on-a-car-bonnet': { w: 1500, h: 1000, page: 'home, tunnel', alt: 'Two friends eating on a car bonnet, backs to camera', grey: true },
  'night-crew-on-the-back-step': { w: 1600, h: 1000, page: 'flock', alt: 'The night crew on the back step, seen from behind', grey: true, small: '(max-width:900px) 92vw, 54vw' },
  'steam-rolling-off-the-grill-hood': { w: 1500, h: 1000, page: 'home, tunnel', alt: 'Steam rolling off the grill hood', grey: true },
  'kitchen-line-at-full-speed': { w: 1600, h: 1000, page: 'kitchen', alt: 'The line at full speed, motion blur on the hands' },
  'pondbury-drive-thru-across-the-pond': { kind: 'footer', w: 2400, h: 1000, page: 'every page, footer', alt: 'The Pondbury drive-thru lit up at dusk on the far bank of a pond' },
  'tallow-hill-rooftop-lane-at-dusk': { w: 1200, h: 900, page: 'home, map', alt: 'Tallow Hill rooftop lane at dusk', small: '(max-width:900px) 46vw, 28vw' },
  'honk-truck-lit-up-in-a-field': { w: 1600, h: 1000, page: 'parties', alt: 'The honk truck lit up in a field', small: '(max-width:900px) 92vw, 54vw' },
  'motorway-goose-sign-at-night': { w: 1600, h: 1000, page: 'locations', alt: 'The motorway sign at night', focus: '68%' },
  'pondbury-drive-thru-from-across-the-road': { w: 1200, h: 900, page: 'home, map', alt: 'The Pondbury drive-thru from across the road', small: '(max-width:900px) 46vw, 28vw' },
  'saltmarsh-pier-kiosk-with-gulls': { w: 1200, h: 900, page: 'home, map', alt: 'Saltmarsh Pier kiosk with gulls', small: '(max-width:900px) 46vw, 28vw' },
  'goose-in-front-of-a-hatchback': { w: 1000, h: 1250, page: 'story', alt: 'A goose standing in front of a hatchback', grey: true },
  'parking-lot-with-one-red-car': { w: 1500, h: 1000, page: 'gallery', alt: 'Parking lot from above, one red car', grey: true, small: '(max-width:900px) 92vw, 54vw' },
  'hand-painting-the-goose-sign': { w: 1000, h: 1250, page: 'journal', alt: 'Hand painting the goose sign', grey: true },
  'whole-menu-from-above': { w: 1800, h: 1000, page: 'menu', alt: 'The whole menu laid out from above, messy' },
  'big-honk-cut-in-half': { w: 1000, h: 1250, page: 'the big honk', alt: 'Cross-section of the burger, cut in half' },
  'fizz-pouring-over-ice': { w: 1200, h: 1500, page: 'fizz lab', alt: 'Fizz pouring over ice, macro' },
  'fries-standing-on-end': { w: 1200, h: 1500, page: 'gallery', alt: 'Fries standing on end, hard shadow' },
  'row-of-shakes-one-missing': { w: 1500, h: 1000, page: 'gallery', alt: 'Row of shakes, one missing', grey: true, small: '(max-width:900px) 92vw, 54vw' },
  'pickle-slice-held-up-to-the-light': { w: 1000, h: 1000, page: 'gallery', alt: 'Pickle slice held up to the light' },
  'lawn-from-above': { kind: 'surface', w: 2560, h: 1600, page: 'home, receipt', alt: 'Lawn from above', css: '.rcpt-st', veil: 'rgba(8,40,20,.18)' },
  'red-check-picnic-cloth': { kind: 'surface', w: 2560, h: 1600, page: 'home, order', alt: 'Red check picnic cloth', css: '.ord', veil: 'rgba(255,243,220,.62)' },
  'condensation-on-purple-glass': { kind: 'surface', w: 2560, h: 1600, page: 'home, pour', alt: 'Condensation on purple glass', css: '.pour-st::before', veil: 'rgba(60,20,100,.3)' },
  'blue-glazed-kitchen-tiles': { kind: 'surface', w: 2560, h: 1600, page: 'home, belt', alt: 'Blue glazed kitchen tiles', css: '.belt-st', veil: 'rgba(20,60,160,.3)' },
  'sesame-bun-close-up': { kind: 'surface', w: 2560, h: 1600, page: 'the menu', alt: 'Sesame bun, close up', css: '.mn-hero', veil: 'rgba(255,183,27,.2)', opens: 'menu' },
  'seasoned-steel-griddle': { kind: 'surface', w: 2560, h: 1600, page: 'the big honk', alt: 'Seasoned steel griddle', css: '.bh-st', veil: 'rgba(20,10,6,.45)' },
  'wet-asphalt-neon': { kind: 'surface', w: 2560, h: 1600, page: 'the drive-thru', alt: 'Wet asphalt and neon', css: '.dt', veil: 'rgba(12,8,7,.42)', opens: 'drive-thru' },
  'night-sky-over-pondbury': { kind: 'surface', w: 2560, h: 1600, page: 'the night shift', alt: 'Night sky over Pondbury', css: '.ns-h', veil: 'rgba(12,8,7,.3)', opens: 'night-shift' },
};

// The order the pictures are made in, and so their numbers. A batch is made in one sitting. {slug} in a note turns into that picture's number.
export const BATCHES = [
  { name: 'Pondbury after dark', note: 'the same restaurant on the same rainy night: wet tarmac, pink and red neon, warm yellow window light and near-black shadows. Make {the-pondbury-window-at-3-am} first and give it to your image tool as the reference for the building in all the others, here and in later batches.', photos: [
    'the-pondbury-window-at-3-am',
    'drive-thru-lane-at-2-am',
    'car-at-the-speaker-post',
    'cook-passing-a-bag-out-of-the-window',
    'taxi-light-by-the-order-speaker',
    'neon-goose-sign-half-lit',
    'two-friends-eating-on-a-car-bonnet',
    'night-crew-on-the-back-step',
  ] },
  { name: 'Inside the Pondbury kitchen', note: 'the same kitchen: brushed steel, square cream wall tiles with a tomato-red stripe, warm lamps and real grease and steam.', photos: [
    'steam-rolling-off-the-grill-hood',
    'kitchen-line-at-full-speed',
  ] },
  { name: 'Lit up at dusk', note: 'late dusk: deep violet at the top of the sky, magenta, then a thin band of burnt orange, with warm yellow electric light. The restaurant in {pondbury-drive-thru-across-the-pond} is the one from {the-pondbury-window-at-3-am}.', photos: [
    'pondbury-drive-thru-across-the-pond',
    'tallow-hill-rooftop-lane-at-dusk',
    'honk-truck-lit-up-in-a-field',
    'motorway-goose-sign-at-night',
  ] },
  { name: 'Out and about by day', note: 'soft natural daylight, slightly faded colour, the feel of one roll of film from one spring week. The restaurant in {pondbury-drive-thru-from-across-the-road} is the one from {the-pondbury-window-at-3-am}.', photos: [
    'pondbury-drive-thru-from-across-the-road',
    'saltmarsh-pier-kiosk-with-gulls',
    'goose-in-front-of-a-hatchback',
    'parking-lot-with-one-red-car',
    'hand-painting-the-goose-sign',
  ] },
  { name: 'Food in hard light', note: 'one hard, sunny light from the upper left with crisp shadows, saturated paper colours, and food that looks cooked and eaten, not modelled. The dishes must match the food already on the site.', photos: [
    'whole-menu-from-above',
    'big-honk-cut-in-half',
    'fizz-pouring-over-ice',
    'fries-standing-on-end',
    'row-of-shakes-one-missing',
    'pickle-slice-held-up-to-the-light',
  ] },
  { name: 'Picnic in daylight', note: 'the same warm mid-morning sun, coming from the upper left.', photos: [
    'lawn-from-above',
    'red-check-picnic-cloth',
  ] },
  { name: 'Cold and clean', note: 'cool, crisp light on wet or glossy surfaces.', photos: [
    'condensation-on-purple-glass',
    'blue-glazed-kitchen-tiles',
  ] },
  { name: 'Hot kitchen surfaces', note: 'warm, low light raking across food and steel.', photos: [
    'sesame-bun-close-up',
    'seasoned-steel-griddle',
  ] },
  { name: 'Night surfaces', note: 'the same night, lit only by neon and the glow of the town.', photos: [
    'wet-asphalt-neon',
    'night-sky-over-pondbury',
  ] },
];

export const ORDER = BATCHES.flatMap(b => b.photos);
export const num = slug => ORDER.indexOf(slug) + 1;
export const fileName = slug => `${num(slug)}-${slug}.jpg`;
const odd = [...ORDER.filter((s, i) => !PHOTOS[s] || ORDER.indexOf(s) !== i), ...Object.keys(PHOTOS).filter(s => !ORDER.includes(s))];
if (odd.length) throw new Error(`Each photo must be in exactly one batch: ${odd.join(', ')}`);
