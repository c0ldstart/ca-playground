<p align="center">
  <img src="assets/logo.png" width="140" alt="CA Playground logo" />
</p>

<h1 align="center">CA Playground</h1>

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

### Share your setup
Press **Copy link**. The link saves your rules and grid size, so anyone who opens it gets the same setup. You can paste it into a message, or open it yourself later to restore your settings.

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

## Run it on your computer

You need Python 3 installed. It comes preinstalled on most Macs and Linux machines. On Windows, install it from python.org.

1. Download or clone the project into a folder on your computer.
2. Open a terminal (Command Prompt, PowerShell, or Terminal on Mac) and move into the project folder.
3. Start a small local server:

   ```bash
   python3 -m http.server 8000
   ```

   On Windows, you may need to use `python` instead of `python3`.

4. Open your browser and go to **http://localhost:8000**.

To stop the server, go back to the terminal and press **Ctrl + C**.

**Note:** Opening `index.html` directly by double-clicking it won't work, because the browser needs the local server to load the scripts.

---

## Project files

- `index.html`: the page layout and controls
- `style.css`: the look and feel
- `src/main.js`: connects the controls to the simulation
- `src/grid.js`: the grid and the rules of each step in time
- `src/rules.js`: reads rule text like `B3/S23`
- `src/render.js`: draws the cells on screen
- `src/hash.js`: saves and loads shared links

---

## Credits and license

Conway's Game of Life was created by John Horton Conway. This project is released under the MIT License. See `LICENSE` for details.