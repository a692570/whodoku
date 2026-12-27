# Draws card.png, the picture that shows up when someone shares the game's link. Needs Google Chrome.
import json, os, subprocess, tempfile
os.chdir(os.path.dirname(os.path.abspath(__file__)))
case = json.load(open('cases.json'))[16]
n, rooms, u = case['n'], case['rooms'], 66
fills = ['#fffaf0', '#b9ddc0', '#f7c9d8', '#bfd8ee', '#fad58a', '#e3bd92', '#f5a893']
svg, walls = '', ''
for i, r in enumerate(rooms):
    if r < 0:
        continue
    y, x = divmod(i, n)
    svg += f'<rect x="{x*u}" y="{y*u}" width="{u}" height="{u}" fill="{fills[r % 7]}" stroke="#17120e33"/>'
    same = lambda dy, dx: 0 <= y+dy < n and 0 <= x+dx < n and rooms[(y+dy)*n+x+dx] == r
    if not same(-1, 0): walls += f'M{x*u} {y*u}h{u}'
    if not same(1, 0): walls += f'M{x*u} {(y+1)*u}h{u}'
    if not same(0, -1): walls += f'M{x*u} {y*u}v{u}'
    if not same(0, 1): walls += f'M{(x+1)*u} {y*u}v{u}'
svg += f'<path d="{walls}" stroke="#17120e" stroke-width="7" stroke-linecap="square" fill="none"/>'
# decoration only, not the answer to any case
for x, y, letter, color in [(1, 0, 'A', '#17120e'), (4, 1, 'B', '#17120e'), (0, 3, 'C', '#17120e'), (5, 4, 'V', '#b5361a'), (2, 5, '?', '#b5361a')]:
    cx, cy = x*u+u/2, y*u+u/2
    svg += f'<circle cx="{cx}" cy="{cy}" r="24" fill="{color}"/><text x="{cx}" y="{cy+9}" text-anchor="middle" font-size="26" font-weight="800" fill="#fbf1e0">{letter}</text>'
font = os.path.expanduser('~/.claude/fonts/geist-mono/GeistMono-Variable.ttf')
size = n*u
page = f'''<!DOCTYPE html><meta charset="utf-8"><style>
@font-face{{font-family:G;src:url("file://{font}");font-weight:100 900}}
html,body{{margin:0;width:1200px;height:630px;overflow:hidden;background:#f4b52e;color:#17120e;font-family:G,monospace}}
h1{{position:absolute;left:70px;top:150px;margin:0;font-size:108px;font-weight:800;letter-spacing:-.065em;line-height:1}}
p{{position:absolute;left:72px;top:296px;margin:0;font-size:38px;font-weight:600;letter-spacing:-.04em;line-height:1.35}}
small{{position:absolute;left:72px;bottom:64px;font-size:25px;font-weight:600}}
svg{{position:absolute;right:66px;top:{(630-size)//2}px;font-family:G,monospace}}
</style><h1>Whodoku</h1><p>Somebody’s been killed.<br>Who did it?</p><small>abhisheksharma.si/whodoku</small>
<svg width="{size}" height="{size}" viewBox="0 0 {size} {size}" overflow="visible">{svg}</svg>'''
with tempfile.TemporaryDirectory() as d:
    open(d+'/card.html', 'w').write(page)
    subprocess.run(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '--headless', '--disable-gpu', '--hide-scrollbars',
        '--allow-file-access-from-files', '--force-device-scale-factor=1', '--window-size=1200,630', '--virtual-time-budget=3000',
        '--screenshot='+os.path.abspath('card.png'), 'file://'+d+'/card.html'], check=True, capture_output=True, timeout=90)
print('card.png')
