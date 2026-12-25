'use strict';
{
const $ = id => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- The game's colours ---------- */
// Symbol colours by position: main, dark, pale.
const INKS = [['#4FAE4E','#1F5F2B','#E4F5DD'],['#E5484D','#861C2A','#FDE4E1'],['#F7BE2F','#8A5A07','#FFF4D2'],['#3F93E0','#17457F','#DDEEFC'],['#9259D1','#46237A','#EEE4FB'],
  ['#F58A34','#8A3E0B','#FFEBD8'],['#F58CB9','#97305F','#FEE8F2'],['#2FB5A5','#0C5B55','#D9F4EF'],['#A9713F','#55300F','#F3E6D8'],['#4A5A78','#1E2A42','#E4E8F0']];
const KEYS = ['main','mainDark','mid','light','tint','line','skyTop','skyBottom','onSky','matTop','matBottom'];
// Name, colours, and the symbols shown with each paper here.
const PAPERS = {
  lavender: ['Lavender','6B4FAB 452E78 A88FDE CCBAF2 EFE8FC 3D2B5E DCCEF8 F6E3F3 452E78 3D8082 296169','garden'],
  matcha: ['Matcha','3F7A46 24502B 8DBE7E C3E0B2 E8F4DF 24402A CFE8BE F7F3D3 24502B C98F6A A96E4C','animals'],
  blossom: ['Cherry Blossom','C24A78 85284D F3A0BE FBCFDD FDEAF0 5E2340 FBD0DE FFF1E4 85284D 6E9E86 4F7E68','treats'],
  ocean: ['Ocean','226FA8 124770 6DB6DE B3DFF2 E1F3FA 143C5C AEDDF3 FBF1D8 124770 D9A35F BC8240','sea'],
  sunset: ['Sunset','C0531C 83330C F7A55C FDD29B FEEFDC 5C2A14 FFC38F FBD9DC 74290A 5C6BA3 424F85','halloween'],
  midnight: ['Midnight','3F4A9E 1C2260 55609F A9B4EC E5E8FA 1D2150 161A45 3E3272 F3EEFF 474F7E 2B315C','space'],
  honey: ['Honey','8F6200 5C3D00 F0C045 FBE08F FDF4D8 4A3205 FFE59A FFF6E0 5C3D00 6F8F6A 527050','harvest'],
  strawberry: ['Strawberry','C22F43 831A2A F08C95 FBC9CB FDEBEA 5A1A24 FFC2C0 FDF3DC 831A2A 5E9C74 427A58','toys'],
  lagoon: ['Lagoon','0E7A78 07504F 66C7BC B2E7DC DFF6F0 0B4140 A3E4D7 FDEFD9 07504F E08C70 C26C52','dinosaurs'],
  cocoa: ['Cocoa','7E4F33 52301C C59C78 E5CBAE F6ECDF 45291A E6CDB2 FBEFE2 52301C 5B8390 426672','travel'],
  ink: ['Ink','44526A 29344A 8896AE C6CFDD EDF0F5 243044 CDD6E3 F6F2EA 29344A B5606A 93444F','magic'],
  aurora: ['Aurora','1E7A62 0C4638 3E9C86 9CE3CC DFF7EE 10382F 0B2A35 2A5B5C E9FFF7 5B5490 3D3868','winter'],
};
const PACKS = {garden:'Garden',harvest:'Fruit & Veg',sea:'Sea',treats:'Treats',animals:'Animals',space:'Space',toys:'Toys',magic:'Magic',winter:'Winter',travel:'Travel',halloween:'Halloween',dinosaurs:'Dinosaurs'};
let pack = 'garden';

const make = (tag, name, style) => { const el = document.createElement(tag); if (name) el.className = name; if (style) el.style.cssText = style; return el; };
/** One printed tile: a symbol by position, null for blank, or 'back' for the patterned side. */
function tile(symbol, set, turned) {
  if (symbol === 'back') return make('div', 'tile back');
  if (symbol === null) return make('div', 'tile');
  const el = make('div', 'tile sym', `--c:${INKS[symbol][0]};--p:${INKS[symbol][2]}`);
  el.append(make('div', 'pic', `background-image:url(images/symbols-${set}.webp);background-position:${symbol / 9 * 100}% 0;${turned ? 'transform:rotate(180deg)' : ''}`));
  return el;
}

/* ---------- Logo, sky, crane ---------- */
{
  const colours = [6,4,3,7,0,5,2,1,9], tilt = [-5,3,-2,4,-3,4,-4,2,5], logo = document.querySelector('.logo');
  let n = 0;
  for (const word of ['PETAL','FOLD']) {
    const row = make('span');
    row.setAttribute('aria-hidden', 'true');
    for (const letter of word) { const [c, d] = INKS[colours[n]]; const i = make('i', '', `--c:${c};--d:${d};--r:${tilt[n++]}deg`); i.textContent = letter; row.append(i); }
    logo.append(row);
  }
}
function sky(dark) {
  let stars = '';
  for (let i = 0; i < 46; i++) {
    const x = (i * 7919) % 997 / 997 * 576 + 12, y = (i * 6101) % 991 / 991 * 576 + 12, r = 4 + (i * 31) % 7, points = i % 2 ? 5 : 4;
    stars += `<polygon points='${Array.from({length: points * 2}, (_, k) => { const a = k / points * Math.PI - Math.PI / 2, q = k % 2 ? r * .45 : r; return (x + Math.cos(a) * q).toFixed(1) + ',' + (y + Math.sin(a) * q).toFixed(1); }).join(' ')}'/>`;
  }
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600' fill='#fff' fill-opacity='${dark ? .35 : .6}'>${stars}</svg>`)}")`;
}
function crane(lift, happy) {
  const p = (c, ...pts) => `<polygon class="${c}" points="${pts.map(q => q.map(v => v.toFixed(1)).join()).join(' ')}"/>`, tip = [-2, -8 - 62 * lift];
  return p('d', [-14,4],[16,2],[22,-14 - 46 * lift]) + p('d', [12,10],[26,-2],[62,-30]) + p('m', [12,10],[20,16],[62,-30])
    + p('m', [-26,12],[-14,-2],[-50,-36]) + p('l', [-14,-2],[-4,10],[-50,-36]) + p('l', [-51,-38],[-41,-27],[-72,-21])
    + (happy ? '<path d="M-57-29Q-54.4-34-51-30.5" fill="none" stroke="#3D2B5E" stroke-width="2" stroke-linecap="round"/>' : '<ellipse cx="-54.1" cy="-29.9" rx="2.5" ry="2.7" fill="#3D2B5E"/><circle cx="-54.9" cy="-30.9" r=".9" fill="#fff"/>')
    + p('l', [-28,8],[0,0],[0,27]) + p('m', [28,8],[0,0],[0,27]) + p('l', [-24,8],[-2,14],tip) + p('m', [-2,14],[24,8],tip);
}
{
  const bird = $('crane');
  let seen = true;
  bird.innerHTML = crane(.6);
  new IntersectionObserver(entries => { seen = entries[0].isIntersecting; }).observe(bird);
  const flap = now => {
    if (seen && !still.matches) { const t = now / 1000; bird.innerHTML = crane(.45 + Math.sin(t * 3.4) * .38); bird.style.transform = `translateY(${(Math.sin(t * 1.7) * 7).toFixed(1)}px)`; }
    requestAnimationFrame(flap);
  };
  requestAnimationFrame(flap);
}

/* ---------- The puzzle: three real levels from the game ---------- */
const LEVELS = [[2,2,'AA..'],[3,2,'ACBACB'],[3,3,'CCBCCBAA.']];
const TEXT = ['Drag the paper to fold it.','Every symbol has to land on its twin.','This one takes two folds.'];
const sheet = $('sheet'), done = $('done'), say = $('say');
let number = 0, level, paper, folds = 0, busy = false, touched = false, size = 100, ticket = 0;

const start = ([w, h, text]) => ({w, h, cells: Array.from({length: w * h}, (_, i) => [{t: i, up: true, turned: false, flip: ''}])});
const symbolOf = t => level[2][t] === '.' ? null : level[2].charCodeAt(t) - 65;
const moves = (c, x, y) => (c.low ? (c.axis === 'x' ? x : y) < c.at : (c.axis === 'x' ? x : y) >= c.at);
/** The layers of one stack after turning over about an axis. */
const turnOver = (stack, axis) => stack.map(l => l.flip === '' ? {...l, up: !l.up, flip: axis} : {...l, up: !l.up, flip: '', turned: l.flip === axis ? l.turned : !l.turned}).reverse();
function fold(p, c) {
  const span = c.axis === 'x' ? p.w : p.h, shift = c.low ? c.at : 0, left = c.low ? span - c.at : c.at;
  const w = c.axis === 'x' ? left : p.w, h = c.axis === 'y' ? left : p.h, cells = Array.from({length: w * h}, () => []);
  for (const turn of [false, true]) for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) {
    if (moves(c, x, y) !== turn) continue;
    let nx = x, ny = y, stack = p.cells[y * p.w + x];
    if (turn) { if (c.axis === 'x') nx = 2 * c.at - 1 - x; else ny = 2 * c.at - 1 - y; stack = turnOver(stack, c.axis); }
    if (c.axis === 'x') nx -= shift; else ny -= shift;
    cells[ny * w + nx].push(...stack);
  }
  return {w, h, cells};
}
/** Folds that turn the smaller part over the larger one. */
const creases = p => [['x', p.w], ['y', p.h]].flatMap(([axis, n]) => Array.from({length: n >> 1}, (_, i) => [{axis, at: i + 1, low: true}, {axis, at: n - 1 - i, low: false}]).flat());
function solved(p) {
  const met = new Set();
  for (const s of p.cells) for (let i = 1; i < s.length; i++) {
    const a = s[i - 1], b = s[i];
    if (a.up && !b.up && symbolOf(a.t) !== null && symbolOf(a.t) === symbolOf(b.t)) { met.add(a.t); met.add(b.t); }
  }
  return [...level[2]].every((c, i) => c === '.' || met.has(i));
}
/** The shortest way to finish from here, or null. */
function answer(p) {
  let edge = [[p, []]];
  while (edge.length) {
    const next = [];
    for (const [q, way] of edge) for (const c of creases(q)) { const r = fold(q, c), path = [...way, c]; if (solved(r)) return path; next.push([r, path]); }
    edge = next;
  }
  return null;
}

