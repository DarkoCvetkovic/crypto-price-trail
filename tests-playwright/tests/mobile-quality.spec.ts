import { test } from '../src/fixtures/fixtures'
import {
  action_filterBitcoin,
  action_freezeGuestQuotes,
  action_openMarket,
  action_openMobilePrivacy,
  check_accessibility,
  check_mobileLayout,
  check_mobileQuotesVisible,
  check_oneMobileQuote,
  check_privacyInViewport,
  check_privacyScreenshot,
} from '../src/keywords/mobile-market.keywords'

test.use({
  storageState: { cookies: [], origins: [] },
  viewport: { width: 360, height: 800 },
  deviceScaleFactor: 1,
  locale: 'en-US',
  timezoneId: 'UTC',
})

test('Mobile navigation, price table and privacy dialog are accessible and fit the screen', async ({
  marketEnvironment,
  mobilePage,
  browserName,
}) => {
  await action_freezeGuestQuotes(marketEnvironment)
  await action_openMarket(mobilePage)
  await check_mobileQuotesVisible(mobilePage)
  await action_filterBitcoin(mobilePage)
  await check_oneMobileQuote(mobilePage)
  await check_accessibility(mobilePage)
  await check_mobileLayout(mobilePage, browserName)
  await action_openMobilePrivacy(mobilePage)
  await check_privacyInViewport(mobilePage)
  await check_accessibility(mobilePage)
  await check_privacyScreenshot(mobilePage, browserName)
})
