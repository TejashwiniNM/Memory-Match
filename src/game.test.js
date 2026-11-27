import assert from 'node:assert/strict'
import test from 'node:test'
import { CARD_COUNT, createDeck, formatTime } from './game.js'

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

test('formatTime formats elapsed seconds without wrapping at one hour', () => {
  const cases = [
    [0, '00:00'],
    [9, '00:09'],
    [60, '01:00'],
    [3599, '59:59'],
    [3600, '60:00'],
    [3661, '61:01'],
  ]

  for (const [seconds, expected] of cases) {
    assert.equal(formatTime(seconds), expected)
  }
})