const look = l => l.up ? tile(symbolOf(l.t), pack, l.turned) : tile('back');
function place(parent, x, y, layer, extra = '') {
  const el = make('div', 'cell', `width:${size}px;height:${size}px;left:${x * size}px;top:${y * size}px;${extra}`);
  el.append(look(layer));
  parent.append(el);
}
/** Draws the paper, with one side ready to turn when a crease is given. Returns that side. */
function draw(c) {
  sheet.replaceChildren();
  sheet.style.width = paper.w * size + 'px';
  sheet.style.height = paper.h * size + 'px';
  const rest = make('div', 'half still'), flap = make('div', 'half');
  sheet.append(rest, flap);
  if (c) flap.style.transformOrigin = c.axis === 'x' ? `${c.at * size}px 50%` : `50% ${c.at * size}px`;
  for (let y = 0; y < paper.h; y++) for (let x = 0; x < paper.w; x++) {
    const stack = paper.cells[y * paper.w + x];
    if (c && moves(c, x, y)) {
      place(flap, x, y, stack[stack.length - 1]);
      place(flap, x, y, turnOver(stack, c.axis).at(-1), `transform:rotate${c.axis === 'x' ? 'Y' : 'X'}(180deg)`);
    } else place(rest, x, y, stack[stack.length - 1]);
  }
  if (!touched && !c && number === 0) {
    const finger = make('div', 'finger', `left:${size * 1.6}px;top:${size * 1.5}px;--far:${-size * 1.1}px`);
    sheet.append(finger);
  }
  return flap;
}
const angle = (c, part) => `translateZ(1px) rotate${c.axis === 'x' ? 'Y' : 'X'}(${(c.axis === 'x') === c.low ? 180 * part : -180 * part}deg)`;

