<template>
  <div class="shell">
    <aside class="sidebar" :class="{ 'sidebar-open': menuOpen }">
      <router-link class="brand" to="/" @click="menuOpen = false"
        ><span class="brand-mark">N</span
        ><span>northstar<span class="brand-sub">MARKETS</span></span></router-link
      >
      <p class="nav-label">WORKSPACE</p>
      <nav class="side-nav">
        <router-link to="/" exact-active-class="router-link-exact-active"
          ><span class="nav-icon">◫</span> Overview</router-link
        >
        <router-link to="/markets"><span class="nav-icon">⌁</span> Markets</router-link>
        <router-link to="/portfolio"><span class="nav-icon">◈</span> Portfolio</router-link>
        <router-link to="/activity"><span class="nav-icon">↗</span> Activity</router-link>
      </nav>
      <div class="sidebar-bottom">
        <div class="demo-badge">
          <span class="live-dot"></span>
          <div><strong>Demo environment</strong><small>Simulated market data</small></div>
        </div>
        <button class="profile-button" @click="$router.push('/about')">
          <span class="avatar">JK</span
          ><span><strong>Jahid Khan</strong><small>Full stack engineer</small></span
          ><span class="profile-arrow">↗</span>
        </button>
      </div>
    </aside>
    <div v-if="menuOpen" class="mobile-scrim" @click="menuOpen = false"></div>
    <main class="main-area">
      <header class="topbar">
        <button class="menu-toggle" aria-label="Open navigation" @click="menuOpen = !menuOpen">
          ☰
        </button>
        <div class="breadcrumb">
          <span>Workspace</span><b>/</b><strong>{{ pageTitle }}</strong>
        </div>
        <div class="topbar-actions">
          <span class="market-status"><span class="live-dot"></span> Simulation active</span
          ><button
            class="icon-button"
            title="Notifications"
            aria-label="Notifications"
            @click="marketStore.notify('You’re all caught up.')"
          >
            ♧<i></i></button
          ><button class="user-chip" @click="$router.push('/about')">
            <span class="avatar">JK</span><span>Jahid Khan</span><b>⌄</b>
          </button>
        </div>
      </header>
      <transition name="fade" mode="out-in"><router-view :key="$route.fullPath" /></transition>
      <transition name="fade"
        ><div v-if="toast" class="toast" role="status">{{ toast }}</div></transition
      >
      <footer class="footer">
        <span>© 2026 Northstar Markets</span><span>Built for learning · Simulated data only</span
        ><router-link to="/about">About this project ↗</router-link>
      </footer>
    </main>
  </div>
</template>

<script>
import { useMarketStore } from '@/store'

