import { publicMarketPage } from '../pages/public-market'

export function action_saveGuestFavorite(symbol: string) {
  cy.log(`Find and favorite ${symbol} as a guest`)
  publicMarketPage.open()
  publicMarketPage.find(symbol)
  publicMarketPage.favorite(symbol)
}

export function check_guestFavoritePersists(symbol: string) {
  cy.log(`Verify ${symbol} remains on the watchlist after reload`)
  publicMarketPage.reload()
  publicMarketPage.openWatchlist()
  publicMarketPage.verifyAssetVisible(symbol)
}
