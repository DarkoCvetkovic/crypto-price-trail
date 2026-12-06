import { expect, type Page } from '@playwright/test'
import { serveMarketQuotes } from './market-quotes'
import { researchQuotes } from './research-quotes'

function bitcoin(price: number, time = Date.now()) {
  return { name: 'Bitcoin', symbol: 'BTC', price, change: 0, updated: new Date(time).toISOString() }
}
type Quote = ReturnType<typeof bitcoin>
export class MarketEnvironment {
  constructor(readonly page: Page) {}
  private start = new Date()
  private quotes: Quote[] = []
  private offline = false
  private errors: string[] = []
  private chartRequests = 0
  private routeQuotes() {
    return this.page.route('**/api/public/market', r =>
      this.offline ? r.fulfill({ status: 503 }) : r.fulfill({ json: this.quotes }),
    )
  }
  serveResearchQuotes() {
    return this.page.route('**/api/public/market', r => r.fulfill({ json: researchQuotes }))
  }
  async serveGuestQuotes() {
    const { page } = this
    await serveMarketQuotes(page)
  }

  serveBusinessMarket() {
    const updated = new Date().toISOString()
    return this.page.route('**/api/public/market', r =>
      r.fulfill({
        json: [
          { name: 'Ethereum', symbol: 'ETH', price: 50, change: -2, rank: 1, updated },
          { name: 'Solana', symbol: 'SOL', price: 100, change: 0, rank: 2, updated },
          { name: 'Bitcoin', symbol: 'BTC', price: 200, change: 3, rank: 3, updated },
        ],
      }),
    )
  }

  async serveStaleQuote() {
    const { page } = this
    await page.route('**/api/public/market', r =>
      r.fulfill({
        json: [
          {
            name: 'Bitcoin',
            symbol: 'BTC',
            price: 2,
            change: null,
            updated: '2020-01-01T00:00:00Z',
          },
        ],
      }),
    )
  }

  async serveConversionPair() {
    const { page } = this
    await page.route('**/api/public/market', r =>
      r.fulfill({
        json: [
          {
            symbol: 'BTC',
            name: 'Bitcoin',
            price: 200,
            change: 3,
            updated: new Date().toISOString(),
          },
          {
            symbol: 'ETH',
            name: 'Ethereum',
            price: 50,
            change: -2,
            updated: new Date().toISOString(),
          },
        ],
      }),
    )
  }

  async serveHoldingQuote() {
    this.quotes = [bitcoin(200)]
    await this.routeQuotes()
  }

  repriceHolding() {
    // A genuine reprice is a new quote, not another price for the same instant.
    const previous = this.quotes[0]
    if (!previous) throw new Error('Seed the first holding quote before repricing')
    this.quotes = [bitcoin(300, Date.parse(previous.updated) + 1_000)]
  }

  async serveConverterQuote() {
    const { page } = this
    await page.route('**/api/public/market', r =>
      r.fulfill({
        json: [
          {
            name: 'Bitcoin',
            symbol: 'BTC',
            price: 250,
            change: 0,
            updated: new Date().toISOString(),
          },
        ],
      }),
    )
  }

  async serveFlatMarket() {
    const { page } = this
    const updated = new Date().toISOString()
    await page.route('**/api/public/market', r =>
      r.fulfill({
        json: [
          { name: 'Bitcoin', symbol: 'BTC', price: 250, change: 0, updated },
          { name: 'Ethereum', symbol: 'ETH', price: 25, change: null, updated },
        ],
      }),
    )
  }

  async startLiveFeed() {
    const { page } = this
    await page.clock.install({ time: this.start })
    this.quotes = [bitcoin(100, this.start.getTime())]
    await this.routeQuotes()
  }

  async interruptFeed() {
    const { page } = this
    this.offline = true
    await page.clock.fastForward('11:00')
  }

  async recoverFeed() {
    const { page } = this
    this.offline = false
    this.quotes = [bitcoin(125, this.start.getTime() + 16 * 60000)]
    await page.clock.fastForward('05:00')
  }

  async startOffline() {
    const { page } = this
    await page.clock.install()
    this.offline = true
    this.quotes = [{ ...bitcoin(321), change: 1 }]
    await this.routeQuotes()
  }

