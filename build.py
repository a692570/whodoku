# Inlines the engine and the cases into app.html and writes index.html.
import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
out = open('app.html').read().replace('/*ENGINE*/', open('engine.js').read()).replace('/*CASES*/', open('cases.json').read())
open('index.html', 'w').write(out)
print('index.html', len(out))
# abhisheksharma.si/whodoku is a copy kept in the website repo
site = '../abhishek-ai/public'
if os.path.isdir(site):
    os.makedirs(site + '/whodoku', exist_ok=True)
    open(site + '/whodoku/index.html', 'w').write(out)
    print('copied to the website, commit and push abhishek-ai to publish it')
