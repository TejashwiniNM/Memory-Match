export const CARD_COUNT = 16

export type SymbolKey = 'flower' | 'sun' | 'heart' | 'moon' | 'leaf' | 'star' | 'clover' | 'diamond'
export type SymbolTone = 'coral' | 'gold' | 'rose' | 'blue' | 'green'

export type CardSymbol = {
  key: SymbolKey
  name: string
  tone: SymbolTone
}

export type MemoryCardData = {
  id: string
  symbol: CardSymbol
}

const SYMBOLS: CardSymbol[] = [
  { key: 'flower', name: 'Flower', tone: 'coral' },
  { key: 'sun', name: 'Sun', tone: 'gold' },
  { key: 'heart', name: 'Heart', tone: 'rose' },
  { key: 'moon', name: 'Moon', tone: 'blue' },
  { key: 'leaf', name: 'Leaf', tone: 'green' },
  { key: 'star', name: 'Star', tone: 'gold' },
  { key: 'clover', name: 'Clover', tone: 'green' },
  { key: 'diamond', name: 'Diamond', tone: 'blue' },
]

export function createDeck(): MemoryCardData[] {
  const deck = SYMBOLS.flatMap((symbol) => [0, 1].map((copy) => ({
    id: `${symbol.key}-${copy}`,
    symbol,
  })))

  for (let index = deck.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    ;[deck[index], deck[swapIndex]] = [deck[swapIndex], deck[index]]
  }

  return deck
}

export function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}
