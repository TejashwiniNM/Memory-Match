'use client'

import { useEffect, useState } from 'react'
import { Apple, Cherry, Citrus, Clock3, Flower2, Grape, Heart, RotateCcw, Shuffle, Sparkles, Sprout, Star, Sun, Trophy, type LucideIcon } from 'lucide-react'

type MemorySymbol = {
  name: string
  Icon: LucideIcon
  color: string
}

type Card = {
  id: string
  symbol: MemorySymbol
}

const SYMBOLS: MemorySymbol[] = [
  { name: 'Citrus', Icon: Citrus, color: '#e9a04e' },
  { name: 'Berry', Icon: Grape, color: '#9874a9' },
  { name: 'Daisy', Icon: Flower2, color: '#d68880' },
  { name: 'Cherry', Icon: Cherry, color: '#ce6966' },
  { name: 'Plant', Icon: Sprout, color: '#6f9b71' },
  { name: 'Apple', Icon: Apple, color: '#81a873' },
  { name: 'Sunshine', Icon: Sun, color: '#dda953' },
  { name: 'Heart', Icon: Heart, color: '#d9818d' },
]
const INITIAL_ORDER = [3, 0, 6, 2, 5, 1, 7, 4, 1, 5, 2, 7, 0, 6, 4, 3]

function createDeck(shuffle = false): Card[] {
  const deck = SYMBOLS.flatMap((symbol, index) => [
    { id: `${index}-a`, symbol },
    { id: `${index}-b`, symbol },
  ])

  if (!shuffle) {
    return INITIAL_ORDER.map((symbolIndex, position) => ({
      id: `${symbolIndex}-${position < 8 ? 'a' : 'b'}`,
      symbol: SYMBOLS[symbolIndex],
    }))
  }

  for (let index = deck.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    ;[deck[index], deck[swapIndex]] = [deck[swapIndex], deck[index]]
  }

  return deck
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
}

function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 28 }, (_, index) => (
        <span
          className="confetti-piece"
          key={index}
          style={{
            left: `${(index * 37) % 100}%`,
            animationDelay: `${(index % 9) * 0.13}s`,
            animationDuration: `${2.1 + (index % 5) * 0.25}s`,
            backgroundColor: ['#f7a98b', '#f4d06f', '#8dbca3', '#b5a0d8', '#f7c3c9'][index % 5],
            transform: `rotate(${(index * 47) % 180}deg)`,
          }}
        />
      ))}
    </div>
  )
}

