import type {
  AuctionDetails,
  AuctionUuid,
  AuctionListRequest,
  AuctionListResponse,
  SetBetRequest,
  BetListResponse
} from './contracts'


export async function getAuction(
  auctionUuid: AuctionUuid,
): Promise<AuctionDetails> {

  const response = await fetch(
    `/auctions/${auctionUuid}`,
  )

  if (!response.ok) {
    throw new Error('Failed to fetch auction')
  }

  return response.json()
}



export async function listAuctions(
  request: AuctionListRequest = {},
): Promise<AuctionListResponse> {

  const response = await fetch(
    '/auctions/list',
    {
      method: 'POST',

      headers:{
        'Content-Type':'application/json',
      },

      body: JSON.stringify(request),
    },
  )

  if (!response.ok) {
    throw new Error('Failed to fetch auctions')
  }

  return response.json()
}



export async function setBet(
  auctionUuid: AuctionUuid,
  request: SetBetRequest,
): Promise<void> {

  const response = await fetch(
    `/auctions/${auctionUuid}/bets`,
    {
      method:'POST',

      headers:{
        'Content-Type':'application/json',
      },

      body:JSON.stringify(request),
    },
  )

  if (!response.ok) {
    throw new Error('Failed to set bet')
  }
}



export async function getAuctionBets(
  auctionUuid: AuctionUuid,
): Promise<BetListResponse> {

  const response = await fetch(
    `/auctions/${auctionUuid}/bets`,
  )

  if (!response.ok) {
    throw new Error(
      'Failed to fetch auction bets'
    )
  }

  return response.json()
}