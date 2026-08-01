import type {
  AuctionListItem,
} from '../../../shared/api/contracts'
import type {
  AuctionCardViewModel,
} from './auction-card.vm'



export function mapAuctionListItemToCardVm(
  auction: AuctionListItem,
): AuctionCardViewModel {

 return {

    id:
      auction.main?.id ?? 0,


    auctionUuid:
      auction.main?.order_uid ?? '',


    cargoNumber:
      auction.main?.cargo_num ?? '',


    type:
      auction.main?.auc_type ?? 'Unknown',


    status:
      auction.trading?.status ?? 'Unknown',


    tradingStatus:
      auction.trading?.status_mobile ?? 'Unknown',


    loadCity:
      auction.route?.load?.city ?? '',


    unloadCity:
      auction.route?.unload?.city ?? '',


    weight:
      auction.cargo?.weight,


    volume:
      auction.cargo?.volume,


    bodyType:
      auction.cargo?.body_type ?? '',


    price:
      auction.trading?.price?.current,


    pricePerKm: auction.main?.price_per_km ?? undefined,


    hasBet:
      auction.trading?.your?.bet ?? false,


    canSetBet:
      auction.trading?.can_set_bet ?? false,

  }

}


