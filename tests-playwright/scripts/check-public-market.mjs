import { pathToFileURL } from 'node:url'
import { chromium } from '@playwright/test'

const marketUrl = 'https://www.cryptopricetrail.com/'
const maxAgeMinutes = 30
const minimumQuotes = 50

export async function checkMarket(page, now = Date.now) {
  let response
  try {
    response = await page.goto(marketUrl, { waitUntil: 'domcontentloaded', timeout: 20_000 })
  } catch (error) {
    throw new Error(`Could not load ${marketUrl}: ${error.message}`)
  }
  if (!response || !response.ok()) {
    throw new Error(`Market page returned HTTP ${response?.status() ?? 'no response'} at ${marketUrl}`)
  }
  if (new URL(response.url()).href !== marketUrl) {
    throw new Error(`Unexpected market destination: ${response.url()}`)
  }

  // Cloudflare serves the price and quote time in the public document, not via the legacy API.
  const quotes = await page.locator('#market-page-quotes tbody tr').evaluateAll(rows => rows.map(row => ({
    symbol: row.querySelector('th[scope="row"] a span')?.textContent?.trim(),
    price: row.querySelector('td:nth-of-type(2) data')?.getAttribute('value'),
    updated: row.querySelector('time')?.getAttribute('datetime'),
  })))
  if (quotes.length < minimumQuotes) {
    throw new Error(`Market page has ${quotes.length} quotes; expected at least ${minimumQuotes}`)
  }

  const symbols = new Set()
  const checkedAt = now()
  let oldest = checkedAt
  for (const { symbol, price, updated } of quotes) {
    if (!symbol || symbols.has(symbol)) throw new Error(`Missing or duplicate market symbol: ${symbol ?? '(missing)'}`)
    symbols.add(symbol)
    if (!price?.trim() || !Number.isFinite(Number(price)) || !(Number(price) > 0)) {
      throw new Error(`Invalid market price for ${symbol}`)
    }
    const stamp = Date.parse(updated ?? '')
    if (!Number.isFinite(stamp) || stamp > checkedAt + 5 * 60_000) {
      throw new Error(`Invalid quote time for ${symbol}: ${updated ?? '(missing)'}`)
    }
    if (checkedAt - stamp > maxAgeMinutes * 60_000) {
      throw new Error(`Stale quote for ${symbol}: ${updated} is more than ${maxAgeMinutes} minutes old`)
    }
    oldest = Math.min(oldest, stamp)
  }
  for (const required of ['BTC', 'ETH']) {
    if (!symbols.has(required)) throw new Error(`Market page missing ${required}`)
  }
  return { count: quotes.length, oldest: new Date(oldest).toISOString() }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const browser = await chromium.launch({
    ...(process.env.MARKET_CHROMIUM && { executablePath: process.env.MARKET_CHROMIUM }),
  })
  try {
    const page = await browser.newPage({ javaScriptEnabled: false })
    const result = await checkMarket(page)
    console.log(`Public market healthy: ${result.count} valid quotes; oldest ${result.oldest} at ${marketUrl}`)
  } finally {
    await browser.close()
  }
}
