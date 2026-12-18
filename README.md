# Cellular Automata Playground

A browser playground for Conway's Game of Life and other birth/survival rule sets.
Paint cells, tweak the rules, and share a setup as a link. Fully client-side.


## Controls

- Click or drag to paint live cells. Hold Shift to erase.
- Space: play/pause. S: step one generation. C: clear.
- Rules use B/S notation: `B3/S23` is Conway's Life. `B36/S23` is HighLife. `B2/S` is Seeds.

## Sharing

Click "Copy link". The rule set and grid size are encoded in the URL hash, for example:

`#b=36&s=23&n=moore&w=1&g=80x60`

Hashes never reach a server, so this works on static hosting.

## Run locally

ES modules need a local server, so opening `index.html` directly won't load the scripts:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## License

MIT