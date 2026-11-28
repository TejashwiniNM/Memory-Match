<div align="center">

# Little Match

### A small memory game for slower moments.

A calm, responsive matching game with three difficulty levels, live move and time tracking, and private personal bests—find every pair at your own pace.

[![Play Little Match](https://img.shields.io/badge/Play_live-Little_Match-315142?style=for-the-badge)](https://memora-tau-jet.vercel.app)
![React 19](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)
![Vite 7](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

</div>

## About the project

Little Match is a self-contained browser game built for a quick, low-pressure break. Choose Gentle (four pairs), Classic (eight pairs), or Challenge (12 pairs); each new round shuffles its symbols. There is no countdown, sign-in, or score pressure: play a round, start over whenever you like, and take your time.

Round state stays in React while you play. Personal bests are saved privately in this browser, separately for each difficulty; they are not uploaded or shared between devices. Vercel Web Analytics is included for production visit measurement, separate from game and score data.

## Features

- **Three difficulty levels:** choose 4, 8, or 12 pairs for a short, classic, or challenging round.
- **Personal bests:** track your best move count and time for each difficulty, stored locally on this device.
- **Fresh board each round:** each selected set of symbol pairs is shuffled.
- **Clear progress:** see matched pairs, moves, elapsed time, and a visual progress bar.
- **Friendly feedback:** matching cards stay revealed; a mismatch turns back after a short pause.
- **Easy restart:** start a new shuffled round at any time.
- **Responsive layout:** the board adapts to narrow screens, touch, and desktop.
- **Accessible controls:** cards are native buttons with descriptive names, visible keyboard focus, and live game messages.
- **Reduced-motion support:** animations respect the device’s reduced-motion preference.
- **No account required:** open the game and play immediately.
- **Automated regression checks:** Node tests cover deck integrity, time formatting, move counting, pair matching, mismatch locking/recovery, timer lifecycle, winning, restarting, and personal-best rules. Playwright tests cover difficulty selection, score persistence, and restarting through the browser. GitHub Actions runs both suites and a production build on every push and pull request.
- **Search and sharing metadata:** descriptive page metadata, canonical URL, social preview, robots rules, and a sitemap.

## How to play

1. Choose Gentle, Classic, or Challenge to set the board to four, eight, or 12 pairs.
2. Select any face-down card to reveal its symbol, then select a second card. A matching pair stays open; a mismatch is briefly shown before both cards turn back over.
3. Keep matching pairs until the board is clear. The timer begins with your first card and stops when you finish.
4. Your best moves and time are recorded for that difficulty on this device. Select **New game** to reset the current round.

Each two-card attempt counts as one move. The symbols are identified by accessible card labels as well as their appearance, so the game does not rely on color alone.

## Technology

| Layer | Implementation |
| --- | --- |
| Markup | Semantic HTML5 and JSX |
| UI | React 19 with JavaScript and JSX |
| Game logic | JavaScript ES modules |
| Styling | Plain CSS with responsive layouts and card-flip animations |
| Development and build | Vite 7 |
| Unit tests | Node.js built-in test runner |
| Browser tests | Playwright with Chromium |
| Continuous integration | GitHub Actions |
| Traffic measurement | Vercel Web Analytics |

The app is written in JavaScript: React components use `.jsx`, game logic uses `.js`, and styling is plain CSS. It does **not** use Next.js, Tailwind CSS, or a component library.

## Project structure

```text
.
├── .github/
│   └── workflows/
│       └── quality.yml
├── e2e/
│   └── game.spec.js
├── public/
│   ├── favicon.svg
│   ├── og-little-match.png
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   └── MemoryCard.jsx
│   ├── App.jsx
│   ├── game.js
│   ├── game.test.js
│   ├── personal-bests.js
│   ├── personal-bests.test.js
│   ├── main.jsx
│   └── styles.css
├── .gitignore
├── index.html
├── package.json
├── playwright.config.js
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
└── README.md
```

- `src/App.jsx` owns round state, the timer, progress, and game feedback.
- `src/components/MemoryCard.jsx` renders an individual accessible card.
- `src/game.js` creates and shuffles the deck and formats elapsed time.
- `src/game.test.js` checks deck integrity, difficulty setup, and round behavior.
- `src/personal-bests.js` validates and stores per-difficulty records in browser storage.
- `src/personal-bests.test.js` checks record validation and best-score ordering.
- `e2e/game.spec.js` exercises the game controls and score persistence in Chromium.
- `playwright.config.js` starts the local Vite server for browser tests.
- `src/main.jsx` mounts React and Vercel Analytics.
- `src/styles.css` contains the visual system, responsive rules, and reduced-motion styles.
- `index.html` provides search/social metadata, font loading, and the Vite entry point.
- `public/og-little-match.png` supplies the social-sharing preview image.
- `public/robots.txt` and `public/sitemap.xml` make the single-page site discoverable to crawlers.

## Run locally

**Requirements:** Git, Node.js `20.19+` or `22.12+`, and Corepack (included with supported Node.js releases). Corepack reads the pinned pnpm `12.3.4` version from `package.json`.

```bash
git clone https://github.com/TejashwiniNM/Memory-Match.git
cd Memory-Match
corepack enable
pnpm install --frozen-lockfile
```

### Start the game

```bash
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. Keep the development command running while you play locally.

### Run the checks (optional)

```bash
pnpm test
pnpm exec playwright install chromium
pnpm test:e2e
pnpm build
```

Playwright downloads Chromium once for browser tests. On Linux, if Chromium reports missing system libraries, install them with `pnpm exec playwright install --with-deps chromium`.

## Available scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Vite development server. |
| `pnpm test` | Run unit and game-logic tests with Node.js. |
| `pnpm test:e2e` | Run browser interaction tests with Playwright and Chromium. |
| `pnpm build` | Run unit tests, then create the optimized static site in `dist/`. |
| `pnpm preview` | Serve the production build locally for a final check. |

## Production deployment

**Play Little Match:** [https://memora-tau-jet.vercel.app](https://memora-tau-jet.vercel.app)

The production site is hosted by the Vercel project `memora`. Vercel installs dependencies with `pnpm install --frozen-lockfile`, runs `pnpm build`, and serves the generated `dist/` directory. A local build runs the unit tests and creates the optimized files, but it does not update the live site; the production URL changes only after a successful Vercel production deployment. This stable link is also used by the canonical, social-sharing, robots, and sitemap metadata.
