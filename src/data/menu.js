export const MENU = [
  { id: 'big-honk', cat: 'burgers', name: 'the big honk', price: 8.4, art: 'burger', c: '#F0371E', d: 'Two smashed patties, burnt-onion jam, orange cheese, and a pickle the size of a coaster.', heat: 1, kcal: 780 },
  { id: 'small-honk', cat: 'burgers', name: 'the small honk', price: 5.2, art: 'slider', c: '#F0371E', d: 'One patty, one pickle, mustard. For people who say they are not that hungry.', heat: 0, kcal: 410 },
  { id: 'gander-melt', cat: 'burgers', name: 'gander melt', price: 7.9, art: 'melt', c: '#C8441B', d: 'Patty pressed between two slices of griddled milk bread with far too much cheese.', heat: 0, kcal: 720 },
  { id: 'pond-garden', cat: 'burgers', name: 'pond and garden', price: 7.4, art: 'veg', c: '#1E7A46', d: 'Crisped mushroom and barley patty, dill mayo, a lot of lettuce.', heat: 0, kcal: 540 },
  { id: 'tenders', cat: 'chicken', name: 'loud tenders', price: 6.1, art: 'tenders', c: '#E8790C', d: 'Five craggy strips. You can hear the crunch from the next car.', heat: 1, kcal: 610 },
  { id: 'clucker', cat: 'chicken', name: 'the tall clucker', price: 7.6, art: 'burger2', c: '#E8790C', d: 'Buttermilk chicken, hot honey, slaw. Needs two hands and a plan.', heat: 2, kcal: 690 },
  { id: 'dropped-fries', cat: 'fries', name: 'dropped fries', price: 3.1, art: 'fries', c: '#F6A800', d: 'The ones that started it. Twice fried, salted from a great height.', heat: 0, kcal: 380 },
  { id: 'waffle-roads', cat: 'fries', name: 'waffle roads', price: 3.9, art: 'waffle', c: '#F6A800', d: 'Lattice cut, so every fry carries its own puddle of sauce.', heat: 0, kcal: 430 },
  { id: 'gravy-pond', cat: 'fries', name: 'gravy pond', price: 4.8, art: 'pond', c: '#8A4B1D', d: 'Fries, curds and brown gravy in a bowl deep enough to paddle in.', heat: 0, kcal: 650 },
  { id: 'hoops', cat: 'fries', name: 'onion hoops', price: 3.6, art: 'hoops', c: '#E8790C', d: 'Six hoops in beer batter. The smallest fits a thumb.', heat: 0, kcal: 340 },
  { id: 'cherry-stop', cat: 'fizz', name: 'cherry stop', price: 2.6, art: 'cup', c: '#E0173F', d: 'Sour cherry and black pepper. Stops you at the first sip.', heat: 0, kcal: 120 },
  { id: 'amber-go', cat: 'fizz', name: 'amber gamble', price: 2.6, art: 'cup', c: '#FF9A1F', d: 'Burnt orange and ginger. Speed up or slow down, your call.', heat: 0, kcal: 110 },
  { id: 'lime-light', cat: 'fizz', name: 'lime light', price: 2.6, art: 'cup', c: '#3FAE3A', d: 'Lime, cucumber and a pinch of salt. Go, go, go.', heat: 0, kcal: 90 },
  { id: 'blue-brake', cat: 'fizz', name: 'blue brake', price: 2.8, art: 'cup', c: '#2367E8', d: 'Blue raspberry, which is not a fruit. We asked around.', heat: 0, kcal: 130 },
  { id: 'pothole', cat: 'shakes', name: 'the pothole', price: 4.9, art: 'shake', c: '#6B3A22', d: 'Chocolate malt with chunks at the bottom you only find by accident.', heat: 0, kcal: 640 },
  { id: 'pink-slip', cat: 'shakes', name: 'pink slip', price: 4.9, art: 'shake', c: '#FF9EC7', d: 'Strawberry, buttermilk, crushed wafer. Thick enough to fire a straw.', heat: 0, kcal: 590 },
  { id: 'bumper-pie', cat: 'sweet', name: 'bumper pie', price: 3.2, art: 'pie', c: '#C8441B', d: 'Hot apple pie in a sleeve. The filling is lava. We mean it.', heat: 0, kcal: 320 },
  { id: 'cone', cat: 'sweet', name: 'traffic cone', price: 2.1, art: 'cone', c: '#FF7A1F', d: 'Soft serve in a bright orange wafer. Do not leave on road.', heat: 0, kcal: 240 },
];
export const byId = Object.fromEntries(MENU.map(m => [m.id, m]));
export const money = n => '$' + n.toFixed(2);

