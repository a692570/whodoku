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
const NOTES = {
  2: '“Next to” means directly up, down, left or right of something, in the same room.',
  4: '“At a window” means a square beside one of the blue marks on an outer wall.',
  5: 'A corner is where two walls meet. “Not touching any wall” means all four sides are open to the same room.',
  6: '“Not next to” means none of the squares up, down, left or right holds it, within the same room.',
  7: 'Some clues now compare two people by row or column. The two can be in different rooms.',
  9: 'Some clues now give an exact distance. “Exactly 2 rows above” counts rows only, so the column can be anything.',
  11: 'Some clues are about company. “Alone” means nobody else was in the room, not even the victim.',
  13: '“In the same row and room” counts an object only inside that room. Two rooms joined by “or” means either one.',
  15: '“The only person” means nobody else did it, the victim included.',
  17: 'The clues under the suspect list apply to everyone.',
  19: 'Some clues under the suspect list are head counts, and they include the victim.',
  21: 'Some clues depend on glasses, hats and beards. Check the portraits, the victim’s too.',
  23: '“Exactly 2 other people” means three were in that room. The victim counts.',
  25: 'An empty room had nobody in it, not even the victim.',
  27: '“North-west” means in a higher row and further left. The other directions work the same way.',
};
out.forEach((c, i) => {
  [c.story, c.ending] = STORIES[i];
  delete c.blurb;
  c.roomNames = c.roomNames.map(n => RENAME[n] || n);
  delete c.intro;
  if (NOTES[i + 1]) c.intro = NOTES[i + 1];
});
fs.writeFileSync('cases.json', JSON.stringify(out));
console.log('assembled', out.length);
