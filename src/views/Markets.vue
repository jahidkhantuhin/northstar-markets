<template>
  <div class="page">
    <div class="page-heading">
      <div>
        <p class="eyebrow">EXPLORE</p>
        <h1>Markets</h1>
        <p>Discover and trade a curated selection of leading companies.</p>
      </div>
      <button class="button button-primary" @click="refresh">↻ &nbsp;Simulate market close</button>
    </div>
    <div class="market-layout">
      <section class="section-card card">
        <div class="section-head">
          <div>
            <h2>Equities</h2>
            <p>{{ filtered.length }} instruments · Prices are simulated</p>
          </div>
        </div>
        <div class="toolbar">
          <label class="search-box"
            ><span>⌕</span
            ><input
              v-model="query"
              aria-label="Search stocks"
              placeholder="Search name or ticker..." /></label
          ><select v-model="sector" class="select-control" aria-label="Filter by sector">
            <option value="">All sectors</option>
            <option v-for="s in sectors" :key="s">{{ s }}</option>
          </select>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Company</th>
                <th>Price</th>
                <th>Day change</th>
                <th>Sector</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="stock in filtered" :key="stock.id">
                <td>
                  <div class="asset-cell">
                    <span class="asset-icon">{{ stock.symbol.slice(0, 2) }}</span
                    ><span class="asset-meta"
                      ><strong>{{ stock.name }}</strong
                      ><small>{{ stock.symbol }}</small></span
                    >
                  </div>
                </td>
                <td>
                  <strong>{{ money(stock.price) }}</strong>
                </td>
                <td>
                  <span class="change-pill" :class="stock.change >= 0 ? 'change-up' : 'change-down'"
                    >{{ stock.change > 0 ? '+' : '' }}{{ stock.change }}%</span
                  >
                </td>
                <td>{{ stock.sector }}</td>
                <td>
                  <button
                    class="button button-quiet market-row-action"
                    @click="openOrder(stock, 'BUY')"
                  >
                    Trade
                  </button>
                </td>
              </tr>
              <tr v-if="!filtered.length">
                <td colspan="5"><div class="empty-state">No matching companies found.</div></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <aside class="market-aside">
        <section class="side-card card">
          <h3>Market movers</h3>
          <div v-for="stock in movers" :key="stock.id" class="watch-item">
            <div>
              <strong>{{ stock.symbol }}</strong
              ><small>{{ stock.name }}</small>
            </div>
            <div>
              <b :class="stock.change >= 0 ? 'positive' : 'negative'"
                >{{ stock.change > 0 ? '+' : '' }}{{ stock.change }}%</b
              ><em>{{ money(stock.price) }}</em>
            </div>
          </div>
        </section>
        <section class="side-card card">
          <h3>Practice with confidence</h3>
          <div class="callout">
            <strong>Risk-free trading</strong>
            <p>
              This portfolio uses simulated prices and demo funds. No real orders are placed and no
              brokerage account is connected.
            </p>
          </div>
        </section>
      </aside>
    </div>
    <div v-if="selected" class="modal-scrim" @click.self="selected = null">
      <section class="modal card" role="dialog" aria-modal="true" aria-label="Place a trade">
        <p class="eyebrow">{{ orderSide }} ORDER · {{ selected.symbol }}</p>
        <h2>{{ selected.name }}</h2>
        <p>
          Market price&nbsp; <strong>{{ money(selected.price) }}</strong>
        </p>
        <div class="field">
          <label for="quantity">Shares to {{ orderSide.toLowerCase() }}</label
          ><input
            id="quantity"
            v-model.number="quantity"
            type="number"
            min="1"
            step="1"
            placeholder="Enter share quantity"
          />
        </div>
        <div v-if="orderSide === 'BUY'" class="stat-foot">
          Estimated total&nbsp;
          <strong>{{ money((Number(quantity) || 0) * selected.price) }}</strong
          >&nbsp; · Buying power {{ money(funds) }}
        </div>
        <div v-else class="stat-foot">
          You own {{ owned(selected.id) }} shares of {{ selected.symbol }}.
        </div>
        <div class="modal-actions">
          <button class="button button-quiet" @click="selected = null">Cancel</button
          ><button class="button button-primary" :disabled="!validOrder" @click="submit">
            Confirm {{ orderSide.toLowerCase() }}
          </button>
        </div>
      </section>
    </div>
  </div>
</template>
<script>
import { useMarketStore } from '@/store'
export default {
  setup() {
    return { marketStore: useMarketStore() }
  },
  data: () => ({ query: '', sector: '', selected: null, quantity: null, orderSide: 'BUY' }),
  computed: {
    stocks() {
      return this.marketStore.stocks
    },
    funds() {
      return this.marketStore.funds
    },
    holdings() {
      return this.marketStore.holdings
    },
    sectors() {
      return [...new Set(this.stocks.map((x) => x.sector))]
    },
    filtered() {
      const q = this.query.toLowerCase()
      return this.stocks.filter(
        (x) =>
          (!q || x.name.toLowerCase().includes(q) || x.symbol.toLowerCase().includes(q)) &&
          (!this.sector || x.sector === this.sector)
      )
    },
    movers() {
      return [...this.stocks].sort((a, b) => Math.abs(b.change) - Math.abs(a.change)).slice(0, 4)
    },
    validOrder() {
      const n = Number(this.quantity)
      return (
        Number.isInteger(n) &&
        n > 0 &&
        (this.orderSide === 'BUY'
          ? n * this.selected.price <= this.funds
          : n <= this.owned(this.selected.id))
      )
    },
  },
  methods: {
    money(v) {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(v)
    },
    refresh() {
      this.marketStore.randomizeStocks()
    },
    owned(id) {
      const h = this.holdings.find((x) => x.id === id)
      return h ? h.quantity : 0
    },
    openOrder(stock, side) {
      this.selected = stock
      this.orderSide = side
      this.quantity = null
    },
    submit() {
      this.orderSide === 'BUY'
        ? this.marketStore.buyStock({ id: this.selected.id, quantity: Number(this.quantity) })
        : this.marketStore.sellStock({ id: this.selected.id, quantity: Number(this.quantity) })
      this.selected = null
    },
  },
}
</script>
