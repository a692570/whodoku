// Drive the hint chain the way the page does, on every case, and confirm it finishes.
const E = require('./engine.js'); const CASES = require('./cases.json');
let bad = 0, most = 0;
CASES.forEach((c, idx) => {
  const K = E.compile(c), ded = E.deducer(K), V = c.n - 1;
  const pos = Array(c.n).fill(-1), elim = {}; let hints = 0, guard = 0;
  while (pos.slice(0, V).some(v => v < 0) && guard++ < 1000) {
    const D = K.dom.map((d, p) => pos[p] >= 0 && p < V ? [pos[p]] : d.filter(i => !(elim[p] || []).includes(i)));
    const placed = pos.map((v, p) => v >= 0 && p < V ? 1 : 0); placed[V] = 1;
    const s = ded.step(D, placed); if (!s) break;
    if (s.place) { const [p, i] = s.place; if (c.solution[p] !== i) { bad++; console.log('wrong hint', idx + 1); break; } pos[p] = i; hints++; continue; }
    for (const [p, i] of s.drop) { (elim[p] = elim[p] || []).push(i); if (c.solution[p] === i) { bad++; console.log('unsound', idx + 1, s.kind); } }
    if (s.kind !== 'lines') hints++;
  }
  if (pos.slice(0, V).some((v, p) => v !== c.solution[p])) { bad++; console.log('stuck', idx + 1); }
  most = Math.max(most, hints);
});
console.log('hint chain on', CASES.length, 'cases, problems:', bad, 'longest chain:', most);
