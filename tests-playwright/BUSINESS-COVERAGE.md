# Crypto Price Trail business paths

Business regression tests go through the browser UI and reuse the suite's page objects and action/check keywords. The existing negative and accessibility cases stay in place; this expansion only adds success cases.

| User journey                                                     | Playwright                       | Cypress                      | Selenium                     |
| ---------------------------------------------------------------- | -------------------------------- | ---------------------------- | ---------------------------- |
| Guest market: browse, filter/search/sort, open research          | Public market, market experience | Public business              | Public market                |
| Guest watchlist and persistence                                  | Public market                    | Public market                | Public market                |
| Guest asset fundamentals and side-by-side comparison             | Public market, market experience | Public business              | Public market                |
| Guest position, cost basis and reload                            | Public market, market experience | Public business              | Public market                |
| Converter, gainers/losers, market brief                          | Public market                    | Public business              | Public market                |
| News publisher/headline search, glossary, FAQ                    | Public market                    | Public business              | Public market                |
| History period and chart opt-in boundary                         | Market experience                | Public business              | Public market                |
| Demo sign-in, dashboard, market search/filter/sort and watchlist | Auth, dashboard, markets         | Auth, dashboard, markets     | Auth, dashboard, markets     |
| Demo trade, comparison, admin coin maintenance                   | Trade, compare, coin form        | Trade, compare, coin form    | Trade, compare, coin form    |
| Demo file export/logo upload, API explorer, delayed/embedded UI  | Files, API explorer, dynamic     | Files, API explorer, dynamic | Files, API explorer, dynamic |

Price checks use deterministic market fixtures. Historical chart checks do not depend on live third-party service availability; no production market data or account is needed for these cases. The simulated trades use the test backend, not a real exchange. Installed-device application paths are not part of this web suite.

## Three-run burn

Run **Browser regression** on the candidate branch with `burn=true`. The matrix launches every suite in three independent jobs, each with a fresh app and backend, and disables runner retries. Playwright uses Chromium, Firefox and WebKit, Cypress uses its default Electron browser, and Selenium uses Chrome. A retry or passing subset is not a substitute for three successful complete runs.
