import React, { useEffect, useRef, useState } from 'react'
import MemoryCard from './components/MemoryCard.jsx'
import { CARD_COUNT, createDeck, formatTime } from './game.js'

export default function App() {
  const [cards, setCards] = useState(createDeck)
  const [openIds, setOpenIds] = useState([])
  const [matchedIds, setMatchedIds] = useState([])
  const [moves, setMoves] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)
  const [isLocked, setIsLocked] = useState(false)
  const [hasWon, setHasWon] = useState(false)
  const [roundMessage, setRoundMessage] = useState('Choose any two cards to begin.')
  const mismatchTimer = useRef(null)

  useEffect(() => {
    if (!hasStarted || hasWon) return undefined

    const timer = window.setInterval(() => {
      setSeconds((elapsed) => elapsed + 1)
    }, 1000)

    return () => window.clearInterval(timer)
  }, [hasStarted, hasWon])

  useEffect(() => () => {
    if (mismatchTimer.current !== null) {
      window.clearTimeout(mismatchTimer.current)
    }
  }, [])

  function startNewGame() {
    if (mismatchTimer.current !== null) {
      window.clearTimeout(mismatchTimer.current)
      mismatchTimer.current = null
    }

    setCards(createDeck())
    setOpenIds([])
    setMatchedIds([])
    setMoves(0)
    setSeconds(0)
    setHasStarted(false)
    setIsLocked(false)
    setHasWon(false)
    setRoundMessage('A new board. Take your time.')
  }

  function revealCard(card) {
    if (isLocked || hasWon || openIds.includes(card.id) || matchedIds.includes(card.id)) return

    if (!hasStarted) setHasStarted(true)

    if (openIds.length === 0) {
      setOpenIds([card.id])
      setRoundMessage('Now find its match.')
      return
    }

    const firstId = openIds[0]
    const firstCard = cards.find((candidate) => candidate.id === firstId)
    const nextMatchedIds = [...matchedIds, firstId, card.id]
    const nextMoves = moves + 1

    setMoves(nextMoves)
    setOpenIds([firstId, card.id])

    if (firstCard?.symbol.key === card.symbol.key) {
      setMatchedIds(nextMatchedIds)
      setOpenIds([])

      if (nextMatchedIds.length === CARD_COUNT) {
        setHasWon(true)
        setRoundMessage(`All eight pairs in ${nextMoves} ${nextMoves === 1 ? 'move' : 'moves'} — lovely work.`)
      } else {
        setRoundMessage(`${card.symbol.name} pair found. Nice one.`)
      }

      return
    }

    setIsLocked(true)
    setRoundMessage('Not a pair this time. Have another look.')
    mismatchTimer.current = window.setTimeout(() => {
      setOpenIds([])
      setIsLocked(false)
      setRoundMessage('Choose any two cards to continue.')
      mismatchTimer.current = null
    }, 780)
  }

  const pairsFound = matchedIds.length / 2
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
                <span className="stat-value">{String(moves).padStart(2, '0')}</span>
              </div>
              <div className="stat-item stat-item-time">
                <span className="stat-label">TIME</span>
                <time className="stat-value" dateTime={`PT${seconds}S`} aria-label={`${formatTime(seconds)} elapsed`}>{formatTime(seconds)}</time>
              </div>
            </div>

            <div className="progress-track" role="progressbar" aria-label="Pairs found" aria-valuemin={0} aria-valuemax={CARD_COUNT / 2} aria-valuenow={pairsFound} aria-valuetext={`${pairsFound} of ${CARD_COUNT / 2} pairs found`}>
              <span className="progress-fill" style={{ width: `${progress}%` }} />
            </div>

            <div className="card-board" role="group" aria-label="Memory cards. Select a face-down card to reveal its symbol.">
              {cards.map((card, index) => {
                const isMatched = matchedIds.includes(card.id)
                const isRevealed = isMatched || openIds.includes(card.id)

                return (
                  <MemoryCard
                    key={card.id}
                    card={card}
                    position={index + 1}
                    isMatched={isMatched}
                    isRevealed={isRevealed}
                    onReveal={() => revealCard(card)}
                  />
                )
              })}
            </div>

            <p className={`round-message${hasWon ? ' round-message-won' : ''}`} role="status" aria-live="polite" aria-atomic="true">{roundMessage}</p>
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
