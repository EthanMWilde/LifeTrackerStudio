'use strict';
{
const $ = id => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)');
const make = (tag, name, style) => { const el = document.createElement(tag); if (name) el.className = name; if (style) el.style.cssText = style; return el; };

/* ---------- The game's towns ---------- */
const KEYS = ['main','mainDark','mid','light','tint','line','skyTop','skyBottom','onSky','ground','patch','earth','road','kerb','mark'];
const TOWNS = {
  meadow: ['Meadow Town','2C6EB8 17457C 86B7E4 C3DEF5 E7F2FC 1D3A5C 9FD8F5 E6F7E4 17457C A6DB83 92CD70 B98455 FBEBC8 D9B881 E2C591'],
  candy: ['Candy Town','C23A80 7F1E50 F0A8CB FAD3E5 FEEFF6 541335 FFC2DD FFF6E0 7F1E50 C4EDD6 AFE2C6 8A5638 FFE9C4 D99A5E F3C48E'],
  toadstool: ['Toadstool Wood','8E3F9C 5B2366 D0A3D9 E9D2EE F8EFFA 3D1546 BFC9F5 EFF9DC 4A1C55 86C98E 74B97E 7E5C48 EBDDC2 A98C68 CDB78F'],
  spooky: ['Spooky Hollow','B5520F 713006 E8AF80 F6D8BE FDF1E6 43200A 2B2050 7A5596 FBF0FF 9DAF92 8CA083 5F4B63 DCD0E2 85749A B6A6C6'],
  city: ['City','4B4F9C 2C2F66 A3A6DB D2D4F2 EEEEFB 272A55 FFD0A8 FFF0E2 5B2F2A D9DCE6 C9CDDB 8D8FA8 6F7490 F4F4F8 F6D978'],
  cosy: ['Cosy Village','9A5530 643216 DDB08C F1D9C2 FBF0E5 4F2A15 F9D7DC FFF6E0 643216 C5D98A B3CB74 A87850 DDBF94 B08E62 C5A272'],
  suburbia: ['Suburbia','16807A 0B514D 8CCFC6 C4E8E2 E6F6F3 123F3D A8E3E6 FFF3DC 0B514D B7E08A A3D275 B58A60 D9D6D2 FBF8F1 FFFFFF'],
  market: ['Market Town','B23A48 741F2B E6A3A8 F6D2D3 FDEEEE 4F1A22 FFE0A6 FFF6E3 741F2B B9D98F A7CB7A A9744A EFD9C0 C69C78 D3AE8C'],
  canal: ['Canal Town','1F7FA6 0F4F6B 8CCBE2 C6E7F2 E8F6FB 123F55 8ED6F0 FFE9C9 0F4F6B F0DFB8 E7D2A3 B98A5E FFF8EA CDAE83 DCC59F'],
  medieval: ['Medieval Town','5B4A8A 372B59 B3A6D6 DAD3EE F1EEF9 2E2449 C9C3EC FBEBD8 372B59 9CC67E 8ABA6C 8E6B4B D0A875 A47C50 B58A58'],
  industrial: ['Industrial District','9C5B1E 633609 DDB482 F1DBBD FBF2E5 46290D D5DCE4 FBE8CF 46290D C9CDB4 BABFA2 8A7461 8B8F98 E6E1D6 FFD766'],
  snowy: ['Snowy Village','2E77AE 184A70 9CCBE8 CFE6F5 EDF6FC 173D5C B4CFEF FBEAF0 184A70 F1F7FC DDEAF5 9FB4C8 AFC4DA FAFCFF FFFFFF'],
  future: ['Futuristic City','6A3FC2 40217F BBA3EC DFD3F8 F4EFFD 33196B B9A7F5 D5F7F6 33196B CFE9E8 BCDEDF 7C77B0 474B78 EDF1FF 7CF0E6'],
  seaside: ['Seaside Town','0F86A8 07546B 86D0E0 C3E9F1 E7F7FA 0B4052 86D9F2 FFF3D6 07546B FBE6B4 F5DAA0 D3A566 D9B488 FFF6E2 F3DDBB'],
  country: ['Countryside','4B7F2C 2C5215 AFD18C D5E9BF F0F8E7 274113 A9DCF2 FFF6D2 2C5215 B4D66E E3CF76 9A6B3F D9B07A AE8250 C89B63'],
  roman: ['Ancient Rome','A63D33 6D221B E0A89B F3D3C9 FCF0EB 4B1812 A8D8EE FFEBC8 6D221B DDD59B CFC787 B58A5C EAE0CC B3A286 BFAF92'],
  japan: ['Japanese Town','B8434E 79242E EBA9B0 F8D5D8 FEF0F1 4E1920 F7C9D6 FFF5E8 79242E C4D9A4 B4CC92 94694B DEDAD2 9C948A B2ABA0'],
  alpine: ['Mountain Railway','2F6F5E 17463A 97C9BA CBE6DD EAF6F2 143A30 9CCDF0 F2F7EE 17463A 9FD08A 8CC077 7F7468 B9A58E 6F5B49 8A7460'],
  moon: ['Moon Colony','4E4A9E 2B2866 A9A6DE D5D3F2 EFEEFB 25234F 1D1B45 5A4C93 F3EEFF C9CBDB B8BACF 7B7D99 EDEEF6 8F92AE B4B7CF'],
};
// The path's level that brings each of them. The first two are there from the start, and the dog comes with the Style Pack.
const CREW = [['From the start',['girl','Postie Poppy'],['boy','Postie Pip']],['Style Pack',['pup','Postie Pup']],['Level 250',['girlbike',"Poppy's Bicycle"],['boybike',"Pip's Bicycle"]],['Level 500',['girlmoped',"Poppy's Moped"],['boymoped',"Pip's Moped"]],
  ['Level 750',['van','Post Van']],['Level 1000',['robot','Robot Postie']],['Level 1250',['snail','Postie Snail']],['Level 1500',['girlspace','Space Poppy'],['boyspace','Space Pip']]];

