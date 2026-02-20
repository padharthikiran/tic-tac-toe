## TypeScript Tic-Tac-Toe

A small, well-structured Tic-Tac-Toe game written in **TypeScript** with a clean separation between game logic and UI, plus a modern, glassy board design.

### Project structure

- **`index.html`**: HTML shell that mounts the app into the `#app` container and loads the compiled TypeScript bundle from `dist/main.js`.
- **`styles.css`**: Global styles for the shell, board, cells, status area, and buttons (modern, centered layout).
- **`tsconfig.json`**: TypeScript compiler configuration (ES modules, `src` as root, `dist` as output).
- **`package.json`**:
  - **`build`**: Compile TypeScript into `dist/` using `tsc`.
  - **`build:watch`**: Watch and rebuild on changes.
  - **`start`**: Example static server using `http-server` (install it globally or as a devDependency if you want).
- **`src/main.ts`**: Entry point that bootstraps the UI into the `#app` element.
- **`src/game/types.ts`**: Shared TypeScript types for players, board state, and game snapshots.
- **`src/game/board.ts`**: Pure game-board helpers (creating an empty board, checking winners, checking for a full board).
- **`src/game/game.ts`**: `Game` class that owns the game state and rules (turns, wins, draws, resets).
- **`src/ui/dom.ts`**: All DOM wiring and rendering logic (creates the shell, board, attaches click handlers, and renders snapshots from `Game`).

### Getting started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Compile TypeScript**

   ```bash
   npm run build
   # or for live rebuilding:
   npm run build:watch
   ```

3. **Serve the app**

   You can open `index.html` directly in a browser, but using a small static server works better:

   ```bash
   # one option (install if you don't already have it)
   npm install --save-dev http-server
   npm run start
   ```

   Then open the printed URL (for example `http://127.0.0.1:8080`) in your browser.

### How the game works

- The **game logic** lives entirely in `src/game/*` and is framework-agnostic.
  - `Game` exposes `playMove(index)` and `reset(startingPlayer)` and returns an immutable `GameSnapshot`.
  - Win / draw detection is handled by `board.ts`, so you can test or reuse it separately from the UI.
- The **UI layer** in `src/ui/dom.ts`:
  - Creates a 3x3 grid of buttons, listens for clicks, and forwards moves to the `Game` instance.
  - Renders the current snapshot: X/O marks, winning line highlight, disabled cells when finished, and status text.
  - Tracks a simple score board for X and O across matches.

You can now extend this structure easily—for example by adding an AI opponent, move history, or alternate board sizes—without mixing UI details into the core game rules.

