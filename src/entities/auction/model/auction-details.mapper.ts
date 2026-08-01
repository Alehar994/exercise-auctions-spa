import type { AuctionDetails } from '../../../shared/api/contracts'
import type { AuctionDetailsModel } from './auction-details.model'


export function mapAuctionDetails(
  auction: AuctionDetails,
): AuctionDetailsModel {

  return {

    id: auction.main.id ?? 0,

    cargoNumber:
      auction.main.cargo_num ?? '',

    type:
      auction.main.auc_type ?? 'Unknown',

    status:
      auction.trading.status ?? 'Unknown',

    price:
      auction.trading.price?.current ?? null,

    canSetBet:
      auction.trading.can_set_bet ?? false,


    yourBet:
      auction.trading.your?.last_bet ?? null,


    isParticipating:
      auction.trading.your?.bet ?? false,

    noViewCargoPrice:
      auction.trading.no_view_cargo_price ?? false,

  }
}

