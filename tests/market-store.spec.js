import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useMarketStore } from '../src/store'

describe('market store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      value: { getItem: () => null, setItem: () => {} },
    })
  })

  it('buys shares and recalculates weighted average cost', () => {
    const store = useMarketStore()

    store.buyStock({ id: 'AAPL', quantity: 2 })

    expect(store.funds).toBe(25000 - 231.42 * 2)
    expect(store.holdings.find((holding) => holding.id === 'AAPL').quantity).toBe(20)
    expect(store.holdings.find((holding) => holding.id === 'AAPL').averageCost).toBeCloseTo(219.468)
    expect(store.trades[0]).toMatchObject({ symbol: 'AAPL', side: 'BUY', quantity: 2 })
  })

  it('rejects a buy that exceeds buying power', () => {
    const store = useMarketStore()
    const startingFunds = store.funds

    store.buyStock({ id: 'NVDA', quantity: 1000 })

    expect(store.funds).toBe(startingFunds)
    expect(store.toast).toMatch(/not enough buying power/i)
    expect(store.trades).toHaveLength(3)
  })

  it('ignores fractional share orders', () => {
    const store = useMarketStore()

    store.buyStock({ id: 'AAPL', quantity: 1.5 })

    expect(store.funds).toBe(25000)
    expect(store.trades).toHaveLength(3)
  })

  it('sells shares, adds proceeds to cash and removes an empty position', () => {
    const store = useMarketStore()

    store.sellStock({ id: 'AAPL', quantity: 18 })

    expect(store.funds).toBeCloseTo(29165.56, 2)
    expect(store.holdings.some((holding) => holding.id === 'AAPL')).toBe(false)
    expect(store.trades[0]).toMatchObject({ symbol: 'AAPL', side: 'SELL', quantity: 18 })
  })
})
