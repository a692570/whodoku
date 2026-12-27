# Inlines the engine and the cases into app.html and writes index.html.
import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
out = open('app.html').read().replace('/*ENGINE*/', open('engine.js').read()).replace('/*CASES*/', open('cases.json').read())
open('index.html', 'w').write(out)
print('index.html', len(out))
