import * as market from '../../support/keywords/public-market-business.keywords'

describe('Guest market business journeys', () => {
  it('finds an asset using price sort, category and search and opens its research', () => {
    market.action_filterMarket()
    market.check_filteredMarket()
    market.action_openEthereum()
    market.check_ethereumResearch()
  })

  it('compares fundamentals for two selected assets', () => {
    market.action_compareBitcoinAndEthereum()
    market.check_comparison()
  })

  it('saves a holding and cost basis and keeps its gain after reload', () => {
    market.action_saveBitcoinHolding()
    market.check_holdingProfit()
    market.action_revisitHoldings()
    market.check_holdingProfit()
  })

  it('converts a coin to USD and to another coin', () => {
    market.action_convertBitcoin('USD')
    market.check_conversion('400 USD')
    market.action_convertBitcoin('ETH')
    market.check_conversion('8 ETH')
  })

  it('reads both mover lists and the market brief', () => {
    market.action_openMovers()
    market.check_movers()
    market.action_openBrief()
    market.check_brief()
  })

  it('filters news by publisher and headline', () => {
    market.action_filterNews()
    market.check_news()
  })

  it('looks up a glossary term and expands the holdings FAQ', () => {
    market.action_exploreGuide()
    market.check_guide()
  })

  it('switches the history period without opting into an external chart', () => {
    market.action_chooseChartPeriod('1M')
    market.check_chartPeriod('1M')
  })
})
