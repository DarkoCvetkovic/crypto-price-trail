import type { MarketEnvironment } from '../../fixtures/market-environment'
import { test } from '../fixtures/fixtures'
import type { PublicMarketPage } from '../pages/public-market/public-market-page'

export function action_setGuestViewport(marketPage: PublicMarketPage, width: number) {
  return test.step('Set guest viewport', () => marketPage.setGuestViewport(width))
}

export function action_serveGuestQuotes(marketEnvironment: MarketEnvironment) {
  return test.step('Serve guest quotes', () => marketEnvironment.serveGuestQuotes())
}

export function action_openMarket(marketPage: PublicMarketPage) {
  return test.step('Open market', () => marketPage.openMarket())
}

export function check_guestOverview(marketPage: PublicMarketPage) {
  return test.step('Verify guest overview', () => marketPage.guestOverview())
}

export function action_favoriteBitcoin(marketPage: PublicMarketPage) {
  return test.step('Favorite bitcoin', () => marketPage.favoriteBitcoin())
}

export function action_reloadWatchlist(marketPage: PublicMarketPage) {
  return test.step('Reload watchlist', () => marketPage.reloadWatchlist())
}

export function check_savedBitcoin(marketPage: PublicMarketPage) {
  return test.step('Verify saved bitcoin', () => marketPage.savedBitcoin())
}

export function action_saveTwoBitcoin(marketPage: PublicMarketPage) {
  return test.step('Save two bitcoin', () => marketPage.saveTwoBitcoin())
}

export function check_twoBitcoinHolding(marketPage: PublicMarketPage) {
  return test.step('Verify two bitcoin holding', () => marketPage.twoBitcoinHolding())
}

export function action_openComparison(marketPage: PublicMarketPage) {
  return test.step('Open comparison', () => marketPage.openComparison())
}

export function check_guestComparison(marketPage: PublicMarketPage) {
  return test.step('Verify guest comparison', () => marketPage.guestComparison())
}

export function action_serveStaleQuote(marketEnvironment: MarketEnvironment) {
  return test.step('Serve stale quote', () => marketEnvironment.serveStaleQuote())
}

export function check_staleProviderQuote(marketPage: PublicMarketPage) {
  return test.step('Verify stale provider quote', () => marketPage.staleProviderQuote())
}

export function check_plannerPromotion(marketPage: PublicMarketPage) {
  return test.step('Verify planner promotion', () => marketPage.plannerPromotion())
}

export function action_openBitcoin(marketPage: PublicMarketPage) {
  return test.step('Open bitcoin', () => marketPage.openBitcoin())
}

export function check_bitcoinAddress(marketPage: PublicMarketPage) {
  return test.step('Verify bitcoin address', () => marketPage.bitcoinAddress())
}

export function action_reload(marketPage: PublicMarketPage) {
  return test.step('Reload', () => marketPage.reload())
}

export function check_bitcoinHeading(marketPage: PublicMarketPage) {
  return test.step('Verify bitcoin heading', () => marketPage.bitcoinHeading())
}

export function action_saveAssetAndOpenBrief(marketPage: PublicMarketPage) {
  return test.step('Save asset and open brief', () => marketPage.saveAssetAndOpenBrief())
}

export function check_largestMoves(marketPage: PublicMarketPage) {
  return test.step('Verify largest moves', () => marketPage.largestMoves())
}

export function action_openFieldGuide(marketPage: PublicMarketPage) {
  return test.step('Open field guide', () => marketPage.openFieldGuide())
}

export function check_trackingGuide(marketPage: PublicMarketPage) {
  return test.step('Verify tracking guide', () => marketPage.trackingGuide())
}

export function action_serveConversionPair(marketEnvironment: MarketEnvironment) {
  return test.step('Serve conversion pair', () => marketEnvironment.serveConversionPair())
}

export function action_openMovers(marketPage: PublicMarketPage) {
  return test.step('Open movers', () => marketPage.openMovers())
}

export function check_ethereumLoser(marketPage: PublicMarketPage) {
  return test.step('Verify ethereum loser', () => marketPage.ethereumLoser())
}

export function action_convertTwoBitcoinToEther(marketPage: PublicMarketPage) {
  return test.step('Convert two bitcoin to ether', () => marketPage.convertTwoBitcoinToEther())
}

export function check_etherConversion(marketPage: PublicMarketPage) {
  return test.step('Verify ether conversion', () => marketPage.etherConversion())
}

