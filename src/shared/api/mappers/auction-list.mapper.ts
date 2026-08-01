import type { AuctionDetails, AuctionListItem } from "../contracts"

type DetailTradingStatus =
  NonNullable<AuctionDetails['trading']>['status_mobile']
type ListTradingStatus =
  NonNullable<AuctionListItem['trading']>['status_mobile']

  export function mapTradingStatus(
  status: DetailTradingStatus,
): ListTradingStatus {

  if (
    status === 'OnPending' ||
    status === 'ChoosingWinner' ||
    status === 'Accepted'
  ) {
    return 'Unknown'
  }

  return status
}

export function mapAuctionDetailsToListItem(
 auction: AuctionDetails,
): AuctionListItem {

 const load = auction.routes.find(
   route => route.op_type === 'Loading'
 )

 const unload = auction.routes.find(
   route => route.op_type === 'Unloading'
 )

 return {
   main:{
  id:
    auction.main.id,

  cargo_num:
    auction.main.cargo_num,

  cargo_date:
    auction.main.cargo_date,

  order_uid:
    auction.main.order_uid,

  auc_type:
    auction.main.auc_type,

  created_at:
    auction.main.created_at,
},

   organizer:{
     subscriber_id:auction.organizer.subscriber_id,
     organization_id:auction.organizer.organization_id,
     organization_name:auction.organizer.organization_name,
     organization_inn:auction.organizer.organization_inn,
   },

   route:{
     load:{
       city:load?.location?.city_name,
     },

     unload:{
       city:unload?.location?.city_name,
     },
   },

   cargo:{
  body_type: auction.cargo.body_type,
  weight: auction.cargo.car?.weight ?? undefined,
  volume: auction.cargo.car?.volume ?? undefined,
},

   trading:{
  status:auction.trading.status,

  status_mobile:
    mapTradingStatus(
      auction.trading.status_mobile
    ),

  can_set_bet:
    auction.trading.can_set_bet,

  is_bidder:
    auction.trading.is_bidder,
     price:{
 current:
   auction.trading.price?.current ?? undefined,

 current_no_vat:
   auction.trading.price?.current_no_vat ?? undefined,
},
   },

   payment:{
     form:auction.payment.form,
     currency_code:auction.payment.currency_code,
   }
 }
}

export function mapAuctionsDetailsToListItems(
  auctions: AuctionDetails[],
): AuctionListItem[] {
  return auctions.map(mapAuctionDetailsToListItem)
}




