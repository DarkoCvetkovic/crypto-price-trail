import { expect, type Page } from '@playwright/test'
import { serveMarketQuotes } from './market-quotes'
import { researchQuotes } from './research-quotes'

function bitcoin(price: number, time = Date.now()) {
  return { name: 'Bitcoin', symbol: 'BTC', price, change: 0, updated: new Date(time).toISOString() }
}
type Quote = ReturnType<typeof bitcoin>
export class MarketEnvironment {
  constructor(readonly page: Page) {}
  private start = new Date('2026-12-01T12:00:00Z')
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
    this.quotes[0].price = 300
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
    const snapshotTime = '2026-12-01T12:00:00.000Z'
    await page.clock.setFixedTime(new Date(snapshotTime))
    await serveMarketQuotes(page, snapshotTime)
  }
}