export function action_setPhoneViewport(marketPage: PublicMarketPage) {
  return test.step('Set phone viewport', () => marketPage.setPhoneViewport())
}

export function check_navigationTouchTargets(marketPage: PublicMarketPage) {
  return test.step('Verify navigation touch targets', () => marketPage.navigationTouchTargets())
}

export function action_openNewsFromHeader(marketPage: PublicMarketPage) {
  return test.step('Open news from header', () => marketPage.openNewsFromHeader())
}

export function check_publisherLinks(marketPage: PublicMarketPage) {
  return test.step('Verify publisher links', () => marketPage.publisherLinks())
}

export function action_openPrivacy(marketPage: PublicMarketPage) {
  return test.step('Open privacy', () => marketPage.openPrivacy())
}

export function check_privacyTopic(marketPage: PublicMarketPage) {
  return test.step('Verify privacy topic', () => marketPage.privacyTopic())
}

export function action_openDisclaimer(marketPage: PublicMarketPage) {
  return test.step('Open disclaimer', () => marketPage.openDisclaimer())
}

export function check_disclaimerTopic(marketPage: PublicMarketPage) {
  return test.step('Verify disclaimer topic', () => marketPage.disclaimerTopic())
}

export function action_openContact(marketPage: PublicMarketPage) {
  return test.step('Open contact', () => marketPage.openContact())
}

export function check_contactLink(marketPage: PublicMarketPage) {
  return test.step('Verify contact link', () => marketPage.contactLink())
}

export function action_closeDialog(marketPage: PublicMarketPage) {
  return test.step('Close dialog', () => marketPage.closeDialog())
}

export function check_restoredFooterFocus(marketPage: PublicMarketPage) {
  return test.step('Verify restored footer focus', () => marketPage.restoredFooterFocus())
}

export function action_openFooterGuide(marketPage: PublicMarketPage) {
  return test.step('Open footer guide', () => marketPage.openFooterGuide())
}

export function check_guideInViewport(marketPage: PublicMarketPage) {
  return test.step('Verify guide in viewport', () => marketPage.guideInViewport())
}

export function action_openInformation(marketPage: PublicMarketPage, path: string) {
  return test.step('Open information', () => marketPage.openInformation(path))
}

export function check_informationHeading(marketPage: PublicMarketPage, heading: string) {
  return test.step('Verify information heading', () => marketPage.informationHeading(heading))
}

export function action_openUnknownAsset(marketPage: PublicMarketPage) {
  return test.step('Open unknown asset', () => marketPage.openUnknownAsset())
}

export function check_assetUnavailable(marketPage: PublicMarketPage) {
  return test.step('Verify asset unavailable', () => marketPage.assetUnavailable())
}

export function action_searchMissingAsset(marketPage: PublicMarketPage) {
  return test.step('Search missing asset', () => marketPage.searchMissingAsset())
}

export function check_emptySearch(marketPage: PublicMarketPage) {
  return test.step('Verify empty search', () => marketPage.emptySearch())
}

export function action_saveAndOpenEthereum(marketPage: PublicMarketPage) {
  return test.step('Save and open ethereum', () => marketPage.saveAndOpenEthereum())
}

export function action_removeEthereumAndViewWatchlist(marketPage: PublicMarketPage) {
  return test.step('Remove ethereum and view watchlist', () =>
    marketPage.removeEthereumAndViewWatchlist())
}

export function check_emptyBoard(marketPage: PublicMarketPage) {
  return test.step('Verify empty board', () => marketPage.emptyBoard())
}

export function action_serveHoldingQuote(marketEnvironment: MarketEnvironment) {
  return test.step('Serve holding quote', () => marketEnvironment.serveHoldingQuote())
}

export function check_apiSource(marketPage: PublicMarketPage) {
  return test.step('Verify api source', () => marketPage.apiSource())
}

export function action_saveFractionalHolding(marketPage: PublicMarketPage) {
  return test.step('Save fractional holding', () => marketPage.saveFractionalHolding())
}

export function action_repriceHolding(marketEnvironment: MarketEnvironment) {
  return test.step('Reprice holding', () => marketEnvironment.repriceHolding())
}

export function action_reloadHoldings(marketPage: PublicMarketPage) {
  return test.step('Reload holdings', () => marketPage.reloadHoldings())
}

