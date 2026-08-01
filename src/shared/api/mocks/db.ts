import { auctionsDetails } from './fixtures/auctions.fixture'
import { currentUser } from './fixtures/current-user'
import { loadMockState } from './storage'

import type {
  AuctionDetails,
  Bet,
} from '../contracts'


interface MockDb {

  auctions: AuctionDetails[]

  bets: Bet[]

  currentUser: typeof currentUser

}


const saved =
  loadMockState<MockDb>()


export const db: MockDb =
  saved ?? {

    auctions: [
      ...auctionsDetails,
    ],

    bets: [],

    currentUser,

  }