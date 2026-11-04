import { defineStore } from 'pinia'
import marketSeed from '@/data/stocks'

const copyMarket = () => JSON.parse(JSON.stringify(marketSeed))
const initialDemo = () => ({
  stocks: copyMarket(),
  funds: 25000,
  positions: [
    { id: 'AAPL', quantity: 18, averageCost: 218.14 },
    { id: 'NVDA', quantity: 12, averageCost: 126.4 },
    { id: 'MSFT', quantity: 8, averageCost: 405.22 },
  ],
  trades: [
    {
      id: 1,
      symbol: 'AAPL',
      side: 'BUY',
      quantity: 18,
      price: 218.14,
      date: '2025-02-19T14:28:00Z',
    },
    {
      id: 2,
      symbol: 'NVDA',
      side: 'BUY',
      quantity: 12,
      price: 126.4,
      date: '2025-02-18T16:04:00Z',
    },
    {
      id: 3,
      symbol: 'MSFT',
      side: 'BUY',
      quantity: 8,
      price: 405.22,
      date: '2025-02-17T15:12:00Z',
    },
  ],
  toast: '',
  initialized: false,
})

function persist(store) {
  try {
    localStorage.setItem(
      'northstar-demo-v1',
      JSON.stringify({
        stocks: store.stocks,
        funds: store.funds,
        positions: store.positions,
        trades: store.trades,
      })
    )
  } catch (error) {
    // Keep the demo usable when browser storage is unavailable.
  }
}

export const useMarketStore = defineStore('market', {
  state: initialDemo,
  getters: {
    holdings: (state) =>
      state.positions.map((position) => ({
        ...position,
        ...(state.stocks.find((stock) => stock.id === position.id) || {}),
      })),
    portfolioValue() {
      return this.holdings.reduce((sum, holding) => sum + holding.price * holding.quantity, 0)
    },
    investedValue() {
      return this.holdings.reduce((sum, holding) => sum + holding.averageCost * holding.quantity, 0)
    },
    totalValue() {
      return this.funds + this.portfolioValue
    },
  },
  actions: {
    initialize() {
      if (this.initialized) return
      try {
        const saved = localStorage.getItem('northstar-demo-v1')
        if (saved) {
          const data = JSON.parse(saved)
          if (Array.isArray(data.stocks) && Array.isArray(data.positions)) {
            this.stocks = data.stocks
            this.positions = data.positions
            this.funds = Number(data.funds) || 0
            this.trades = Array.isArray(data.trades) ? data.trades : []
          }
        }
      } catch (error) {
        // Ignore invalid saved state and keep the seeded presentation data.
      }
      this.initialized = true
    },
    buyStock({ id, quantity }) {
      const stock = this.stocks.find((item) => item.id === id)
      if (!stock || !Number.isInteger(quantity) || quantity < 1) return
      const total = stock.price * quantity
      if (total > this.funds) {
        this.notify('Not enough buying power for this order.')
        return
      }
      const holding = this.positions.find((item) => item.id === id)
      if (holding) {
        holding.averageCost =
          (holding.averageCost * holding.quantity + total) / (holding.quantity + quantity)
        holding.quantity += quantity
      } else {
        this.positions.push({ id, quantity, averageCost: stock.price })
      }
      this.funds = Math.round((this.funds - total) * 100) / 100
      this.trades.unshift({
        id: Date.now(),
        symbol: id,
        side: 'BUY',
        quantity,
        price: stock.price,
        date: new Date().toISOString(),
      })
      persist(this)
      this.notify(`Bought ${quantity} ${id} shares.`)
    },
    sellStock({ id, quantity }) {
      const holding = this.positions.find((item) => item.id === id)
      const stock = this.stocks.find((item) => item.id === id)
      if (
        !holding ||
        !stock ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > holding.quantity
      )
        return
      this.funds = Math.round((this.funds + stock.price * quantity) * 100) / 100
      holding.quantity -= quantity
      if (!holding.quantity) this.positions = this.positions.filter((item) => item.id !== id)
      this.trades.unshift({
        id: Date.now(),
        symbol: id,
        side: 'SELL',
        quantity,
        price: stock.price,
        date: new Date().toISOString(),
      })
      persist(this)
      this.notify(`Sold ${quantity} ${id} shares.`)
    },
    randomizeStocks() {
      this.stocks = this.stocks.map((stock) => {
        const change = (Math.random() - 0.46) * 3
        return {
          ...stock,
          price: Math.round(stock.price * (1 + change / 100) * 100) / 100,
          change: Math.round(change * 100) / 100,
        }
      })
      persist(this)
      this.notify('Market prices updated.')
    },
    resetDemo() {
      Object.assign(this, initialDemo(), { initialized: true })
      persist(this)
      this.notify('Demo portfolio restored to its starting point.')
    },
    notify(message) {
      this.toast = message
    },
    clearToast() {
      this.toast = ''
    },
  },
})
