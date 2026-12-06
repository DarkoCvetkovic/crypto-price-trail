import { test } from '../src/fixtures/fixtures'
import * as market from '../src/keywords/market-experience.keywords'

test.use({ storageState: { cookies: [], origins: [] } })

test.beforeEach(async ({ marketEnvironment }) => {
  await marketEnvironment.serveResearchQuotes()
})

test('Hero marker follows the ridge above the stationary CPT monogram', async ({
  experiencePage,
}) => {
  await market.action_openMarket(experiencePage)
  await market.check_heroAnimation(experiencePage)
  await market.action_toggleMotion(experiencePage)
  await market.check_pausedMarker(experiencePage)
  await market.action_enableReducedMotion(experiencePage)
  await market.check_pausedMarker(experiencePage)
})

for (const path of ['/asset/BTC', '/news', '/guide', '/']) {
  test('Expanded public content is accessible at ' + path, async ({ experiencePage }) => {
    await market.action_openMobileRoute(experiencePage, path)
    await market.check_publicRouteContent(experiencePage, path)
    await market.check_accessibility(experiencePage)
  })
}

test('Market metrics, categories, watchlist briefing and motion preference', async ({
  experiencePage,
}) => {
  await market.action_openMarket(experiencePage)
  await market.action_sortByCapitalization(experiencePage)
  await market.check_ethereumFirst(experiencePage)
  await market.action_filterPayments(experiencePage)
  await market.check_onePaymentAsset(experiencePage)
  await market.action_starBitcoin(experiencePage)
  await market.check_bitcoinBriefing(experiencePage)
  await market.action_pauseAndReload(experiencePage)
  await market.check_persistedMotionPreference(experiencePage)
})

test('Holding costs include fees, persist and exclude unpriced positions', async ({
  marketEnvironment,
  experiencePage,
}) => {
  await market.action_seedHoldings(marketEnvironment)
  await market.action_openHoldings(experiencePage)
  await market.action_saveHoldingCosts(experiencePage)
  await market.check_pricedPortfolio(experiencePage)
  await market.action_reloadHoldings(experiencePage)
  await market.check_persistedPortfolioProfit(experiencePage)
})

test('Previous visit compares timestamps and malformed browser state recovers', async ({
  marketEnvironment,
  experiencePage,
}) => {
  await market.action_seedMalformedState(marketEnvironment)
  await market.action_openMarket(experiencePage)
  await market.check_comparableVisitChanges(experiencePage)
  await market.action_limitChangesToWatchlist(experiencePage)
  await market.check_noNewWatchlistQuotes(experiencePage)
  await market.check_noPageErrors(marketEnvironment)
})

test('Chart opt-in, comparison configuration, range selection and provider failure', async ({
  marketEnvironment,
  experiencePage,
}) => {
  await market.action_simulateChartFailure(marketEnvironment)
  await market.action_openMarketComparison(experiencePage)
  await market.check_noChartRequests(marketEnvironment)
  await market.action_loadChart(experiencePage)
  await market.check_defaultChartConfiguration(experiencePage)
  await market.action_selectDailyChart(experiencePage)
  await market.check_dailyChartRange(experiencePage)
  await market.action_selectMonthlyChart(experiencePage)
  await market.check_monthlyChartRange(experiencePage)
  await market.action_retryChart(experiencePage)
  await market.check_chartRequestsRetried(marketEnvironment)
})

test('Asset research, glossary, FAQ and publisher filters', async ({ experiencePage }) => {
  await market.action_openBitcoinResearch(experiencePage)
  await market.check_officialBitcoinLink(experiencePage)
  await market.action_searchLiquidity(experiencePage)
  await market.check_liquidityHeading(experiencePage)
  await market.action_openFirstQuestion(experiencePage)
  await market.check_providerExplanation(experiencePage)
  await market.action_filterBitcoinCoreNews(experiencePage)
  await market.check_bitcoinCoreNews(experiencePage)
  await market.action_searchMissingHeadline(experiencePage)
  await market.check_noMatchingHeadlines(experiencePage)
})

test('New sections fit a narrow screen and respect reduced motion', async ({ experiencePage }) => {
  await market.action_openReducedMotionMarket(experiencePage)
  await market.check_reducedMotionLayout(experiencePage)
  await market.action_openComparison(experiencePage)
  await market.check_noHorizontalOverflow(experiencePage)
})
