import {
  action_saveGuestFavorite,
  check_guestFavoritePersists,
} from '../../support/keywords/public-market.keywords'
import { serveGuestQuote } from '../../support/utils/resources/market-quotes'

describe('Public market', { tags: ['@smoke'] }, () => {
  it('retains a guest favorite when market data is unavailable', () => {
    const symbol = 'BTC'
    serveGuestQuote(symbol)
    action_saveGuestFavorite(symbol)
    check_guestFavoritePersists(symbol)
  })
})