  async restoreOnRetry() {
    const { page } = this
    this.offline = false
    await page.clock.fastForward(30000)
  }

  goOffline() {
    this.offline = true
  }

  async seedHoldings() {
    const { page } = this
    await page.addInitScript(() =>
      localStorage.setItem(
        'crypto-price-trail-units',
        JSON.stringify({ BTC: 2, UNKNOWN: 5, ETH: 1 }),
      ),
    )
  }

  async seedMalformedState() {
    const { page } = this

    page.on('pageerror', e => this.errors.push(e.message))
    await page.addInitScript(() => {
      localStorage.setItem(
        'crypto-price-trail-last-visit',
        JSON.stringify({
          savedAt: '2026-12-02T09:00:00Z',
          coins: [
            null,
            { symbol: 'BTC', price: 100, updated: '2026-12-02T09:00:00Z' },
            { symbol: 'ETH', price: 1, updated: 'bad' },
          ],
        }),
      )
      localStorage.setItem(
        'crypto-price-trail-observations',
        JSON.stringify({ BTC: [null, {}, { time: 1, price: 0 }], ETH: {} }),
      )
      localStorage.setItem('crypto-price-trail-stars', '{}')
      localStorage.setItem('crypto-price-trail-units', '[]')
    })
  }

  noPageErrors() {
    expect(this.errors).toEqual([])
  }

  async simulateChartFailure() {
    const { page } = this

    await page.route('https://s3.tradingview.com/**', r => {
      this.chartRequests++
      return r.abort()
    })
  }

  noChartRequests() {
    expect(this.chartRequests).toBe(0)
  }

  async chartRequestsRetried() {
    await expect.poll(() => this.chartRequests).toBeGreaterThan(3)
  }

  async freezeGuestQuotes() {
    const { page } = this
    const snapshotTime = new Date().toISOString()
    await page.clock.setFixedTime(new Date(snapshotTime))
    await serveMarketQuotes(page, snapshotTime)
  }
  private quoteRegression = {
    cache: bitcoin(100, Date.now() - 120_000),
    baseline: bitcoin(110, Date.now() - 60_000),
    newestObservation: { time: Date.now(), price: 115 },
  }

  async seedQuoteRegression() {
    const { cache, baseline, newestObservation } = this.quoteRegression
    this.quotes = [bitcoin(50, Date.parse(cache.updated) - 60_000)]
    await this.routeQuotes()
    await this.page.addInitScript(
      seed => {
        localStorage.setItem('crypto-price-trail-provider-quotes-v1', JSON.stringify([seed.cache]))
        localStorage.setItem(
          'crypto-price-trail-last-visit',
          JSON.stringify({
            savedAt: seed.baseline.updated,
            coins: [seed.baseline],
          }),
        )
        localStorage.setItem(
          'crypto-price-trail-observations',
          JSON.stringify({ BTC: [seed.newestObservation] }),
        )
      },
      { cache, baseline, newestObservation },
    )
  }

  async verifyQuoteRegressionStorage() {
    const stored = await this.page.evaluate(() => ({
      cache: JSON.parse(localStorage.getItem('crypto-price-trail-provider-quotes-v1') ?? '[]'),
      baseline: JSON.parse(localStorage.getItem('crypto-price-trail-last-visit') ?? '{}'),
      observations: JSON.parse(localStorage.getItem('crypto-price-trail-observations') ?? '{}'),
    }))
    expect(stored.cache).toEqual([this.quoteRegression.cache])
    expect(stored.baseline.coins[0].updated).toBe(this.quoteRegression.baseline.updated)
    expect(stored.observations.BTC.at(-1)).toEqual(this.quoteRegression.newestObservation)
  }

  updateQuoteRegression() {
    this.quotes = [bitcoin(120, Date.now() + 1000)]
  }

  async replacePublishedQuote() {
    const previous = await this.page.evaluate(() => {
      const visit = JSON.parse(localStorage.getItem('crypto-price-trail-last-visit') ?? '{}')
      return visit.coins?.find((coin: { symbol: string }) => coin.symbol === 'BTC')
    })
    expect(previous?.price).toBeGreaterThan(0)
    this.quotes = [bitcoin(previous.price * 1.1)]
    this.offline = false
  }
}