function measure() {
  const table = sheet.parentElement, [w, h] = LEVELS[number];
  size = Math.floor(Math.min((table.clientHeight - 44) / h, table.clientWidth / w, 134));
}
function begin(index) {
  ticket++;
  number = index; level = LEVELS[index]; paper = start(level); folds = 0; busy = false;
  done.hidden = true; sheet.style.visibility = '';
  $('again').textContent = 'Start again'; $('show').textContent = 'Show me';
  say.textContent = TEXT[index];
  measure(); draw();
}
const wait = ms => new Promise(go => setTimeout(go, still.matches ? 0 : ms));
/** Turns the flap from where it is to flat on either side. */
async function settle(c, flap, over, from) {
  busy = true;
  const mine = ticket, ms = Math.round(420 * (over ? 1 - from : from)) + 60;
  flap.getBoundingClientRect();
  flap.style.transition = `transform ${ms}ms ease-out`;
  flap.style.transform = angle(c, over ? 1 : 0);
  await wait(ms + 20);
  if (mine !== ticket) return;
  if (over) {
    // The paper is smaller now, so it slides back to the middle.
    const slide = (c.low ? 1 : -1) * (c.axis === 'x' ? paper.w - fold(paper, c).w : paper.h - fold(paper, c).h) * size / 2;
    paper = fold(paper, c); folds++;
    draw();
    if (!still.matches) sheet.animate([{transform: c.axis === 'x' ? `translateX(${slide}px)` : `translateY(${slide}px)`}, {transform: 'none'}], {duration: 260, easing: 'ease-out'});
    if (solved(paper)) { await wait(420); if (mine === ticket) finish(); return; }
    say.textContent = answer(paper) ? 'Good. Keep folding.' : 'A symbol is stuck. Start again.';
  } else draw();
  busy = false;
}
function finish() {
  busy = false;
  sheet.style.visibility = 'hidden';
  const last = number === LEVELS.length - 1;
  done.innerHTML = `<svg viewBox="-80 -80 160 112" aria-hidden="true">${crane(.7, true)}</svg><div class="stars" aria-hidden="true"><b>★</b><b>★</b><b>★</b></div>`;
  done.hidden = false;
  say.textContent = last ? 'That was level 8. There are 792 more.' : `Solved in ${folds} fold${folds > 1 ? 's' : ''}!`;
  $('again').textContent = 'Once more';
  $('show').textContent = last ? 'First puzzle' : 'Next puzzle';
}