export function check_revaluedHolding(marketPage: PublicMarketPage) {
  return test.step('Verify revalued holding', () => marketPage.revaluedHolding())
}

export function action_clearHolding(marketPage: PublicMarketPage) {
  return test.step('Clear holding', () => marketPage.clearHolding())
}

export function check_zeroHolding(marketPage: PublicMarketPage) {
  return test.step('Verify zero holding', () => marketPage.zeroHolding())
}

export function action_serveConverterQuote(marketEnvironment: MarketEnvironment) {
  return test.step('Serve converter quote', () => marketEnvironment.serveConverterQuote())
}

export function action_openConverter(marketPage: PublicMarketPage) {
  return test.step('Open converter', () => marketPage.openConverter())
}

export function action_enterNegativeAmount(marketPage: PublicMarketPage) {
  return test.step('Enter negative amount', () => marketPage.enterNegativeAmount())
}

export function check_invalidAmount(marketPage: PublicMarketPage) {
  return test.step('Verify invalid amount', () => marketPage.invalidAmount())
}

export function action_enterHalfUnit(marketPage: PublicMarketPage) {
  return test.step('Enter half unit', () => marketPage.enterHalfUnit())
}

export function check_halfUnitInDollars(marketPage: PublicMarketPage) {
  return test.step('Verify half unit in dollars', () => marketPage.halfUnitInDollars())
}

export function action_convertToBitcoin(marketPage: PublicMarketPage) {
  return test.step('Convert to bitcoin', () => marketPage.convertToBitcoin())
}

export function check_halfBitcoin(marketPage: PublicMarketPage) {
  return test.step('Verify half bitcoin', () => marketPage.halfBitcoin())
}

export function action_serveFlatMarket(marketEnvironment: MarketEnvironment) {
  return test.step('Serve flat market', () => marketEnvironment.serveFlatMarket())
}

export function check_emptyMoverLists(marketPage: PublicMarketPage) {
  return test.step('Verify empty mover lists', () => marketPage.emptyMoverLists())
}

export function action_openMarketBrief(marketPage: PublicMarketPage) {
  return test.step('Open market brief', () => marketPage.openMarketBrief())
}

export function check_flatMarketBrief(marketPage: PublicMarketPage) {
  return test.step('Verify flat market brief', () => marketPage.flatMarketBrief())
}

export function action_startLiveFeed(marketEnvironment: MarketEnvironment) {
  return test.step('Start live feed', () => marketEnvironment.startLiveFeed())
}

export function check_captureLiveTimestamp(marketPage: PublicMarketPage) {
  return test.step('Verify capture live timestamp', () => marketPage.captureLiveTimestamp())
}

export function action_interruptFeed(marketEnvironment: MarketEnvironment) {
  return test.step('Interrupt feed', () => marketEnvironment.interruptFeed())
}

export function check_delayedQuote(marketPage: PublicMarketPage, originalTime: string) {
  return test.step('Verify delayed quote', () => marketPage.delayedQuote(originalTime))
}

export function action_recoverFeed(marketEnvironment: MarketEnvironment) {
  return test.step('Recover feed', () => marketEnvironment.recoverFeed())
}

export function check_recoveredQuote(marketPage: PublicMarketPage, originalTime: string) {
  return test.step('Verify recovered quote', () => marketPage.recoveredQuote(originalTime))
}

export function action_setDesktopViewport(marketPage: PublicMarketPage) {
  return test.step('Set desktop viewport', () => marketPage.setDesktopViewport())
}

export function action_openHoldings(marketPage: PublicMarketPage) {
  return test.step('Open holdings', () => marketPage.openHoldings())
}

export function check_compactPositionEditor(marketPage: PublicMarketPage) {
  return test.step('Verify compact position editor', () => marketPage.compactPositionEditor())
}

export function action_saveUnitsAndSwitchToEthereum(marketPage: PublicMarketPage) {
  return test.step('Save units and switch to ethereum', () =>
    marketPage.saveUnitsAndSwitchToEthereum())
}

export function check_emptyUnits(marketPage: PublicMarketPage) {
  return test.step('Verify empty units', () => marketPage.emptyUnits())
}

export function action_selectBitcoin(marketPage: PublicMarketPage) {
  return test.step('Select bitcoin', () => marketPage.selectBitcoin())
}

export function check_restoredUnits(marketPage: PublicMarketPage) {
  return test.step('Verify restored units', () => marketPage.restoredUnits())
}

