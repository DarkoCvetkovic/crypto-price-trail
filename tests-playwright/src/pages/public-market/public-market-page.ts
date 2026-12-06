import { expect } from '@playwright/test'
import { MarketBoardPage } from './market-board-page'

export class PublicMarketPage extends MarketBoardPage {
  private searchedHeadline = ''

  private get priceBoard() {
    return this.page.locator('.quotes tbody')
  }

  private get retryButton() {
    return this.page.getByRole('button', { name: 'Retry prices' })
  }

  private get selectedAsset() {
    return this.page.getByTestId('primary')
  }

  private get holdingUnits() {
    return this.page.getByTestId('units')
  }

  private get source() {
    return this.page.getByTestId('source')
  }

  async setGuestViewport(width: number) {
    await this.page.setViewportSize({ width, height: 800 })
  }

  async guestOverview() {
    await expect(this.source).toContainText('CoinMarketCap')
    await expect(this.page.getByRole('heading', { name: 'Market Trail.' })).toBeVisible()
    expect(await this.page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    )
  }

  async favoriteBitcoin() {
    await this.page.getByTestId('asset-search').fill('bitcoin')
    await this.page.getByTestId('star-BTC').click()
  }

  async reloadWatchlist() {
    await this.page.reload()
    await this.page.getByTestId('tab-Watchlist').click()
  }

  async savedBitcoin() {
    await expect(this.page.getByTestId('select-BTC')).toBeVisible()
  }

  async saveTwoBitcoin() {
    await this.page.getByTestId('tab-Holdings').click()
    await this.holdingUnits.fill('2')
    await this.page.getByTestId('save-units').click()
  }

  async twoBitcoinHolding() {
    await expect(this.page.getByText('BTC · 2 units')).toBeVisible()
  }

  async guestComparison() {
    await expect(this.page.getByRole('meter')).toHaveCount(2)
    await expect(this.page.getByRole('link', { name: /QA portfolio/i })).toHaveCount(0)
  }

  async staleProviderQuote() {
    await expect(this.source).toContainText('Delayed')
    await expect(this.source).toContainText('Published snapshot')
    await expect(this.retryButton).toBeVisible()
  }

  async plannerPromotion() {
    await expect(this.page.getByRole('link', { name: 'Open planner' })).toHaveAttribute(
      'href',
      'https://www.worldtimehelp.com/',
    )
  }

  async openBitcoin() {
    await this.page.getByTestId('select-BTC').click()
  }

  async bitcoinAddress() {
    await expect(this.page).toHaveURL(/asset\/BTC$/)
  }

  async reload() {
    await this.page.reload()
  }

  async bitcoinHeading() {
    await expect(this.page.getByRole('heading', { name: 'Bitcoin.' })).toBeVisible()
  }

