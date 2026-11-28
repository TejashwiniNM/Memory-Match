import React, { useEffect, useReducer, useState } from 'react'
import MemoryCard from './components/MemoryCard.jsx'
import { DIFFICULTIES, createDeck, createGameState, formatTime, gameReducer } from './game.js'
import { readPersonalBests, savePersonalBests, updatePersonalBest } from './personal-bests.js'

export default function App() {
  const [game, dispatch] = useReducer(gameReducer, undefined, createGameState)
  const [personalBests, setPersonalBests] = useState(readPersonalBests)
  const pairCount = game.cards.length / 2
  const pairsFound = game.matchedIds.length / 2
  const progress = (pairsFound / pairCount) * 100

  useEffect(() => {
    if (!game.hasStarted || game.hasWon) return undefined

    const timer = window.setInterval(() => {
      dispatch({ type: 'tick' })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [game.hasStarted, game.hasWon])

  useEffect(() => {
    if (!game.isLocked) return undefined

    const timer = window.setTimeout(() => {
      dispatch({ type: 'mismatch-expired' })
    }, 780)

    return () => window.clearTimeout(timer)
  }, [game.isLocked])

  useEffect(() => {
    if (!game.hasWon) return

    const nextBests = updatePersonalBest(personalBests, game.difficulty, {
      moves: game.moves,
      seconds: game.seconds,
    })

    if (nextBests !== personalBests) {
      setPersonalBests(nextBests)
      savePersonalBests(nextBests)
    }
  }, [game.difficulty, game.hasWon, game.moves, game.seconds, personalBests])

  function startNewGame() {
    const difficulty = DIFFICULTIES.find(({ id }) => id === game.difficulty) ?? DIFFICULTIES[1]
    dispatch({ type: 'new-game', difficulty: difficulty.id, cards: createDeck(difficulty.pairCount) })
  }

  function selectDifficulty(difficultyId) {
    const difficulty = DIFFICULTIES.find((level) => level.id === difficultyId)
    if (!difficulty || difficulty.id === game.difficulty) return
    dispatch({ type: 'set-difficulty', difficulty: difficulty.id, cards: createDeck(difficulty.pairCount) })
  }

  function revealCard(card) {
    dispatch({ type: 'reveal', cardId: card.id })
  }

  return (
    <div className="page-shell">
      <div className="page-frame">
        <header className="site-header">
          <a className="brand" href="#top" aria-label="Little Match home">
            <span className="brand-mark" aria-hidden="true">LM</span>
            <span>little match</span>
          </a>
          <p className="header-note"><span className="header-dot" aria-hidden="true" /> a small game for slower moments</p>
        </header>

        <main id="top">
          <section className="intro" aria-labelledby="page-title">
            <div className="intro-copy">
              <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true" /> THE LITTLE MEMORY GAME</p>
              <h1 id="page-title">A little play.<br /><span>At your own pace.</span></h1>
              <p className="intro-description">Choose a level, then find the pairs at your own pace. Your best scores stay on this device.</p>
            </div>
            <p className="intro-aside"><span className="aside-number">03</span><span>gentle to<br />challenging<br />no rush</span></p>
          </section>

          <section className="game-panel" id="game" aria-labelledby="board-title">
            <div className="game-heading">
              <div>
                <p className="panel-kicker">YOUR BOARD</p>
                <h2 id="board-title">Find all {pairCount} pairs</h2>
              </div>
              <button className="new-game-button" type="button" onClick={startNewGame}>
                <span>New game</span>
              </button>
            </div>

            <div className="difficulty-picker" role="group" aria-label="Choose difficulty">
              {DIFFICULTIES.map((difficulty) => (
                <button
                  key={difficulty.id}
                  className={`difficulty-option${game.difficulty === difficulty.id ? ' is-selected' : ''}`}
                  type="button"
                  aria-label={`${difficulty.label}, ${difficulty.pairCount} pairs`}
                  aria-pressed={game.difficulty === difficulty.id}
                  onClick={() => selectDifficulty(difficulty.id)}
                >
                  <span className="difficulty-name">{difficulty.label}</span>
                  <span className="difficulty-pairs">{difficulty.pairCount} pairs</span>
                </button>
              ))}
            </div>

            <h3 className="scoreboard-heading">Personal bests <span>on this device</span></h3>
            <ol className="personal-best-board" aria-label="Personal bests by difficulty">
              {DIFFICULTIES.map((difficulty) => {
                const score = personalBests[difficulty.id]
                return (
                  <li
                    key={difficulty.id}
                    className={`personal-best-row${game.difficulty === difficulty.id ? ' is-current' : ''}`}
                    aria-current={game.difficulty === difficulty.id ? 'true' : undefined}
                  >
                    <span className="best-level">{difficulty.label}<span>{difficulty.pairCount} pairs</span></span>
                    <span className="best-score">
                      {score ? `${String(score.moves).padStart(2, '0')} moves · ${formatTime(score.seconds)}` : 'Not set'}
                    </span>
                  </li>
                )
              })}
            </ol>

            <div className="game-stats" role="group" aria-label="Game statistics">
              <div className="stat-item">
                <span className="stat-label">PAIRS</span>
                <span className="stat-value">{String(pairsFound).padStart(2, '0')}<span className="stat-total"> / {String(pairCount).padStart(2, '0')}</span></span>
              </div>
              <div className="stat-item">
                <span className="stat-label">MOVES</span>
                <span className="stat-value">{String(game.moves).padStart(2, '0')}</span>
              </div>
              <div className="stat-item stat-item-time">
                <span className="stat-label">TIME</span>
                <time className="stat-value" dateTime={`PT${game.seconds}S`} aria-label={`${formatTime(game.seconds)} elapsed`}>{formatTime(game.seconds)}</time>
              </div>
            </div>

            <div
              className="progress-track"
              role="progressbar"
              aria-label="Pairs found"
              aria-valuemin={0}
              aria-valuemax={pairCount}
              aria-valuenow={pairsFound}
              aria-valuetext={`${pairsFound} of ${pairCount} pairs found`}
            >
              <span className="progress-fill" style={{ width: `${progress}%` }} />
            </div>

            <div className="card-board" role="group" aria-label="Memory cards. Select a face-down card to reveal its symbol.">
              {game.cards.map((card, index) => {
                const isMatched = game.matchedIds.includes(card.id)
                const isRevealed = isMatched || game.openIds.includes(card.id)

                return (
                  <MemoryCard
                    key={card.id}
                    card={card}
                    position={index + 1}
                    isMatched={isMatched}
                    isLocked={game.isLocked}
                    isRevealed={isRevealed}
                    onReveal={() => revealCard(card)}
                  />
                )
              })}
            </div>

            <p className={`round-message${game.hasWon ? ' round-message-won' : ''}`} role="status" aria-live="polite" aria-atomic="true">{game.roundMessage}</p>
          </section>
        </main>

        <footer className="page-footer">
          <span className="footer-mark" aria-hidden="true" />
          <span>Just a game. Take the long way round.</span>
          <span className="footer-mark" aria-hidden="true" />
        </footer>
      </div>
    </div>
  )
}
