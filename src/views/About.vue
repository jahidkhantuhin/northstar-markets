<template>
  <div class="page">
    <div class="page-heading">
      <div>
        <p class="eyebrow">THE PROJECT</p>
        <h1>About Northstar</h1>
        <p>A polished trading simulator built to showcase product thinking and full stack craft.</p>
      </div>
      <button class="button button-quiet" @click="reset">↻ &nbsp;Reset demo data</button>
    </div>
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">BUILT BY JAHID KHAN</p>
        <h1>Financial tools should feel clear, thoughtful and human.</h1>
        <p>
          Northstar Markets is a responsive paper trading experience with realistic workflows, clear
          state management and presentation-ready sample data.
        </p>
        <router-link class="button" to="/markets">Explore the experience&nbsp; ↗</router-link>
        <a
          class="button button-quiet"
          href="https://github.com/jahidkhantuhin"
          target="_blank"
          rel="noopener noreferrer"
          >GitHub profile&nbsp; ↗</a
        >
      </div>
    </section>
    <div class="about-grid">
      <section class="feature-card card">
        <h2>What you can do</h2>
        <p>
          Explore a curated market, search companies and sectors, place simulated buy and sell
          orders, review positions and allocation, filter trade history, and reset the demo to its
          original state. Your portfolio persists in this browser.
        </p>
      </section>
      <section class="feature-card card">
        <h2>Built with</h2>
        <p>
          A component-driven application with a modern Vue stack, named route records, a focused
          trading store, responsive layouts and browser persistence.
        </p>
        <div class="tech-tags">
          <span>Vue 3</span><span>Pinia</span><span>Vue Router</span><span>Vite</span
          ><span>JavaScript</span><span>Firebase Hosting</span>
        </div>
      </section>
      <section class="feature-card card">
        <h2>Designed for a live demo</h2>
        <p>
          No account, API key or external service is required. The sample portfolio is preloaded and
          every trade works offline. Market prices are illustrative and can be moved with “Simulate
          market close”.
        </p>
      </section>
      <section class="feature-card card">
        <h2>Deploy with your own project</h2>
        <p>
          Firebase is only used for optional static hosting. Choose your own project with
          <code>firebase use --add</code>; no organization, account, or project ID is bundled.
          Realtime Database access is denied by default.
        </p>
        <div class="tech-tags">
          <span>Bring your own project</span><span>Local demo data</span
          ><span>Secure defaults</span>
        </div>
      </section>
    </div>
    <p class="stat-foot" style="margin-top: 17px">
      All companies and quotes are sample content for demonstration only. Nothing here is a
      real-time market feed or investment advice.
    </p>
  </div>
</template>

<script>
import { useMarketStore } from '@/store'

export default {
  setup() {
    return { marketStore: useMarketStore() }
  },
  methods: {
    reset() {
      this.marketStore.resetDemo()
    },
  },
}
</script>
