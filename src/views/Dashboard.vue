<template>
  <div class="page">
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">TUESDAY, FEBRUARY 25, 2025 · YOUR MARKET BRIEFING</p>
        <h1>A clearer view of your financial future.</h1>
        <p>
          Track your portfolio, explore the market and practice your next move in a risk-free
          environment.
        </p>
        <router-link class="button" to="/markets">Explore the market&nbsp; ↗</router-link>
      </div>
      <div class="hero-chart">
        <svg
          viewBox="0 0 440 150"
          preserveAspectRatio="none"
          role="img"
          aria-label="Illustrative market trend chart"
        >
          <defs>
            <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stop-color="#8ccba7" stop-opacity=".35" />
              <stop offset="1" stop-color="#8ccba7" stop-opacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 120 C35 108 42 99 68 108 S105 80 134 92 S168 61 193 76 S227 44 254 64 S293 48 321 58 S352 23 380 43 S411 17 440 14 L440 150 L0 150Z"
            fill="url(#area)"
          />
          <path
            d="M0 120 C35 108 42 99 68 108 S105 80 134 92 S168 61 193 76 S227 44 254 64 S293 48 321 58 S352 23 380 43 S411 17 440 14"
            fill="none"
            stroke="#a2d6b7"
            stroke-width="3"
          />
          <text x="8" y="145" class="chart-label">9:30</text>
          <text x="205" y="145" class="chart-label">12:00</text>
          <text x="405" y="145" class="chart-label">4:00</text>
        </svg>
      </div>
    </section>
    <section class="stats-grid">
      <article class="card stat-card">
        <div class="stat-top">Total account value <span class="stat-icon">◈</span></div>
        <div class="stat-value">{{ money(totalValue) }}</div>
        <div class="stat-foot">
          <span class="positive">↗ {{ money(portfolioValue - investedValue) }}</span> unrealized
          return
        </div>
      </article>
      <article class="card stat-card">
        <div class="stat-top">Invested balance <span class="stat-icon">▤</span></div>
        <div class="stat-value">{{ money(portfolioValue) }}</div>
        <div class="stat-foot">Across {{ holdings.length }} portfolio positions</div>
      </article>
      <article class="card stat-card">
        <div class="stat-top">Buying power <span class="stat-icon">＋</span></div>
        <div class="stat-value">{{ money(funds) }}</div>
        <div class="stat-foot">Available to invest</div>
      </article>
      <article class="card stat-card">
        <div class="stat-top">Open positions <span class="stat-icon">⌁</span></div>
        <div class="stat-value">{{ holdings.length }}</div>
        <div class="stat-foot">
          <span class="positive">{{ positionsUp }} advancing</span> today
        </div>
      </article>
    </section>
    <section class="section-card card">
      <div class="section-head">
        <div>
          <h2>Portfolio snapshot</h2>
          <p>Your investments at a glance</p>
        </div>
        <router-link class="text-link" to="/portfolio">View portfolio&nbsp; →</router-link>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Asset</th>
              <th>Shares</th>
              <th>Market price</th>
              <th>Market value</th>
              <th>Total return</th>
              <th>Today</th>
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
              <td>{{ money(h.price) }}</td>
              <td>
                <strong>{{ money(h.price * h.quantity) }}</strong>
              </td>
              <td :class="h.price >= h.averageCost ? 'positive' : 'negative'">
                {{ money((h.price - h.averageCost) * h.quantity) }}
              </td>
              <td>
                <span class="change-pill" :class="h.change >= 0 ? 'change-up' : 'change-down'"
                  >{{ h.change > 0 ? '+' : '' }}{{ h.change }}%</span
                >
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
    <section class="section-card card">
      <div class="section-head">
        <div>
          <h2>Market watch</h2>
          <p>Popular stocks to keep an eye on</p>
        </div>
        <router-link class="text-link" to="/markets">All markets&nbsp; →</router-link>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Asset</th>
              <th>Price</th>
              <th>Today</th>
              <th>Trend</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="stock in stocks.slice(0, 5)" :key="stock.id">
              <td>
                <div class="asset-cell">
                  <span class="asset-icon">{{ stock.symbol.slice(0, 2) }}</span
                  ><span class="asset-meta"
                    ><strong>{{ stock.name }}</strong
                    ><small>{{ stock.symbol }} · {{ stock.sector }}</small></span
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
              <td>
                <svg
                  width="95"
                  height="24"
                  viewBox="0 0 122 22"
                  aria-label="Illustrative price trend"
                >
                  <polyline
                    :points="stock.points"
                    fill="none"
                    :stroke="stock.change >= 0 ? '#269365' : '#d45c56'"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </td>
            </tr>
          </tbody>
        </table>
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
  computed: {
    stocks() {
      return this.marketStore.stocks
    },
    holdings() {
      return this.marketStore.holdings
    },
    funds() {
      return this.marketStore.funds
    },
    portfolioValue() {
      return this.marketStore.portfolioValue
    },
    investedValue() {
      return this.marketStore.investedValue
    },
    totalValue() {
      return this.marketStore.totalValue
    },
    positionsUp() {
      return this.holdings.filter((h) => h.change >= 0).length
    },
  },
  methods: {
    money(v) {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(v)
    },
  },
}
</script>
