// Pick one candidate per slot so difficulty climbs inside every level.
const fs = require('fs');
const out = [];
for (let tier = 0; tier < 5; tier++) {
  const pools = require(`./pool-${tier}.json`);
  const slots = Object.keys(pools).map(Number).sort((a, b) => a - b);
  for (const s of slots) if (!pools[s].length) { console.log('EMPTY slot', s); process.exit(1); }
  const all = slots.flatMap(s => pools[s].map(c => c.score)).sort((a, b) => a - b);
  const lo = all[Math.floor(all.length * 0.08)], hi = all[Math.floor(all.length * 0.92)];
  let prev = 0;
  slots.forEach((s, k) => {
    // leave room so every later slot can still go higher
    const ceiling = Math.min(...slots.slice(k + 1).map(t => Math.max(...pools[t].map(c => c.score))), Infinity);
    const target = s === 1 ? 0 : lo + (hi - lo) * (k / 15);
    let ok = pools[s].filter(c => c.score >= prev && c.score <= ceiling);
    if (!ok.length) ok = [pools[s].reduce((a, b) => (b.score > a.score ? b : a))];
    const best = ok.reduce((a, b) => (Math.abs(b.score - target) < Math.abs(a.score - target) ? b : a));
    prev = best.score; out.push(best);
  });
  const sc = out.slice(tier * 16).map(c => c.score);
  console.log('level', tier + 1, sc.join(' '), sc.every((v, i) => !i || v >= sc[i - 1]) ? 'ascending' : 'NOT ASCENDING');
}
out.forEach((c, i) => { c.sig = c.solution.join('.') + ':' + c.rooms.reduce((h, r) => (h * 31 + r + 2) % 999983, 7); });
// ---------- copy: stories, room names, new-clue notes ----------
const STORIES = require('./stories.js');
const RENAME = { Jeweller: "Jeweller's", Tobacconist: "Tobacconist's", Hatter: "Hatter's", Bookseller: 'Bookshop', Props: 'Props room', 'Make-up': 'Make-up room', 'Judges room': "Judges' room", 'Grooms room': "Grooms' room", 'Stewards room': "Stewards' room" };
const NOTES = {"2": "When a clue says “next to”, it means right above, below or beside something, in the same room.", "4": "“At a window” means you’re right by one of the blue marks on an outside wall.", "5": "A corner is where two walls meet. “Wasn’t touching any wall” means there’s open floor on all four sides.", "6": "“Wasn’t next to” means that thing isn’t right above, below or beside them.", "7": "Some clues now compare two people, like who was in a higher row. They can be in different rooms.", "9": "Now you’ll get exact distances. “Exactly 2 rows above” is only about rows, so the column could be anything.", "11": "Some clues are about company. “Alone” means there was nobody else in the room, not even the victim.", "13": "“Same row” clues only count inside the same room. If a clue names two rooms with “or”, either one works.", "15": "“The only person” means nobody else was doing that, the victim included.", "17": "Have a look under the suspect list. Those clues are about the whole case.", "19": "Some clues under the list count heads, and the victim counts too.", "21": "Glasses, hats and beards matter now, so take a good look at the faces, including the victim’s.", "23": "“Exactly 2 other people” means there were three in that room. The victim counts.", "25": "An empty room has nobody in it at all, not even the victim.", "27": "“North-west” means higher up and further left. The other compass directions work the same way."};
out.forEach((c, i) => {
  [c.story, c.ending] = STORIES[i];
  delete c.blurb;
  c.roomNames = c.roomNames.map(n => RENAME[n] || n);
  delete c.intro;
  if (NOTES[i + 1]) c.intro = NOTES[i + 1];
});
fs.writeFileSync('cases.json', JSON.stringify(out));
console.log('assembled', out.length);