function sky(dark) {
  const cloud = (x, y, k) => `<g transform='translate(${x} ${y}) scale(${k})'><ellipse cx='0' cy='0' rx='46' ry='17'/><circle cx='-14' cy='-12' r='18'/><circle cx='13' cy='-17' r='22'/></g>`;
  const dots = Array.from({length: 60}, (_, i) => `<circle cx='${(i * 7919) % 997 / 997 * 900}' cy='${(i * 6101) % 991 / 991 * 640}' r='${1 + i % 3 * .7}'/>`).join('');
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='900' height='640' fill='#fff' fill-opacity='${dark ? .7 : .6}'>${dark ? dots : cloud(150, 110, 1.2) + cloud(640, 210, .9) + cloud(330, 430, 1) + cloud(800, 540, 1.3)}</svg>`)}")`;
}

/* ---------- The puzzle: levels 2, 6 and 18 of the game ---------- */
// Corners, streets and houses where the game itself puts them on a board of 560 by 560.
const LEVELS = [{"cell":145.2,"end":-1,"fewest":4,"houses":[[3,[69,396.9]],[2,[410.7,195]]],"number":2,"spots":[[149.3,241.5],[251,256],[410.7,227],[134.8,386.7],[280,386.7],[425.2,372.2]],"start":5,"streets":[[0,1,[]],[0,3,[]],[1,2,[]],[1,4,[]],[2,5,[]],[3,4,[]],[4,5,[]]],"two":6},{"cell":147,"end":-1,"fewest":5,"houses":[[8,[490.3,456.8]],[2,[447.2,127.2]],[3,[69.7,324.6]]],"number":6,"spots":[[125.7,154.3],[302,139.6],[419.6,154.3],[140.4,301.3],[272.7,301.3],[434.3,301.3],[140.4,433.6],[258,448.3],[419.6,433.6]],"start":0,"streets":[[0,1,[]],[0,3,[]],[1,3,[]],[1,2,[[302,139.6],[312.6,135.1],[323,131.6],[333.2,129.2],[343.3,127.8],[353.3,127.5],[363.2,128.2],[372.9,129.9],[382.5,132.7],[392,136.5],[401.3,141.4],[410.6,147.3],[419.6,154.3]]],[2,4,[]],[2,5,[[419.6,154.3],[428,165.8],[435.1,177.5],[440.9,189.3],[445.4,201.2],[448.6,213.3],[450.5,225.5],[451.1,237.8],[450.3,250.2],[448.3,262.8],[444.9,275.5],[440.3,288.3],[434.3,301.3]]],[3,4,[]],[4,5,[]],[5,8,[]],[6,7,[[140.4,433.6],[149.4,440.6],[158.7,446.5],[168,451.4],[177.5,455.2],[187.1,458],[196.8,459.7],[206.7,460.4],[216.7,460.1],[226.8,458.7],[237,456.3],[247.4,452.8],[258,448.3]]],[7,8,[]]],"two":7},{"cell":103.5,"end":5,"fewest":11,"houses":[[6,[261.1,205.7]],[2,[296.9,77.5]],[9,[229.3,340.3]],[7,[457.7,231.8]]],"number":18,"spots":[[89.9,121],[203.8,121],[296.9,100.3],[400.5,110.6],[100.2,203.8],[193.4,214.2],[296.9,214.2],[410.8,224.5],[110.6,338.4],[193.4,348.8],[317.7,348.8],[410.8,338.4],[100.2,442],[193.4,431.6],[307.3,442],[410.8,452.3]],"start":14,"streets":[[0,1,[]],[0,4,[]],[1,2,[]],[1,5,[]],[2,3,[]],[2,6,[[296.9,100.3],[302.5,109.8],[307.1,119.3],[310.6,128.8],[313.1,138.3],[314.7,147.7],[315.2,157.2],[314.7,166.7],[313.1,176.2],[310.6,185.7],[307.1,195.2],[302.5,204.7],[296.9,214.2]]],[3,7,[]],[6,7,[]],[8,9,[]],[8,12,[]],[9,10,[]],[9,13,[]],[10,11,[]],[10,14,[[317.7,348.8],[312.2,356],[307.6,363.4],[303.9,370.8],[300.9,378.4],[298.8,386],[297.6,393.7],[297.1,401.5],[297.5,409.4],[298.7,417.4],[300.7,425.5],[303.6,433.7],[307.3,442]]],[11,15,[]],[12,13,[[100.2,442],[108.5,445.7],[116.7,448.5],[124.8,450.6],[132.8,451.8],[140.7,452.1],[148.5,451.7],[156.2,450.4],[163.8,448.3],[171.4,445.4],[178.8,441.6],[186.1,437],[193.4,431.6]]],[14,15,[]],[4,8,[]],[7,11,[]],[5,9,[]]],"two":13}];
const TEXT = ['Drag along the streets to deliver the parcels.', 'Three parcels now. Which way round is shortest?', 'This round has to end at the flag.'];
const NS = 'http://www.w3.org/2000/svg';
const svg = (tag, attrs, parent) => { const el = document.createElementNS(NS, tag); for (const k in attrs) el.setAttribute(k, attrs[k]); parent?.append(el); return el; };
const board = $('board'), life = $('life'), done = $('done'), say = $('say');
let town = 'meadow', number = 0, level = LEVELS[0], route = [], places = [], touched = false, over = false;
let walked = 0, facing = 0, stride = 0, turned = false, cheers = 0;

