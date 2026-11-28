import assert from 'node:assert/strict'
import test from 'node:test'
import { parsePersonalBests, updatePersonalBest } from './personal-bests.js'

test('personal best parsing keeps valid scores and ignores invalid or unknown records', () => {
  const scores = parsePersonalBests(JSON.stringify({
    gentle: { moves: 8, seconds: 42 },
    classic: { moves: 0, seconds: 30 },
    challenge: { moves: 40, seconds: -1 },
    unknown: { moves: 1, seconds: 1 },
  }))

  assert.deepEqual(scores, { gentle: { moves: 8, seconds: 42 } })
  assert.deepEqual(parsePersonalBests('not json'), {})
})

test('personal best prioritizes fewer moves and then faster time', () => {
  const current = { classic: { moves: 10, seconds: 50 } }

  assert.deepEqual(updatePersonalBest(current, 'classic', { moves: 9, seconds: 80 }), {
    classic: { moves: 9, seconds: 80 },
  })
  assert.deepEqual(updatePersonalBest(current, 'classic', { moves: 10, seconds: 49 }), {
    classic: { moves: 10, seconds: 49 },
  })
  assert.equal(updatePersonalBest(current, 'classic', { moves: 10, seconds: 50 }), current)
  assert.equal(updatePersonalBest(current, 'unknown', { moves: 1, seconds: 1 }), current)
})
