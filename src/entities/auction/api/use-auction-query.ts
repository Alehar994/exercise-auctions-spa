import { useQuery } from '@tanstack/react-query'
import {
  getAuction,
} from '../../../shared/api/auctions.api'
import type {
  AuctionUuid,
} from '../../../shared/api/contracts'
import {
  auctionKeys,
} from './auction.keys'


export function useAuctionQuery(
  auctionUuid: AuctionUuid,
) {

  return useQuery({
    queryKey: auctionKeys.detail(auctionUuid),

    queryFn:()=>getAuction(auctionUuid),
  })

}