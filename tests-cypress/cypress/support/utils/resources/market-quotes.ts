export function serveGuestQuote(symbol: string) {
  cy.intercept('GET', '**/api/public/market', {
    body: [{ name: 'Bitcoin', symbol, price: 100, change: 1, updated: new Date().toISOString() }],
  })
}
