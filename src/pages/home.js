import { img, btn, bbtn, add, x3, tape, wave, goose, food, icon } from './helpers.js';
import { MENU, PLACES, hoursText, money, byId } from '../data/menu.js';

const LANE = [
  { k: 'burgers', c: 'tomato', n: 1, id: 'big-honk', h: 'smashed loud, stacked crooked', chips: ['burnt-onion jam', 'orange cheese', 'coaster pickle'], hat: { hat: 'chef' }, list: ['the big honk', 'the small honk', 'gander melt', 'pond and garden'] },
  { k: 'fries', c: 'mustard', n: 2, id: 'dropped-fries', h: 'dropped once, famous since', chips: ['twice fried', 'high salt', 'no ketchup shame'], hat: { hat: 'cap', c: '#F0371E' }, list: ['dropped fries', 'waffle roads', 'gravy pond', 'onion hoops'] },
  { k: 'fizz', c: 'grape', n: 3, id: 'cherry-stop', h: 'four colours, zero restraint', chips: ['cherry', 'amber', 'lime', 'blue'], hat: { hat: 'shades' }, list: ['cherry stop', 'amber gamble', 'lime light', 'blue brake'] },
];
const FLAV = ['cherry-stop', 'amber-go', 'lime-light', 'blue-brake'].map(i => byId[i]);
const BELT = [['big-honk', 4], ['dropped-fries', 5], ['hoops', 6], ['pink-slip', 7], ['tenders', 8], ['bumper-pie', 9]];
const SHUT = [
  ['grill', 10, 'tomato', 'A flat top older than most of the staff. Patties are smashed once, hard, and never touched again until they let go on their own.', 'kitchen'],
  ['fryer', 11, 'mustard', 'Potatoes from Marrowfield, cut that morning, fried twice and salted from as high as the ceiling allows.', 'kitchen'],
  ['fountain', 12, 'grape', 'Four taps, four colours. You may mix them. We will not stop you and we will not help you name it.', 'fizz'],
  ['freezer', 13, 'sky', 'Soft serve in a traffic cone. It holds its shape for about four minutes, so park quickly.', 'menu'],
];
const RCPT = [['1974', 'one hut, second hand', '40.00'], ['1974', 'one fry, dropped', '0.00'], ['1974', 'one goose, hungry', '0.00'], ['1975', 'one horn, for the goose', '3.50'], ['1981', 'second window, Saltmarsh Pier', '910.00'], ['1988', 'speaker post, too loud', '62.00'], ['1988', 'complaint from Quillgate', '0.00'], ['1996', 'lane on a car park roof', '7,400.00'], ['2009', 'blue raspberry, still unexplained', '11.20'], ['2024', 'fifty years of dropped fries', '0.00']];
const STOPS = [['pondbury', 'l'], ['marrow', 'r'], ['tallow', 'l'], ['neon', 'r'], ['saltmarsh', 'l'], ['foghorn', 'r']];
const CREW = [['Odile', 'speaker', { hat: 'headset', c: '#2367E8' }, 'tomato', 'She has taken 41,000 orders and misheard nine.'], ['Baz', 'grill', { hat: 'chef' }, 'mustard', 'Smashes each patty once. Only once.'], ['Junie', 'fountain', { hat: 'shades' }, 'grape', 'Invented lime light during a power cut.'], ['Mags', 'fryer', { hat: 'cap', c: '#F0371E' }, 'pickle', 'Salts from a ladder.'], ['Tobias', 'night window', { hat: 'beanie', c: '#5B2A8C', scarf: '#F0371E' }, 'sky', 'Has not seen a morning since spring.'], ['Prudence', 'parties', { hat: 'bow', c: '#F0371E' }, 'pink', 'Can fold a paper crown in four seconds.'], ['Gerald', 'the goose', { hat: 'crown' }, 'cream', 'Owns nothing. Runs everything.']];

