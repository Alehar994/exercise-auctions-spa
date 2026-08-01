export const auctionTypes = [
  'Request',
  'Up',
  'Down',
  'FixPrice',
] as const



// статус пользователя в аукционе
export const auctionStatuses = [
  'NotParticipating',
  'Leading',
  'Losing',
  'OnPending',
  'Confirmed',
  'ChoosingWinner',
  'Winner',
  'Accepted',
  'Unknown',
] as const



// статус самого аукциона
export const auctionTradingStatuses = [
  'Planning',
  'Auction',
  'DeterminateWinner',
  'WaitDeal',
  'InProgress',
  'Finished',
  'Stopped',
  'Canceled',
  'Unknown',
] as const



export const auctionStatusMap = {

  Planning:1,

  Auction:2,

  DeterminateWinner:3,

  WaitDeal:4,

  InProgress:5,

  Finished:6,

  Stopped:7,

  Canceled:8,

  Unknown:9,

} as const