const here = () => places[places.length - 1];
const other = (s, p) => level.streets[s][0] === p ? level.streets[s][1] : level.streets[s][0];
const waysFrom = (p, used) => level.streets.flatMap((s, i) => (s[0] === p || s[1] === p) && !used.includes(i) ? [i] : []);
const isDone = (p, seen) => level.houses.every(h => seen.includes(h[0])) && (level.end < 0 || p === level.end);
/** The points along a street, from the corner it is entered at. */
function line(s, from) {
  const [a, b, bend] = level.streets[s], pts = bend.length ? bend : [level.spots[a], level.spots[b]];
  return from === a ? pts : [...pts].reverse();
}
function along(pts, part) {
  const at = Math.min(.9999, Math.max(0, part)) * (pts.length - 1), i = Math.floor(at), t = at - i;
  return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t];
}
/** The shortest way to finish from here: streets, null when there is none, undefined when it takes too long to tell. */
function answer() {
  let mask = 0, edge = [], count = 0;
  for (const s of route) mask |= 1 << s;
  const seen = new Set(), base = places;
  edge.push([here(), mask, []]);
  while (edge.length) {
    const next = [];
    for (const [p, used, way] of edge) for (let s = 0; s < level.streets.length; s++) {
      const [a, b] = level.streets[s];
      if (a !== p && b !== p || used >> s & 1) continue;
      const q = a === p ? b : a, mine = used | 1 << s, key = mine * 32 + q;
      if (seen.has(key)) continue;
      seen.add(key);
      const path = [...way, s];
      if ((level.end < 0 || q === level.end) && level.houses.every(([h]) => base.includes(h) || level.streets.some((t, i) => mine >> i & 1 && (t[0] === h || t[1] === h)))) return path;
      if (++count > 60000) return undefined;
      next.push([q, mine, path]);
    }
    edge = next;
  }
  return null;
}

