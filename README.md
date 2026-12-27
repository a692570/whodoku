# Whodoku

80 murder mystery logic puzzles. Work out where everyone stood and name the killer.

Play at https://abhisheksharma.si/whodoku/

There's a spare copy at https://a692570.github.io/whodoku/ in case the domain ever goes away.

To rebuild the page after editing `app.html`, `engine.js` or `cases.json`:

```bash
python3 build.py
```

The build also copies the page into `../abhishek-ai/public/whodoku/`. Commit and push both repos to publish.

`python3 card.py` redraws `card.png`, the picture that shows up when someone shares the link.