export function action_compareEthereum(marketPage: PublicMarketPage) {
  return test.step('Compare ethereum', () => marketPage.compareEthereum())
}

export function check_ethereumComparison(marketPage: PublicMarketPage) {
  return test.step('Verify ethereum comparison', () => marketPage.ethereumComparison())
}

export function check_returnFromGuestRoutes(marketPage: PublicMarketPage) {
  return test.step('Verify return from guest routes', () => marketPage.returnFromGuestRoutes())
}

export function action_startOffline(marketEnvironment: MarketEnvironment) {
  return test.step('Start offline', () => marketEnvironment.startOffline())
}

export function check_offlineMarket(marketPage: PublicMarketPage) {
  return test.step('Verify offline market', () => marketPage.offlineMarket())
}

export function action_restoreOnRetry(marketEnvironment: MarketEnvironment) {
  return test.step('Restore on retry', () => marketEnvironment.restoreOnRetry())
}

export function action_goOffline(marketEnvironment: MarketEnvironment) {
  return test.step('Go offline', () => marketEnvironment.goOffline())
}

export function check_retainedCachedPrice(marketPage: PublicMarketPage, stamp: string) {
  return test.step('Verify retained cached price', () => marketPage.retainedCachedPrice(stamp))
}

export function action_serveBusinessMarket(environment: MarketEnvironment) {
  return test.step('Serve three quotes with different rank, price and category order', () =>
    environment.serveBusinessMarket())
}

export function action_filterPublisherHeadlines(page: PublicMarketPage) {
  return test.step('Filter news by publisher and newsletter search', () =>
    page.filterPublisherHeadlines())
}

export function check_publisherHeadlines(page: PublicMarketPage) {
  return test.step('Verify matching headlines and original publisher link', () =>
    page.verifyPublisherHeadlines())
}

export function action_exploreGuide(page: PublicMarketPage) {
  return test.step('Find self-custody in the glossary and open the holdings FAQ', () =>
    page.exploreGuide())
}

export function check_guideResult(page: PublicMarketPage) {
  return test.step('Verify the resulting definition and visible FAQ answer', () =>
    page.verifyGuideResult())
}

export function action_selectMarketSearch(page: PublicMarketPage) {
  return test.step('Combine price sort, category and search on the public market', () =>
    page.selectMarketSearch())
}

export function check_selectedEthereum(page: PublicMarketPage) {
  return test.step('Verify Ethereum is the matching asset', () => page.verifySelectedEthereum())
}

export const action_seedQuoteRegression = (environment: MarketEnvironment) =>
  test.step('Seed current browser quotes and respond with an older HTTP 200', () =>
    environment.seedQuoteRegression())

export const check_retainedQuoteRegression = (
  page: PublicMarketPage,
  environment: MarketEnvironment,
) =>
  test.step('Verify displayed quote, saved quote, visit timestamp, and chart observation do not regress', async () => {
    await page.retainedQuoteRegression()
    await environment.verifyQuoteRegressionStorage()
  })

export const action_updateQuoteRegression = (environment: MarketEnvironment) =>
  test.step('Provide a newer provider quote', () => environment.updateQuoteRegression())

export const action_retryQuotes = (page: PublicMarketPage) =>
  test.step('Retry the provider', () => page.retryQuotes())

export const check_refreshedQuoteRegression = (page: PublicMarketPage) =>
  test.step('Verify the newer provider quote is applied', () => page.refreshedQuoteRegression())

export const action_filterSavedBitcoin = (page: PublicMarketPage) =>
  test.step('Save Bitcoin, then filter it out of the watchlist with the stablecoin category', () =>
    page.filterSavedBitcoin())

export const check_filteredWatchlist = (page: PublicMarketPage) =>
  test.step('Explain that the active category hides the saved coin', () => page.filteredWatchlist())

export const action_clearMarketFilters = (page: PublicMarketPage) =>
  test.step('Clear active market filters', () => page.clearMarketFilters())

export const action_replacePublishedQuote = (environment: MarketEnvironment) =>
  test.step('Publish a provider quote 10 percent higher than the first visit snapshot', () =>
    environment.replacePublishedQuote())

export const check_previousPublishedPrice = (page: PublicMarketPage) =>
  test.step('Show the gain relative to the previously viewed published quote', () =>
    page.previousPublishedPrice())