/* Drawing. The ground is a picture; everything that changes lies on top of it. */
let layer = {};
function lay() {
  life.replaceChildren();
  const cell = level.cell, k = cell * .0057;
  layer = {route: svg('g', {}, life), ways: svg('g', {}, life), things: svg('g', {}, life)};
  if (level.end >= 0) { const [x, y] = level.spots[level.end]; svg('image', {href: 'images/flag.webp', x: x - 30 * k, y: y - 100 * k, width: 110 * k, height: 110 * k}, layer.things); }
  layer.houses = level.houses.map(() => svg('g', {}, layer.things));
  const size = 130 * cell * .0062;
  layer.postie = svg('svg', {width: size, height: size, viewBox: '0 0 130 130'}, life);
  layer.flip = svg('g', {}, layer.postie);
  layer.sheet = svg('image', {href: 'images/poppy.webp', width: 520, height: 520}, layer.flip);
  layer.size = size;
  if (!touched && number === 0) {
    layer.finger = svg('circle', {class: 'finger', r: 19}, life);
  }
  layer.shown = level.houses.map(() => null);
}
function draw() {
  const cell = level.cell;
  layer.route.replaceChildren(); layer.ways.replaceChildren();
  const d = route.map((s, i) => 'M' + line(s, places[i]).map(p => p.join(' ')).join('L')).join('');
  if (d) for (const [c, w] of [['#fff', .175], ['#A83F16', .135], ['#F2703D', .095]]) svg('path', {d, stroke: c, 'stroke-width': cell * w}, layer.route);
  route.forEach((s, i) => { const pts = line(s, places[i]), [x, y] = along(pts, .5), a = along(pts, .46), b = along(pts, .54); svg('path', {d: 'M-3.5-5.5L3 0L-3.5 5.5', stroke: '#fff', 'stroke-width': 3.4, transform: `translate(${x} ${y}) rotate(${Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI})`}, layer.route); });
  if (!over) for (const s of waysFrom(here(), route)) {
    const pts = line(s, here()), [x, y] = level.spots[other(s, here())], some = Array.from({length: 13}, (_, i) => along(pts, .2 + .64 * i / 12).join());
    svg('polyline', {points: some.join(' '), class: 'dots', 'stroke-width': cell * .055}, layer.ways);
    svg('circle', {cx: x, cy: y, r: cell * .09, fill: '#fff', stroke: '#A83F16', 'stroke-width': cell * .032}, layer.ways);
  }
  $('back').disabled = !route.length || over;
}
/** Parcels wait over their houses until Poppy gets there. */
function parcels() {
  const k = level.cell * .0057, been = places.slice(0, Math.floor(walked + .02) + 1);
  level.houses.forEach(([place, [x, y]], i) => {
    const has = been.includes(place);
    if (layer.shown[i] === has) return;
    const first = layer.shown[i] === null; layer.shown[i] = has;
    const g = layer.houses[i], roof = y - 56 * k + (has ? 2 * k : 0), inner = svg('g', {class: has ? (first ? '' : 'pop') : 'bob', style: `animation-delay:${has ? 0 : -i * .6}s`});
    g.replaceChildren(inner);
    svg('image', {href: `images/${has ? 'tick' : 'bubble'}.webp`, x: x - 30 * k, y: roof - 60 * k, width: 60 * k, height: 70 * k}, inner);
  });
}
function stand(now) {
  const moving = walked !== route.length || leaving;
  let at;
  if (walked >= route.length && !leaving) at = level.spots[here()];
  else {
    const list = leaving ?? {route, places}, i = Math.min(Math.floor(walked), list.route.length - 1), pts = line(list.route[i], list.places[i]), part = walked - i;
    at = along(pts, part);
    const a = along(pts, part - .06), b = along(pts, part + .06), back = leaving ? -1 : 1, dx = (b[0] - a[0]) * back, dy = (b[1] - a[1]) * back;
    if (dx || dy) { facing = Math.abs(dx) > Math.abs(dy) * .9 ? 2 : dy > 0 ? 0 : 1; if (facing === 2) turned = dx < 0; }
  }
  let col = 0, row = 3;
  if (moving) { row = facing; col = Math.floor(stride) % 4; }
  else if (cheers) col = still.matches ? 2 : 2 + Math.floor(now / 220) % 2;
  else col = now % 3400 < 130 ? 1 : 0;
  layer.sheet.setAttribute('x', -130 * col); layer.sheet.setAttribute('y', -130 * row);
  layer.flip.setAttribute('transform', moving && row === 2 && turned ? 'translate(130 0) scale(-1 1)' : '');
  const hop = cheers && !still.matches ? Math.abs(Math.sin((now - cheers) / 160)) * 16 * Math.max(0, 1 - (now - cheers) / 2400) : 0;
  layer.postie.setAttribute('x', at[0] - layer.size / 2);
  layer.postie.setAttribute('y', at[1] + level.cell * .05 - hop - layer.size * 118 / 130);
}
/** The street just taken back, until Poppy has walked it. */
let leaving = null, last = 0, seen = true;
new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(board);
function tick(now) {
  const dt = Math.min(.1, (now - last) / 1000); last = now;
  if (seen) {
    const gap = route.length - walked;
    if (gap) {
      const step = Math.min(Math.abs(gap), Math.min(3.4 + Math.abs(gap) * 1.6, 9) * dt);
      walked = still.matches ? route.length : walked + Math.sign(gap) * step;
      if (Math.abs(route.length - walked) < 1e-6) walked = route.length;
      stride += dt * 11;
    }
    if (leaving && walked <= route.length) leaving = null;
    parcels(); stand(now);
    if (over && !cheers && walked === route.length) finish(now);
    if (layer.finger) {
      if (touched) { layer.finger.remove(); layer.finger = null; } else {
        const t = still.matches ? .5 : now % 2600 / 2600, part = Math.min(1, Math.max(0, (t - .2) / .5)), [x, y] = along(line(waysFrom(here(), route)[0], here()), part);
        layer.finger.setAttribute('cx', x); layer.finger.setAttribute('cy', y + 6); layer.finger.setAttribute('opacity', still.matches ? 1 : Math.min(1, Math.max(0, t < .5 ? (t - .08) / .1 : (.88 - t) / .1)));
      }
    }
  }
  requestAnimationFrame(tick);
}