export default {
  setup() {
    return { marketStore: useMarketStore() }
  },
  data: () => ({ menuOpen: false }),
  computed: {
    pageTitle() {
      return (this.$route.meta && this.$route.meta.title) || 'Overview'
    },
    toast() {
      return this.marketStore.toast
    },
  },
  created() {
    this.marketStore.initialize()
  },
  watch: {
    $route() {
      this.menuOpen = false
    },
    toast(message) {
      clearTimeout(this.toastTimer)
      if (message) this.toastTimer = setTimeout(() => this.marketStore.clearToast(), 2600)
    },
  },
  beforeUnmount() {
    clearTimeout(this.toastTimer)
  },
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root {
  --ink: #192820;
  --muted: #76847c;
  --line: #e8ece8;
  --canvas: #f7f9f6;
  --green: #167a55;
  --green-dark: #105f42;
  --green-soft: #eaf5ef;
  --red: #d45c56;
  --white: #fff;
  --shadow: 0 8px 30px rgba(25, 40, 32, 0.045);
}
* {
  box-sizing: border-box;
}
body {
  margin: 0;
  background: var(--canvas);
  color: var(--ink);
  font:
    14px 'DM Sans',
    sans-serif;
  -webkit-font-smoothing: antialiased;
}
button,
input,
select {
  font: inherit;
}
button {
  cursor: pointer;
}
a {
  color: inherit;
  text-decoration: none;
}
.shell {
  min-height: 100vh;
}
.sidebar {
  position: fixed;
  inset: 0 auto 0 0;
  width: 248px;
  background: #fff;
  border-right: 1px solid var(--line);
  padding: 27px 18px 15px;
  display: flex;
  flex-direction: column;
  z-index: 5;
}
.brand {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 0 10px 37px;
  font:
    800 18px Manrope,
    sans-serif;
  letter-spacing: -0.8px;
}
.brand-mark {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  background: var(--green);
  color: white;
  border-radius: 12px;
  font-size: 20px;
}
.brand-sub {
  display: block;
  font: 700 8px 'DM Sans';
  letter-spacing: 2.4px;
  color: #84918a;
  margin-top: 1px;
}
.nav-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: #9aa59f;
  padding: 0 12px;
  margin: 0 0 10px;
}
.side-nav {
  display: grid;
  gap: 5px;
}
.side-nav a {
  height: 44px;
  padding: 0 13px;
  display: flex;
  align-items: center;
  gap: 13px;
  color: #68756d;
  border-radius: 9px;
  font-weight: 500;
  transition: 0.18s;
}
.side-nav a:hover {
  background: #f4f7f4;
  color: var(--ink);
}
.side-nav a.router-link-exact-active,
.side-nav a.router-link-active {
  background: var(--green-soft);
  color: var(--green);
  font-weight: 700;
}
.nav-icon {
  font-size: 18px;
  width: 18px;
  text-align: center;
}
.sidebar-bottom {
  margin-top: auto;
}
.demo-badge {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 14px 12px;
  margin-bottom: 15px;
  border: 1px solid #e6eee8;
  border-radius: 10px;
  background: #f8fbf8;
}
.live-dot {
  width: 7px;
  height: 7px;
  display: inline-block;
  background: #28a46e;
  border-radius: 50%;
  box-shadow: 0 0 0 3px rgba(40, 164, 110, 0.12);
  flex: 0 0 auto;
}
.demo-badge strong,
.demo-badge small,
.profile-button strong,
.profile-button small {
  display: block;
}
.demo-badge strong {
  font-size: 11px;
}
.demo-badge small,
.profile-button small {
  font-size: 10px;
  color: var(--muted);
  margin-top: 3px;
}
.profile-button {
  width: 100%;
  display: flex;
  align-items: center;
  text-align: left;
  gap: 10px;
  border: 0;
  border-top: 1px solid var(--line);
  padding: 16px 4px 4px;
  background: none;
}
.profile-button strong {
  font-size: 12px;
}
.avatar {
  display: grid;
  place-items: center;
  width: 33px;
  height: 33px;
  border-radius: 50%;
  background: #e6f0e8;
  color: #2a6d4e;
  font-size: 11px;
  font-weight: 700;
  flex: 0 0 auto;
}
.profile-arrow {
  margin-left: auto;
  color: #89958e;
}
.main-area {
  margin-left: 248px;
  min-height: 100vh;
  padding: 0 42px;
  max-width: 1600px;
}
.topbar {
  height: 74px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--line);
  margin-bottom: 30px;
}
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 11px;
  color: #939e97;
  font-size: 12px;
}
.breadcrumb b {
  font-weight: 400;
  color: #c2cac4;
}
.breadcrumb strong {
  color: #344239;
  font-weight: 600;
}
.topbar-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}
.market-status {
  font-size: 11px;
  color: #63736a;
  display: flex;
  align-items: center;
  gap: 9px;
}
.icon-button {
  border: 0;
  background: none;
  color: #627168;
  font-size: 19px;
  position: relative;
}
.icon-button i {
  position: absolute;
  right: 3px;
  top: 2px;
  width: 5px;
  height: 5px;
  background: #e77866;
  border: 1px solid #fff;
  border-radius: 50%;
}
.user-chip {
  border: 0;
  border-left: 1px solid var(--line);
  padding: 0 0 0 17px;
  background: none;
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 11px;
  font-weight: 600;
}
.user-chip b {
  color: #89958e;
}
.user-chip .avatar {
  width: 30px;
  height: 30px;
}
.menu-toggle {
  display: none;
  border: 0;
  background: none;
  font-size: 20px;
}
.footer {
  padding: 24px 0 18px;
  margin-top: 32px;
  border-top: 1px solid var(--line);
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #98a39c;
  font-size: 10px;
}
.footer a {
  color: #718077;
}
.page {
  max-width: 1180px;
  margin: auto;
}
.page-heading {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin: 0 0 24px;
  gap: 16px;
}
.eyebrow {
  color: var(--green);
  font-weight: 700;
  letter-spacing: 1.5px;
  font-size: 9px;
  text-transform: uppercase;
  margin: 0 0 9px;
}
.page-heading h1,
.hero h1 {
  font:
    700 28px Manrope,
    sans-serif;
  letter-spacing: -1.1px;
  margin: 0;
}
.page-heading p {
  color: var(--muted);
  margin: 8px 0 0;
  font-size: 12px;
}
.button {
  border: 0;
  border-radius: 8px;
  padding: 11px 16px;
  font-size: 11px;
  font-weight: 700;
  transition: 0.18s;
}
.button-primary {
  background: var(--green);
  color: white;
  box-shadow: 0 5px 13px #167a5524;
}
.button-primary:hover {
  background: var(--green-dark);
  transform: translateY(-1px);
}
.button-quiet {
  background: var(--green-soft);
  color: var(--green);
}
.button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  transform: none;
}
.card {
  background: white;
  border: 1px solid var(--line);
  border-radius: 12px;
  box-shadow: var(--shadow);
}
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 16px;
}
.stat-card {
  padding: 18px 19px;
}
.stat-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #718078;
  font-size: 10px;
}
.stat-icon {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: #eff6f1;
  color: var(--green);
  font-size: 15px;
}
.stat-value {
  font:
    700 22px Manrope,
    sans-serif;
  letter-spacing: -0.7px;
  margin: 13px 0 5px;
}
.stat-foot {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 10px;
  color: var(--muted);
}
.positive {
  color: var(--green) !important;
}
.negative {
  color: var(--red) !important;
}
.hero {
  min-height: 194px;
  background: #123e31;
  color: white;
  border-radius: 13px;
  padding: 27px 32px;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 14px;
  overflow: hidden;
  position: relative;
  margin-bottom: 16px;
}
.hero:after {
  content: '';
  position: absolute;
  width: 380px;
  height: 380px;
  border: 1px solid #ffffff16;
  border-radius: 50%;
  right: 5%;
  top: -190px;
  box-shadow:
    0 0 0 32px #ffffff08,
    0 0 0 64px #ffffff05;
}
.hero-copy {
  position: relative;
  z-index: 1;
}
.hero .eyebrow {
  color: #a3d7bb;
}
.hero h1 {
  font-size: 25px;
  line-height: 1.25;
  max-width: 400px;
}
.hero p {
  color: #bed3c8;
  font-size: 11px;
  line-height: 1.7;
  margin: 10px 0 17px;
}
.hero .button {
  background: #fff;
  color: #174b38;
}
.hero-chart {
  align-self: center;
  z-index: 1;
}
.hero-chart svg {
  width: 100%;
  height: 130px;
  overflow: visible;
}
.hero-chart .chart-label {
  fill: #b6d5c5;
  font: 10px 'DM Sans';
}
.section-card {
  min-width: 0;
  padding: 19px 20px;
  margin-bottom: 16px;
}
.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 15px;
  gap: 12px;
}
.section-head h2 {
  font:
    700 13px Manrope,
    sans-serif;
  margin: 0;
}
.section-head p {
  font-size: 10px;
  color: var(--muted);
  margin: 5px 0 0;
}
.text-link {
  font-size: 10px;
  font-weight: 700;
  color: var(--green);
}
.table-wrap {
  overflow-x: auto;
}
table {
  width: 100%;
  border-collapse: collapse;
  white-space: nowrap;
}
th {
  text-align: left;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: #9aa59e;
  font-size: 9px;
  font-weight: 700;
  padding: 10px 11px;
  border-bottom: 1px solid var(--line);
}
td {
  padding: 12px 11px;
  border-bottom: 1px solid #f0f2f0;
  font-size: 11px;
  color: #526057;
}
tr:last-child td {
  border-bottom: 0;
}
td strong {
  font-weight: 700;
  color: #28372e;
}
.asset-cell {
  display: flex;
  align-items: center;
  gap: 9px;
}
.asset-icon {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  background: #f0f4f0;
  border-radius: 9px;
  color: #345846;
  font-size: 10px;
  font-weight: 700;
}
.asset-meta strong,
.asset-meta small {
  display: block;
}
.asset-meta small {
  font-size: 9px;
  color: #929c95;
  margin-top: 3px;
}
.change-pill {
  display: inline-block;
  border-radius: 5px;
  padding: 5px 7px;
  font-weight: 700;
  font-size: 9px;
}
.change-up {
  color: var(--green);
  background: #ebf6ef;
}
.change-down {
  color: var(--red);
  background: #fcf0ef;
}
.market-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 265px;
  gap: 16px;
}
.toolbar {
  display: flex;
  gap: 9px;
  margin-bottom: 15px;
}
.search-box {
  position: relative;
  flex: 1;
}
.search-box input,
.select-control {
  height: 38px;
  border: 1px solid var(--line);
  border-radius: 7px;
  background: #fff;
  padding: 0 12px;
  color: var(--ink);
  font-size: 11px;
  outline: none;
}
.search-box input {
  width: 100%;
  padding-left: 33px;
}
.search-box span {
  position: absolute;
  left: 12px;
  top: 10px;
  color: #9aa49d;
}
.select-control:focus,
.search-box input:focus,
.field input:focus {
  border-color: #6bb494;
  box-shadow: 0 0 0 3px #167a5516;
}
.market-row-action {
  padding: 7px 12px;
  font-size: 10px;
}
.side-card {
  padding: 17px;
  margin-bottom: 14px;
}
.side-card h3 {
  font: 700 12px Manrope;
  margin: 0 0 15px;
}
.watch-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #f1f3f1;
}
.watch-item:last-child {
  border: 0;
  padding-bottom: 0;
}
.watch-item strong,
.watch-item small {
  display: block;
}
.watch-item strong {
  font-size: 10px;
}
.watch-item small {
  font-size: 9px;
  color: #9aa39d;
  margin-top: 3px;
}
.watch-item b {
  font-size: 10px;
  text-align: right;
}
.watch-item em {
  display: block;
  font-style: normal;
  color: var(--green);
  font-size: 9px;
  margin-top: 4px;
}
.callout {
  background: #eff6f1;
  border-radius: 9px;
  padding: 13px;
}
.callout strong {
  font-size: 10px;
}
.callout p {
  font-size: 9px;
  line-height: 1.6;
  color: #6e7e73;
  margin: 6px 0 0;
}
.portfolio-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
  margin-bottom: 16px;
}
.allocation {
  padding: 20px;
}
.allocation-body {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 26px;
  min-height: 170px;
}
.donut {
  width: 138px;
  height: 138px;
  border-radius: 50%;
  background: conic-gradient(#167a55 0 32%, #56a27a 32% 57%, #9ac6a7 57% 76%, #d9eadc 76% 100%);
  display: grid;
  place-items: center;
  position: relative;
}
.donut:after {
  content: '';
  position: absolute;
  inset: 20px;
  background: white;
  border-radius: 50%;
}
.donut-label {
  z-index: 1;
  text-align: center;
}
.donut-label strong {
  display: block;
  font: 700 18px Manrope;
}
.donut-label small {
  font-size: 9px;
  color: var(--muted);
}
.legend {
  display: grid;
  gap: 10px;
}
.legend div {
  font-size: 10px;
  color: #738077;
}
.legend i {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 3px;
  margin-right: 7px;
}
.empty-state {
  padding: 43px 18px;
  text-align: center;
  color: var(--muted);
}
.empty-state strong {
  display: block;
  color: #344239;
  margin: 10px 0 5px;
}
.empty-state p {
  font-size: 11px;
  margin: 0 0 15px;
}
.toast {
  position: fixed;
  right: 25px;
  bottom: 25px;
  padding: 13px 17px;
  background: #173f31;
  color: #fff;
  border-radius: 8px;
  box-shadow: 0 10px 25px #132b2030;
  font-size: 11px;
  z-index: 10;
  animation: rise 0.2s ease-out;
}
.field {
  display: grid;
  gap: 6px;
  margin: 13px 0;
}
.field label {
  font-size: 10px;
  font-weight: 700;
  color: #65736a;
}
.field input {
  height: 40px;
  border: 1px solid var(--line);
  border-radius: 7px;
  padding: 0 12px;
  outline: none;
  font-size: 11px;
}
.modal-scrim {
  position: fixed;
  inset: 0;
  background: #14251e55;
  display: grid;
  place-items: center;
  z-index: 9;
  padding: 16px;
}
.modal {
  width: min(420px, 100%);
  padding: 23px;
}
.modal h2 {
  font: 700 17px Manrope;
  margin: 0 0 5px;
}
.modal > p {
  font-size: 10px;
  color: var(--muted);
  margin: 0 0 15px;
}
.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 20px;
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}
@keyframes rise {
  from {
    transform: translateY(8px);
    opacity: 0;
  }
  to {
    transform: none;
    opacity: 1;
  }
}
.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}
.feature-card {
  padding: 20px;
}
.feature-card h2 {
  font: 700 13px Manrope;
  margin: 0 0 8px;
}
.feature-card p {
  font-size: 11px;
  line-height: 1.7;
  color: var(--muted);
}
.tech-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}
.tech-tags span {
  font-size: 9px;
  padding: 7px 9px;
  border-radius: 6px;
  background: #f0f5f1;
  color: #43624f;
}
@media (max-width: 1050px) {
  .main-area {
    padding: 0 25px;
  }
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .market-layout {
    grid-template-columns: minmax(0, 1fr) 225px;
  }
}
@media (max-width: 760px) {
  .sidebar {
    transform: translateX(-100%);
    transition: transform 0.22s;
  }
  .sidebar.sidebar-open {
    transform: translateX(0);
  }
  .mobile-scrim {
    position: fixed;
    inset: 0;
    background: #15261e55;
    z-index: 4;
  }
  .main-area {
    margin-left: 0;
    padding: 0 18px;
  }
  .topbar {
    height: 62px;
    margin-bottom: 23px;
    gap: 12px;
  }
  .menu-toggle {
    display: block;
  }
  .breadcrumb {
    margin-right: auto;
    gap: 7px;
  }
  .topbar-actions {
    gap: 12px;
  }
  .market-status,
  .user-chip > span:not(.avatar) {
    display: none;
  }
  .user-chip {
    border: 0;
    padding: 0;
  }
  .hero {
    padding: 23px;
    grid-template-columns: 1fr;
  }
  .hero-chart {
    display: none;
  }
  .market-layout {
    grid-template-columns: 1fr;
  }
  .market-aside {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  .side-card {
    margin-bottom: 0;
  }
  .portfolio-grid {
    grid-template-columns: 1fr;
  }
  .footer {
    flex-wrap: wrap;
    gap: 8px;
  }
  .page-heading h1 {
    font-size: 24px;
  }
}
@media (max-width: 480px) {
  .main-area {
    padding: 0 13px;
  }
  .topbar {
    margin-bottom: 19px;
  }
  .breadcrumb > span,
  .breadcrumb > b {
    display: none;
  }
  .topbar-actions {
    gap: 8px;
  }
  .page-heading {
    align-items: flex-start;
    flex-direction: column;
  }
  .page-heading .button {
    width: 100%;
  }
  .stats-grid {
    gap: 9px;
  }
  .stat-card {
    padding: 14px;
  }
  .stat-value {
    font-size: 18px;
  }
  .stat-top {
    font-size: 9px;
  }
  .stat-foot {
    font-size: 9px;
  }
  .hero {
    padding: 21px;
  }
  .hero h1 {
    font-size: 22px;
  }
  .section-card {
    padding: 15px 12px;
  }
  .market-aside {
    grid-template-columns: 1fr;
  }
  .toolbar {
    flex-wrap: wrap;
  }
  .select-control {
    flex: 1;
  }
  .allocation-body {
    gap: 14px;
  }
  .donut {
    width: 120px;
    height: 120px;
  }
  .legend {
    gap: 8px;
  }
  .footer {
    font-size: 9px;
  }
}
@media (prefers-reduced-motion: reduce) {
  *,
  *:before,
  *:after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
/* Vue 3 transition lifecycle classes */
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
