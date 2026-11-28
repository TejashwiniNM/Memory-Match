import React from 'react'

export default function MemoryCard({ card, position, isMatched, isLocked, isRevealed, onReveal }) {
  const label = isMatched
    ? `Matched ${card.symbol.name}, card ${position}`
    : isRevealed
      ? `${card.symbol.name}, card ${position}`
      : `Face-down card ${position}`

  return (
    <button
      className={`memory-card${isRevealed ? ' is-revealed' : ''}${isMatched ? ' is-matched' : ''}`}
      type="button"
      onClick={onReveal}
      disabled={isMatched || isLocked}
      aria-label={label}
      aria-pressed={isRevealed}
    >
      <span className="card-inner" aria-hidden="true">
        <span className="card-face card-back"><span className="card-back-mark" /></span>
        <span className="card-face card-front">
          <span className={`symbol-art shape-${card.symbol.key} tone-${card.symbol.tone}`}>
            <span className="symbol-core" />
            <span className="symbol-detail" />
          </span>
          <span className="symbol-name">{card.symbol.name}</span>
        </span>
      </span>
    </button>
  )
}