function take(s) {
  touched = true;
  if (leaving) { leaving = null; walked = Math.min(walked, route.length); }
  places.push(other(s, here())); route.push(s);
  if (isDone(here(), places)) { over = true; say.textContent = 'All delivered!'; }
  else if (!waysFrom(here(), route).length || answer() === null) say.textContent = 'There is no way to finish from here. Take a step back.';
  else {
    const left = level.houses.filter(h => !places.includes(h[0])).length;
    say.textContent = left ? `${left} ${left > 1 ? 'parcels' : 'parcel'} to go.` : 'Now walk to the flag.';
  }
  draw();
}
function undo() {
  if (!route.length || over) return;
 
  if (walked > route.length - 1) leaving = {route: [...route], places: [...places]};
  route.pop(); places.pop();
  say.textContent = route.length ? 'One step back.' : TEXT[number];
  draw();
}
function begin(index) {
  number = index; level = LEVELS[index]; route = []; places = [level.start]; walked = 0; over = false; leaving = null; cheers = 0; facing = 0;
  done.hidden = true;
  $('ground').style.transform = `translateX(${-index / 3 * 100}%)`;
  $('again').textContent = 'Restart'; $('show').textContent = 'Show me';
  say.textContent = TEXT[index];
  lay(); draw();
}
function finish(now) {
  cheers = now;
  const moves = route.length, stars = moves <= level.fewest ? 3 : moves <= level.two ? 2 : 1, end = number === LEVELS.length - 1;
  done.innerHTML = `<div class="card"><div class="stars" aria-hidden="true">${[1, 2, 3].map(n => `<b${n > stars ? ' class="off"' : ''}>★</b>`).join('')}</div>${stars === 3 ? 'Perfect!' : 'Delivered!'}</div>`;
  done.hidden = false;
  say.textContent = end ? `That was level ${level.number}. There are ${300 - level.number} more.` : `Delivered in ${moves} moves${stars === 3 ? '. Perfect!' : '. There is a shorter way.'}`;
  $('again').textContent = 'Once more';
  $('show').textContent = end ? 'First puzzle' : 'Next puzzle';
}

