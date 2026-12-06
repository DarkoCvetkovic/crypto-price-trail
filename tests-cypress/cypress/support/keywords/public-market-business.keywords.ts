import { publicMarketBusinessPage as page } from '../pages/public-market'
import { serveBusinessMarket } from '../utils/resources/market-quotes'

function openMarketWithQuotes(path = '/') {
  serveBusinessMarket()
  page.open(path)
  cy.wait('@marketQuotes')
}

export function action_filterMarket() {
  openMarketWithQuotes()
  page.verifyBoard(['ETH', 'SOL', 'BTC'])
  page.select('market-sort', 'price')
  page.verifyBoard(['BTC', 'SOL', 'ETH'])
  page.select('market-category', 'Smart contracts')
  page.verifyBoard(['SOL', 'ETH'])
  page.enter('asset-search', 'eth')
}
export const check_filteredMarket = () => page.verifyBoard(['ETH'])
export const action_openEthereum = () => page.click('select-ETH')
export const check_ethereumResearch = () => page.verifyAssetDetail('ETH', 'Ethereum')

export function action_compareBitcoinAndEthereum() {
  openMarketWithQuotes()
  page.click('tab-Compare')
  page.select('primary', 'BTC')
  page.select('peer', 'ETH')
}
export function check_comparison() {
  page.verifyComparison(['Bitcoin', 'Ethereum'], ['$200.00', '$50.00'])
}

export function action_saveBitcoinHolding() {
  openMarketWithQuotes()
  page.click('tab-Holdings')
  page.select('primary', 'BTC')
  page.enter('units', '2')
  page.click('save-units')
  page.enter('cost-price', '100')
  page.enter('cost-fees', '4')
  page.click('save-cost')
}
export const check_holdingProfit = () => page.exactResult('portfolio-profit', '$196.00')
export function action_revisitHoldings() {
  page.open('/')
  page.click('tab-Holdings')
}

export function action_convertBitcoin(to: string) {
  openMarketWithQuotes('/converter')
  page.convert('BTC', '2', to)
}
export const check_conversion = (value: string) => page.verifyConversion(value)
export const action_openMovers = () => openMarketWithQuotes('/movers')
export const check_movers = () => page.verifyMovers()
export const action_openBrief = () => page.click('header-briefing')
export const check_brief = () => page.result('daily-brief', 'Bitcoin')

export function action_filterNews() {
  page.open('/news')
  page.select('news-source', 'Bitcoin Optech')
  page.searchForOnePublisherHeadline()
}
export const check_news = () => page.verifyPublisherNews()

export function action_exploreGuide() {
  page.open('/guide')
  page.enter('glossary-search', 'self-custody')
  page.click('faq-3')
}
export const check_guide = () => page.verifyGuide()

export function action_chooseChartPeriod(period: string) {
  cy.intercept('GET', 'https://s3.tradingview.com/**', { body: '' }).as('chartProvider')
  openMarketWithQuotes('/asset/BTC')
  page.click('chart-' + period)
}
export function check_chartPeriod(period: string) {
  page.verifyChartPeriod(period)
  cy.get('@chartProvider.all').should('have.length', 0)
}
