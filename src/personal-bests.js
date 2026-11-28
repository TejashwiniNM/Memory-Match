import { DIFFICULTIES } from './game.js'

const STORAGE_KEY = 'little-match.personal-bests.v1'

export function parsePersonalBests(value) {
  try {
    const parsed = JSON.parse(value)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}

    return Object.fromEntries(
      DIFFICULTIES.flatMap(({ id }) => {
        const score = parsed[id]
        if (!isValidScore(score)) return []
        return [[id, { moves: score.moves, seconds: score.seconds }]]
      }),
    )
  } catch {
    return {}
  }
}

export function readPersonalBests() {
  if (typeof window === 'undefined') return {}

  try {
    return parsePersonalBests(window.localStorage.getItem(STORAGE_KEY) ?? '{}')
  } catch {
    return {}
  }
}

export function savePersonalBests(scores) {
  if (typeof window === 'undefined') return

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(scores))
  } catch {
    // Storage can be unavailable in private browsing or when the device is full.
  }
}

export function updatePersonalBest(currentScores, difficulty, score) {
  if (!DIFFICULTIES.some(({ id }) => id === difficulty) || !isValidScore(score)) {
    return currentScores
  }

  const previous = currentScores[difficulty]
  const isBetter = !previous || score.moves < previous.moves || (
    score.moves === previous.moves && score.seconds < previous.seconds
  )

  return isBetter
    ? { ...currentScores, [difficulty]: { moves: score.moves, seconds: score.seconds } }
    : currentScores
}

function isValidScore(score) {
  return Boolean(
    score &&
    Number.isSafeInteger(score.moves) && score.moves > 0 &&
    Number.isSafeInteger(score.seconds) && score.seconds >= 0,
  )
}
