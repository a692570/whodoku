// Shared puzzle engine: clue evaluation, exact solver, and the deduction solver
// that both certifies each case and drives the in-game hints.
(function (root) {
  'use strict';

  const BLOCKING = { table: 1, plant: 1, shelf: 1, tv: 1, crate: 1 };
  const SEATS = { chair: 1, bed: 1, rug: 1 };

  // ---------- board helpers ----------
  function prep(c) {
    const n = c.n, N = n * n;
    const room = c.rooms; // array of room index per cell, -1 = outside
    const obj = c.objects; // array of object name or ''
    const nb = [];
    for (let i = 0; i < N; i++) {
      const r = (i / n) | 0, col = i % n, list = [];
      if (r > 0) list.push(i - n);
      if (r < n - 1) list.push(i + n);
      if (col > 0) list.push(i - 1);
      if (col < n - 1) list.push(i + 1);
      nb.push(list);
    }
    const free = [];
    for (let i = 0; i < N; i++) if (room[i] >= 0 && !BLOCKING[obj[i]]) free.push(i);
    const win = new Set(c.windows.map(w => w[0]));
    return { n, N, room, obj, nb, free, win, rooms: c.roomNames.length };
  }

  function nextTo(B, i, o) {
    return B.nb[i].some(j => B.room[j] === B.room[i] && B.obj[j] === o);
  }
  function wallSides(B, i) {
    const n = B.n, r = (i / n) | 0, c = i % n, rm = B.room[i];
    const at = (rr, cc) => rr < 0 || cc < 0 || rr >= n || cc >= n || B.room[rr * n + cc] !== rm;
    return { top: at(r - 1, c), bottom: at(r + 1, c), left: at(r, c - 1), right: at(r, c + 1) };
  }

  // ---------- unary clue atoms: true/false for one cell ----------
  function unaryOk(B, a, i) {
    const n = B.n, r = (i / n) | 0, c = i % n;
    switch (a.t) {
      case 'on': return B.obj[i] === a.o;
      case 'onAny': return a.os.includes(B.obj[i]);
      case 'standing': return !SEATS[B.obj[i]];
      case 'near': return nextTo(B, i, a.o);
      case 'notNear': return a.os.every(o => !nextTo(B, i, o));
      case 'in': return B.room[i] === a.r;
      case 'inAny': return a.rs.includes(B.room[i]);
      case 'window': return B.win.has(i);
      case 'corner': { const w = wallSides(B, i); return (w.top || w.bottom) && (w.left || w.right); }
      case 'wall': { const w = wallSides(B, i); return w.top || w.bottom || w.left || w.right; }
      case 'noWall': { const w = wallSides(B, i); return !(w.top || w.bottom || w.left || w.right); }
      case 'col': return c === a.c;
      case 'row': return r === a.r;
      case 'sameRowAs': { for (let k = 0; k < n; k++) { const j = r * n + k; if (B.obj[j] === a.o && B.room[j] === B.room[i]) return true; } return false; }
      case 'sameColAs': { for (let k = 0; k < n; k++) { const j = k * n + c; if (B.obj[j] === a.o && B.room[j] === B.room[i]) return true; } return false; }
    }
    return null;
  }
  const UNARY = { on: 1, onAny: 1, standing: 1, near: 1, notNear: 1, in: 1, inAny: 1, window: 1, corner: 1, wall: 1, noWall: 1, col: 1, row: 1, sameRowAs: 1, sameColAs: 1 };

  // ---------- binary atoms between person p (cell i) and person q (cell j) ----------
  function binOk(B, a, i, j) {
    const n = B.n, ri = (i / n) | 0, ci = i % n, rj = (j / n) | 0, cj = j % n;
    switch (a.t) {
      case 'above': return ri < rj;
      case 'below': return ri > rj;
      case 'leftOf': return ci < cj;
      case 'rightOf': return ci > cj;
      case 'rowsAbove': return rj - ri === a.k;
      case 'rowsBelow': return ri - rj === a.k;
      case 'colsLeft': return cj - ci === a.k;
      case 'colsRight': return ci - cj === a.k;
      case 'sameRoom': return B.room[i] === B.room[j];
      case 'otherRoom': return B.room[i] !== B.room[j];
      case 'nw': return ri < rj && ci < cj;
      case 'ne': return ri < rj && ci > cj;
      case 'sw': return ri > rj && ci < cj;
      case 'se': return ri > rj && ci > cj;
    }
    return null;
  }
  const BINARY = { above: 1, below: 1, leftOf: 1, rightOf: 1, rowsAbove: 1, rowsBelow: 1, colsLeft: 1, colsRight: 1, sameRoom: 1, otherRoom: 1, nw: 1, ne: 1, sw: 1, se: 1 };

  // ---------- build constraint lists from a case ----------
  // people: suspects 0..n-2, victim n-1. clues[p] = list of atoms.
  function compile(c) {
    const B = prep(c);
    const P = c.n;
    const unary = [], binary = [], group = [];
    for (let p = 0; p < P; p++) {
      unary.push([]);
      for (const a of (c.clues[p] || [])) {
        if (UNARY[a.t]) unary[p].push(a);
        else if (BINARY[a.t]) binary.push({ p, q: a.q, a });
        else group.push({ p, a });
      }
    }
    for (const g of (c.globals || [])) group.push({ p: -1, a: g });
    group.push({ p: -1, a: { t: 'victim' } });
    const dom = [];
    for (let p = 0; p < P; p++) dom.push(B.free.filter(i => unary[p].every(a => unaryOk(B, a, i))));
    return { B, P, unary, binary, group, dom, attrs: c.attrs };
  }

  // Bounds check of a room-composition constraint. Returns false only when no
  // completion of the current domains can satisfy it.
  function groupPossible(K, g, D) {
    const B = K.B, P = K.P, a = g.a, p = g.p;
    const must = [], may = [];
    for (let r = 0; r < B.rooms; r++) { must.push([]); may.push([]); }
    for (let q = 0; q < P; q++) {
      const seen = [];
      for (const i of D[q]) { const r = B.room[i]; if (!seen[r]) { seen[r] = 1; may[r].push(q); } }
      let cnt = 0, last = -1;
      for (let r = 0; r < B.rooms; r++) if (seen[r]) { cnt++; last = r; }
      if (cnt === 1) must[last].push(q);
    }
    const roomsOf = q => { const s = []; for (let r = 0; r < B.rooms; r++) if (may[r].includes(q)) s.push(r); return s; };
    const V = P - 1;
    switch (a.t) {
      case 'alone': return roomsOf(p).some(r => must[r].every(q => q === p));
      case 'company': // exactly a.k others in the room
        return roomsOf(p).some(r => {
          const m = must[r].filter(q => q !== p).length, x = may[r].filter(q => q !== p).length;
          return m <= a.k && x >= a.k;
        });
      case 'aloneWith':
        return roomsOf(p).some(r => may[r].includes(a.q) && must[r].every(q => q === p || q === a.q));
      case 'roomHas': // someone else in room with attribute
        return roomsOf(p).some(r => may[r].some(q => q !== p && K.attrs[q].includes(a.attr)));
      case 'roomLacks':
        return roomsOf(p).some(r => must[r].every(q => q === p || !K.attrs[q].includes(a.attr)));
      case 'onlyOn': {
        // p is on a.o and nobody else is
        if (!D[p].some(i => B.obj[i] === a.o)) return false;
        for (let q = 0; q < P; q++) if (q !== p && D[q].every(i => B.obj[i] === a.o)) return false;
        return true;
      }
      case 'onlyNear': {
        if (!D[p].some(i => nextTo(B, i, a.o))) return false;
        for (let q = 0; q < P; q++) if (q !== p && D[q].every(i => nextTo(B, i, a.o))) return false;
        return true;
      }
      case 'countOn': {
        let m = 0, x = 0;
        for (let q = 0; q < P; q++) {
          let all = true, any = false;
          for (const i of D[q]) { if (B.obj[i] === a.o) any = true; else all = false; }
          if (all) m++; if (any) x++;
        }
        return m <= a.k && x >= a.k;
      }
      case 'noneEmpty': {
        for (let r = 0; r < B.rooms; r++) if (!may[r].length) return false;
        // every still-unfilled room needs a different undecided person
        let decided = 0; for (let r = 0; r < B.rooms; r++) decided += must[r].length;
        let need = 0; for (let r = 0; r < B.rooms; r++) if (!must[r].length) need++;
        return need <= P - decided;
      }
      case 'emptyRooms': {
        let surelyEmpty = 0, canBeEmpty = 0;
        for (let r = 0; r < B.rooms; r++) { if (!may[r].length) surelyEmpty++; if (!must[r].length) canBeEmpty++; }
        return surelyEmpty <= a.k && canBeEmpty >= a.k;
      }
      case 'victim':
        // the victim's room holds the victim and exactly one suspect
        return roomsOf(V).some(r => {
          const m = must[r].filter(q => q !== V).length, x = may[r].filter(q => q !== V).length;
          return m <= 1 && x >= 1;
        });
    }
    return true;
  }

  // Domain reductions that follow directly from a room constraint.
  function groupPrune(K, g, D) {
    const B = K.B, P = K.P, a = g.a, p = g.p, out = [];
    const certain = q => { if (!D[q].length) return -9; const r = B.room[D[q][0]]; return D[q].every(i => B.room[i] === r) ? r : -9; };
    const drop = (q, pred) => { for (const i of D[q]) if (pred(i)) out.push([q, i]); };
    if (a.t === 'alone' || a.t === 'aloneWith') {
      const allowed = q => q === p || (a.t === 'aloneWith' && q === a.q);
      for (let q = 0; q < P; q++) {
        if (allowed(q)) continue;
        const rq = certain(q), rp = certain(p);
        if (rq >= 0) { drop(p, i => B.room[i] === rq); if (a.t === 'aloneWith') drop(a.q, i => B.room[i] === rq); }
        if (rp >= 0) drop(q, i => B.room[i] === rp);
      }
    } else if (a.t === 'onlyOn' || a.t === 'onlyNear') {
      const hit = a.t === 'onlyOn' ? i => B.obj[i] === a.o : i => nextTo(B, i, a.o);
      drop(p, i => !hit(i));
      for (let q = 0; q < P; q++) if (q !== p) drop(q, hit);
    } else if (a.t === 'victim') {
      const V = P - 1;
      const rv = certain(V);
      const inRoom = [];
      for (let q = 0; q < V; q++) if (rv >= 0 && certain(q) === rv) inRoom.push(q);
      if (rv >= 0 && inRoom.length === 1) for (let q = 0; q < V; q++) if (q !== inRoom[0]) drop(q, i => B.room[i] === rv);
      for (let r = 0; r < B.rooms; r++) {
        let m = 0; for (let q = 0; q < V; q++) if (certain(q) === r) m++;
        if (m >= 2) drop(V, i => B.room[i] === r);
      }
    } else if (a.t === 'countOn') {
      let m = 0; for (let q = 0; q < P; q++) if (D[q].length && D[q].every(i => B.obj[i] === a.o)) m++;
      if (m === a.k) for (let q = 0; q < P; q++) if (!D[q].every(i => B.obj[i] === a.o)) drop(q, i => B.obj[i] === a.o);
    }
    return out;
  }

  const clash = (n, i, j) => ((i / n) | 0) === ((j / n) | 0) || i % n === j % n;

  // ---------- exact solver: counts solutions up to `limit` ----------
  function solve(c, limit, budget) {
    const K = compile(c), n = K.B.n, P = K.P;
    const sols = [];
    let nodes = 0, over = false;
    const binBy = [];
    for (let p = 0; p < P; p++) binBy.push([]);
    for (const b of K.binary) { binBy[b.p].push({ o: b.q, a: b.a, first: true }); binBy[b.q].push({ o: b.p, a: b.a, first: false }); }
    function rec(D, done) {
      if (over) return;
      if (budget && ++nodes > budget) { over = true; return; }
      let best = -1;
      for (let p = 0; p < P; p++) if (!done[p] && (best < 0 || D[p].length < D[best].length)) best = p;
      if (best < 0) {
        const at = D.map(d => d[0]);
        for (const g of K.group) if (!groupPossible(K, g, D)) return;
        sols.push(at); return;
      }
      for (const i of D[best]) {
        const E = D.slice(); E[best] = [i]; done[best] = 1;
        let ok = true;
        for (let q = 0; q < P && ok; q++) {
          if (done[q]) continue;
          E[q] = D[q].filter(j => !clash(n, i, j));
          if (!E[q].length) ok = false;
        }
        for (let k = 0; ok && k < binBy[best].length; k++) {
          const b = binBy[best][k];
          E[b.o] = E[b.o].filter(j => b.first ? binOk(K.B, b.a, i, j) : binOk(K.B, b.a, j, i));
          if (!E[b.o].length) ok = false;
        }
        if (ok) {
          // every row still needs someone
          const rows = new Set(), cols = new Set();
          for (let q = 0; q < P; q++) for (const j of E[q]) { rows.add((j / n) | 0); cols.add(j % n); }
          if (rows.size < n || cols.size < n) ok = false;
        }
        for (let k = 0; ok && k < K.group.length; k++) if (!groupPossible(K, K.group[k], E)) ok = false;
        if (ok) rec(E, done);
        done[best] = 0;
        if (sols.length >= limit || over) return;
      }
    }
    rec(K.dom.map(d => d.slice()), []);
    return { sols, over };
  }

  // ---------- deduction solver (human-style steps) ----------
  // Levels: 1 singles, 2 line logic, 3 clue links, 4 "what if" one step deep.
  function deducer(K) {
    const B = K.B, n = B.n, P = K.P;
    const rc = i => [(i / n) | 0, i % n];

    function contradiction(D) {
      for (let p = 0; p < P; p++) if (!D[p].length) return true;
      return false;
    }

    // cheap closure used inside "what if" trials
    function closure(D) {
      let changed = true;
      while (changed) {
        if (contradiction(D)) return false;
        changed = false;
        for (let p = 0; p < P; p++) {
          if (D[p].length === 1) {
            const i = D[p][0];
            for (let q = 0; q < P; q++) {
              if (q === p) continue;
              const f = D[q].filter(j => !clash(n, i, j));
              if (f.length !== D[q].length) { D[q] = f; changed = true; if (!f.length) return false; }
            }
          }
        }
        for (const axis of [0, 1]) {
          const who = [];
          for (let k = 0; k < n; k++) who.push([]);
          for (let p = 0; p < P; p++) for (const i of D[p]) { const k = axis ? i % n : (i / n) | 0; if (who[k][who[k].length - 1] !== p) who[k].push(p); }
          for (let k = 0; k < n; k++) {
            if (!who[k].length) return false;
            if (who[k].length === 1) {
              const p = who[k][0];
              const f = D[p].filter(i => (axis ? i % n : (i / n) | 0) === k);
              if (f.length !== D[p].length) { D[p] = f; changed = true; }
            }
          }
        }
        for (const b of K.binary) {
          const fp = D[b.p].filter(i => D[b.q].some(j => !clash(n, i, j) && binOk(B, b.a, i, j)));
          if (fp.length !== D[b.p].length) { D[b.p] = fp; changed = true; }
          const fq = D[b.q].filter(j => D[b.p].some(i => !clash(n, i, j) && binOk(B, b.a, i, j)));
          if (fq.length !== D[b.q].length) { D[b.q] = fq; changed = true; }
        }
        for (const g of K.group) {
          if (!groupPossible(K, g, D)) return false;
          for (const [q, i] of groupPrune(K, g, D)) {
            const f = D[q].filter(x => x !== i);
            if (f.length !== D[q].length) { D[q] = f; changed = true; }
          }
        }
      }
      return true;
    }

    // Returns the next deduction step, or null. A step is
    // {level, kind, who:[people], drop:[[p,cell]], line, axis}
    function step(D, placed) {
      // 1. someone has one square left
      for (let p = 0; p < P; p++) {
        if (D[p].length === 1 && !placed[p]) return { level: 1, kind: 'only', who: [p], place: [p, D[p][0]], drop: [] };
      }
      // 1b. rows and columns claimed by a placed person
      const lineDrop = [];
      for (let p = 0; p < P; p++) if (D[p].length === 1) for (let q = 0; q < P; q++) if (q !== p) for (const j of D[q]) if (clash(n, D[p][0], j)) lineDrop.push([q, j]);
      if (lineDrop.length) return { level: 1, kind: 'lines', who: [], drop: lineDrop };
      // 2. a row or column has one possible person
      for (const axis of [0, 1]) for (let k = 0; k < n; k++) {
        const who = [];
        for (let p = 0; p < P; p++) if (D[p].some(i => rc(i)[axis] === k)) who.push(p);
        if (who.length === 1) {
          const p = who[0];
          const drop = D[p].filter(i => rc(i)[axis] !== k).map(i => [p, i]);
          if (drop.length) return { level: 1, kind: 'lineOne', who, axis, line: k, drop };
        }
      }
      // 3. room rules
      for (const g of K.group) {
        const drop = groupPrune(K, g, D);
        if (drop.length) return { level: 2, kind: 'room', who: g.p >= 0 ? [g.p] : [], g: g.a, drop };
      }
      // 4. clue links between two people
      for (const b of K.binary) {
        let drop = [];
        for (const i of D[b.p]) if (!D[b.q].some(j => !clash(n, i, j) && binOk(B, b.a, i, j))) drop.push([b.p, i]);
        if (drop.length) return { level: 2, kind: 'link', who: [b.p, b.q], drop };
        for (const j of D[b.q]) if (!D[b.p].some(i => !clash(n, i, j) && binOk(B, b.a, i, j))) drop.push([b.q, j]);
        if (drop.length) return { level: 2, kind: 'link', who: [b.q, b.p], drop };
      }
      // 5. k people locked into k lines
      for (let size = 1; size <= 3; size++) for (const axis of [0, 1]) {
        const masks = D.map(d => d.reduce((m, i) => m | (1 << rc(i)[axis]), 0));
        const open = []; for (let p = 0; p < P; p++) open.push(p);
        const combo = [];
        let found = null;
        (function pick(start, mask) {
          if (found) return;
          if (combo.length === size) {
            let bits = 0; for (let m = mask; m; m &= m - 1) bits++;
            if (bits === size) {
              const drop = [];
              for (let q = 0; q < P; q++) if (!combo.includes(q)) for (const j of D[q]) if (mask & (1 << rc(j)[axis])) drop.push([q, j]);
              if (drop.length) found = { level: 2, kind: 'locked', who: combo.slice(), axis, mask, drop };
            }
            return;
          }
          for (let p = start; p < P; p++) { combo.push(p); pick(p + 1, mask | masks[p]); combo.pop(); if (found) return; }
        })(0, 0);
        if (found) return found;
        // k lines that only k people can reach
        const lines = [];
        (function pickL(start) {
          if (found) return;
          if (lines.length === size) {
            const m = lines.reduce((s, k) => s | (1 << k), 0);
            const who = []; for (let p = 0; p < P; p++) if (masks[p] & m) who.push(p);
            if (who.length === size) {
              const drop = [];
              for (const q of who) for (const j of D[q]) if (!(m & (1 << rc(j)[axis]))) drop.push([q, j]);
              if (drop.length) found = { level: 2, kind: 'lockedLines', who, axis, mask: m, drop };
            }
            return;
          }
          for (let k = start; k < n; k++) { lines.push(k); pickL(k + 1); lines.pop(); if (found) return; }
        })(0);
        if (found) return found;
      }
      // 6. a square that would leave someone with nowhere to go
      for (let p = 0; p < P; p++) for (const i of D[p]) for (let q = 0; q < P; q++) {
        if (q !== p && D[q].every(j => clash(n, i, j))) return { level: 3, kind: 'blocks', who: [p, q], drop: [[p, i]] };
      }
      // 7. what if
      const order = []; for (let p = 0; p < P; p++) if (D[p].length > 1) order.push(p);
      order.sort((a, b) => D[a].length - D[b].length);
      for (const p of order) for (const i of D[p]) {
        const E = D.slice(); E[p] = [i];
        if (!closure(E)) return { level: 4, kind: 'whatif', who: [p], drop: [[p, i]] };
      }
      return null;
    }

    function apply(D, placed, s) {
      if (s.place) { placed[s.place[0]] = 1; return; }
      for (const [p, i] of s.drop) D[p] = D[p].filter(x => x !== i);
    }
    return { step, apply, closure };
  }

  function logicSolve(c) {
    const K = compile(c), E = deducer(K);
    const D = K.dom.map(d => d.slice()), placed = [];
    const count = [0, 0, 0, 0, 0];
    let guard = 0;
    while (guard++ < 2000) {
      if (D.some(d => !d.length)) return { ok: false };
      const s = E.step(D, placed);
      if (!s) break;
      count[s.level]++;
      E.apply(D, placed, s);
    }
    return { ok: D.every(d => d.length === 1), at: D.map(d => d[0]), count };
  }

  const api = { BLOCKING, SEATS, prep, unaryOk, binOk, UNARY, BINARY, compile, solve, deducer, logicSolve, groupPossible, nextTo, wallSides, clash };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Engine = api;
})(typeof window !== 'undefined' ? window : globalThis);
