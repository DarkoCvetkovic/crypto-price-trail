export function serveGuestQuote(symbol: string) {
  cy.intercept('GET', '**/api/public/market', {
    body: [{ name: 'Bitcoin', symbol, price: 100, change: 1, updated: new Date().toISOString() }],
  })
}

export function serveBusinessMarket() {
  const updated = new Date().toISOString()
  cy.intercept('GET', '**/api/public/market', {
    body: [
      { name: 'Ethereum', symbol: 'ETH', price: 50, change: -2, rank: 1, updated },
      { name: 'Solana', symbol: 'SOL', price: 100, change: 0, rank: 2, updated },
      { name: 'Bitcoin', symbol: 'BTC', price: 200, change: 3, rank: 3, updated },
    ],
  }).as('marketQuotes')
}
