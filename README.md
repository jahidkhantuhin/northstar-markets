<div align="center">

# Northstar Markets

### A thoughtful paper-trading experience, built for the next move.

**A polished, responsive market dashboard and full stack engineering portfolio project by Jahid Khan.**

[Explore the demo](#quick-start) · [What you can do](#product-tour) · [Architecture](#architecture) · [Run it](#quick-start)

![Vue 3](https://img.shields.io/badge/Vue.js-3-42b883?logo=vuedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Build-Vite-646cff?logo=vite&logoColor=white)
![Pinia](https://img.shields.io/badge/State-Pinia-ffe56c?logo=pinia&logoColor=333)
![License](https://img.shields.io/badge/License-MIT-167a55)
![Demo](https://img.shields.io/badge/Mode-Paper%20trading-6b8f71)

</div>

---

Northstar turns a small stock-trading exercise into a complete, presentation-ready product experience. Open it and you land in a populated dashboard. Search the market, place a simulated order, inspect the resulting position, and follow the transaction through your activity history. No account, API key, or live service is needed to give a convincing product walkthrough.

> **A portfolio project by Jahid Khan** · Sample quotes are illustrative and delayed by design. No real orders are placed, and Northstar is not investment advice.

## Product tour

![Northstar Markets product tour showing the account overview, markets, portfolio, trade activity, and order previews](docs/media/northstar-overview.gif)

[Browse the full-page screenshots](docs/media/screenshots), including the buy and sell order previews.

| Workspace     | What it does                                                                                 |
| ------------- | -------------------------------------------------------------------------------------------- |
| **Overview**  | Account value, buying power, positions, returns, and a market watch in one glance.           |
| **Markets**   | Search by company or ticker, filter by sector, compare daily moves, and simulate buy orders. |
| **Portfolio** | Review holdings, weighted average cost, unrealized return, allocation, and sell positions.   |
| **Activity**  | Inspect every order with side, quantity, price, value, and timestamp; filter buys and sells. |
| **About**     | Product notes, implementation overview, demo guidance, and a one-click reset.                |

### Built for a useful live walkthrough

- Starts with a credible example account: diversified positions, realistic buying power, and a seeded trade history.
- Every trade updates cash, quantity, weighted average cost, market value, portfolio allocation, and activity.
- Input validation prevents fractional shares, overspending, and selling shares the account does not own.
- “Simulate market close” moves the sample market and makes the dashboard update in place.
- State saves to this browser, so a refresh preserves the demo. Reset it from **About** whenever you want to start fresh.
- Responsive navigation, cards, filters, tables, dialogs, and reduced-motion support adapt to small screens.

## Quick start

**Requirements:** Node.js 20.19 or newer and npm.

```bash
git clone https://github.com/jahidkhantuhin/northstar-markets.git
cd northstar-markets
npm install
npm run dev
```

Open the local URL printed by Vite. The demo works without configuring Firebase or connecting a market-data provider.

### Production build

```bash
npm run build
```

The static site is written to `dist/`. To host it with Firebase Hosting, select your own Firebase project with `firebase use --add`, then run `firebase deploy --only hosting`. The included hosting rewrite supports the app's client-side routes. The database rules intentionally deny all reads and writes; the demo stores state locally and does not need database access.

### Trade logic checks

```bash
npm test
```

The unit suite covers weighted cost basis, insufficient funds, whole-share validation, sale proceeds, and position removal.

## Architecture

```mermaid
flowchart LR
  UI[Vue views and components] --> ROUTER[Vue Router]
  ROUTER --> STORE[Pinia store]
  STORE --> DOMAIN[Trade and portfolio rules]
  STORE --> SEED[Curated sample market]
  STORE --> BROWSER[Browser localStorage]
  DOMAIN --> VIEWS[Dashboard · Markets · Portfolio · Activity]
```

```text
src/
├── data/                  Curated, clearly simulated market instruments
├── router/                Named routes and lazy-loaded pages
├── store/                 Pinia trading state, validation, calculations, persistence
├── views/                 Overview, markets, portfolio, activity, about
├── App.vue                Responsive application shell and navigation
└── main.js                Vue application entry point
tests/                     Unit coverage for core trade and portfolio rules
public/                    HTML shell and static assets
firebase.json              Optional Firebase Hosting configuration
database.rules.json        Secure deny-by-default database rules
```

The application uses Vue 3, Pinia, Vue Router, and Vite. Feature pages are lazy-loaded, trading rules live in one store, and local persistence is isolated behind store actions.

## Design and engineering choices

- **Demo-first, local by default:** sample state and local persistence make a fresh clone immediately useful. No credentials or personal data are bundled.
- **Explicit domain actions:** the Pinia store is the source of truth for balances, positions, orders, and market updates.
- **Lazy-loaded pages:** each workspace view is loaded through a named route.
- **Accessible interactions:** controls have labels, dialogs expose dialog semantics, status changes are announced, and motion respects user preferences.
- **Fail-closed Firebase database rules:** hosting configuration is reusable, while data access is denied until an owner deliberately designs and deploys authenticated rules.

## Deploy to Firebase Hosting

1. Create or select a Firebase project in your own account.
2. Install and authenticate the Firebase CLI if needed.
3. From this repository, run `firebase use --add` and select your project. This writes the project alias to your local `.firebaserc`.
4. Run `npm run build` and `firebase deploy --only hosting`.

Firebase Hosting serves the static build. The app itself does **not** connect to Firebase Authentication, Realtime Database, or a brokerage API. Add a real backend only with appropriate authentication, authorization, validation, and tests; never enable public database writes for convenience.

## Roadmap

- Add end-to-end coverage for persistence, route navigation, and responsive interactions.
- Add an opt-in market-data service behind a server-side adapter, with loading, stale-data, and failure states.
- Add authenticated, per-user cloud portfolios after defining a secure backend and database rules.

## License

MIT. See [LICENSE](LICENSE).
