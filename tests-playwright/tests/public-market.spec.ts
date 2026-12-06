import { test } from '../src/fixtures/fixtures'
import * as market from '../src/keywords/public-market.keywords'

test.use({ storageState: { cookies: [], origins: [] } })
for (const width of [360, 390, 1280]) {
  test('Guest market navigation at ' + width, async ({ marketPage, marketEnvironment }) => {
    await market.action_setGuestViewport(marketPage, width)
    await market.action_serveGuestQuotes(marketEnvironment)
    await market.action_openMarket(marketPage)
    await market.check_guestOverview(marketPage)
    await market.action_favoriteBitcoin(marketPage)
    await market.action_reloadWatchlist(marketPage)
    await market.check_savedBitcoin(marketPage)
    await market.action_saveTwoBitcoin(marketPage)
    await market.check_twoBitcoinHolding(marketPage)
    await market.action_openComparison(marketPage)
    await market.check_guestComparison(marketPage)
  })
}

test('Provider timestamp marks stale snapshots', async ({ marketEnvironment, marketPage }) => {
  await market.action_serveStaleQuote(marketEnvironment)
  await market.action_openMarket(marketPage)
  await market.check_staleProviderQuote(marketPage)
})

test('Market brief, asset deep link, guide and promotion', async ({
  marketEnvironment,
  marketPage,
}) => {
  await market.action_serveGuestQuotes(marketEnvironment)
  await market.action_openMarket(marketPage)
  await market.check_plannerPromotion(marketPage)
  await market.action_openBitcoin(marketPage)
  await market.check_bitcoinAddress(marketPage)
  await market.action_reload(marketPage)
  await market.check_bitcoinHeading(marketPage)
  await market.action_saveAssetAndOpenBrief(marketPage)
  await market.check_largestMoves(marketPage)
  await market.action_openFieldGuide(marketPage)
  await market.check_trackingGuide(marketPage)
})

test('Ranks movers and converts using the displayed snapshot', async ({
  marketEnvironment,
  marketPage,
}) => {
  await market.action_serveConversionPair(marketEnvironment)
  await market.action_openMovers(marketPage)
  await market.check_ethereumLoser(marketPage)
  await market.action_convertTwoBitcoinToEther(marketPage)
  await market.check_etherConversion(marketPage)
})

test('News is reachable from the mobile header and links to dated publisher articles', async ({
  marketPage,
}) => {
  await market.action_setPhoneViewport(marketPage)
  await market.action_openMarket(marketPage)
  await market.check_navigationTouchTargets(marketPage)
  await market.action_openNewsFromHeader(marketPage)
  await market.check_publisherLinks(marketPage)
})

test('Information topics open at the footer, switch in place and return keyboard focus', async ({
  marketPage,
}) => {
  await market.action_openMarket(marketPage)
  await market.action_openPrivacy(marketPage)
  await market.check_privacyTopic(marketPage)
  await market.action_openDisclaimer(marketPage)
  await market.check_disclaimerTopic(marketPage)
  await market.action_openContact(marketPage)
  await market.check_contactLink(marketPage)
  await market.action_closeDialog(marketPage)
  await market.check_restoredFooterFocus(marketPage)
  await market.action_openFooterGuide(marketPage)
  await market.check_guideInViewport(marketPage)
})

for (const [path, heading] of [
  ['privacy', 'Saved on your device'],
  ['disclaimer', 'Prices and timestamps'],
  ['contact', 'Report a price discrepancy'],
]) {
  test('Information deep link: ' + path, async ({ marketPage }) => {
    await market.action_openInformation(marketPage, path)
    await market.check_informationHeading(marketPage, heading)
    await market.action_reload(marketPage)
    await market.check_informationHeading(marketPage, heading)
  })
}

test('Invalid asset, empty search and removal of the last watchlist entry', async ({
  marketEnvironment,
  marketPage,
}) => {
  await market.action_serveGuestQuotes(marketEnvironment)
  await market.action_openUnknownAsset(marketPage)
  await market.check_assetUnavailable(marketPage)
  await market.action_searchMissingAsset(marketPage)
  await market.check_emptySearch(marketPage)
  await market.action_saveAndOpenEthereum(marketPage)
  await market.action_removeEthereumAndViewWatchlist(marketPage)
  await market.check_emptyBoard(marketPage)
})

test('Saved holding is revalued after reload and zero replaces the previous quantity', async ({
  marketEnvironment,
  marketPage,
}) => {
  await market.action_serveHoldingQuote(marketEnvironment)
  await market.action_openMarket(marketPage)
  await market.check_apiSource(marketPage)
  await market.action_saveFractionalHolding(marketPage)
  await market.action_repriceHolding(marketEnvironment)
  await market.action_reloadHoldings(marketPage)
  await market.check_revaluedHolding(marketPage)
  await market.action_clearHolding(marketPage)
  await market.check_zeroHolding(marketPage)
})

