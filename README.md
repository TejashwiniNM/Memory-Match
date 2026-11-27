<div align="center">

# Little Match

### A small memory game for slower moments.

A calm, responsive matching game: turn over two cards, remember the symbols, and find all eight pairs at your own pace.

[![Play Little Match](https://img.shields.io/badge/Play_live-Little_Match-315142?style=for-the-badge)](https://memora-tau-jet.vercel.app)
![React 19](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)
![Vite 7](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript&logoColor=white)

</div>

> **The React/Vite version documented here lives on [`v0/memory-match-react-js`](https://github.com/TejashwiniNM/Memory-Match/tree/v0/memory-match-react-js).** Use that branch when browsing or cloning this implementation.

## About the project

Little Match is a self-contained browser game built for a quick, low-pressure break. The board contains 16 cards—eight pairs of friendly symbols—and each new round shuffles their positions. There is no countdown, sign-in, or score pressure: play a round, start over whenever you like, and take your time.

The game runs in the browser. Round state is kept in React while you play; it is not uploaded or saved between visits. Vercel Web Analytics is included for production visit measurement, separate from the game state.

## Features

- **Fresh board each round:** eight symbol pairs are shuffled into 16 cards.
- **Clear progress:** see matched pairs, moves, elapsed time, and a visual progress bar.
- **Friendly feedback:** matching cards stay revealed; a mismatch turns back after a short pause.
- **Easy restart:** start a new shuffled round at any time.
- **Responsive layout:** the board adapts to narrow screens, touch, and desktop.
- **Accessible controls:** cards are native buttons with descriptive names, visible keyboard focus, and live game messages.
- **Reduced-motion support:** animations respect the device’s reduced-motion preference.
- **No account required:** open the game and play immediately.

## How to play

1. Select any face-down card to reveal its symbol.
2. Select a second card. A matching pair stays open; a mismatch is briefly shown before both cards turn back over.
3. Keep matching pairs until all eight are found. The timer begins with your first card and stops when you finish.
4. Select **New game** to reset the timer, move count, and board.

Each two-card attempt counts as one move. The symbols are identified by accessible card labels as well as their appearance, so the game does not rely on color alone.

## Technology

| Layer | Implementation |
| --- | --- |
| Markup | Semantic HTML5 in the Vite entry document and React interface |
| UI | React 19 with TypeScript and TSX |
| Game logic | Typed TypeScript modules |
| Styling | Plain CSS, including responsive layouts and card-flip animations |
| Development and build | Vite 7 with strict TypeScript checking |
| Traffic measurement | Vercel Web Analytics |

This project uses TypeScript for the React interface and game logic, with plain CSS for styling. It does **not** use Next.js, Tailwind CSS, or a component library.

## Project structure

```text
.
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── MemoryCard.tsx
│   ├── App.tsx
│   ├── game.ts
│   ├── main.tsx
│   └── styles.css
├── .gitignore
├── index.html
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── README.md
└── tsconfig.json
```

- `src/App.tsx` owns the typed round state, timer, progress, and game feedback.
- `src/components/MemoryCard.tsx` renders an individual accessible card with typed props.
- `src/game.ts` defines card and symbol types, shuffles the deck, and formats elapsed time.
- `src/main.tsx` mounts the React app and Vercel Analytics.
- `src/styles.css` contains the visual system, responsive rules, and reduced-motion styles.
- `index.html` provides the page metadata, font, favicon, and Vite entry point.

## Run locally

**Requirements:** Node.js `20.19+` or `22.12+`, and pnpm `12.3.4` (the project’s pinned package-manager version).

```bash
git clone --branch v0/memory-match-react-js https://github.com/TejashwiniNM/Memory-Match.git
cd Memory-Match
corepack enable
pnpm install
pnpm typecheck
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. Keep the development command running while you play locally.

## Available scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Vite development server. |
| `pnpm typecheck` | Run strict TypeScript checks without emitting files. |
| `pnpm build` | Type-check, then create the optimized static site in `dist/`. |
| `pnpm preview` | Serve the production build locally for a final check. |

## Production

**Play Little Match:** [https://memora-tau-jet.vercel.app](https://memora-tau-jet.vercel.app)

The production site is hosted on Vercel. The project builds with `pnpm build` and publishes the generated `dist/` directory. The link above was checked against the current production deployment.
