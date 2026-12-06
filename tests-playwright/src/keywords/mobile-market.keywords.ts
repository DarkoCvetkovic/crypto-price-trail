import type { MarketEnvironment } from '../../fixtures/market-environment'
import { test } from '../fixtures/fixtures'
import type { MobileMarketPage } from '../pages/public-market/mobile-market-page'

export function action_freezeGuestQuotes(marketEnvironment: MarketEnvironment) {
  return test.step('Freeze guest quotes', () => marketEnvironment.freezeGuestQuotes())
}

export function action_openMarket(mobilePage: MobileMarketPage) {
  return test.step('Open market', () => mobilePage.openMarket())
}

export function check_mobileQuotesVisible(mobilePage: MobileMarketPage) {
  return test.step('Verify mobile quotes visible', () => mobilePage.mobileQuotesVisible())
}

export function action_filterBitcoin(mobilePage: MobileMarketPage) {
  return test.step('Filter bitcoin', () => mobilePage.filterBitcoin())
}

export function check_oneMobileQuote(mobilePage: MobileMarketPage) {
  return test.step('Verify one mobile quote', () => mobilePage.oneMobileQuote())
}

export function check_accessibility(mobilePage: MobileMarketPage) {
  return test.step('Verify accessibility', () => mobilePage.accessibility())
}

export function check_mobileLayout(mobilePage: MobileMarketPage, browserName: string) {
  return test.step('Verify mobile layout', () => mobilePage.mobileLayout(browserName))
}

export function action_openMobilePrivacy(mobilePage: MobileMarketPage) {
  return test.step('Open mobile privacy', () => mobilePage.openMobilePrivacy())
}

export function check_privacyInViewport(mobilePage: MobileMarketPage) {
  return test.step('Verify privacy in viewport', () => mobilePage.privacyInViewport())
}

export function check_privacyScreenshot(mobilePage: MobileMarketPage, browserName: string) {
  return test.step('Verify privacy screenshot', () => mobilePage.privacyScreenshot(browserName))
}