test('Converter rejects negative input and calculates USD and same-asset conversions', async ({
  marketEnvironment,
  marketPage,
}) => {
  await market.action_serveConverterQuote(marketEnvironment)
  await market.action_openConverter(marketPage)
  await market.action_enterNegativeAmount(marketPage)
  await market.check_invalidAmount(marketPage)
  await market.action_enterHalfUnit(marketPage)
  await market.check_halfUnitInDollars(marketPage)
  await market.action_convertToBitcoin(marketPage)
  await market.check_halfBitcoin(marketPage)
})

test('Flat and missing changes are excluded from both mover lists', async ({
  marketEnvironment,
  marketPage,
}) => {
  await market.action_serveFlatMarket(marketEnvironment)
  await market.action_openMovers(marketPage)
  await market.check_emptyMoverLists(marketPage)
  await market.action_openMarketBrief(marketPage)
  await market.check_flatMarketBrief(marketPage)
})

test('Live quotes retain their timestamp through an outage and recover on the next refresh', async ({
  marketEnvironment,
  marketPage,
}) => {
  await market.action_startLiveFeed(marketEnvironment)
  await market.action_openMarket(marketPage)
  const originalTime = await market.check_captureLiveTimestamp(marketPage)
  await market.action_interruptFeed(marketEnvironment)
  await market.check_delayedQuote(marketPage, originalTime)
  await market.action_recoverFeed(marketEnvironment)
  await market.check_recoveredQuote(marketPage, originalTime)
})

test('Position editor stays compact and restores the quantity for each selected asset', async ({
  marketPage,
  marketEnvironment,
}) => {
  await market.action_setDesktopViewport(marketPage)
  await market.action_serveGuestQuotes(marketEnvironment)
  await market.action_openHoldings(marketPage)
  await market.check_compactPositionEditor(marketPage)
  await market.action_saveUnitsAndSwitchToEthereum(marketPage)
  await market.check_emptyUnits(marketPage)
  await market.action_selectBitcoin(marketPage)
  await market.check_restoredUnits(marketPage)
  await market.action_compareEthereum(marketPage)
  await market.check_ethereumComparison(marketPage)
})

test('Guest can return to public markets from login and from an unknown address', async ({
  marketPage,
}) => {
  await market.check_returnFromGuestRoutes(marketPage)
})

test('First visit during an outage, automatic retry, and offline reload', async ({
  marketEnvironment,
  marketPage,
}) => {
  await market.action_startOffline(marketEnvironment)
  await market.action_openMarket(marketPage)
  await market.check_offlineMarket(marketPage)
  await market.action_restoreOnRetry(marketEnvironment)
  const stamp = await market.check_captureLiveTimestamp(marketPage)
  await market.action_goOffline(marketEnvironment)
  await market.action_reload(marketPage)
  await market.check_retainedCachedPrice(marketPage, stamp)
})

test('Guest filters news by publisher and searches its headlines', async ({ marketPage }) => {
  await market.action_filterPublisherHeadlines(marketPage)
  await market.check_publisherHeadlines(marketPage)
})

test('Guest finds a glossary entry and expands the holdings FAQ', async ({ marketPage }) => {
  await market.action_exploreGuide(marketPage)
  await market.check_guideResult(marketPage)
})

test('Guest combines category, sort and asset search', async ({
  marketPage,
  marketEnvironment,
}) => {
  await market.action_serveBusinessMarket(marketEnvironment)
  await market.action_openMarket(marketPage)
  await market.action_selectMarketSearch(marketPage)
  await market.check_selectedEthereum(marketPage)
})

test('Older HTTP 200 cannot replace newer quotes, visit baseline or observations', async ({
  marketEnvironment,
  marketPage,
}) => {
  await market.action_seedQuoteRegression(marketEnvironment)
  await market.action_openMarket(marketPage)
  await market.check_retainedQuoteRegression(marketPage, marketEnvironment)
  await market.action_updateQuoteRegression(marketEnvironment)
  await market.action_retryQuotes(marketPage)
  await market.check_refreshedQuoteRegression(marketPage)
})

test('Published first visit is comparable and a category-filtered watchlist can recover', async ({
  marketEnvironment,
  marketPage,
}) => {
  await market.action_startOffline(marketEnvironment)
  await market.action_openMarket(marketPage)
  await market.check_offlineMarket(marketPage)
  await market.action_filterSavedBitcoin(marketPage)
  await market.check_filteredWatchlist(marketPage)
  await market.action_clearMarketFilters(marketPage)
  await market.check_savedBitcoin(marketPage)
  await market.action_replacePublishedQuote(marketEnvironment)
  await market.action_reload(marketPage)
  await market.check_previousPublishedPrice(marketPage)
})