export const home = {
  title: 'honk: burgers, fries and fizz', theme: 'tomato',
  desc: 'A made-up drive-thru chain run by a goose. Scroll a red road that keeps changing shape, meet the menu, and honk to place an order at the end.',
  html: () => `
<section class="run" id="lane" aria-label="honk, and the drive-thru lane"><div class="stage">
  <div class="world">
    <div class="ground"></div>
    <div class="seg first" style="--bg:var(--tomato)"></div>
    <div class="panes"><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <div class="hgoose">${goose({ hat: 'none' })}</div>
    <div class="hword" aria-hidden="true"><span>h</span><span>o</span><span>n</span><span>k</span></div>
    ${LANE.map((l, i) => `
    ${i ? `<div class="seg" data-i="${i}" style="--bg:var(--${l.c})"></div>` : ''}
    <div class="word w-${l.c}" data-i="${i}">${x3(l.k)}</div><div class="disc" data-i="${i}"></div>
    <article class="sheet s-${l.c}" data-i="${i}"><i class="lip"></i><div class="sheet-f"><h2>${l.h}</h2>${img(l.n, 'sh-img')}
      <div class="ui a">${food(byId[l.id].art, byId[l.id].c)}<span>${byId[l.id].name}</span></div><div class="ui b"><b>${money(byId[l.id].price)}</b></div>
      <p class="chips">${l.chips.map(c => `<span>${c}</span>`).join('')}</p>${add(l.id, 'big')}</div></article>
    <ol class="roadlist r-${l.c}" data-i="${i}">${l.list.map(n => { const m = MENU.find(m => m.name === n); return `<li><span>${n}</span><b>${money(m.price)}</b></li>`; }).join('')}</ol>`).join('')}
  </div>
  <div class="hill"></div>
  <canvas class="burger3d" aria-hidden="true"></canvas><div class="hfall">${food('burger')}</div>
  <div class="hcopy"><h1>the burger that honks back</h1></div>
  <div class="dock"><p>Drive in, make a noise, eat something enormous.</p><a class="btn big" href="#lane" data-drive><span class="roll" data-t="start driving"><span>start driving</span></span></a></div>
  ${LANE.map((l, i) => `<div class="side ${i % 2 ? 'r' : 'l'}" data-i="${i}">${goose(l.hat)}</div>`).join('')}
  <ol class="rail" aria-hidden="true">${LANE.map(() => '<li></li>').join('')}</ol>
</div></section>

<section class="pour" id="pour" aria-label="Fizz flavours"><div class="pour-st">
  <canvas aria-hidden="true"></canvas>
  <div class="pour-l">${FLAV.map(f => `<h2><span>${f.name.replace(' ', ' <br>')}</span></h2>`).join('')}</div>
  <div class="pour-r">${FLAV.map(f => `<div><p>${f.d}</p>${add(f.id)}</div>`).join('')}</div>
</div></section>

<section class="belt" id="belt"><div class="belt-st">
  <div class="belt-h"><h2 data-kin>round it goes</h2><p>Six favourites on one belt. Drag it, or keep scrolling and let it come to you.</p></div>
  <div class="belt-3d"><div class="belt-ring"><i></i><i></i><i></i><i></i></div>${BELT.map(([id, n], i) => `<div class="plate" data-i="${i}">${img(n, 'duo')}</div>`).join('')}</div>
  <div class="belt-d" aria-live="off">${BELT.map(([id]) => `<div><h3>${byId[id].name}</h3><p>${byId[id].d}</p><div class="row"><b>${money(byId[id].price)}</b>${add(id)}</div></div>`).join('')}</div>
</div></section>

<div class="tapes">${tape([['smash', 'burger'], ['salt', 'fries'], ['fizz', 'cup', '#E0173F'], ['honk', 'cone']], 't1')}${tape([['no goose was served', 'waffle'], ['one was hired', 'shake', '#FF9EC7'], ['open late', 'hoops'], ['drive slowly', 'pie']], 't2 rev')}</div>

<section class="shut" id="counters"><div class="wrap"><h2 class="big" data-split>four hatches,<br>one very hot room</h2></div>
  <div class="shut-row" data-shut>${SHUT.map(([t, n, c, d, h], i) => `<div class="hatch h-${c}${i ? '' : ' on'}"><button type="button" aria-expanded="${!i}" aria-label="Open the ${t}"></button>${img(n, 'fill')}<div class="slats">${'<i></i>'.repeat(9)}</div><div class="hatch-t"><h3>${t}</h3><div class="hatch-d"><p>${d}</p>${btn('look inside', h + '.html', 'sm')}</div></div></div>`).join('')}</div>
</section>

<section class="rcpt" id="receipt"><div class="rcpt-st">
  <div class="rcpt-w l" aria-hidden="true">one <br>fry</div><div class="rcpt-w r" aria-hidden="true">one <br>goose</div>
  <div class="printer"><i></i></div>
  <div class="paper-m"><div class="paper"><div class="paper-in"><h2>it began with a fry</h2><p>Pondbury, window 1<br>Served by: a goose</p>
    <ul>${RCPT.map(([y, t, p]) => `<li><b>${y}</b><span>${t}</span><em>${p}</em></li>`).join('')}</ul>
    <p class="tot"><span>total</span><b>one goose</b></p><div class="barcode"></div><p>Keep this receipt. The goose will ask.</p>${btn('read the story', 'story.html')}</div></div></div>
  <div class="rcpt-g">${goose({ hat: 'bow', c: '#F0371E' })}</div>
</div></section>

<section class="tun" id="night"><div class="tun-st"><div class="tun-w">
  ${Array.from({ length: 12 }, (_, i) => `<i class="fr" data-z="${i}"></i>`).join('')}
  ${[14, 15, 16, 17, 18, 19].map((n, i) => `<div class="tp" data-i="${i}">${img(n, 'duo')}</div>`).join('')}
  ${['after', 'midnight', 'we glow'].map((w, i) => `<div class="tw" data-i="${i}">${w}</div>`).join('')}
  <div class="tun-end"></div></div>
  <div class="tun-c"><h2>after midnight, we glow</h2><p>The Pondbury window has not closed since 1974. Bring the light with you.</p>${btn('stay up with us', 'night-shift.html')}</div>
</div></section>

<section class="map" id="map"><div class="wrap map-h"><h2 class="big" data-split>follow the road.<br>it knows a window</h2></div>
  <div class="map-b"><svg viewBox="0 0 1000 1900" aria-hidden="true"><path class="rd o"/><path class="rd a"/><path class="rd d"/><g class="car"><path fill="#1B100C" d="M-46 6h92v14h-92z"/><path fill="#F0371E" stroke="#1B100C" stroke-width="6" stroke-linejoin="round" d="M-52 8v-16q0-8 10-9l14-3 14-18h30l18 19 14 3q8 2 8 10v14Z"/><path fill="#FFF3DC" stroke="#1B100C" stroke-width="5" d="M-20-20l9-12h18l12 12Z"/><circle cx="-28" cy="12" r="12" fill="#1B100C"/><circle cx="30" cy="12" r="12" fill="#1B100C"/><circle cx="-28" cy="12" r="4" fill="#FFF3DC"/><circle cx="30" cy="12" r="4" fill="#FFF3DC"/></g></svg>
  ${STOPS.map(([id, s], i) => { const p = PLACES.find(p => p.id === id); return `<article class="stop ${s}${p.img ? ' has' : ''}" data-i="${i}"><div class="stop-c" data-tilt="7">${p.img ? img(p.img) : ''}<h3>${p.name}</h3><p>${p.note}</p><div class="more"><div><p><b>${p.addr}</b><br>${hoursText(p.hours)}</p></div></div></div></article>`; }).join('')}
  </div><div class="wrap map-f">${btn('see all eight windows', 'locations.html', 'big')}</div>
</section>

<section class="flk" id="flock">${wave('orange')}<div class="wrap"><h2 class="big" data-split>meet the flock</h2></div>
  <div class="flk-row">${CREW.map(([n, r, g, c, q]) => `<button type="button" class="bird b-${c}" data-bird aria-label="${n}, ${r}. ${q}"><i class="col"></i><span class="say">${q}</span>${goose(g)}<span class="nm"><b>${n}</b>${r}</span></button>`).join('')}</div>
</section>

<section class="ord" id="order"><div class="wrap ord-g">
  <div class="ord-l"><h2 class="big" data-kin>ready? honk.</h2>
    <div class="tabs" role="group" aria-label="Menu groups">${['burgers', 'chicken', 'fries', 'fizz', 'shakes', 'sweet'].map((c, i) => `<button type="button" data-cat="${c}" aria-pressed="${!i}">${c}</button>`).join('')}</div>
    <div class="picks">${MENU.map(m => `<button type="button" class="pick" data-add="${m.id}" data-c="${m.cat}" style="--c:${m.c}"${m.cat === 'burgers' ? '' : ' hidden'}>${food(m.art, m.c)}<span><b>${m.name}</b>${money(m.price)}</span><em>${icon.plus}</em></button>`).join('')}</div></div>
  <div class="ord-r"><div class="tray"><div class="tray-in" data-tray></div><p class="tray-e">Your tray is empty. The goose is watching.</p></div>
    <ul class="bill" data-bill></ul>
    <div class="ord-f"><label for="where">Pick up from</label><select id="where">${PLACES.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}</select><p class="sum"><span>total</span><b data-total>$0.00</b></p></div>
    <button type="button" class="hold" data-hold><i></i><span>hold to honk</span></button>
    <p class="ord-n">No card, no charge, no actual burger. honk is a made-up restaurant.</p>
  </div></div>
  <div class="done" hidden role="dialog" aria-modal="true" aria-label="Order placed"><div class="done-in"><div class="done-g">${goose({ hat: 'headset', c: '#2367E8' })}</div><h2>honk heard</h2><p data-done></p><div class="bar90"><i></i></div>${bbtn('order again', 'data-again')}</div></div>
</section>`,
};
