import type { components, operations } from './generated/openapi'

export type AuctionListRequest = components['schemas']['AuctionListRequest']
export type AuctionListResponse = components['schemas']['AuctionListResponseBase']
export type AuctionListItem = components['schemas']['AuctionListItem']
export type AuctionDetails = components['schemas']['AuctionShowResponse']
export type BetListResponse = components['schemas']['BetListResponse']
export type Bet = components['schemas']['BetItem']
export type SetBetRequest = components['schemas']['SetBetRequest']
export type ApiProblem = components['schemas']['ProblemDetail']
export type ValidationProblem = components['schemas']['ValidationProblem']

export type AuctionUuid = operations['getAuction']['parameters']['path']['auctionUuid']
export type ListBetsQuery = NonNullable<operations['listBets']['parameters']['query']>
