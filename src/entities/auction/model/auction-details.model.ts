export interface AuctionDetailsModel {

  id:number

  cargoNumber:string

  type:string

  status:string

  price:number|null

  noViewCargoPrice:boolean

  canSetBet:boolean

  yourBet:number|null

  isParticipating:boolean

}