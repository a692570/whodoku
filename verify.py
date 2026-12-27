# Independent check: brute-force every case from its published data.
import json, sys
BLOCK = {'table','plant','shelf','tv','crate'}
SEATS = {'chair','bed','rug'}
cases = json.load(open(sys.argv[1]))
bad = 0
for idx, c in enumerate(cases, 1):
    n = c['n']; room = c['rooms']; obj = c['objects']
    rc = lambda i: divmod(i, n)
    def nbrs(i):
        r, k = rc(i)
        for a, b in ((r-1,k),(r+1,k),(r,k-1),(r,k+1)):
            if 0 <= a < n and 0 <= b < n: yield a*n+b
    near = lambda i, o: any(obj[j] == o and room[j] == room[i] for j in nbrs(i))
    windows = {w[0] for w in c['windows']}
    def edge(i, dr, dc):
        r, k = rc(i); a, b = r+dr, k+dc
        return not (0 <= a < n and 0 <= b < n) or room[a*n+b] != room[i]
    attrs = [[x for x in ('glasses','hat','beard') if p[x]] for p in c['people']]
    def unary(a, i):
        t = a['t']; r, k = rc(i)
        if t == 'on': return obj[i] == a['o']
        if t == 'near': return near(i, a['o'])
        if t == 'notNear': return not any(near(i, o) for o in a['os'])
        if t == 'in': return room[i] == a['r']
        if t == 'inAny': return room[i] in a['rs']
        if t == 'window': return i in windows
        ud = edge(i,-1,0) or edge(i,1,0); lr = edge(i,0,-1) or edge(i,0,1)
        if t == 'corner': return ud and lr
        if t == 'noWall': return not (ud or lr)
        if t == 'col': return k == a['c']
        if t == 'row': return r == a['r']
        if t == 'sameRowAs': return any(obj[r*n+x] == a['o'] and room[r*n+x] == room[i] for x in range(n))
        if t == 'sameColAs': return any(obj[x*n+k] == a['o'] and room[x*n+k] == room[i] for x in range(n))
        return None
    def rel(a, i, j):
        t = a['t']; r, k = rc(i); s, m = rc(j)
        table = {'above': r < s, 'below': r > s, 'leftOf': k < m, 'rightOf': k > m,
                 'rowsAbove': s-r == a.get('k'), 'rowsBelow': r-s == a.get('k'),
                 'colsLeft': m-k == a.get('k'), 'colsRight': k-m == a.get('k'),
                 'sameRoom': room[i] == room[j], 'nw': r < s and k < m, 'ne': r < s and k > m,
                 'sw': r > s and k < m, 'se': r > s and k > m}
        return table.get(t)
    UN = {'on','near','notNear','in','inAny','window','corner','noWall','col','row','sameRowAs','sameColAs'}
    BIN = {'above','below','leftOf','rightOf','rowsAbove','rowsBelow','colsLeft','colsRight','sameRoom','nw','ne','sw','se'}
    def room_ok(p, a, at):
        t = a['t']
        mates = [q for q in range(n) if q != p and room[at[q]] == room[at[p]]] if p is not None else []
        if t == 'alone': return not mates
        if t == 'aloneWith': return mates == [a['q']]
        if t == 'company': return len(mates) == a['k']
        if t == 'roomHas': return any(a['attr'] in attrs[q] for q in mates)
        if t == 'onlyOn': return [q for q in range(n) if obj[at[q]] == a['o']] == [p]
        if t == 'onlyNear': return [q for q in range(n) if near(at[q], a['o'])] == [p]
        if t == 'countOn': return sum(obj[i] == a['o'] for i in at) == a['k']
        empty = len(c['roomNames']) - len({room[i] for i in at})
        if t == 'noneEmpty': return empty == 0
        if t == 'emptyRooms': return empty == a['k']
        raise ValueError('unknown clue ' + t)
    free = [i for i in range(n*n) if room[i] >= 0 and obj[i] not in BLOCK]
    dom = []
    for p in range(n):
        dom.append([i for i in free if all(unary(a, i) for a in c['clues'][p] if a['t'] in UN)])
    bins = [(p, a['q'], a) for p in range(n) for a in c['clues'][p] if a['t'] in BIN]
    groups = [(p, a) for p in range(n) for a in c['clues'][p] if a['t'] not in UN and a['t'] not in BIN] + [(None, g) for g in c['globals']]
    order = sorted(range(n), key=lambda p: len(dom[p]))
    at = [None]*n; sols = []
    def rec(k, rows, cols):
        if len(sols) > 1: return
        if k == n:
            v = n-1
            if sum(room[at[q]] == room[at[v]] for q in range(n-1)) != 1: return
            if all(room_ok(p, a, at) for p, a in groups): sols.append(at[:])
            return
        p = order[k]
        for i in dom[p]:
            r, col = rc(i)
            if r in rows or col in cols: continue
            at[p] = i
            if all(at[x] is None or at[y] is None or rel(a, at[x], at[y]) for x, y, a in bins):
                rec(k+1, rows | {r}, cols | {col})
            at[p] = None
    rec(0, frozenset(), frozenset())
    clue_counts = [len(c['clues'][p]) for p in range(n-1)]
    if sols != [c['solution']] or min(clue_counts) < 1 or c['clues'][n-1]:
        bad += 1; print('FAIL case', idx, c['title'], len(sols))
print(f'checked {len(cases)} cases, {bad} failures')