let grip = null;
sheet.addEventListener('pointerdown', e => {
  if (busy || e.button) return;
  touched = true;
  grip = {x: e.clientX, y: e.clientY, crease: null, part: 0};
  try { sheet.setPointerCapture(e.pointerId); } catch {}
  sheet.querySelector('.finger')?.remove();
});
sheet.addEventListener('pointermove', e => {
  if (!grip) return;
  const dx = e.clientX - grip.x, dy = e.clientY - grip.y;
  if (!grip.crease && Math.hypot(dx, dy) < 8) return;
  const axis = grip.crease?.axis ?? (Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'), far = axis === 'x' ? dx : dy, low = far > 0, n = axis === 'x' ? paper.w : paper.h;
  if (n < 2) return;
  const box = sheet.getBoundingClientRect(), from = (axis === 'x' ? grip.x - box.left : grip.y - box.top) / size;
  // The crease lies halfway between where the finger began and where it is.
  const want = Math.round(from + far / size / 2), at = low ? Math.min(Math.max(want, 1), n >> 1) : Math.max(Math.min(want, n - 1), n - (n >> 1));
  if (!grip.crease || grip.crease.at !== at || grip.crease.low !== low) { grip.crease = {axis, at, low}; grip.flap = draw(grip.crease); }
  grip.part = Math.min(1, Math.abs(far) / size / (2 * Math.max(.5, Math.abs(from - at))));
  grip.flap.style.transform = angle(grip.crease, grip.part);
});
const drop = e => {
  if (!grip) return;
  const {crease, flap, part} = grip;
  grip = null;
  if (crease) settle(crease, flap, e.type === 'pointerup' && part > .42, part);
};
sheet.addEventListener('pointerup', drop);
sheet.addEventListener('pointercancel', drop);
function turn(c) { if (busy || solved(paper)) return; touched = true; settle(c, draw(c), true, 0); }
sheet.addEventListener('keydown', e => {
  const c = {ArrowRight: ['x', true], ArrowLeft: ['x', false], ArrowDown: ['y', true], ArrowUp: ['y', false]}[e.key];
  if (!c) return;
  e.preventDefault();
  const n = c[0] === 'x' ? paper.w : paper.h;
  if (n > 1) turn({axis: c[0], low: c[1], at: c[1] ? 1 : n - 1});
});
$('again').addEventListener('click', () => begin(number));
$('show').addEventListener('click', () => {
  if (!done.hidden) return begin((number + 1) % LEVELS.length);
  if (busy) return;
  let way = answer(paper);
  if (!way) { begin(number); way = answer(paper); }
  turn(way[0]);
});
new ResizeObserver(() => { if (!grip && !busy) { measure(); draw(); } }).observe(sheet.parentElement);

/* ---------- Papers and symbols ---------- */
function wear(id) {
  const [, colours, set] = PAPERS[id], root = document.documentElement.style, dark = id === 'midnight' || id === 'aurora';
  colours.split(' ').forEach((c, i) => root.setProperty('--' + KEYS[i], '#' + c));
  root.setProperty('--back', `url(images/paper-${id}.webp)`);
  root.setProperty('--stars', sky(dark));
  document.querySelector('meta[name=theme-color]').content = '#' + colours.split(' ')[6];
  pack = set;
  $('look').src = `images/look-${id}.webp`;
  $('look').alt = `Petal Fold in ${PAPERS[id][0]} with ${PACKS[set]} symbols`;
  for (const b of $('swatches').children) b.setAttribute('aria-pressed', b.dataset.id === id);
  if (level && !busy && !grip) draw();
}
for (const [id, [name]] of Object.entries(PAPERS)) {
  const b = make('button');
  b.type = 'button'; b.dataset.id = id;
  b.append(make('i', '', `background-image:url(images/paper-${id}.webp)`), name);
  b.addEventListener('click', () => wear(id));
  $('swatches').append(b);
}
for (const [id, name] of Object.entries(PACKS)) {
  const box = make('div', 'pack'), title = make('h3');
  title.textContent = name;
  box.append(title, ...INKS.map((_, i) => tile(i, id)));
  $('packs').append(box);
}
wear('lavender');
begin(0);

/* ---------- LifeTracker's top bar ---------- */
const bar = document.querySelector('.site-header'), apps = $('apps-dropdown'), appsButton = apps.querySelector('.nav-dropdown-toggle');
const SUN = $('theme-icon').innerHTML, MOON = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
function darken(dark) { bar.classList.toggle('dark', dark); $('theme-icon').innerHTML = dark ? MOON : SUN; }
window.toggleAppsMenu = () => {
  const open = apps.classList.toggle(innerWidth <= 760 ? 'expanded' : 'open');
  appsButton.setAttribute('aria-expanded', open);
};
window.toggleMobileNav = () => bar.querySelector('.main-nav').classList.toggle('open');
// The site's dark mode puts the game's Midnight paper on.
window.toggleTheme = () => {
  const dark = !bar.classList.contains('dark');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
  darken(dark);
  wear(dark ? 'midnight' : 'lavender');
};
document.addEventListener('click', e => { if (!apps.contains(e.target)) { apps.classList.remove('open'); appsButton.setAttribute('aria-expanded', 'false'); } });
if (localStorage.getItem('theme') === 'dark') darken(true);
}
