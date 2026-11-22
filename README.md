# Northstar Markets

A browser-based paper-trading workspace for learners who want to explore sample stocks, place simulated orders, and track a portfolio without a brokerage account.

![Vue 3](https://img.shields.io/badge/Vue.js-3-42b883?logo=vuedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Build-Vite-646cff?logo=vite&logoColor=white)
![Pinia](https://img.shields.io/badge/State-Pinia-ffe56c?logo=pinia&logoColor=333)
![License](https://img.shields.io/badge/License-MIT-167a55)
![Demo](https://img.shields.io/badge/Mode-Paper%20trading-6b8f71)

## Product tour

![Northstar Markets product tour showing the account overview, markets, portfolio, trade activity, and order previews](docs/media/northstar-overview.gif)

Find a stock in Markets, preview an order, then see how the holding and trade history change. [Browse all seven full-page screenshots](docs/media/screenshots), including the buy and sell order previews.

## Key features

- Search sample stocks by company or ticker and filter the market by sector.
- Preview and place simulated whole-share buy and sell orders with buying-power and position checks.
- Track cash, holdings, unrealized returns, and allocation from one portfolio.
- Review the trade history and filter it by buys or sells.
- Simulate a market close to change local sample prices, or reset the account from About.

| View      | What you can do                                                                     |
| --------- | ----------------------------------------------------------------------------------- |
| Overview  | Review account value, buying power, positions, and the market watch.                |
| Markets   | Search or filter stocks, compare sample price changes, and buy shares.              |
| Portfolio | Inspect holdings, average cost, unrealized returns, and allocation, or sell shares. |
| Activity  | Review trade quantities, prices, values, and timestamps.                            |
| About     | Read about the demo and reset its data.                                             |

## Tech stack

| Area                  | Technologies                          |
| --------------------- | ------------------------------------- |
| Frontend              | Vue 3, Vue Router, JavaScript, CSS    |
| State and persistence | Pinia, browser local storage          |
| Build and testing     | Vite, Vitest, Prettier                |
| Optional deployment   | Firebase Hosting for the static build |

## Architecture

Vue Router selects and lazy-loads the active view. The views call the [Pinia store](src/store/index.js) directly for market data, account totals, and simulated orders.

```mermaid
flowchart LR
  Shell[Vue application shell] --> Router[Vue Router]
  Router --> Views[Lazy-loaded views]
  Views --> Store[Pinia market store]
  Seed[Synthetic market seed] --> Store
  Store --> Storage[Browser local storage]
```

The store initializes the demo from [sample instruments](src/data/stocks.js) and saves account changes to the browser. Its getters derive holdings and account values from the current market prices. The app runs without a backend, database connection, or API credentials.

## Engineering decisions

- **Centralize trading rules.** The store checks whole-share quantities, available cash, and holdings before updating an order. Buys recalculate weighted average cost. A partial sale leaves the remaining cost basis unchanged, and a full sale removes the position.
- **Persist the demo in the browser.** This makes a reload useful without an account or external service. Unreadable saved data falls back to the seed, and storage failures leave the in-memory demo usable. Changes stay in the same browser.
- **Keep the simulation explicit.** Quotes are synthetic, and **Simulate market close** changes them locally. Firebase configuration can host the static app without adding authentication or data access.
- **Provide accessible interaction basics.** Search and filter controls have labels, order previews use dialog roles, toast updates use a status region, and the stylesheet respects reduced-motion preferences.

## Getting started

Use **Node.js 22.12 or later in the 22.x series** and npm for the full development, build, and test workflow. From the repository root:

```bash
npm ci
npm run dev
```

Open the URL printed by Vite. No app-specific environment variables are needed.

### Static build and optional Firebase deployment

```bash
npm run build
npm run preview
```

Serve `dist/` with an app fallback for client-side routes. To deploy to Firebase Hosting, install and authenticate the Firebase CLI, select your own project with `firebase use --add`, then run `firebase deploy --only hosting` after building. The [hosting configuration](firebase.json) rewrites route requests to `index.html`. The checked-in [Realtime Database rules](database.rules.json) deny reads and writes. A hosting-only deploy does not deploy those rules.

## Guided walkthrough

1. Open **Markets**, search for **AAPL**, choose **Trade**, and preview or confirm a simulated buy.
2. Open **Portfolio** to see the quantity, average cost, and allocation. Try selling part of a holding to see the quantity change.
3. Open **Activity** to find the simulated orders. Refresh to check browser persistence, or open **About** to reset the demo.

## Quality baseline

```bash
npm test
npm run build
```

The four [Vitest cases](tests/market-store.spec.js) passed locally. They cover buy-side weighted average cost, insufficient buying power, rejection of fractional buys, and sale proceeds with position removal. The production build also passed locally. `npm run format` applies Prettier to the configured files.

Run `npm run check` to check formatting, run Vitest, and build the app. The [Quality checks workflow](.github/workflows/quality.yml) runs the same command on pushes and pull requests.

### Pre-push hook

After installing dependencies, enable the hook once per clone:

```bash
git config --local core.hooksPath .githooks
```

Git blocks the push if any quality check fails.

## Known limitations and roadmap

- The app uses synthetic quotes and illustrative charts. It does not receive live or delayed quotes or place real orders. It is not investment advice.
- Portfolios are local to one browser. The app has no accounts, server-side persistence, or brokerage integration.
- The unit suite covers the store. Browser persistence, route navigation, and keyboard dialog behavior are candidates for end-to-end coverage.

Future work includes an opt-in market-data adapter and authenticated cloud portfolios after defining server-side validation, authorization, and secure data access.

## License

[MIT License](LICENSE).

## Author

**Jahid Khan Tuhin** · Full-stack JavaScript engineer

[LinkedIn](https://www.linkedin.com/in/jahidkhantuhin/)
