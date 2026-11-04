<template>
  <div class="page">
    <div class="page-heading">
      <div>
        <p class="eyebrow">ACCOUNT HISTORY</p>
        <h1>Activity</h1>
        <p>A transparent log of every simulated trade in your demo account.</p>
      </div>
      <select v-model="filter" class="select-control" aria-label="Filter trades">
        <option value="ALL">All activity</option>
        <option value="BUY">Buys</option>
        <option value="SELL">Sells</option>
      </select>
    </div>
    <section class="section-card card">
      <div class="section-head">
        <div>
          <h2>Transactions</h2>
          <p>{{ filtered.length }} recorded {{ filtered.length === 1 ? 'trade' : 'trades' }}</p>
        </div>
      </div>
      <div v-if="filtered.length" class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Order</th>
              <th>Asset</th>
              <th>Shares</th>
              <th>Price per share</th>
              <th>Total value</th>
              <th>Date &amp; time</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="trade in filtered" :key="trade.id">
              <td>
                <span
                  class="change-pill"
                  :class="trade.side === 'BUY' ? 'change-up' : 'change-down'"
                  >{{ trade.side }}</span
                >
              </td>
              <td>
                <div class="asset-cell">
                  <span class="asset-icon">{{ trade.symbol.slice(0, 2) }}</span
                  ><span class="asset-meta"
                    ><strong>{{ trade.symbol }}</strong
                    ><small>{{ name(trade.symbol) }}</small></span
                  >
                </div>
              </td>
              <td>{{ trade.quantity }}</td>
              <td>{{ money(trade.price) }}</td>
              <td>
                <strong>{{ money(trade.quantity * trade.price) }}</strong>
              </td>
              <td>{{ date(trade.date) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="empty-state">
        <strong>No trades to show.</strong>
        <p>Orders you place in the market will appear here.</p>
        <router-link class="button button-primary" to="/markets">Browse markets</router-link>
      </div>
    </section>
  </div>
</template>
<script>
import { useMarketStore } from '@/store'
export default {
  setup() {
    return { marketStore: useMarketStore() }
  },
  data: () => ({ filter: 'ALL' }),
  computed: {
    trades() {
      return this.marketStore.trades
    },
    filtered() {
      return this.trades.filter((t) => this.filter === 'ALL' || t.side === this.filter)
    },
    stocks() {
      return this.marketStore.stocks
    },
  },
  methods: {
    money(v) {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(v)
    },
    name(id) {
      const x = this.stocks.find((s) => s.id === id)
      return x ? x.name : id
    },
    date(v) {
      return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }).format(new Date(v))
    },
  },
}
</script>
