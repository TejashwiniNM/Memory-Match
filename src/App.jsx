import React, { useEffect, useReducer } from 'react'
import MemoryCard from './components/MemoryCard.jsx'
import { CARD_COUNT, createDeck, createGameState, formatTime, gameReducer } from './game.js'

export default function App() {
  const [game, dispatch] = useReducer(gameReducer, undefined, createGameState)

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

  function startNewGame() {
    dispatch({ type: 'new-game', cards: createDeck() })
  }

  function revealCard(card) {
    dispatch({ type: 'reveal', cardId: card.id })
  }

  const pairsFound = game.matchedIds.length / 2
  const progress = (pairsFound / (CARD_COUNT / 2)) * 100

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
              <p className="intro-description">Turn over two cards at a time. Remember what you have seen, and let the pairs come to you.</p>
            </div>
            <p className="intro-aside"><span className="aside-number">01</span><span>one board<br />eight pairs<br />no rush</span></p>
          </section>

          <section className="game-panel" id="game" aria-labelledby="board-title">
            <div className="game-heading">
              <div>
                <p className="panel-kicker">YOUR BOARD</p>
                <h2 id="board-title">Find all eight pairs</h2>
              </div>
              <button className="new-game-button" type="button" onClick={startNewGame}>
                <span>New game</span>
              </button>
            </div>

            <div className="game-stats" role="group" aria-label="Game statistics">
              <div className="stat-item">
                <span className="stat-label">PAIRS</span>
                <span className="stat-value">{String(pairsFound).padStart(2, '0')}<span className="stat-total"> / 08</span></span>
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

            <div className="progress-track" role="progressbar" aria-label="Pairs found" aria-valuemin={0} aria-valuemax={CARD_COUNT / 2} aria-valuenow={pairsFound} aria-valuetext={`${pairsFound} of ${CARD_COUNT / 2} pairs found`}>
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
