<template>
  <div class="page">
    <div class="page-heading">
      <div>
        <p class="eyebrow">YOUR INVESTMENTS</p>
        <h1>Portfolio</h1>
        <p>Review your positions and manage your simulated holdings.</p>
      </div>
      <router-link class="button button-primary" to="/markets">＋ &nbsp;Add investment</router-link>
    </div>
    <section class="stats-grid">
      <article class="card stat-card">
        <div class="stat-top">Market value <span class="stat-icon">◈</span></div>
        <div class="stat-value">{{ money(value) }}</div>
        <div class="stat-foot">Across {{ holdings.length }} positions</div>
      </article>
      <article class="card stat-card">
        <div class="stat-top">Total invested <span class="stat-icon">▤</span></div>
        <div class="stat-value">{{ money(invested) }}</div>
        <div class="stat-foot">Average purchase cost</div>
      </article>
      <article class="card stat-card">
        <div class="stat-top">Unrealized return <span class="stat-icon">↗</span></div>
        <div class="stat-value" :class="value - invested >= 0 ? 'positive' : 'negative'">
          {{ money(value - invested) }}
        </div>
        <div class="stat-foot" :class="value - invested >= 0 ? 'positive' : 'negative'">
          {{ invested ? (((value - invested) / invested) * 100).toFixed(2) : '0.00' }}% overall
          return
        </div>
      </article>
      <article class="card stat-card">
        <div class="stat-top">Cash available <span class="stat-icon">＋</span></div>
        <div class="stat-value">{{ money(funds) }}</div>
        <div class="stat-foot">Ready for your next trade</div>
      </article>
    </section>
    <div class="portfolio-grid">
      <section class="section-card card">
        <div class="section-head">
          <div>
            <h2>Asset allocation</h2>
            <p>Holdings by market value</p>
          </div>
        </div>
        <div v-if="holdings.length" class="allocation-body">
          <div class="donut" :style="donutStyle">
            <div class="donut-label">
              <strong>{{ holdings.length }}</strong
              ><small>positions</small>
            </div>
          </div>
          <div class="legend">
            <div v-for="(h, i) in holdings" :key="h.id">
              <i :style="{ background: colors[i % colors.length] }"></i>{{ h.symbol }} ·
              {{ percent(h) }}%
            </div>
          </div>
        </div>
        <div v-else class="empty-state">No investments yet</div>
      </section>
      <section class="section-card card">
        <div class="section-head">
          <div>
            <h2>Portfolio health</h2>
            <p>A quick view of your positions</p>
          </div>
        </div>
        <div v-if="holdings.length">
          <div v-for="h in holdings" :key="h.id" class="watch-item">
            <div class="asset-cell">
              <span class="asset-icon">{{ h.symbol.slice(0, 2) }}</span>
              <div>
                <strong>{{ h.symbol }}</strong
                ><small>{{ h.quantity }} shares · {{ percent(h) }}% of portfolio</small>
              </div>
            </div>
            <b :class="h.price >= h.averageCost ? 'positive' : 'negative'"
              >{{ (((h.price - h.averageCost) / h.averageCost) * 100).toFixed(2) }}%</b
            >
          </div>
        </div>
        <div v-else class="empty-state">Explore markets to build a portfolio.</div>
      </section>
    </div>
    <section class="section-card card">
      <div class="section-head">
        <div>
          <h2>Your positions</h2>
          <p>Unrealized performance calculated against your average cost</p>
        </div>
      </div>
      <div v-if="holdings.length" class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Asset</th>
              <th>Shares</th>
              <th>Avg. cost</th>
              <th>Market price</th>
              <th>Market value</th>
              <th>Return</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="h in holdings" :key="h.id">
              <td>
                <div class="asset-cell">
                  <span class="asset-icon">{{ h.symbol.slice(0, 2) }}</span
                  ><span class="asset-meta"
                    ><strong>{{ h.name }}</strong
                    ><small>{{ h.symbol }} · {{ h.sector }}</small></span
                  >
                </div>
              </td>
              <td>{{ h.quantity }}</td>
              <td>{{ money(h.averageCost) }}</td>
              <td>{{ money(h.price) }}</td>
              <td>
                <strong>{{ money(h.price * h.quantity) }}</strong>
              </td>
              <td :class="h.price >= h.averageCost ? 'positive' : 'negative'">
                {{ money((h.price - h.averageCost) * h.quantity) }}
              </td>
              <td>
                <button class="button button-quiet market-row-action" @click="sell(h)">Sell</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="empty-state">
        <strong>Your portfolio is ready when you are.</strong>
        <p>Browse the market and place a simulated trade to get started.</p>
        <router-link class="button button-primary" to="/markets">Explore markets</router-link>
      </div>
    </section>
    <div v-if="selected" class="modal-scrim" @click.self="selected = null">
      <section class="modal card" role="dialog" aria-modal="true">
        <p class="eyebrow">SELL ORDER · {{ selected.symbol }}</p>
        <h2>{{ selected.name }}</h2>
        <p>
          Market price&nbsp; <strong>{{ money(selected.price) }}</strong>
        </p>
        <div class="field">
          <label for="sell-quantity">Shares to sell ({{ selected.quantity }} available)</label
          ><input
            id="sell-quantity"
            v-model.number="quantity"
            type="number"
            min="1"
            :max="selected.quantity"
            step="1"
          />
        </div>
        <div class="modal-actions">
          <button class="button button-quiet" @click="selected = null">Cancel</button
          ><button class="button button-primary" :disabled="!valid" @click="submit">
            Confirm sale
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
  data: () => ({
    selected: null,
    quantity: null,
    colors: ['#167a55', '#56a27a', '#9ac6a7', '#d9eadc', '#b6a479'],
  }),
  computed: {
    holdings() {
      return this.marketStore.holdings
    },
    funds() {
      return this.marketStore.funds
    },
    value() {
      return this.marketStore.portfolioValue
    },
    invested() {
      return this.marketStore.investedValue
    },
    valid() {
      return (
        Number.isInteger(Number(this.quantity)) &&
        Number(this.quantity) > 0 &&
        Number(this.quantity) <= this.selected.quantity
      )
    },
    donutStyle() {
      let offset = 0
      const parts = this.holdings.map((h, i) => {
        const start = offset
        offset += this.value ? ((h.price * h.quantity) / this.value) * 100 : 0
        return `${this.colors[i % this.colors.length]} ${start}% ${offset}%`
      })
      return { background: `conic-gradient(${parts.join(',')})` }
    },
  },
  methods: {
    money(v) {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(v)
    },
    percent(h) {
      return this.value ? (((h.price * h.quantity) / this.value) * 100).toFixed(1) : '0.0'
    },
    sell(h) {
      this.selected = h
      this.quantity = null
    },
    submit() {
      this.marketStore.sellStock({ id: this.selected.id, quantity: Number(this.quantity) })
      this.selected = null
    },
  },
}
</script>
