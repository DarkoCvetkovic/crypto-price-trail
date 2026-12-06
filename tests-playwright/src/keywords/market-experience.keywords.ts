import type { MarketEnvironment } from '../../fixtures/market-environment'
import { test } from '../fixtures/fixtures'
import type { MarketExperiencePage } from '../pages/public-market/market-experience-page'

export function action_openMarket(experiencePage: MarketExperiencePage) {
  return test.step('Open market', () => experiencePage.openMarket())
}

export function check_heroAnimation(experiencePage: MarketExperiencePage) {
  return test.step('Verify hero animation', () => experiencePage.heroAnimation())
}

export function action_toggleMotion(experiencePage: MarketExperiencePage) {
  return test.step('Toggle motion', () => experiencePage.toggleMotion())
}

export function check_pausedMarker(experiencePage: MarketExperiencePage) {
  return test.step('Verify paused marker', () => experiencePage.pausedMarker())
}

export function action_enableReducedMotion(experiencePage: MarketExperiencePage) {
  return test.step('Enable reduced motion', () => experiencePage.enableReducedMotion())
}

export function action_openMobileRoute(experiencePage: MarketExperiencePage, path: string) {
  return test.step('Open mobile route', () => experiencePage.openMobileRoute(path))
}

export function check_publicRouteContent(experiencePage: MarketExperiencePage, path: string) {
  return test.step('Verify public route content', () => experiencePage.publicRouteContent(path))
}

export function check_accessibility(experiencePage: MarketExperiencePage) {
  return test.step('Verify accessibility', () => experiencePage.accessibility())
}

export function action_sortByCapitalization(experiencePage: MarketExperiencePage) {
  return test.step('Sort by capitalization', () => experiencePage.sortByCapitalization())
}

export function check_ethereumFirst(experiencePage: MarketExperiencePage) {
  return test.step('Verify ethereum first', () => experiencePage.ethereumFirst())
}

export function action_filterPayments(experiencePage: MarketExperiencePage) {
  return test.step('Filter payments', () => experiencePage.filterPayments())
}

export function check_onePaymentAsset(experiencePage: MarketExperiencePage) {
  return test.step('Verify one payment asset', () => experiencePage.onePaymentAsset())
}

export function action_starBitcoin(experiencePage: MarketExperiencePage) {
  return test.step('Star bitcoin', () => experiencePage.starBitcoin())
}

export function check_bitcoinBriefing(experiencePage: MarketExperiencePage) {
  return test.step('Verify bitcoin briefing', () => experiencePage.bitcoinBriefing())
}

export function action_pauseAndReload(experiencePage: MarketExperiencePage) {
  return test.step('Pause and reload', () => experiencePage.pauseAndReload())
}

export function check_persistedMotionPreference(experiencePage: MarketExperiencePage) {
  return test.step('Verify persisted motion preference', () =>
    experiencePage.persistedMotionPreference())
}

export function action_seedHoldings(marketEnvironment: MarketEnvironment) {
  return test.step('Seed holdings', () => marketEnvironment.seedHoldings())
}

export function action_openHoldings(experiencePage: MarketExperiencePage) {
  return test.step('Open holdings', () => experiencePage.openHoldings())
}

export function action_saveHoldingCosts(experiencePage: MarketExperiencePage) {
  return test.step('Save holding costs', () => experiencePage.saveHoldingCosts())
}

export function check_pricedPortfolio(experiencePage: MarketExperiencePage) {
  return test.step('Verify priced portfolio', () => experiencePage.pricedPortfolio())
}

export function action_reloadHoldings(experiencePage: MarketExperiencePage) {
  return test.step('Reload holdings', () => experiencePage.reloadHoldings())
}

export function check_persistedPortfolioProfit(experiencePage: MarketExperiencePage) {
  return test.step('Verify persisted portfolio profit', () =>
    experiencePage.persistedPortfolioProfit())
}

export function action_seedMalformedState(marketEnvironment: MarketEnvironment) {
  return test.step('Seed malformed state', () => marketEnvironment.seedMalformedState())
}

export function check_comparableVisitChanges(experiencePage: MarketExperiencePage) {
  return test.step('Verify comparable visit changes', () => experiencePage.comparableVisitChanges())
}

export function action_limitChangesToWatchlist(experiencePage: MarketExperiencePage) {
  return test.step('Limit changes to watchlist', () => experiencePage.limitChangesToWatchlist())
}

