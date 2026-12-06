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

const byTestId = (id: string) => '[data-testid="' + id + '"]'

export const publicMarketBusinessPage = {
  open: (path: string) => cy.visit(path),
  click: (id: string) => cy.uiClick(byTestId(id)),
  enter: (id: string, value: string) => cy.get(byTestId(id)).clear().type(value),
  select: (id: string, value: string) => cy.get(byTestId(id)).select(value),
  result: (id: string, value: string) => cy.get(byTestId(id)).should('contain.text', value),
  exactResult: (id: string, value: string) => cy.get(byTestId(id)).should('have.text', value),
  verifyBoard: (symbols: string[]) =>
    cy.get('.quotes tbody [data-testid^="select-"]').should(assets => {
      expect([...assets].map(asset => asset.dataset.testid)).to.deep.equal(
        symbols.map(symbol => 'select-' + symbol),
      )
    }),
  verifyComparison: (assets: string[], prices: string[]) => {
    cy.get('.comparison-table thead th').should(cells => {
      expect([...cells].slice(1).map(cell => cell.textContent?.trim())).to.deep.equal(assets)
    })
    cy.get('.comparison-table tbody tr')
      .first()
      .find('td')
      .should(cells => {
        expect([...cells].map(cell => cell.textContent?.trim())).to.deep.equal(prices)
      })
  },
  verifyAssetDetail: (symbol: string, name: string) => {
    cy.location('pathname').should('include', '/asset/' + symbol)
    cy.get('h1').should('contain.text', name)
    cy.get(byTestId('asset-research')).should('contain.text', 'Understanding ' + name)
  },
  convert: (from: string, amount: string, to: string) => {
    cy.get('.converter select').eq(0).select(from)
    cy.get('.converter input').clear().type(amount)
    cy.get('.converter select').eq(1).select(to)
  },
  verifyConversion: (value: string) => cy.get('.converter output').should('have.text', value),
  verifyMovers: () => {
    cy.contains('.rank-columns article', 'Gainers').should('contain.text', 'Bitcoin')
    cy.contains('.rank-columns article', 'Losers').should('contain.text', 'Ethereum')
  },
  searchForOnePublisherHeadline: () => {
    cy.get('.news-list li')
      .should(items => {
        expect(items.length).to.be.greaterThan(1)
        for (const item of items) {
          expect(item.querySelector('a')?.getAttribute('href')).to.match(
            /^https:\/\/bitcoinops\.org\//,
          )
        }
      })
      .first()
      .find('a')
      .invoke('text')
      .then(text => {
        const title = text.trim().replace(/\s*↗$/, '')
        cy.wrap(title).as('searchedHeadline')
        cy.get(byTestId('news-search')).clear().type(title, { parseSpecialCharSequences: false })
      })
  },
  verifyPublisherNews: () =>
    cy.get<string>('@searchedHeadline').then(title =>
      cy.get('.news-list li').should(items => {
        expect(items).to.have.length(1)
        for (const item of items) {
          expect(item.textContent).to.include('Bitcoin Optech')
          expect(item.querySelector('a')?.getAttribute('href')).to.match(
            /^https:\/\/bitcoinops\.org\//,
          )
          expect(item.querySelector('a')?.textContent?.trim().replace(/\s*↗$/, '')).to.equal(title)
        }
      }),
    ),
  verifyGuide: () => {
    cy.get('.glossary-grid h3').should('have.length', 1).and('have.text', 'Self-custody')
    cy.get(byTestId('faq-3')).parent().find('p').should('be.visible')
  },
  verifyChartPeriod: (period: string) => {
    cy.get(byTestId('chart-' + period)).should('have.attr', 'aria-pressed', 'true')
    cy.get(byTestId('load-chart')).should('be.visible')
    cy.get('.chart-host script, .chart-host iframe').should('not.exist')
  },
}
