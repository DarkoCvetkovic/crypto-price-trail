const selectors = {
  search: '[data-testid="asset-search"]',
  watchlist: '[data-testid="tab-Watchlist"]',
  star: (symbol: string) => `[data-testid="star-${symbol}"]`,
  asset: (symbol: string) => `[data-testid="select-${symbol}"]`,
}

export const publicMarketPage = {
  open: () => cy.visit('/'),
  reload: () => cy.reload(),
  find: (symbol: string) => cy.uiType(selectors.search, symbol),
  favorite: (symbol: string) => cy.uiClick(selectors.star(symbol)),
  openWatchlist: () => cy.uiClick(selectors.watchlist),
  verifyAssetVisible: (symbol: string) => cy.get(selectors.asset(symbol)).should('be.visible'),
}
