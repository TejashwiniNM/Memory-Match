const SYMBOLS = [
  { key: 'flower', name: 'Flower', tone: 'coral' },
  { key: 'sun', name: 'Sun', tone: 'gold' },
  { key: 'heart', name: 'Heart', tone: 'rose' },
  { key: 'moon', name: 'Moon', tone: 'blue' },
  { key: 'leaf', name: 'Leaf', tone: 'green' },
  { key: 'star', name: 'Star', tone: 'gold' },
  { key: 'clover', name: 'Clover', tone: 'green' },
  { key: 'diamond', name: 'Diamond', tone: 'blue' },
  { key: 'cloud', name: 'Cloud', tone: 'blue' },
  { key: 'mushroom', name: 'Mushroom', tone: 'coral' },
  { key: 'acorn', name: 'Acorn', tone: 'gold' },
  { key: 'shell', name: 'Shell', tone: 'rose' },
]

export const DIFFICULTIES = [
  { id: 'gentle', label: 'Gentle', pairCount: 4 },
  { id: 'classic', label: 'Classic', pairCount: 8 },
  { id: 'challenge', label: 'Challenge', pairCount: 12 },
]

export const DEFAULT_DIFFICULTY = 'classic'
export const CARD_COUNT = DIFFICULTIES.find(({ id }) => id === DEFAULT_DIFFICULTY).pairCount * 2

export function createDeck(pairCount = CARD_COUNT / 2) {
  const safePairCount = Number.isInteger(pairCount)
    ? Math.min(Math.max(pairCount, 1), SYMBOLS.length)
    : CARD_COUNT / 2
  const deck = SYMBOLS.slice(0, safePairCount).flatMap((symbol) => [0, 1].map((copy) => ({
    id: `${symbol.key}-${copy}`,
    symbol,
  })))

  for (let index = deck.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    ;[deck[index], deck[swapIndex]] = [deck[swapIndex], deck[index]]
  }

  return deck
}

export function formatTime(totalSeconds) {
  const elapsed = Number.isFinite(totalSeconds) ? Math.max(0, Math.floor(totalSeconds)) : 0
  const minutes = Math.floor(elapsed / 60)
  const seconds = elapsed % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export function createGameState(
  cards = createDeck(),
  roundMessage = 'Choose any two cards to begin.',
  difficulty = DEFAULT_DIFFICULTY,
) {
  return {
    cards,
    difficulty,
    openIds: [],
    matchedIds: [],
    moves: 0,
    seconds: 0,
    hasStarted: false,
    isLocked: false,
    hasWon: false,
    roundMessage,
  }
}

export function gameReducer(state, action) {
  switch (action.type) {
    case 'new-game': {
      const difficulty = action.difficulty ?? state.difficulty
      if (!hasExpectedCardCount(action.cards, difficulty)) return state
      return createGameState(action.cards, 'A new board. Take your time.', difficulty)
    }
    case 'set-difficulty': {
      if (action.difficulty === state.difficulty || !hasExpectedCardCount(action.cards, action.difficulty)) {
        return state
      }
      return createGameState(action.cards, 'A new board. Take your time.', action.difficulty)
    }
    case 'tick':
      return state.hasStarted && !state.hasWon
        ? { ...state, seconds: state.seconds + 1 }
        : state
    case 'mismatch-expired':
      return state.isLocked
        ? { ...state, openIds: [], isLocked: false, roundMessage: 'Choose any two cards to continue.' }
        : state
    case 'reveal':
      return revealCard(state, action.cardId)
    default:
      return state
  }
}

function hasExpectedCardCount(cards, difficulty) {
  const level = DIFFICULTIES.find((item) => item.id === difficulty)
  return Boolean(level && Array.isArray(cards) && cards.length === level.pairCount * 2)
}

function revealCard(state, cardId) {
  const card = state.cards.find((candidate) => candidate.id === cardId)

  if (
    !card ||
    state.isLocked ||
    state.hasWon ||
    state.openIds.includes(cardId) ||
    state.matchedIds.includes(cardId)
  ) {
    return state
  }

  if (state.openIds.length === 0) {
    return {
      ...state,
      hasStarted: true,
      openIds: [cardId],
      roundMessage: 'Now find its match.',
    }
  }

  const firstId = state.openIds[0]
  const firstCard = state.cards.find((candidate) => candidate.id === firstId)
  if (!firstCard) return state

  const moves = state.moves + 1

  if (firstCard.symbol.key === card.symbol.key) {
    const matchedIds = [...state.matchedIds, firstId, cardId]
    const hasWon = matchedIds.length === state.cards.length

    return {
      ...state,
      moves,
      matchedIds,
      openIds: [],
      hasWon,
      roundMessage: hasWon
        ? `All ${matchedIds.length / 2} pairs in ${moves} ${moves === 1 ? 'move' : 'moves'} — lovely work.`
        : `${card.symbol.name} pair found. Nice one.`,
    }
  }

  return {
    ...state,
    moves,
    openIds: [firstId, cardId],
    isLocked: true,
    roundMessage: 'Not a pair this time. Have another look.',
  }
}
