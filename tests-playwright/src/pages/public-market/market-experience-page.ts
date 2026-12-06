import { expect } from '@playwright/test'
import { MarketBoardPage } from './market-board-page'

export class MarketExperiencePage extends MarketBoardPage {
  async heroAnimation() {
    const scene = this.page.locator('.coin-scene')
    await expect(scene.locator('.brand-avatar')).toBeVisible()
    await expect(scene.locator('.floating-coin, .orbit-ring')).toHaveCount(0)
    await expect(scene.locator('.scene-caption')).toHaveText('A clearer view of crypto')
    await expect(scene.locator('.brand-avatar')).toHaveCSS('width', '160px')
    const transforms = await scene.evaluate(el => {
      const svg = el.querySelector('svg')!
      const trace = el.querySelector('.summit')!
      const animation = trace.getAnimations()[0]
      animation.pause()
      animation.currentTime = 0
      const start = new DOMMatrix(getComputedStyle(trace).transform).m41
      animation.currentTime = 4500
      const turnaround = new DOMMatrix(getComputedStyle(trace).transform).m41
      animation.currentTime = 11000
      return {
        start,
        turnaround,
        end: new DOMMatrix(getComputedStyle(trace).transform).m41,
        svg: getComputedStyle(svg).transform,
        letters: getComputedStyle(svg.querySelector('.monogram')!).transform,
        iterations: animation.effect!.getTiming().iterations,
        opacity: getComputedStyle(trace).opacity,
      }
    })
    expect(transforms.start).toBe(-28)
    expect(transforms.turnaround).toBe(38)
    expect(transforms.end).toBe(transforms.start)
    expect(transforms.iterations).toBe(2)
    expect(transforms.svg).toBe('none')
    expect(transforms.letters).toBe('none')
    expect(transforms.opacity).toBe('1')
  }

  async toggleMotion() {
    await this.page.getByTestId('motion-toggle').click()
  }

  async pausedMarker() {
    await expect(this.page.locator('.coin-scene .summit')).toHaveCSS('animation-name', 'none')
  }

  async enableReducedMotion() {
    await this.page.getByTestId('motion-toggle').click()
    await this.page.emulateMedia({ reducedMotion: 'reduce' })
  }

  async openMobileRoute(path: string) {
    await this.page.setViewportSize({ width: 360, height: 800 })
    await this.page.goto(path)
  }

  async publicRouteContent(path: string) {
    await expect(this.page.locator('h1')).toBeVisible()
    if (path === '/asset/BTC') await expect(this.page.getByTestId('asset-research')).toBeVisible()
    if (path === '/') {
      await this.page.getByTestId('tab-Compare').click()
      await expect(this.page.getByTestId('compare-research')).toBeVisible()
    }
  }

  async sortByCapitalization() {
    await this.page.getByTestId('market-sort').selectOption('cap')
  }

  async ethereumFirst() {
    await expect(
      this.page.getByRole('table', { name: 'Market quotes in US dollars' }).getByRole('row').nth(1),
    ).toContainText('Ethereum')
  }

  async filterPayments() {
    await this.page.getByTestId('market-category').selectOption('payments')
  }

  async onePaymentAsset() {
    await expect(
      this.page.getByRole('table', { name: 'Market quotes in US dollars' }).getByRole('row'),
    ).toHaveCount(2)
  }

  async starBitcoin() {
    await this.page.getByTestId('star-BTC').click()
  }

  async bitcoinBriefing() {
    await expect(this.page.getByTestId('daily-brief')).toContainText('Bitcoin')
    await expect(
      this.page.getByTestId('market-heatmap').getByRole('link', { name: 'BTC +2.00%' }),
    ).toBeVisible()
  }

  async pauseAndReload() {
    await this.page.getByTestId('motion-toggle').click()
    await this.page.reload()
  }

  async persistedMotionPreference() {
    await expect(this.page.getByTestId('motion-toggle')).toHaveText('Resume animation')
  }

  async saveHoldingCosts() {
    await this.page.getByTestId('cost-price').fill('100')
    await this.page.getByTestId('cost-fees').fill('4')
    await this.page.getByTestId('save-cost').click()
  }

