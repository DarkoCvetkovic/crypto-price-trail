import { expect } from '@playwright/test'
import { MarketBoardPage } from './market-board-page'

export class MobileMarketPage extends MarketBoardPage {
  private get quotesTable() {
    return this.page.getByRole('table', { name: 'Market quotes in US dollars' })
  }

  async mobileQuotesVisible() {
    const quotes = this.page.getByRole('table', { name: 'Market quotes in US dollars' })
    await expect(quotes.getByRole('row').nth(1)).toBeVisible()
  }

  async filterBitcoin() {
    await this.page.getByTestId('asset-search').fill('bitcoin')
  }

  async oneMobileQuote() {
    await expect(this.quotesTable.getByRole('row')).toHaveCount(2)
  }

  async mobileLayout(browserName: string) {
    const header = this.page.getByRole('navigation', { name: 'Main navigation' }),
      quotes = this.quotesTable
    const comparePixels = browserName === 'chromium' && process.platform === 'linux'
    for (const [name, element] of [
      ['navigation', header],
      ['quotes', quotes],
    ] as const) {
      const box = await element.boundingBox()
      expect(box).not.toBeNull()
      expect(box!.x).toBeGreaterThanOrEqual(0)
      expect(box!.x + box!.width).toBeLessThanOrEqual(360)
      if (comparePixels)
        await expect
          .soft(element)
          .toHaveScreenshot(name + '.png', { animations: 'disabled', maxDiffPixelRatio: 0.002 })
    }
  }

  async openMobilePrivacy() {
    await this.page.locator('footer').getByRole('button', { name: 'Privacy', exact: true }).click()
  }

  async privacyInViewport() {
    await expect(
      this.page.getByRole('dialog').getByRole('heading', { name: 'Privacy', exact: true }),
    ).toBeInViewport()
  }

  async privacyScreenshot(browserName: string) {
    const dialog = this.page.getByRole('dialog')
    const comparePixels = browserName === 'chromium' && process.platform === 'linux'
    if (comparePixels)
      await expect(dialog).toHaveScreenshot('privacy.png', {
        animations: 'disabled',
        maxDiffPixelRatio: 0.002,
      })
  }
}