export const PLACES = [
  { id: 'pondbury', name: 'Pondbury', addr: '1 Reedmace Road', note: 'The original. The goose still visits.', hours: [0, 24], lanes: 2, x: 24, y: 70, img: 'pondbury-drive-thru-from-across-the-road' },
  { id: 'saltmarsh', name: 'Saltmarsh Pier', addr: 'Kiosk 9, North Boards', note: 'Walk-up window. Hold on to your fries.', hours: [10, 23], lanes: 0, x: 79, y: 30, img: 'saltmarsh-pier-kiosk-with-gulls' },
  { id: 'tallow', name: 'Tallow Hill', addr: 'Level 5, Ember Street', note: 'A drive-thru on a car park roof.', hours: [11, 2], lanes: 1, x: 47, y: 45, img: 'tallow-hill-rooftop-lane-at-dusk' },
  { id: 'quillgate', name: 'Quillgate', addr: '88 Feather Lane', note: 'Our quietest speaker, by order of the council.', hours: [8, 22], lanes: 1, x: 14, y: 33 },
  { id: 'drizzle', name: 'Lower Drizzle', addr: 'Junction 14 Services', note: 'Four lanes. Six on Fridays.', hours: [0, 24], lanes: 4, x: 60, y: 76 },
  { id: 'marrow', name: 'Marrowfield', addr: '3 Allotment Row', note: 'Opposite the farm that grows the potatoes.', hours: [9, 22], lanes: 1, x: 37, y: 17 },
  { id: 'neon', name: 'Neon Parade', addr: '210 Lantern Avenue', note: 'Open late, looks best after midnight.', hours: [17, 5], lanes: 2, x: 67, y: 54 },
  { id: 'foghorn', name: 'Foghorn Bay', addr: 'The Old Ferry Ramp', note: 'Boats may order on channel 16.', hours: [7, 21], lanes: 1, x: 88, y: 62 },
];
export const isOpen = (p, h = new Date().getHours()) => { const [a, b] = p.hours; return b > 24 || a === 0 && b === 24 ? true : a < b ? h >= a && h < b : h >= a || h < b; };
export const hoursText = ([a, b]) => { if (a === 0 && b === 24) return 'Open 24 hours'; const f = h => (h % 12 || 12) + (h % 24 < 12 ? ' am' : ' pm'); return f(a) + ' to ' + f(b); };

export const PAGES = [
  ['story', 'our story', 'One dropped fry, one goose, fifty years.', 'tomato'],
  ['menu', 'the menu', 'Eighteen things, all of them hot or cold.', 'mustard'],
  ['big-honk', 'the big honk', 'Our loudest burger, taken apart.', 'ink'],
  ['fizz', 'fizz lab', 'Mix your own and name it something silly.', 'grape'],
  ['kitchen', 'the kitchen', 'Ninety seconds from honk to bag.', 'orange'],
  ['flock', 'the flock', 'The people behind the window.', 'sky'],
  ['drive-thru', 'the drive-thru', 'Three lanes and one rule.', 'night'],
  ['parties', 'parties', 'We bring the truck, the grill and the goose.', 'pink'],
  ['gallery', 'the gallery', 'Pictures from both sides of the window.', 'cream'],
  ['locations', 'find a honk', 'Eight windows, always one open.', 'pickle'],
  ['journal', 'the honk times', 'News, mostly true.', 'mustard'],
  ['night-shift', 'the night shift', 'One long night at the Pondbury window.', 'night'],
];
