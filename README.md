# CA Playground

CA Playground is a game you play in your web browser. You draw a few living cells on a grid, press Play, and watch them grow, shrink, bounce around, and form patterns. Change the rules and you get a completely different world.

Nothing is sent to a server. Everything runs on your own computer, inside the browser.


---

## What is a cell pattern?

Imagine a grid of tiny squares. Each square is either alive (colored) or dead (empty). Every step in time, each square looks at its neighbors and decides whether to live or die next. Simple rules like this can produce surprisingly lively patterns: blinking shapes, moving creatures, and endless growth.

This idea is called a "cellular automaton." The most famous version is called **Conway's Game of Life**, invented in 1970.

---

## How to use it

### Start drawing
- **Click** a square to bring it to life.
- **Click and drag** to paint many squares at once.
- **Hold Shift** and drag to erase.
- Hover over the grid and a white outline shows which square you're about to change.

### Watch it run
- Press **▶ Play** to start. Press it again to pause.
- Press **Step** to move forward one moment in time, so you can study each change.
- Use the **Speed** slider to make time go faster or slower.

### Start over
- **Random** fills the grid with random cells. Use the **Random density** slider to choose how crowded it starts.
- **Clear** empties the grid.

### Change the look
- **Zoom** makes the squares bigger or smaller.
- The **Grid size** boxes control how many squares wide and tall the grid is. Press **Apply size** to update it.

### Change the rules
- The **Preset** menu has ready-made rule sets to try. Each one gives the board a different personality.
- You can also type your own rules in the **Birth** and **Survive** boxes. The numbers are how many living neighbors a cell needs:
  - **Birth:** a dead cell with this many living neighbors comes to life.
  - **Survive:** a living cell with this many living neighbors stays alive. Otherwise it dies.
- **Neighbors** chooses which squares count as neighbors. *Moore (8)* uses all eight squares around a cell. *von Neumann (4)* uses only the four squares up, down, left, and right.
- **Wrap edges** connects the far sides of the grid, so patterns that leave one side come back on the other.

### Share your creation
Press **Copy link**. The link saves your rules and grid size, so anyone who opens it gets the same setup. Paste it into a message and your friends can start from your rules.

### Keyboard shortcuts
| Key | What it does |
|---|---|
| Space | Play or pause |
| S | Step forward one moment |
| C | Clear the grid |

---

## Things to try

- Press **Random**, then Play, and watch the chaos settle into shapes.
- Pick **HighLife** from the Preset menu and look for self-copying patterns.
- Pick **Seeds** and watch everything explode outward.
- Draw a shape, press Play, and see how it changes.

---

## Put it online yourself

You only need a GitHub account. No coding is required beyond uploading the files.

1. Create a new repository on GitHub named `ca-playground`.
2. Upload all the project files, keeping the `src` folder as it is.
3. Go to **Settings → Pages**, choose **Deploy from a branch**, select `main`, then save.
4. After a minute, your playground is live at `https://<your-username>.github.io/ca-playground/`.

To run it on your own computer, see the section below.

---

## For developers

The project uses plain HTML, CSS, and JavaScript with no build step.

- `index.html`: the page layout and controls
- `style.css`: the look and feel
- `src/main.js`: connects the controls to the simulation
- `src/grid.js`: the grid and the rules of each step in time
- `src/rules.js`: reads rule text like `B3/S23`
- `src/render.js`: draws the cells on screen
- `src/hash.js`: saves and loads shared links

To run locally, open a terminal in the project folder and run:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000 in your browser. Opening `index.html` directly won't work, because the browser needs a local server to load the scripts.

---

## Credits and license

Conway's Game of Life was created by John Horton Conway. This project is released under the MIT License. See `LICENSE` for details.