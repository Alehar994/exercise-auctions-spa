export interface AuctionCardViewModel {

  id:number

  auctionUuid:string


  cargoNumber:string

  type:string


  status:string

  tradingStatus:string


  loadCity:string

  unloadCity:string


  weight?:number

  volume?:number

  bodyType:string


  price?:number

  pricePerKm?:number


  hasBet:boolean

  canSetBet:boolean

}