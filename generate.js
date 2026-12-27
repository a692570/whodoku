// Builds 80 original cases, each with one solution that the deduction solver reaches.
'use strict';
const fs = require('fs');
const E = require('./engine.js');

let seed = 1;
const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const ri = k => Math.floor(rnd() * k);
const pick = a => a[ri(a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = ri(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------- the casebook: title, opening line, rooms, furnishings ----------
const O = { home: ['chair', 'bed', 'rug', 'table', 'plant', 'tv', 'shelf'], shop: ['chair', 'rug', 'table', 'plant', 'shelf', 'crate'], yard: ['chair', 'rug', 'plant', 'table', 'crate'], work: ['chair', 'rug', 'table', 'plant', 'tv', 'shelf'], sleep: ['chair', 'bed', 'rug', 'table', 'plant', 'tv'], store: ['chair', 'table', 'shelf', 'crate', 'plant'] };

const CASES = [
  // Rookie, 6x6
  ['The Lodger Upstairs', 'The rent was late. So is the lodger.', ['Kitchen', 'Parlour', 'Back room', 'Hall'], 'home'],
  ['Kettle Still Warm', 'Somebody made tea and never drank it.', ['Kitchen', 'Lounge', 'Bedroom', 'Porch'], 'home'],
  ['Last Orders', 'The bell rang for closing. One regular stayed put.', ['Bar', 'Snug', 'Cellar', 'Yard'], 'shop'],
  ['The Allotment', 'The marrows were judged at noon. The judge was not seen after.', ['Shed', 'Glasshouse', 'Plots', 'Path'], 'yard'],
  ['Second Post', 'A parcel arrived for a person who could no longer sign for it.', ['Counter', 'Sorting room', 'Office', 'Store'], 'work'],
  ['Closed for Stocktaking', 'The count came out one short.', ['Shop floor', 'Stockroom', 'Office', 'Loading bay'], 'store'],
  ['Night Ferry', 'Calm crossing, apart from the one thing.', ['Saloon', 'Cabin', 'Deck', 'Galley'], 'sleep'],
  ['The Music Lesson', 'The metronome was still ticking.', ['Studio', 'Parlour', 'Hall', 'Kitchen'], 'home'],
  ['Wet Paint', 'The footprints lead in and do not lead out.', ['Studio', 'Gallery', 'Store', 'Entry'], 'work'],
  ['Laundry Day', 'One load was never collected.', ['Wash room', 'Drying room', 'Office', 'Yard'], 'store'],
  ['Chess by the Window', 'Checkmate came early.', ['Library', 'Parlour', 'Conservatory', 'Hall'], 'home'],
  ['The Florist', 'The lilies were ordered before anyone had died.', ['Shop', 'Cold room', 'Workroom', 'Yard'], 'shop'],
  ['Guest House', 'Breakfast was served for five. Six had checked in.', ['Room one', 'Room two', 'Landing', 'Dining room'], 'sleep'],
  ['The Projectionist', 'The second reel never started.', ['Screen', 'Booth', 'Foyer', 'Office'], 'work'],
  ['Flour Everywhere', 'Plenty of prints, all of them white.', ['Bakery', 'Shop', 'Pantry', 'Yard'], 'shop'],
  ['Sunday Roast', 'The carving knife is not where it belongs.', ['Kitchen', 'Dining room', 'Lounge', 'Hall'], 'home'],
  // Constable, 7x7
  ['The Antique Dealer', 'Every clock in the shop stopped at a different time.', ['Showroom', 'Workshop', 'Office', 'Storeroom'], 'shop'],
  ['Rowing Club', 'A boat went out with eight and came back with seven.', ['Boathouse', 'Clubroom', 'Changing room', 'Jetty'], 'work'],
  ['The Beekeeper', 'The hives are quiet. So is the keeper.', ['Honey shed', 'Orchard', 'Kitchen', 'Parlour'], 'home'],
  ['Power Cut', 'Forty seconds of dark was long enough.', ['Lounge', 'Kitchen', 'Study', 'Bedroom', 'Hall'], 'home'],
  ['The Dentist', 'The waiting room has never been this quiet.', ['Surgery', 'Waiting room', 'Office', 'Lab'], 'work'],
  ['Harvest Supper', 'The toast was drunk to somebody absent.', ['Barn', 'Farm kitchen', 'Dairy', 'Yard'], 'yard'],
  ['Tailor and Son', 'A suit was ordered for a fitting that never happened.', ['Front shop', 'Cutting room', 'Fitting room', 'Store'], 'shop'],
  ['The Lighthouse', 'The lamp went out at two.', ['Lamp room', 'Quarters', 'Galley', 'Oil store'], 'sleep'],
  ['Bowls Green', 'The match was abandoned at the eleventh end.', ['Pavilion', 'Green', 'Kitchen', 'Shed'], 'yard'],
  ['The Printers', 'Tomorrow\'s front page wrote itself.', ['Press room', 'Type room', 'Office', 'Paper store'], 'work'],
  ['Caravan Park', 'Thin walls, and nobody heard a thing.', ['Van A', 'Van B', 'Van C', 'Shower block'], 'sleep'],
  ['Pottery Class', 'Something other than clay went in the kiln room.', ['Wheel room', 'Kiln room', 'Glaze room', 'Office'], 'work'],
  ['The Vet', 'The only witness is a parrot.', ['Reception', 'Surgery', 'Kennels', 'Office'], 'work'],
  ['Book Club', 'Nobody had finished the book. One never will.', ['Library', 'Lounge', 'Kitchen', 'Hall', 'Study'], 'home'],
  ['Fishmonger', 'On ice since early morning.', ['Counter', 'Cold store', 'Back room', 'Alley'], 'store'],
  ['The Wedding Eve', 'The best speech will not be given.', ['Room one', 'Room two', 'Lounge', 'Bridal suite'], 'sleep'],
  // Inspector, 8x8
  ['The Observatory', 'A clear night and a very unclear story.', ['Dome', 'Plate room', 'Office', 'Library', 'Stair'], 'work'],
  ['Hotel Marigold', 'The do not disturb sign stayed up too long.', ['Suite one', 'Suite two', 'Corridor', 'Lounge', 'Linen room'], 'sleep'],
  ['The Auction', 'Going, going.', ['Saleroom', 'Vault', 'Office', 'Viewing room', 'Lobby'], 'work'],
  ['Spice Market', 'The smell covered everything but one.', ['Stall row', 'Warehouse', 'Tea house', 'Counting room', 'Lane'], 'store'],
  ['Village Hall', 'The raffle was drawn. The winner never came up.', ['Main hall', 'Kitchen', 'Stage', 'Cloakroom', 'Committee room'], 'work'],
  ['The Old Rectory', 'The stairs creaked twice that night.', ['Study', 'Dining room', 'Drawing room', 'Bedroom', 'Pantry'], 'home'],
  ['Glassworks', 'Everything here is fragile.', ['Furnace hall', 'Cooling room', 'Showroom', 'Office', 'Yard'], 'store'],
  ['Night School', 'One desk stayed empty after the break.', ['Classroom', 'Staff room', 'Lab', 'Library', 'Corridor'], 'work'],
  ['The Boatyard', 'Low tide gave up more than mud.', ['Slipway', 'Sail loft', 'Workshop', 'Office', 'Store'], 'store'],
  ['Gala Dinner', 'The soup was fine. The host was not.', ['Ballroom', 'Kitchen', 'Terrace', 'Cloakroom', 'Lounge'], 'home'],
  ['Sleeper Train', 'Somewhere between two stations.', ['Berth one', 'Berth two', 'Berth three', 'Dining car', 'Guard van'], 'sleep'],
  ['The Apothecary', 'The labels had been switched.', ['Dispensary', 'Drying room', 'Shop', 'Cellar', 'Parlour'], 'shop'],
  ['Bath House', 'The steam has cleared, mostly.', ['Hot room', 'Cool room', 'Changing room', 'Tea room', 'Entry'], 'yard'],
  ['The Stables', 'The horses were restless before anyone knew why.', ['Tack room', 'Stalls', 'Hay loft', 'Grooms room', 'Yard'], 'yard'],
  ['Radio Station', 'Dead air at midnight.', ['Studio', 'Control room', 'Record library', 'Office', 'Green room'], 'work'],
  ['The Seed Vault', 'Cold, locked, and one person too many.', ['Vault', 'Airlock', 'Lab', 'Bunk room', 'Stores'], 'sleep'],
  // Chief, 9x9
  ['Grand Library', 'Silence was strictly observed.', ['Reading room', 'Stacks', 'Map room', 'Archive', 'Office', 'Foyer'], 'work'],
  ['Carnival Night', 'The masks came off too late.', ['Big top', 'Ticket booth', 'Wagon', 'Mirror maze', 'Cook tent', 'Lot'], 'yard'],
  ['The Winery', 'A vintage year for suspicion.', ['Press house', 'Cellar', 'Tasting room', 'Bottling hall', 'Office', 'Terrace'], 'store'],
  ['Manor Weekend', 'Invitations went to nine. Nine came.', ['Great hall', 'Library', 'Dining room', 'Billiard room', 'Kitchen', 'Bedroom'], 'home'],
  ['Cargo Deck', 'The manifest lists nine aboard.', ['Bridge', 'Mess', 'Bunks', 'Hold', 'Engine room', 'Deck'], 'store'],
  ['The Theatre', 'The understudy was ready suspiciously early.', ['Stage', 'Wings', 'Dressing room', 'Props', 'Stalls', 'Box office'], 'work'],
  ['Mountain Refuge', 'Snowed in, with one exception.', ['Bunk room', 'Mess', 'Drying room', 'Store', 'Warden room', 'Porch'], 'sleep'],
  ['The Clockmaker', 'Timing was everything.', ['Workshop', 'Showroom', 'Parts store', 'Office', 'Parlour', 'Yard'], 'shop'],
  ['Flower Show', 'The dahlias took first place. Somebody took offence.', ['Marquee', 'Tea tent', 'Judges room', 'Garden', 'Shed', 'Gate'], 'yard'],
  ['The Embassy Ball', 'Nobody has immunity from this one.', ['Ballroom', 'Study', 'Gallery', 'Salon', 'Kitchen', 'Cloakroom'], 'home'],
  ['Museum After Hours', 'The new exhibit was not in the catalogue.', ['East wing', 'West wing', 'Rotunda', 'Conservation', 'Shop', 'Guard room'], 'work'],
  ['Desert Station', 'Sixty miles from anyone else.', ['Radio hut', 'Bunks', 'Canteen', 'Depot', 'Workshop', 'Office'], 'sleep'],
  ['The Brewery', 'Something in the third vat.', ['Malt floor', 'Vat room', 'Taproom', 'Cooper shop', 'Office', 'Yard'], 'store'],
  ['Film Set', 'That was not in the script.', ['Sound stage', 'Make-up', 'Wardrobe', 'Edit suite', 'Canteen', 'Trailer'], 'work'],
  ['Ice House', 'Preserved perfectly.', ['Ice store', 'Packing room', 'Office', 'Stable', 'Kitchen', 'Lane'], 'store'],
  ['The Long Gallery', 'Every portrait was watching.', ['Gallery', 'Chapel', 'Solar', 'Armoury', 'Kitchen', 'Tower room'], 'home'],
  // Grand, 10x10
  ['Orient Wharf', 'The tide waits for nobody, and neither did the killer.', ['Warehouse', 'Customs shed', 'Tea room', 'Counting house', 'Quay', 'Loft', 'Gatehouse'], 'store'],
  ['The Sanatorium', 'Rest was prescribed.', ['Ward one', 'Ward two', 'Day room', 'Dispensary', 'Office', 'Veranda', 'Kitchen'], 'sleep'],
  ['Royal Arcade', 'Ten shutters came down. One stayed up.', ['Hatter', 'Jeweller', 'Tobacconist', 'Bookseller', 'Cafe', 'Arcade walk', 'Office'], 'shop'],
  ['Botanic House', 'The rarest specimen was on the floor.', ['Palm house', 'Fern house', 'Potting shed', 'Herbarium', 'Office', 'Lawn', 'Tea room'], 'yard'],
  ['The Regatta', 'The winning crew is one short.', ['Boathouse', 'Marquee', 'Jetty', 'Stewards room', 'Bar', 'Lawn', 'Changing room'], 'yard'],
  ['City Archive', 'Some records should stay closed.', ['Reading room', 'Stacks', 'Bindery', 'Map room', 'Office', 'Loading bay', 'Canteen'], 'work'],
  ['Winter Palace', 'Frost on the inside of the glass.', ['Throne room', 'Gallery', 'Library', 'Music room', 'Pantry', 'Bedchamber', 'Guard room'], 'home'],
  ['The Liner', 'Second sitting was a quieter affair.', ['Stateroom', 'Dining saloon', 'Lounge', 'Promenade', 'Galley', 'Purser office', 'Smoking room'], 'sleep'],
  ['Exchange Floor', 'A sharp fall before the closing bell.', ['Trading floor', 'Vault', 'Boardroom', 'Post room', 'Lobby', 'Canteen', 'Archive'], 'work'],
  ['The Silk Mill', 'The looms ran all night with nobody minding them.', ['Loom hall', 'Dye works', 'Spinning room', 'Office', 'Store', 'Yard', 'Canteen'], 'store'],
  ['Festival Grounds', 'The last act went on without the singer.', ['Stage', 'Green room', 'Mixing tent', 'Food stalls', 'Medic tent', 'Gate', 'Camp'], 'yard'],
  ['The Conservatoire', 'A false note in every account.', ['Concert hall', 'Practice room', 'Organ loft', 'Library', 'Office', 'Foyer', 'Store'], 'work'],
  ['Castle Keep', 'The drawbridge was up all night.', ['Great hall', 'Solar', 'Kitchen', 'Barracks', 'Chapel', 'Armoury', 'Courtyard'], 'sleep'],
  ['The Grand Hotel', 'Room service found the answer to nothing.', ['Lobby', 'Suite', 'Ballroom', 'Bar', 'Kitchen', 'Linen room', 'Roof garden'], 'sleep'],
  ['Polar Base', 'Nobody leaves until spring.', ['Lab', 'Bunks', 'Mess', 'Generator', 'Radio room', 'Stores', 'Airlock'], 'sleep'],
  ['The Final Ledger', 'One account left to settle.', ['Counting house', 'Strongroom', 'Parlour', 'Study', 'Kitchen', 'Garden', 'Hall'], 'home'],
];

// ---------- people ----------
const NAMES = {
  A: ['Ada', 'Amos', 'Anouk', 'Arlo', 'Asha'], B: ['Basil', 'Bea', 'Bruno', 'Birdie', 'Bashir'], C: ['Cass', 'Cyrus', 'Coral', 'Clem', 'Chidi'],
  D: ['Dara', 'Dot', 'Dmitri', 'Delphine', 'Dev'], E: ['Edie', 'Ezra', 'Emeka', 'Elke', 'Enzo'], F: ['Fern', 'Felix', 'Farah', 'Flora', 'Fitz'],
  G: ['Gus', 'Greta', 'Gideon', 'Gemma', 'Goran'], H: ['Hal', 'Hazel', 'Hamid', 'Hattie', 'Hugo'], I: ['Ines', 'Ivo', 'Imani', 'Iris', 'Igor'],
  J: ['Jude', 'Juno', 'Jasper', 'Jin', 'Joan'], V: ['Vera', 'Victor', 'Vita', 'Vance', 'Viola'],
};
const HAIR = ['crop', 'bob', 'long', 'bun', 'curly', 'bald', 'side', 'tail'];
function cast(n) {
  const letters = 'ABCDEFGHIJ'.slice(0, n - 1).split('').concat('V');
  return letters.map(l => ({
    name: pick(NAMES[l]), skin: ri(5), hair: pick(HAIR), hc: ri(6), shirt: ri(8),
    glasses: rnd() < 0.3 ? 1 : 0, hat: rnd() < 0.22 ? 1 : 0, beard: rnd() < 0.18 ? 1 : 0,
  }));
}
const attrsOf = p => [p.glasses && 'glasses', p.hat && 'hat', p.beard && 'beard'].filter(Boolean);

// ---------- floor plan ----------
function floorPlan(n, names, tier) {
  const N = n * n;
  const k = names.length;
  let rects = [{ r: 0, c: 0, h: n, w: n }];
  let guard = 0;
  while (rects.length < k && guard++ < 200) {
    rects.sort((a, b) => b.h * b.w - a.h * a.w);
    const i = rnd() < 0.75 ? 0 : ri(rects.length);
    const R = rects[i];
    const vert = R.w > R.h ? true : R.h > R.w ? false : rnd() < 0.5;
    const len = vert ? R.w : R.h;
    if (len < 4) continue;
    const cut = 2 + ri(len - 3);
    const a = vert ? { r: R.r, c: R.c, h: R.h, w: cut } : { r: R.r, c: R.c, h: cut, w: R.w };
    const b = vert ? { r: R.r, c: R.c + cut, h: R.h, w: R.w - cut } : { r: R.r + cut, c: R.c, h: R.h - cut, w: R.w };
    rects.splice(i, 1, a, b);
  }
  if (rects.length < Math.min(k, 4)) return null;
  const rooms = new Array(N).fill(0);
  rects.forEach((R, id) => { for (let y = R.r; y < R.r + R.h; y++) for (let x = R.c; x < R.c + R.w; x++) rooms[y * n + x] = id; });
  // nibble a few borders so rooms are not all rectangles
  const connected = id => {
    const cells = []; for (let i = 0; i < N; i++) if (rooms[i] === id) cells.push(i);
    if (cells.length < 4) return false;
    const seen = new Set([cells[0]]), st = [cells[0]];
    while (st.length) { const i = st.pop(); for (const j of [i - n, i + n, i % n ? i - 1 : -1, i % n < n - 1 ? i + 1 : -1]) if (j >= 0 && j < N && rooms[j] === id && !seen.has(j)) { seen.add(j); st.push(j); } }
    return seen.size === cells.length;
  };
  for (let t = 0; t < n + 2; t++) {
    const i = ri(N), nbs = [i - n, i + n, i % n ? i - 1 : -1, i % n < n - 1 ? i + 1 : -1].filter(j => j >= 0 && j < N && rooms[j] !== rooms[i]);
    if (!nbs.length) continue;
    const old = rooms[i];
    rooms[i] = rooms[pick(nbs)];
    if (!connected(old)) rooms[i] = old;
  }
  // cut corners outside the walls on some larger scenes
  if (tier >= 2 && rnd() < 0.4) {
    for (const [y, x, dy, dx] of shuffle([[0, 0, 1, 1], [0, n - 1, 1, -1], [n - 1, 0, -1, 1], [n - 1, n - 1, -1, -1]]).slice(0, 1 + ri(2))) {
      for (const [a, b] of [[0, 0], [0, 1], [1, 0]]) {
        const i = (y + a * dy) * n + (x + b * dx), old = rooms[i];
        rooms[i] = -1;
        if (old >= 0 && !connected(old)) rooms[i] = old;
      }
    }
  }
  return { rooms, roomNames: shuffle(names).slice(0, rects.length) };
}

const SLEEPING = /bed|cabin|room one|room two|suite|berth|bunk|quarters|ward |ward$|ward one|ward two|stateroom|chamber|van |warden room|grooms/i;
const OUTDOOR = /^(yard|path|plots|lane|garden|lawn|terrace|deck|jetty|green|orchard|quay|courtyard|camp|gate|lot|promenade|roof garden|alley|porch)$/i;
const bedRoom = name => SLEEPING.test(name) && !/store|cloak|changing|board|cold|linen|post|shower|tool/i.test(name);

function furnish(n, rooms, kit, roomNames) {
  const N = n * n, objects = new Array(N).fill('');
  const nbs = i => [i - n, i + n, i % n ? i - 1 : -1, i % n < n - 1 ? i + 1 : -1].filter(j => j >= 0 && j < N);
  const target = Math.round(N * 0.27);
  let placed = 0, guard = 0;
  while (placed < target && guard++ < 500) {
    const i = ri(N);
    if (rooms[i] < 0 || objects[i]) continue;
    const room = roomNames[rooms[i]];
    let allowed = kit.filter(o => o !== 'bed' || bedRoom(room));
    if (OUTDOOR.test(room)) allowed = ['chair', 'plant', 'plant', 'table', 'crate'];
    else if (bedRoom(room)) allowed = allowed.concat('bed', 'bed');
    const o = pick(allowed);
    objects[i] = o; placed++;
    if ((o === 'bed' || o === 'rug' || o === 'table') && rnd() < (o === 'bed' ? 1 : 0.45)) {
      const m = nbs(i).filter(j => rooms[j] === rooms[i] && !objects[j]);
      if (m.length) { objects[pick(m)] = o; placed++; }
    }
  }
  const windows = [];
  const edges = [];
  for (let i = 0; i < N; i++) {
    if (rooms[i] < 0) continue;
    const y = (i / n) | 0, x = i % n;
    if (y === 0) edges.push([i, 't']); if (y === n - 1) edges.push([i, 'b']);
    if (x === 0) edges.push([i, 'l']); if (x === n - 1) edges.push([i, 'r']);
  }
  for (const w of shuffle(edges).slice(0, 2 + ri(n - 3))) windows.push(w);
  return { objects, windows };
}

// random placement, one per row and column, victim sharing a room with exactly one suspect
function placement(B) {
  const n = B.n;
  for (let t = 0; t < 400; t++) {
    const cols = shuffle([...Array(n).keys()]);
    const at = cols.map((c, r) => r * n + c);
    if (at.some(i => !B.free.includes(i))) continue;
    const byRoom = {};
    at.forEach(i => (byRoom[B.room[i]] = byRoom[B.room[i]] || []).push(i));
    const pairs = Object.values(byRoom).filter(a => a.length === 2);
    if (!pairs.length) continue;
    const pair = shuffle(pick(pairs));
    const victim = pair[0];
    const others = shuffle(at.filter(i => i !== victim));
    return others.concat(victim); // suspects 0..n-2, victim n-1
  }
  return null;
}

// ---------- every true clue about one suspect ----------
function candidates(B, at, p, people, tier) {
  const n = B.n, i = at[p], r = (i / n) | 0, c = i % n, P = n, out = [];
  const add = (atoms, w, kind) => out.push({ atoms, w, kind });
  const present = new Set(B.obj.filter(Boolean));
  const seat = B.obj[i];
  if (seat) add([{ t: 'on', o: seat }], 5, 'on');
  for (const o of present) {
    if (o === seat) continue;
    if (E.nextTo(B, i, o)) add([{ t: 'near', o }], 7, 'near');
    else add([{ t: 'notNear', os: [o] }], 1.2, 'notNear');
  }
  const far = shuffle([...present].filter(o => !E.nextTo(B, i, o)));
  if (far.length >= 3) add([{ t: 'notNear', os: far.slice(0, 3) }], 1.5, 'notNear');
  add([{ t: 'in', r: B.room[i] }], 6, 'in');
  if (B.rooms > 2) { const other = pick([...Array(B.rooms).keys()].filter(x => x !== B.room[i])); add([{ t: 'inAny', rs: shuffle([B.room[i], other]) }], 3, 'inAny'); }
  if (B.win.has(i)) add([{ t: 'window' }], 5, 'window');
  const w = E.wallSides(B, i);
  if ((w.top || w.bottom) && (w.left || w.right)) add([{ t: 'corner' }], 4, 'corner');
  if (!(w.top || w.bottom || w.left || w.right)) add([{ t: 'noWall' }], 4, 'noWall');
  add([{ t: 'col', c }], 1.6, 'col');
  add([{ t: 'row', r }], 1.6, 'row');
  for (const o of present) {
    for (const t of ['sameRowAs', 'sameColAs']) if (E.unaryOk(B, { t, o }, i) && !E.nextTo(B, i, o) && B.obj[i] !== o) add([{ t, o }], 2.2, t);
  }
  const rel = [];
  for (let q = 0; q < P - 1; q++) {
    if (q === p) continue;
    const j = at[q], rq = (j / n) | 0, cq = j % n;
    add([{ t: r < rq ? 'above' : 'below', q }], 1.6, 'dir');
    add([{ t: c < cq ? 'leftOf' : 'rightOf', q }], 1.6, 'dir');
    add([{ t: r < rq ? 'rowsAbove' : 'rowsBelow', q, k: Math.abs(r - rq) }], 2, 'offset');
    add([{ t: c < cq ? 'colsLeft' : 'colsRight', q, k: Math.abs(c - cq) }], 2, 'offset');
    if (tier >= 1) add([{ t: (r < rq ? 'n' : 's') + (c < cq ? 'w' : 'e'), q }], 1.6, 'diag');
    if (B.room[i] === B.room[j]) add([{ t: 'sameRoom', q }], 3, 'sameRoom');
    rel.push(q);
  }
  // room company
  const mates = []; for (let q = 0; q < P; q++) if (q !== p && B.room[at[q]] === B.room[i]) mates.push(q);
  if (!mates.length) add([{ t: 'alone' }], 6, 'alone');
  if (mates.length === 1 && mates[0] !== P - 1) add([{ t: 'aloneWith', q: mates[0] }], 4, 'aloneWith');
  if (mates.length >= 2 && tier >= 1) add([{ t: 'company', k: mates.length }], 3, 'company');
  const sm = mates.filter(q => q !== P - 1);
  for (const attr of ['glasses', 'hat', 'beard']) {
    if (sm.some(q => people[q].attrs.includes(attr))) add([{ t: 'roomHas', attr }], 3, 'roomHas');
  }
  if (seat && at.every((j, q) => q === p || B.obj[j] !== seat)) add([{ t: 'onlyOn', o: seat }], 6, 'onlyOn');
  for (const o of present) if (E.nextTo(B, i, o) && at.every((j, q) => q === p || !E.nextTo(B, j, o))) add([{ t: 'onlyNear', o }], 4, 'onlyNear');
  return out;
}

function globalCandidates(B, at) {
  const n = B.n, out = [];
  const count = new Array(B.rooms).fill(0);
  at.forEach(i => count[B.room[i]]++);
  const empty = count.filter(x => !x).length;
  if (!empty) out.push({ t: 'noneEmpty' }); else out.push({ t: 'emptyRooms', k: empty });
  for (const o of ['chair', 'bed', 'rug']) {
    if (!B.obj.includes(o)) continue;
    const k = at.filter(i => B.obj[i] === o).length;
    if (k >= 1) out.push({ t: 'countOn', o, k });
  }
  return out;
}

// ---------- teaching order ----------
// slot (case number) -> the clue kinds it introduces
const INTRO = {
  1: { kinds: ['on', 'in', 'row', 'col'] },
  2: { kinds: ['near'], name: 'next to', text: 'Directly up, down, left or right of it, in the same room.' },
  4: { kinds: ['window'], name: 'at a window', text: 'A square beside one of the blue marks on an outer wall.' },
  5: { kinds: ['corner', 'noWall'], name: 'corners and walls', text: 'A corner is where two walls meet. Not touching a wall means all four sides are open floor of that room.' },
  6: { kinds: ['notNear'], name: 'not next to', text: 'The squares up, down, left and right of this person do not hold it, within the room.' },
  7: { kinds: ['dir'], name: 'higher, lower, left, right', text: 'These compare rows or columns only. The two people can be in any rooms.' },
  9: { kinds: ['offset'], name: 'exact distance', text: 'Exactly 2 rows above counts rows only. The column can be anything.' },
  11: { kinds: ['alone', 'aloneWith', 'sameRoom'], name: 'company', text: 'Alone means nobody else in that room, not even the victim.' },
  13: { kinds: ['sameRowAs', 'sameColAs', 'inAny'], name: 'lined up, either room', text: 'An object in the same row or column counts only inside the same room. Two rooms joined by or means either one.' },
  15: { kinds: ['onlyOn', 'onlyNear'], name: 'the only person', text: 'Nobody else did that, the victim included.' },
  17: { kinds: ['noneEmpty'], global: true, name: 'clues about the whole case', text: 'They sit under the suspects and apply to everyone.' },
  19: { kinds: ['countOn'], global: true, name: 'head counts', text: 'The count includes the victim.' },
  21: { kinds: ['roomHas'], name: 'portraits', text: 'Glasses, hats and beards are on the portraits. The victim counts too.' },
  23: { kinds: ['company'], name: 'room size', text: 'Exactly 2 other people means three in the room. The victim counts.' },
  25: { kinds: ['emptyRooms'], global: true, name: 'empty rooms', text: 'An empty room has nobody in it, not even the victim.' },
  27: { kinds: ['diag'], name: 'compass', text: 'North-west means higher up and also further left.' },
};
// the case after a new idea practises it
const PRACTICE = { 3: 2, 8: 7, 10: 9, 12: 11, 14: 13, 16: 15, 18: 17, 20: 19, 22: 21, 24: 23, 26: 25, 28: 27 };
const allowedAt = slot => new Set(Object.keys(INTRO).filter(k => +k <= slot).flatMap(k => INTRO[k].kinds));
const tierOf = slot => Math.floor((slot - 1) / 16);
const WHATIF_MAX = [0, 1, 2, 3, 5], ENTRY_MAX = [2, 3, 4, 4, 5];
const WEIGHT = { lines: 0, lineOne: 1, room: 2, link: 2, locked: 4, lockedLines: 5, blocks: 5, whatif: 9 };

function measure(cs) {
  const K = E.compile(cs), ded = E.deducer(K);
  const D = K.dom.map(d => d.slice()), placed = [], kinds = {};
  for (let g = 0; g < 2000; g++) {
    const s = ded.step(D, placed);
    if (!s) break;
    if (!s.place) kinds[s.kind] = (kinds[s.kind] || 0) + 1;
    ded.apply(D, placed, s);
  }
  if (!D.every(d => d.length === 1) || D.some((d, p) => d[0] !== cs.solution[p])) return null;
  const sizes = K.dom.slice(0, cs.n - 1).map(d => d.length);
  let score = sizes.reduce((a, d) => a + Math.log2(d), 0);
  for (const k in kinds) score += WEIGHT[k] * kinds[k];
  return { score: Math.round(score * 10) / 10, kinds, sizes };
}

// one try at one slot; null when the draw does not satisfy the design rules
function attempt(slot) {
  const idx = slot - 1, tier = tierOf(slot), n = 6 + tier;
  const [title, blurb, roomPool, kitName] = CASES[idx];
  const allowed = allowedAt(slot);
  const teach = INTRO[slot] && slot > 1 ? INTRO[slot] : PRACTICE[slot] ? INTRO[PRACTICE[slot]] : null;
  const lineCap = slot <= 3 ? 4 : 2;
  const capKey = k => (k === 'row' || k === 'col' ? 'line' : k);
  const capOf = k => (k === 'line' ? lineCap : k === 'in' ? (slot <= 3 ? 4 : 3) : 3);

  const plan = floorPlan(n, roomPool, tier);
  if (!plan) return null;
  const furn = furnish(n, plan.rooms, O[kitName], plan.roomNames);
  const people = cast(n);
  people.forEach(p => p.attrs = attrsOf(p));
  const base = { n, rooms: plan.rooms, roomNames: plan.roomNames, objects: furn.objects, windows: furn.windows, attrs: people.map(p => p.attrs) };
  const B = E.prep(base);
  const at = placement(B);
  if (!at) return null;

  const pools = [];
  for (let p = 0; p < n - 1; p++) pools.push(candidates(B, at, p, people, tier).filter(x => allowed.has(x.kind)));
  if (pools.some(p => !p.length)) return null;

  // hand the new idea to one suspect (or to the case itself) and keep it there
  const globals = [];
  let locked = -1, lockedClue = null;
  if (teach && teach.global) {
    const g = globalCandidates(B, at).filter(x => teach.kinds.includes(x.t));
    if (!g.length) return null;
    globals.push(pick(g));
  } else if (teach) {
    const options = [];
    pools.forEach((pool, p) => pool.forEach(x => { if (teach.kinds.includes(x.kind)) options.push([p, x]); }));
    if (!options.length) return null;
    [locked, lockedClue] = pick(options);
  }

  const used = {};
  const bump = (k, d) => { used[capKey(k)] = (used[capKey(k)] || 0) + d; };
  const chosen = pools.map(() => []);
  if (locked >= 0) { chosen[locked] = [lockedClue]; bump(lockedClue.kind, 1); }
  for (const p of shuffle([...Array(n - 1).keys()])) {
    if (p === locked) continue;
    const pool = pools[p].filter(x => (used[capKey(x.kind)] || 0) < capOf(capKey(x.kind)));
    if (!pool.length) return null;
    const weights = pool.map(x => x.w / Math.pow(1 + (used[capKey(x.kind)] || 0), 1.7) / Math.sqrt(pool.filter(y => y.kind === x.kind).length));
    let s = weights.reduce((a, b) => a + b, 0) * rnd(), k = 0;
    while ((s -= weights[k]) > 0 && k < pool.length - 1) k++;
    chosen[p] = [pool[k]]; bump(pool[k].kind, 1);
  }
  const mk = () => Object.assign({}, base, { clues: chosen.map(list => list.flatMap(x => x.atoms)).concat([[]]), globals });
  const size = atoms => B.free.filter(i => atoms.every(a => !E.UNARY[a.t] || E.unaryOk(B, a, i))).length;

  let good = false;
  for (let round = 0; round < 60; round++) {
    const res = E.solve(mk(), 2, 6000);
    if (!res.over && res.sols.length === 1) { good = true; break; }
    if (!res.over && !res.sols.length) break;
    const alt = res.over ? null : res.sols.find(s => s.some((v, k) => v !== at[k]));
    const order = shuffle([...Array(n - 1).keys()]);
    if (alt) order.sort((a, b) => (alt[b] !== at[b]) - (alt[a] !== at[a]));
    else order.sort((a, b) => size(chosen[b].flatMap(x => x.atoms)) - size(chosen[a].flatMap(x => x.atoms)));
    let done = false;
    for (const p of order) {
      const killsAlt = cand => {
        if (!alt) return true;
        const trial = mk(); trial.clues = trial.clues.slice(); trial.clues[p] = chosen[p].flatMap(x => x.atoms).concat(cand.atoms);
        const K = E.compile(trial);
        if (!K.dom[p].includes(alt[p])) return true;
        if (K.binary.some(b => !E.binOk(B, b.a, alt[b.p], alt[b.q]))) return true;
        const D = alt.map(v => [v]);
        return K.group.some(g => !E.groupPossible(K, g, D));
      };
      const have = new Set(chosen[p].map(x => x.kind));
      const better = shuffle(pools[p].filter(x => !have.has(x.kind) && (used[capKey(x.kind)] || 0) < capOf(capKey(x.kind)))).filter(killsAlt);
      if (!better.length) continue;
      better.sort((a, b) => (b.w + rnd() * 6 - size(b.atoms) * 0.08) - (a.w + rnd() * 6 - size(a.atoms) * 0.08));
      const c = better[0];
      if (chosen[p].length >= 2) { bump(chosen[p][1].kind, -1); chosen[p] = [chosen[p][0], c]; if (p !== locked && rnd() < 0.5) { bump(chosen[p][0].kind, -1); chosen[p] = [c]; } }
      else chosen[p].push(c);
      bump(c.kind, 1);
      done = true; break;
    }
    if (!done) break;
    if ((round === 6 && tier >= 1) || (round === 16 && tier >= 3)) {
      const g = globalCandidates(B, at).filter(x => allowed.has(x.t) && !globals.some(y => y.t === x.t));
      if (g.length) globals.push(pick(g));
    }
  }
  if (!good) return null;

  const unique = () => { const r = E.solve(mk(), 2, 20000); return !r.over && r.sols.length === 1; };
  for (const p of shuffle([...Array(n - 1).keys()])) {
    for (let k = chosen[p].length - 1; k >= 0 && chosen[p].length > 1; k--) {
      if (p === locked && chosen[p][k] === lockedClue) continue;
      const saved = chosen[p].slice();
      chosen[p].splice(k, 1);
      if (!unique()) chosen[p] = saved;
    }
  }
  for (let g = globals.length - 1; g >= 0; g--) { const s = globals.splice(g, 1)[0]; if (!unique()) globals.splice(g, 0, s); }
  if (teach && teach.global && !globals.some(g => teach.kinds.includes(g.t))) return null;
  if (globals.length > 2) return null;
  if (chosen.filter(x => x.length > 1).length > (n - 1) * 0.6) return null;

  const cs = mk();
  cs.solution = at;
  const m = measure(cs);
  if (!m) return null;
  if ((m.kinds.whatif || 0) > WHATIF_MAX[tier]) return null;
  if (Math.min(...m.sizes) > ENTRY_MAX[tier]) return null;
  if (slot === 1) {
    if (m.kinds.link || m.kinds.locked || m.kinds.lockedLines || m.kinds.blocks || m.kinds.whatif || m.kinds.lineOne) return null;
    if (Math.min(...m.sizes) !== 1 || m.sizes.filter(s => s > 1).length < 3 || cs.clues.some(a => a.length > 1)) return null;
  }
  // a row and a column together is just the answer
  if (cs.clues.some(a => a.some(x => x.t === 'row') && a.some(x => x.t === 'col'))) return null;
  people.forEach(p => delete p.attrs);
  cs.title = title; cs.blurb = blurb; cs.people = people; cs.globals = globals.slice();
  cs.score = m.score;
  if (INTRO[slot] && slot > 1) cs.intro = { name: INTRO[slot].name, text: INTRO[slot].text };
  return cs;
}

// node generate.js <tier 0-4> : pool of candidates for each slot in that tier
const tier = +process.argv[2];
const pools = {};
for (let slot = tier * 16 + 1; slot <= tier * 16 + 16; slot++) {
  seed = 104729 * slot + 17;
  const found = [], t0 = Date.now();
  let tries = 0;
  while (found.length < 40 && Date.now() - t0 < 25000) { tries++; const cs = attempt(slot); if (cs) found.push(cs); }
  pools[slot] = found;
  console.log('slot', slot, 'found', found.length, 'tries', tries, `${Date.now() - t0}ms`);
}
fs.writeFileSync(__dirname + `/pool-${tier}.json`, JSON.stringify(pools));
