import assert from 'node:assert/strict'
import test from 'node:test'
import { CARD_COUNT, DIFFICULTIES, createDeck, createGameState, formatTime, gameReducer } from './game.js'

const symbols = Array.from({ length: CARD_COUNT / 2 }, (_, index) => ({
  key: `symbol-${index}`,
  name: `Symbol ${index + 1}`,
}))

function createTestDeck() {
  return symbols.flatMap((symbol) => [
    { id: `${symbol.key}-a`, symbol },
    { id: `${symbol.key}-b`, symbol },
  ])
}

function reveal(state, cardId) {
  return gameReducer(state, { type: 'reveal', cardId })
}

test('createDeck returns eight complete pairs with unique card IDs', () => {
  const deck = createDeck()
  const cardsBySymbol = new Map()

  assert.equal(deck.length, CARD_COUNT)
  assert.equal(new Set(deck.map((card) => card.id)).size, CARD_COUNT)

  for (const card of deck) {
    cardsBySymbol.set(card.symbol.key, [...(cardsBySymbol.get(card.symbol.key) ?? []), card])
  }

  assert.equal(cardsBySymbol.size, CARD_COUNT / 2)
  for (const pair of cardsBySymbol.values()) {
    assert.equal(pair.length, 2)
    assert.equal(pair[0].symbol.name, pair[1].symbol.name)
  }
})

test('difficulty levels create the right deck sizes and reset the game state', () => {
  for (const difficulty of DIFFICULTIES) {
    const deck = createDeck(difficulty.pairCount)
    const next = gameReducer(createGameState(), {
      type: 'set-difficulty',
      difficulty: difficulty.id,
      cards: deck,
    })

    assert.equal(deck.length, difficulty.pairCount * 2)
    assert.equal(next.difficulty, difficulty.id)
    assert.equal(next.cards.length, difficulty.pairCount * 2)
    assert.equal(next.moves, 0)
    assert.equal(next.hasStarted, false)
  }
})

test('formatTime preserves long durations and safely normalizes invalid elapsed time', () => {
  const cases = [
    [0, '00:00'],
    [9, '00:09'],
    [60, '01:00'],
    [3599, '59:59'],
    [3600, '60:00'],
    [3661, '61:01'],
    [-5, '00:00'],
    [20.8, '00:20'],
    [Number.NaN, '00:00'],
  ]

  for (const [seconds, expected] of cases) {
    assert.equal(formatTime(seconds), expected)
  }
})

test('the first valid reveal starts the timer without counting a move', () => {
  const state = createGameState(createTestDeck())
  const next = reveal(state, 'symbol-0-a')

  assert.deepEqual(next.openIds, ['symbol-0-a'])
  assert.equal(next.hasStarted, true)
  assert.equal(next.moves, 0)
  assert.equal(next.seconds, 0)
  assert.equal(next.roundMessage, 'Now find its match.')
  assert.deepEqual(state.openIds, [])
})

test('a matching pair stays found and increments the move count once', () => {
  let state = createGameState(createTestDeck())
  state = reveal(state, 'symbol-0-a')
  state = reveal(state, 'symbol-0-b')

  assert.deepEqual(state.matchedIds, ['symbol-0-a', 'symbol-0-b'])
  assert.deepEqual(state.openIds, [])
  assert.equal(state.moves, 1)
  assert.equal(state.isLocked, false)
  assert.equal(state.roundMessage, 'Symbol 1 pair found. Nice one.')
  assert.equal(reveal(state, 'symbol-0-a'), state)
})

test('a mismatch locks the board until expiry, then allows another reveal', () => {
  let state = createGameState(createTestDeck())
  state = reveal(state, 'symbol-0-a')
  state = reveal(state, 'symbol-1-a')

  assert.deepEqual(state.openIds, ['symbol-0-a', 'symbol-1-a'])
  assert.equal(state.moves, 1)
  assert.equal(state.isLocked, true)
  assert.deepEqual(state.matchedIds, [])
  assert.equal(reveal(state, 'symbol-2-a'), state)

  state = gameReducer(state, { type: 'mismatch-expired' })
  assert.deepEqual(state.openIds, [])
  assert.equal(state.isLocked, false)
  assert.equal(reveal(state, 'symbol-2-a').openIds[0], 'symbol-2-a')
})

test('revealed, missing, and already-matched cards cannot be selected again', () => {
  let state = createGameState(createTestDeck())
  state = reveal(state, 'symbol-0-a')

  assert.equal(reveal(state, 'symbol-0-a'), state)
  assert.equal(reveal(state, 'not-on-the-board'), state)

  state = reveal(state, 'symbol-0-b')
  assert.equal(reveal(state, 'symbol-0-b'), state)
})

test('the timer advances only during an active round and stops after a win', () => {
  let state = createGameState(createTestDeck())
  assert.equal(gameReducer(state, { type: 'tick' }), state)

  state = reveal(state, 'symbol-0-a')
  state = gameReducer(state, { type: 'tick' })
  assert.equal(state.seconds, 1)

  for (const symbol of symbols.slice(0, -1)) {
    state = reveal(state, `${symbol.key}-a`)
    state = reveal(state, `${symbol.key}-b`)
  }
  const finalSymbol = symbols.at(-1)
  state = reveal(state, `${finalSymbol.key}-a`)
  state = reveal(state, `${finalSymbol.key}-b`)

  assert.equal(state.hasWon, true)
  assert.equal(state.matchedIds.length, CARD_COUNT)
  assert.equal(state.moves, CARD_COUNT / 2)
  assert.match(state.roundMessage, /All 8 pairs in 8 moves/)
  assert.equal(gameReducer(state, { type: 'tick' }), state)
  assert.equal(reveal(state, 'symbol-0-a'), state)
})

test('starting a new game resets the full round and ignores a stale mismatch timeout', () => {
  const firstDeck = createTestDeck()
  let state = createGameState(firstDeck)
  state = reveal(state, 'symbol-0-a')
  state = reveal(state, 'symbol-1-a')
  state = gameReducer(state, { type: 'tick' })

  const nextDeck = createTestDeck().reverse()
  state = gameReducer(state, { type: 'new-game', cards: nextDeck })
  const afterStaleTimeout = gameReducer(state, { type: 'mismatch-expired' })

  assert.equal(state.cards, nextDeck)
  assert.deepEqual(state.openIds, [])
  assert.deepEqual(state.matchedIds, [])
  assert.equal(state.moves, 0)
  assert.equal(state.seconds, 0)
  assert.equal(state.hasStarted, false)
  assert.equal(state.isLocked, false)
  assert.equal(state.hasWon, false)
  assert.equal(state.roundMessage, 'A new board. Take your time.')
  assert.equal(afterStaleTimeout, state)
})
