# Little Match

Little Match is a cheerful, browser-based memory matching game. Flip cards two at a time, remember what you have seen, and uncover all eight pairs. It is designed as a quick, relaxed brain break that works on desktop and mobile.

## Play

**Play the deployed game:** [memora-tau-jet.vercel.app](https://memora-tau-jet.vercel.app)

## How it works

- Start by flipping any two cards.
- Matching cards stay face up; cards that do not match turn back over after a short pause.
- Find all eight pairs to finish the round.
- The timer starts with your first flip, and the move counter advances each time you reveal a second card.
- Use **Shuffle** to deal the cards in a new order, or **Restart** to reset the round.
- A progress indicator tracks pairs found, and a confetti celebration marks a win.

The game is playable with a keyboard, adapts to smaller screens, and respects reduced-motion preferences.

## Tech stack

- [Next.js 16](https://nextjs.org/) — App Router and development server
- [React 19](https://react.dev/) — interactive game interface
- JavaScript (ES2022 + JSX) — application logic and React UI
- CSS with Tailwind CSS 4 — styling and responsive layout
- HTML semantics — rendered from the React JSX components
- [Lucide React](https://lucide.dev/) — interface icons
- [Vercel Web Analytics](https://vercel.com/docs/analytics) — production visitor analytics

## Run locally

Requirements: Node.js and pnpm.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to play locally.

## Available scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the local development server. |
| `pnpm build` | Create a production build. |
| `pnpm start` | Serve the production build. |

## Deployment

The live production deployment is hosted on Vercel: [https://memora-tau-jet.vercel.app](https://memora-tau-jet.vercel.app).
