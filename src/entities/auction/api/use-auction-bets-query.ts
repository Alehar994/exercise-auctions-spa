import { useQuery } from '@tanstack/react-query'
import {
  getAuctionBets,
} from '../../../shared/api/auctions.api'

import type {
  AuctionUuid,
} from '../../../shared/api/contracts'
import { auctionKeys } from './auction.keys'


export function useAuctionBetsQuery(
  auctionUuid: AuctionUuid,
) {

  return useQuery({

    queryKey:
    auctionKeys.bets(
    auctionUuid,
  ),


    queryFn:()=>(
      getAuctionBets(
        auctionUuid,
      )
    ),

  })

}