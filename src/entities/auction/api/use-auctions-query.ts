import {
  keepPreviousData,
  useQuery,
} from '@tanstack/react-query'

import {
  listAuctions,
} from '../../../shared/api/auctions.api'

import type {
  AuctionListRequest,
} from '../../../shared/api/contracts'

import {
  auctionKeys,
} from './auction.keys'


export function useAuctionsQuery(
  request: AuctionListRequest = {},
) {

  return useQuery({

    queryKey: auctionKeys.list(request),

    queryFn: () =>
      listAuctions(
        request,
      ),

    placeholderData:
      keepPreviousData,

  })

}