  async saveAssetAndOpenBrief() {
    await this.page.getByRole('button', { name: 'Add to watchlist' }).click()
    await this.page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'Market brief', exact: true })
      .click()
  }

  async largestMoves() {
    await expect(
      this.page.getByRole('heading', { name: 'Largest moves by magnitude' }),
    ).toBeVisible()
  }

  async openFieldGuide() {
    await this.page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'Field guide', exact: true })
      .click()
  }

  async trackingGuide() {
    await expect(this.page.getByRole('heading', { name: 'Tracking a position' })).toBeVisible()
  }

  async openMovers() {
    await this.page.goto('/movers/')
  }

  async ethereumLoser() {
    await expect(
      this.page
        .getByRole('article')
        .filter({ has: this.page.getByRole('heading', { name: 'Losers' }) }),
    ).toContainText('Ethereum')
  }

  async convertTwoBitcoinToEther() {
    await this.page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'Converter' })
      .click()
    await this.page.getByLabel('Amount').fill('2')
    await this.page.getByRole('combobox', { name: 'To', exact: true }).selectOption('ETH')
  }

  async etherConversion() {
    await expect(this.page.locator('output')).toHaveText('8 ETH')
    await expect(this.page).toHaveTitle('Converter | Crypto Price Trail')
  }

  async setPhoneViewport() {
    await this.page.setViewportSize({ width: 320, height: 800 })
  }

  async navigationTouchTargets() {
    const nav = this.page.getByRole('navigation', { name: 'Main navigation' })
    for (const link of await nav.getByRole('link').all()) {
      const box = await link.boundingBox()
      expect(box?.height).toBeGreaterThanOrEqual(44)
    }
  }

  async openNewsFromHeader() {
    await this.page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'Latest news' })
      .click()
  }

  async publisherLinks() {
    await expect(this.page.getByRole('heading', { name: 'Latest crypto news.' })).toBeVisible()
    const urls = await this.page
      .locator('.news-list a')
      .evaluateAll(links => links.map(link => link.getAttribute('href')))
    expect(urls.some(url => url?.startsWith('https://blog.ethereum.org/'))).toBeTruthy()
    expect(urls.some(url => url?.startsWith('https://bitcoinops.org/en/newsletters/'))).toBeTruthy()
  }

  async openPrivacy() {
    const footer = this.page.locator('.market-footer')
    const trigger = footer.getByRole('button', { name: 'Privacy' })
    await trigger.click()
  }

  async privacyTopic() {
    const dialog = this.page.getByRole('dialog')
    await expect(dialog.getByRole('heading', { name: 'Saved on your device' })).toBeVisible()
  }

  async openDisclaimer() {
    await this.page.getByRole('dialog').getByRole('button', { name: 'Disclaimer' }).click()
  }

  async disclaimerTopic() {
    await expect(
      this.page.getByRole('dialog').getByRole('heading', { name: 'Prices and timestamps' }),
    ).toBeVisible()
  }

  async openContact() {
    await this.page.getByRole('dialog').getByRole('button', { name: 'Contact us' }).click()
  }

  async contactLink() {
    await expect(
      this.page.getByRole('dialog').getByRole('link', { name: /Contact the maintainer/ }),
    ).toHaveAttribute('href', 'https://www.linkedin.com/in/darkocvetkovic/')
  }

  async closeDialog() {
    await this.page.keyboard.press('Escape')
  }

  async restoredFooterFocus() {
    await expect(this.page.getByRole('dialog')).toHaveCount(0)
    await expect(
      this.page.locator('.market-footer').getByRole('button', { name: 'Privacy' }),
    ).toBeFocused()
  }

  async openFooterGuide() {
    await this.page.locator('.market-footer').getByRole('link', { name: 'Field guide' }).click()
  }

  async guideInViewport() {
    await expect(this.page.getByRole('heading', { name: 'Field guide.' })).toBeInViewport()
  }

  async openInformation(path: string) {
    await this.page.goto('/' + path + '/')
  }

  async informationHeading(heading: string) {
    await expect(this.page.getByRole('heading', { name: heading })).toBeVisible()
  }

  async openUnknownAsset() {
    await this.page.goto('/asset/NO_SUCH_SYMBOL')
  }

  async assetUnavailable() {
    await expect(this.page.getByRole('heading', { name: 'Asset unavailable' })).toBeVisible()
  }

  async searchMissingAsset() {
    await this.page.getByRole('link', { name: '← Market overview' }).click()
    await this.page.getByTestId('asset-search').fill('no such coin')
  }

  async emptySearch() {
    await expect(this.page.locator('.quotes tbody tr')).toHaveCount(0)
    await expect(this.page.getByText(/No matching assets/)).toBeVisible()
  }

  async saveAndOpenEthereum() {
    await this.page.getByTestId('asset-search').fill('ETH')
    await this.page.getByTestId('star-ETH').click()
    await this.page.getByTestId('select-ETH').click()
  }

  async removeEthereumAndViewWatchlist() {
    await this.page.getByRole('button', { name: 'Remove from watchlist' }).click()
    await this.page.goto('/')
    await this.page.getByTestId('tab-Watchlist').click()
  }

  async emptyBoard() {
    await expect(this.page.locator('.quotes tbody tr')).toHaveCount(0)
  }

  async apiSource() {
    await expect(this.source).toContainText('CoinMarketCap')
  }

  async saveFractionalHolding() {
    await this.page.getByTestId('tab-Holdings').click()
    await this.holdingUnits.fill('1.5')
    await this.page.getByTestId('save-units').click()
  }

  async revaluedHolding() {
    await expect(this.page.getByText('BTC · 1.5 units · $450.00')).toBeVisible()
  }

  async clearHolding() {
    await this.holdingUnits.fill('0')
    await this.page.getByTestId('save-units').click()
  }

  async zeroHolding() {
    await expect(this.page.getByText('BTC · 0 units · $0.00')).toBeVisible()
  }

  async openConverter() {
    await this.page.goto('/converter')
  }

  async enterNegativeAmount() {
    const amount = this.page.getByLabel('Amount')
    await amount.fill('-2')
  }

  async invalidAmount() {
    await expect(this.page.locator('output')).toHaveText('Enter a valid amount')
  }

  async enterHalfUnit() {
    await this.page.getByLabel('Amount').fill('0.5')
  }

  async halfUnitInDollars() {
    await expect(this.page.locator('output')).toHaveText('125 USD')
  }

  async convertToBitcoin() {
    await this.page.getByRole('combobox', { name: 'To', exact: true }).selectOption('BTC')
  }

  async halfBitcoin() {
    await expect(this.page.locator('output')).toHaveText('0.5 BTC')
  }

  async emptyMoverLists() {
    await expect(this.page.getByText('No qualifying assets in this snapshot.')).toHaveCount(2)
  }

  async openMarketBrief() {
    await this.page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'Market brief' })
      .click()
  }

  async flatMarketBrief() {
    await expect(this.page.getByRole('heading', { name: 'The past 24 hours' })).toBeVisible()
    await expect(this.page.locator('.reading article')).toContainText('1 finished flat')
  }

  async captureLiveTimestamp() {
    const source = this.source
    await expect(source).toContainText('CoinMarketCap')
    return (await source.innerText()).split(' · ')[1]
  }

  async delayedQuote(originalTime: string) {
    const source = this.source
    await expect(source).toContainText('Delayed · ')
    await expect(source).toContainText(originalTime)
    await expect(this.priceBoard).toContainText('$100.00')
  }

  async recoveredQuote(originalTime: string) {
    const source = this.source
    await expect(source).toContainText('CoinMarketCap')
    await expect(source).not.toContainText(originalTime)
    await expect(this.priceBoard).toContainText('$125.00')
  }

  async setDesktopViewport() {
    await this.page.setViewportSize({ width: 1920, height: 1080 })
  }

  async compactPositionEditor() {
    const asset = this.selectedAsset,
      units = this.holdingUnits
    expect((await asset.boundingBox())!.width).toBeLessThanOrEqual(220)
    expect((await units.boundingBox())!.width).toBeLessThanOrEqual(180)
  }

  async saveUnitsAndSwitchToEthereum() {
    await this.holdingUnits.fill('2.5')
    await this.page.getByTestId('save-units').click()
    await this.selectedAsset.selectOption('ETH')
  }

  async emptyUnits() {
    await expect(this.holdingUnits).toHaveValue('')
  }

  async selectBitcoin() {
    await this.selectedAsset.selectOption('BTC')
  }

  async restoredUnits() {
    await expect(this.holdingUnits).toHaveValue('2.5')
  }

  async compareEthereum() {
    await this.page.getByTestId('tab-Compare').click()
    await this.selectedAsset.selectOption('ETH')
  }

  async ethereumComparison() {
    await expect(this.page.getByTestId('peer').locator('option[value="ETH"]')).toHaveCount(0)
    await expect(this.page.getByRole('meter')).toHaveCount(2)
  }

  async returnFromGuestRoutes() {
    for (const [path, id] of [
      ['/login', 'login-public-market'],
      ['/not-a-page', 'not-found-home-link'],
    ]) {
      await this.page.goto(path)
      await this.page.getByTestId(id).click()
      await expect(this.page.getByRole('heading', { name: 'Market Trail.' })).toBeVisible()
    }
  }

  async offlineMarket() {
    const source = this.source
    await expect(source).toContainText('Delayed · ')
    await expect(this.priceBoard).toContainText('Bitcoin')
    await expect(this.retryButton).toBeVisible()
  }

  async retainedCachedPrice(stamp: string) {
    const source = this.source
    await expect(source).toContainText('Browser cache · ' + stamp)
    await expect(this.priceBoard).toContainText('$321.00')
  }
  async filterPublisherHeadlines() {
    await this.page.goto('/news')
    await this.page.getByTestId('news-source').selectOption('Bitcoin Optech')
    const articles = this.page.locator('.news-list li a')
    await expect(articles.nth(1)).toBeVisible()
    this.searchedHeadline = (await articles.first().innerText()).trim().replace(/\s*↗$/, '')
    await this.page.getByTestId('news-search').fill(this.searchedHeadline)
  }

  async verifyPublisherHeadlines() {
    const articles = this.page.locator('.news-list li')
    await expect(articles).toHaveCount(1)
    await expect(articles.filter({ hasNotText: 'Bitcoin Optech' })).toHaveCount(0)
    await expect(articles.first().getByRole('link')).toHaveText(this.searchedHeadline + ' ↗')
    await expect(articles.first().getByRole('link')).toHaveAttribute(
      'href',
      /^https:\/\/bitcoinops\.org\//,
    )
  }

  async exploreGuide() {
    await this.page.goto('/guide')
    await this.page.getByTestId('glossary-search').fill('self-custody')
    await this.page.getByTestId('faq-3').click()
  }

  async verifyGuideResult() {
    await expect(this.page.locator('.glossary-grid h3')).toHaveText(['Self-custody'])
    await expect(
      this.page
        .getByTestId('faq-3')
        .locator('..')
        .getByText('No. Public holdings are quantities and costs', { exact: false }),
    ).toBeVisible()
  }

  async selectMarketSearch() {
    await this.verifyMarketOrder(['ETH', 'SOL', 'BTC'])
    await this.page.getByTestId('market-sort').selectOption('price')
    await this.verifyMarketOrder(['BTC', 'SOL', 'ETH'])
    await this.page.getByTestId('market-category').selectOption('Smart contracts')
    await this.verifyMarketOrder(['SOL', 'ETH'])
    await this.page.getByTestId('asset-search').fill('eth')
  }

  private async verifyMarketOrder(symbols: string[]) {
    const assets = this.page.locator('.quotes tbody [data-testid^="select-"]')
    await expect(assets).toHaveCount(symbols.length)
    for (const [index, symbol] of symbols.entries()) {
      await expect(assets.nth(index)).toHaveAttribute('data-testid', 'select-' + symbol)
    }
  }

  async verifySelectedEthereum() {
    const assets = this.page.locator('.quotes tbody [data-testid^="select-"]')
    await expect(assets).toHaveCount(1)
    await expect(assets.first()).toHaveAttribute('data-testid', 'select-ETH')
  }
  async retainedQuoteRegression() {
    await expect(this.retryButton).toBeVisible()
    await expect(this.source).toContainText('Browser cache')
    await expect(this.priceBoard).toContainText('$100.00')
  }

  async retryQuotes() {
    await this.retryButton.click()
  }

  async refreshedQuoteRegression() {
    await expect(this.source).toContainText('CoinMarketCap API')
    await expect(this.priceBoard).toContainText('$120.00')
  }

  async filterSavedBitcoin() {
    await this.page.getByTestId('star-BTC').click()
    await this.page.getByTestId('tab-Watchlist').click()
    await this.page.getByTestId('market-category').selectOption('Stablecoin')
  }

  async filteredWatchlist() {
    await expect(this.priceBoard.locator('tr')).toHaveCount(0)
    await expect(this.page.getByText('No matching assets for these filters.')).toBeVisible()
    await expect(this.page.getByText('Star an asset in Market to save it here.')).toHaveCount(0)
  }

  async clearMarketFilters() {
    await this.page.getByRole('button', { name: 'Clear filters' }).click()
  }

  async previousPublishedPrice() {
    await expect(this.page.getByTestId('return-brief')).toContainText('+10.00%')
  }
}
