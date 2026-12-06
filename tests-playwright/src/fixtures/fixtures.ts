import { test as base, expect } from '@playwright/test'
import { MarketEnvironment } from '../../fixtures/market-environment'
import { ApiClient } from '../api/api-client'
import { ApiExplorerPage } from '../pages/api-explorer/api-explorer-page'
import { CoinFormPage } from '../pages/coin-form/coin-form-page'
import { ComparePage } from '../pages/compare/compare-page'
import { DashboardPage } from '../pages/dashboard/dashboard-page'
import { DynamicPage } from '../pages/dynamic/dynamic-page'
import { FilesPage } from '../pages/files/files-page'
import { HeaderPage } from '../pages/layout/header-page'
import { NavigationPage } from '../pages/layout/navigation-page'
import { LoginPage } from '../pages/login/login-page'
import { MarketsPage } from '../pages/markets/markets-page'
import { DemoLayoutPage } from '../pages/public-market/demo-layout-page'
import { MarketExperiencePage } from '../pages/public-market/market-experience-page'
import { MobileMarketPage } from '../pages/public-market/mobile-market-page'
import { PublicMarketPage } from '../pages/public-market/public-market-page'
import { TradePage } from '../pages/trade/trade-page'

interface Fixtures {
  navigationPage: NavigationPage
  marketEnvironment: MarketEnvironment
  demoLayout: DemoLayoutPage
  mobilePage: MobileMarketPage
  experiencePage: MarketExperiencePage
  marketPage: PublicMarketPage
  api: ApiClient
  headerPage: HeaderPage
  loginPage: LoginPage
  dashboardPage: DashboardPage
  marketsPage: MarketsPage
  tradePage: TradePage
  comparePage: ComparePage
  apiExplorerPage: ApiExplorerPage
  filesPage: FilesPage
  dynamicPage: DynamicPage
  coinFormPage: CoinFormPage
}

/**
 * Project-wide test extension: injects the API client and one page object per
 * app page. Specs import test/expect from here, never from @playwright/test.
 */
export const test = base.extend<Fixtures>({
  navigationPage: async ({ page }, use) => {
    await use(new NavigationPage(page))
  },
  marketEnvironment: async ({ page }, use) => {
    await use(new MarketEnvironment(page))
  },
  demoLayout: async ({ page }, use) => {
    await use(new DemoLayoutPage(page))
  },
  mobilePage: async ({ page }, use) => {
    await use(new MobileMarketPage(page))
  },
  experiencePage: async ({ page }, use) => {
    await use(new MarketExperiencePage(page))
  },
  marketPage: async ({ page }, use) => {
    await use(new PublicMarketPage(page))
  },
  api: async ({ request }, use) => {
    await use(new ApiClient(request))
  },
  headerPage: async ({ page }, use) => {
    await use(new HeaderPage(page))
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page))
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page))
  },
  marketsPage: async ({ page }, use) => {
    await use(new MarketsPage(page))
  },
  tradePage: async ({ page }, use) => {
    await use(new TradePage(page))
  },
  comparePage: async ({ page }, use) => {
    await use(new ComparePage(page))
  },
  apiExplorerPage: async ({ page }, use) => {
    await use(new ApiExplorerPage(page))
  },
  filesPage: async ({ page }, use) => {
    await use(new FilesPage(page))
  },
  dynamicPage: async ({ page }, use) => {
    await use(new DynamicPage(page))
  },
  coinFormPage: async ({ page }, use) => {
    await use(new CoinFormPage(page))
  },
})

export { expect }
