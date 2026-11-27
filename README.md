# Little Match

Little Match is a small, relaxed memory game for a spare minute. Turn over two cards at a time, remember the symbols, and find all eight pairs. The timer starts on your first turn; there is no deadline and no account to create.

## Play

**Live game:** [https://memora-tau-jet.vercel.app](https://memora-tau-jet.vercel.app)

## How to play

1. Select any face-down card to reveal its symbol.
2. Select a second card. If the symbols match, the pair stays open. If they do not, both cards turn back over after a moment.
3. Find all eight pairs. The game tracks your time, moves, and progress.
4. Select **New game** whenever you want a freshly shuffled board.

Cards are real buttons with clear accessible names, so the game works with a keyboard as well as a mouse or touch screen. Motion is reduced for visitors who request that in their device settings.

## Technologies

- **HTML** provides the page structure.
- **CSS** handles layout, card flips, colors, and responsive styling.
- **JavaScript** handles the deck, timer, and matching rules.
- **React 19** renders the interface and manages game state.
- **Vite** is only the local development server and static build tool.
- **Vercel Web Analytics** measures production visits, as previously requested.

The app uses plain CSS; it does not use Next.js, TypeScript, Tailwind CSS, or a UI component library.

## Run locally

Requirements: Node.js and pnpm.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the local Vite server. |
| `pnpm build` | Build static files into `dist/`. |
| `pnpm preview` | Preview the production build locally. |

## Deployment

The production game is hosted on Vercel: [https://memora-tau-jet.vercel.app](https://memora-tau-jet.vercel.app).