export function MemoryGame() {
  const [cards, setCards] = useState<Card[]>(() => createDeck())
  const [openCards, setOpenCards] = useState<string[]>([])
  const [matchedCards, setMatchedCards] = useState<string[]>([])
  const [moves, setMoves] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)
  const [isLocked, setIsLocked] = useState(false)
  const [hasWon, setHasWon] = useState(false)

  useEffect(() => {
    if (!hasStarted || hasWon) return

    const timer = window.setInterval(() => setSeconds((current) => current + 1), 1000)
    return () => window.clearInterval(timer)
  }, [hasStarted, hasWon])

  const startNewGame = (shuffle = true) => {
    setCards(createDeck(shuffle))
    setOpenCards([])
    setMatchedCards([])
    setMoves(0)
    setSeconds(0)
    setHasStarted(false)
    setIsLocked(false)
    setHasWon(false)
  }

  const flipCard = (card: Card) => {
    if (isLocked || hasWon || openCards.includes(card.id) || matchedCards.includes(card.id)) return

    if (!hasStarted) setHasStarted(true)
    const nextOpenCards = [...openCards, card.id]
    setOpenCards(nextOpenCards)

    if (nextOpenCards.length === 2) {
      setMoves((current) => current + 1)
      const [firstId, secondId] = nextOpenCards
      const firstCard = cards.find((item) => item.id === firstId)
      const secondCard = cards.find((item) => item.id === secondId)

      if (firstCard?.symbol === secondCard?.symbol) {
        const nextMatchedCards = [...matchedCards, firstId, secondId]
        setMatchedCards(nextMatchedCards)
        setOpenCards([])
        if (nextMatchedCards.length === cards.length) setHasWon(true)
      } else {
        setIsLocked(true)
        window.setTimeout(() => {
          setOpenCards([])
          setIsLocked(false)
        }, 850)
      }
    }
  }

  const pairsFound = matchedCards.length / 2
  const progress = (pairsFound / SYMBOLS.length) * 100

  return (
    <main className="game-shell">
      <div className="game-wrap">
        <header className="game-header">
          <a className="brand" href="#game" aria-label="Little Match home">
            <span className="brand-mark" aria-hidden="true"><Sparkles size={16} strokeWidth={2} /></span>
            <span>little match</span>
          </a>
          <span className="header-note"><span className="online-dot" /> a tiny brain break</span>
        </header>

        <section className="game-intro" aria-labelledby="game-title">
          <div className="eyebrow"><Sparkles size={14} strokeWidth={2.2} /> THE LITTLE MEMORY GAME</div>
          <h1 id="game-title">Find your <span>match.</span></h1>
          <p>Turn over two cards. Keep the matching pairs, and see how quickly you can find them all.</p>
        </section>

        <section className="game-panel" id="game" aria-label="Memory matching game">
          <div className="game-toolbar">
            <div className="stats" aria-label="Game statistics">
              <div className="stat">
                <span className="stat-icon stat-icon-time"><Clock3 size={16} /></span>
                <span className="stat-copy"><span className="stat-label">TIME</span><span className="stat-value" aria-label={`Time ${formatTime(seconds)}`}>{formatTime(seconds)}</span></span>
              </div>
              <div className="stat-divider" aria-hidden="true" />
              <div className="stat">
                <span className="stat-icon stat-icon-moves"><span aria-hidden="true">↗</span></span>
                <span className="stat-copy"><span className="stat-label">MOVES</span><span className="stat-value">{String(moves).padStart(2, '0')}</span></span>
              </div>
            </div>
            <div className="toolbar-actions">
              <button className="icon-button" type="button" onClick={() => startNewGame(true)} aria-label="Shuffle cards">
                <Shuffle size={16} /> <span>Shuffle</span>
              </button>
              <button className="restart-button" type="button" onClick={() => startNewGame(true)}>
                <RotateCcw size={15} /> <span>Restart</span>
              </button>
            </div>
          </div>

          <div className="progress-row">
            <span className="progress-label">PAIRS FOUND</span>
            <span className="progress-count">{pairsFound} <span>/ {SYMBOLS.length}</span></span>
            <div className="progress-track" role="progressbar" aria-label="Pairs found" aria-valuemin={0} aria-valuemax={SYMBOLS.length} aria-valuenow={pairsFound}>
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className={`board${hasWon ? ' board-won' : ''}`} aria-label="Sixteen memory cards">
            {cards.map((card, index) => {
              const isMatched = matchedCards.includes(card.id)
              const isOpen = openCards.includes(card.id) || isMatched
              const SymbolIcon = card.symbol.Icon
              return (
                <button
                  className={`memory-card${isOpen ? ' is-flipped' : ''}${isMatched ? ' is-matched' : ''}`}
                  key={card.id}
                  type="button"
                  onClick={() => flipCard(card)}
                  disabled={isMatched || hasWon}
                  aria-label={isMatched ? `Matched ${card.symbol.name}, card ${index + 1}` : isOpen ? `Revealed ${card.symbol.name}, card ${index + 1}` : `Face-down card ${index + 1}`}
                  aria-pressed={isOpen}
                >
                  <span className="card-inner">
                    <span className="card-face card-back" aria-hidden="true"><Star className="card-back-mark" size={17} fill="currentColor" strokeWidth={1.5} /></span>
                    <span className="card-face card-front" aria-hidden="true"><card.symbol.Icon className="card-symbol" size={34} strokeWidth={1.8} style={{ color: card.symbol.color }} /></span>
                  </span>
                </button>
              )
            })}
          </div>

          <div className={`game-footer${hasWon ? ' game-footer-won' : ''}`} aria-live="polite">
            {hasWon ? (
              <div className="win-message"><span className="win-trophy"><Trophy size={17} /></span><span><strong>What a lovely match!</strong><span>You found them all in {moves} {moves === 1 ? 'move' : 'moves'}.</span></span></div>
            ) : (
              <><span className="footer-sparkle" aria-hidden="true">✦</span><span>Take your time — the cards aren&apos;t going anywhere.</span><span className="footer-sparkle" aria-hidden="true">✦</span></>
            )}
          </div>
          {hasWon && <Confetti />}
        </section>

        <footer className="page-footer">MADE FOR A MOMENT OF PLAY <span aria-hidden="true">·</span> <span>NO RUSH, JUST MATCH</span></footer>
      </div>
    </main>
  )
}