/* Fingers, mouse and keys */
let grip = null;
const spotOf = e => { const box = life.getBoundingClientRect(); return [(e.clientX - box.left) / box.width * 560, (e.clientY - box.top) / box.height * 560]; };
const near = (p, [x, y]) => Math.hypot(level.spots[p][0] - x, level.spots[p][1] - y);
/** Follows the finger from corner to corner. Going back to the last corner takes the street back. */
function follow(at, reach) {
  if (over) return;
  const ways = waysFrom(here(), route).map(s => [near(other(s, here()), at), s]).sort((a, b) => a[0] - b[0]);
  const back = route.length && grip && near(places[places.length - 2], at) < level.cell * .24;
  if (back) return undo();
  if (ways.length && ways[0][0] < level.cell * reach) take(ways[0][1]);
}
board.addEventListener('pointerdown', e => {
  if (e.button || over) return;
  grip = {};
  try { board.setPointerCapture(e.pointerId); } catch {}
  const at = spotOf(e);
  if (near(here(), at) > level.cell * .3) { grip = null; follow(at, .45); grip = {}; }
});
board.addEventListener('pointermove', e => { if (grip) for (const p of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) follow(spotOf(p), .3); });
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) board.addEventListener(type, () => { grip = null; });
board.addEventListener('keydown', e => {
  if (e.key === 'Backspace') { e.preventDefault(); return undo(); }
  const turn = {ArrowRight: 0, ArrowDown: 90, ArrowLeft: 180, ArrowUp: 270}[e.key];
  if (turn === undefined) return;
  e.preventDefault();
  if (over) return;
  const best = waysFrom(here(), route).map(s => { const [a, b] = [level.spots[here()], level.spots[other(s, here())]], way = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; return [Math.abs((way - turn + 540) % 360 - 180), s]; }).sort((a, b) => a[0] - b[0])[0];
  if (best?.[0] < 62) take(best[1]);
});
$('back').addEventListener('click', undo);
$('again').addEventListener('click', () => begin(number));
$('show').addEventListener('click', () => {
  if (over) { if (cheers) begin((number + 1) % LEVELS.length); return; }
  let way = answer();
  if (!way) { begin(number); way = answer(); }
  take(way[0]);
});

/* ---------- Towns and posties ---------- */
function wear(id) {
  const [name, colours] = TOWNS[id], root = document.documentElement.style, list = colours.split(' ');
  town = id;
  list.forEach((c, i) => root.setProperty('--' + KEYS[i], '#' + c));
  if (['medieval', 'cosy', 'roman', 'japan'].includes(id)) root.setProperty('--mark', 'transparent'); // old roads have no painted line
  root.setProperty('--clouds', sky(id === 'moon' || id === 'spooky'));
  document.querySelector('meta[name=theme-color]').content = '#' + list[6];
  $('ground').src = `images/town-${id}.webp`; // the three levels side by side
  $('look').src = `images/look-${id}.webp`;
  $('look').alt = `The post office in ${name}`;
  for (const b of $('swatches').children) b.setAttribute('aria-pressed', b.dataset.id === id);
}
for (const [n, [id, [name]]] of Object.entries(TOWNS).entries()) {
  const b = make('button');
  b.type = 'button'; b.dataset.id = id;
  b.append(make('i', '', `background:url(images/swatches.webp) ${n / (Object.keys(TOWNS).length - 1) * 100}% 0 / auto 100%`), name);
  b.addEventListener('click', () => wear(id));
  $('swatches').append(b);
}
for (const [when, ...who] of CREW) {
  const stop = make('div', 'stop'), label = make('b');
  label.textContent = when;
  for (const [id, name] of who) { const img = make('img'); img.loading = 'lazy'; img.width = 360; img.height = 330; img.alt = name; img.src = `images/postie-${id}.webp`; stop.append(img); }
  stop.append(label);
  $('crew').append(stop);
}
wear('meadow');
begin(0);
requestAnimationFrame(tick);

/* ---------- LifeTracker's top bar ---------- */
const bar = document.querySelector('.site-header'), apps = $('apps-dropdown'), appsButton = apps.querySelector('.nav-dropdown-toggle');
const SUN = $('theme-icon').innerHTML, MOON = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
function darken(dark) { bar.classList.toggle('dark', dark); $('theme-icon').innerHTML = dark ? MOON : SUN; }
window.toggleAppsMenu = () => {
  const open = apps.classList.toggle(innerWidth <= 760 ? 'expanded' : 'open');
  appsButton.setAttribute('aria-expanded', open);
};
window.toggleMobileNav = () => bar.querySelector('.main-nav').classList.toggle('open');
// The site's dark mode moves everybody to the moon.
window.toggleTheme = () => {
  const dark = !bar.classList.contains('dark');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
  darken(dark);
  wear(dark ? 'moon' : 'meadow');
};
document.addEventListener('click', e => { if (!apps.contains(e.target)) { apps.classList.remove('open'); appsButton.setAttribute('aria-expanded', 'false'); } });
if (localStorage.getItem('theme') === 'dark') darken(true);
}