  async pricedPortfolio() {
    await expect(this.page.getByTestId('portfolio-profit')).toHaveText('$36.00')
    await expect(this.page.getByTestId('portfolio-analytics')).toContainText(
      '1 holding(s) have no quote',
    )
    await expect(this.page.getByTestId('portfolio-analytics')).toContainText(
      '1 priced positions with costs',
    )
  }

  async persistedPortfolioProfit() {
    await expect(this.page.getByTestId('portfolio-profit')).toHaveText('$36.00')
  }

  async comparableVisitChanges() {
    await expect(this.page.getByTestId('return-brief')).toContainText('+20.00%')
    await expect(this.page.getByTestId('return-brief')).not.toContainText('ETH')
  }

  async limitChangesToWatchlist() {
    await this.page.getByTestId('changes-watchlist').check()
  }

  async noNewWatchlistQuotes() {
    await expect(this.page.getByTestId('return-brief')).toContainText('No newer comparable quotes')
  }

  async openMarketComparison() {
    await this.page.goto('/')
    await this.page.getByTestId('tab-Compare').click()
  }

  async loadChart() {
    await this.page.getByTestId('load-chart').click()
  }

  async defaultChartConfiguration() {
    await expect(this.page.getByTestId('retry-chart')).toBeVisible()
    const config = () =>
      this.page.locator('.chart-host script').evaluate(el => JSON.parse(el.textContent || '{}'))
    expect(await config()).toMatchObject({
      scaleMode: 'Percentage',
      compareSymbol: { symbol: 'CRYPTO:ETHUSD' },
      dateRanges: ['1w|15'],
    })
  }

  async selectDailyChart() {
    await this.page.getByTestId('chart-24h').click()
  }

  async dailyChartRange() {
    await expect
      .poll(
        async () =>
          (
            await this.page
              .locator('.chart-host script')
              .evaluate(el => JSON.parse(el.textContent || '{}'))
          ).dateRanges,
      )
      .toEqual(['1d|15'])
  }

  async selectMonthlyChart() {
    await this.page.getByTestId('chart-1M').click()
  }

  async monthlyChartRange() {
    await expect
      .poll(
        async () =>
          (
            await this.page
              .locator('.chart-host script')
              .evaluate(el => JSON.parse(el.textContent || '{}'))
          ).dateRanges,
      )
      .toEqual(['1m|60'])
  }

  async retryChart() {
    await this.page.getByTestId('retry-chart').click()
  }

  async openBitcoinResearch() {
    await this.page.goto('/asset/BTC')
  }

  async officialBitcoinLink() {
    await expect(this.page.getByRole('link', { name: /Official project/ })).toHaveAttribute(
      'href',
      'https://bitcoin.org/',
    )
  }

  async searchLiquidity() {
    await this.page.goto('/guide')
    await this.page.getByTestId('glossary-search').fill('liquidity')
  }

  async liquidityHeading() {
    await expect(this.page.getByRole('heading', { name: 'Liquidity', exact: true })).toBeVisible()
  }

  async openFirstQuestion() {
    await this.page.getByTestId('faq-0').click()
  }

  async providerExplanation() {
    await expect(
      this.page.getByText('Providers aggregate different venues', { exact: false }),
    ).toBeVisible()
  }

  async filterBitcoinCoreNews() {
    await this.page.goto('/news')
    await this.page.getByTestId('news-source').selectOption('Bitcoin Core')
  }

  async bitcoinCoreNews() {
    await expect(this.page.locator('.news-list li').first()).toContainText('Bitcoin Core')
  }

  async searchMissingHeadline() {
    await this.page.getByTestId('news-search').fill('no-such-headline-xyz')
  }

  async noMatchingHeadlines() {
    await expect(
      this.page.getByText('No matching headlines. Try another publisher or search.'),
    ).toBeVisible()
  }

  async openReducedMotionMarket() {
    await this.page.setViewportSize({ width: 320, height: 800 })
    await this.page.emulateMedia({ reducedMotion: 'reduce' })
    await this.page.goto('/')
  }

  async reducedMotionLayout() {
    expect(await this.page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    )
    await expect(this.page.locator('.brand-avatar').first()).toHaveCSS('animation-name', 'none')
  }
}