export function check_noNewWatchlistQuotes(experiencePage: MarketExperiencePage) {
  return test.step('Verify no new watchlist quotes', () => experiencePage.noNewWatchlistQuotes())
}

export function check_noPageErrors(marketEnvironment: MarketEnvironment) {
  return test.step('Verify no page errors', () => marketEnvironment.noPageErrors())
}

export function action_simulateChartFailure(marketEnvironment: MarketEnvironment) {
  return test.step('Simulate chart failure', () => marketEnvironment.simulateChartFailure())
}

export function action_openMarketComparison(experiencePage: MarketExperiencePage) {
  return test.step('Open market comparison', () => experiencePage.openMarketComparison())
}

export function check_noChartRequests(marketEnvironment: MarketEnvironment) {
  return test.step('Verify no chart requests', () => marketEnvironment.noChartRequests())
}

export function action_loadChart(experiencePage: MarketExperiencePage) {
  return test.step('Load chart', () => experiencePage.loadChart())
}

export function check_defaultChartConfiguration(experiencePage: MarketExperiencePage) {
  return test.step('Verify default chart configuration', () =>
    experiencePage.defaultChartConfiguration())
}

export function action_selectDailyChart(experiencePage: MarketExperiencePage) {
  return test.step('Select daily chart', () => experiencePage.selectDailyChart())
}

export function check_dailyChartRange(experiencePage: MarketExperiencePage) {
  return test.step('Verify daily chart range', () => experiencePage.dailyChartRange())
}

export function action_selectMonthlyChart(experiencePage: MarketExperiencePage) {
  return test.step('Select monthly chart', () => experiencePage.selectMonthlyChart())
}

export function check_monthlyChartRange(experiencePage: MarketExperiencePage) {
  return test.step('Verify monthly chart range', () => experiencePage.monthlyChartRange())
}

export function action_retryChart(experiencePage: MarketExperiencePage) {
  return test.step('Retry chart', () => experiencePage.retryChart())
}

export function check_chartRequestsRetried(marketEnvironment: MarketEnvironment) {
  return test.step('Verify chart requests retried', () => marketEnvironment.chartRequestsRetried())
}

export function action_openBitcoinResearch(experiencePage: MarketExperiencePage) {
  return test.step('Open bitcoin research', () => experiencePage.openBitcoinResearch())
}

export function check_officialBitcoinLink(experiencePage: MarketExperiencePage) {
  return test.step('Verify official bitcoin link', () => experiencePage.officialBitcoinLink())
}

export function action_searchLiquidity(experiencePage: MarketExperiencePage) {
  return test.step('Search liquidity', () => experiencePage.searchLiquidity())
}

export function check_liquidityHeading(experiencePage: MarketExperiencePage) {
  return test.step('Verify liquidity heading', () => experiencePage.liquidityHeading())
}

export function action_openFirstQuestion(experiencePage: MarketExperiencePage) {
  return test.step('Open first question', () => experiencePage.openFirstQuestion())
}

export function check_providerExplanation(experiencePage: MarketExperiencePage) {
  return test.step('Verify provider explanation', () => experiencePage.providerExplanation())
}

export function action_filterBitcoinCoreNews(experiencePage: MarketExperiencePage) {
  return test.step('Filter bitcoin core news', () => experiencePage.filterBitcoinCoreNews())
}

export function check_bitcoinCoreNews(experiencePage: MarketExperiencePage) {
  return test.step('Verify bitcoin core news', () => experiencePage.bitcoinCoreNews())
}

export function action_searchMissingHeadline(experiencePage: MarketExperiencePage) {
  return test.step('Search missing headline', () => experiencePage.searchMissingHeadline())
}

export function check_noMatchingHeadlines(experiencePage: MarketExperiencePage) {
  return test.step('Verify no matching headlines', () => experiencePage.noMatchingHeadlines())
}

export function action_openReducedMotionMarket(experiencePage: MarketExperiencePage) {
  return test.step('Open reduced motion market', () => experiencePage.openReducedMotionMarket())
}

export function check_reducedMotionLayout(experiencePage: MarketExperiencePage) {
  return test.step('Verify reduced motion layout', () => experiencePage.reducedMotionLayout())
}

export function action_openComparison(experiencePage: MarketExperiencePage) {
  return test.step('Open comparison', () => experiencePage.openComparison())
}

export function check_noHorizontalOverflow(experiencePage: MarketExperiencePage) {
  return test.step('Verify no horizontal overflow', () => experiencePage.noHorizontalOverflow())
}
