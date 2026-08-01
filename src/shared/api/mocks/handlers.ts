import {
  http,
  HttpResponse,
} from 'msw'

import {
  db,
} from './db'

import {
  saveMockState,
} from './storage'

import {
  mapAuctionsDetailsToListItems,
} from '../mappers/auction-list.mapper'



const auctionStatusMap = {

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




export const handlers = [



  http.get(
    '/auctions/:auctionUuid',
    ({ params }) => {


      const auction =
        db.auctions.find(
          item =>
            item.main.order_uid === params.auctionUuid
        )



      if (!auction) {

        return HttpResponse.json(
          {
            message:'Auction not found',
          },
          {
            status:404,
          },
        )

      }



      return HttpResponse.json(
        auction,
      )

    },
  ),





  http.post(
    '/auctions/list',
    async ({ request }) => {


      const body =
        await request.json() as {


          page?: number

          per_page?: number


          cargo_num?: string


          load_city?: string


          unload_city?: string


          auc_type?: string[]


          // статус участия пользователя
          status?: string[]


          // статус самого аукциона
          statuses?: number[]


          is_available?: boolean


          is_bidder?: boolean


          current_price_from?: number


          current_price_to?: number


        }





      const page =
        body.page ?? 1



      const perPage =
        body.per_page ?? 20





      let filtered =
        mapAuctionsDetailsToListItems(
          db.auctions,
        )





      if(body.cargo_num){

        filtered =
          filtered.filter(
            auction =>
              auction.main?.cargo_num
                ?.includes(
                  body.cargo_num!,
                ),
          )

      }





      if(body.load_city){

        filtered =
          filtered.filter(
            auction =>
              auction.route?.load?.city ===
              body.load_city,
          )

      }





      if(body.unload_city){

        filtered =
          filtered.filter(
            auction =>
              auction.route?.unload?.city ===
              body.unload_city,
          )

      }





      if(
        body.auc_type &&
        body.auc_type.length > 0
      ){

        filtered =
          filtered.filter(
            auction =>
              body.auc_type!.includes(
                auction.main?.auc_type ?? '',
              ),
          )

      }





      // статус участия пользователя

      if(
        body.status &&
        body.status.length > 0
      ){

        filtered =
          filtered.filter(
            auction =>
              body.status!.includes(
                auction.trading?.status_mobile ?? '',
              ),
          )

      }





      // статус самого аукциона

      if(
        body.statuses &&
        body.statuses.length > 0
      ){


        filtered =
          filtered.filter(
            auction => {


              const status =
                auctionStatusMap[
                  auction.trading?.status as keyof typeof auctionStatusMap
                ]



              return body.statuses!.includes(
                status,
              )


            },
          )


      }





      if(body.is_available){

        filtered =
          filtered.filter(
            auction =>
              auction.trading?.can_set_bet === true,
          )

      }





      if(body.is_bidder){

        filtered =
          filtered.filter(
            auction =>
              auction.trading?.is_bidder === true,
          )

      }





      if(
        body.current_price_from !== undefined
      ){

        filtered =
          filtered.filter(
            auction =>
              (
                auction.trading?.price?.current ?? 0
              )
              >= body.current_price_from!,
          )

      }





      if(
        body.current_price_to !== undefined
      ){

        filtered =
          filtered.filter(
            auction =>
              (
                auction.trading?.price?.current ?? 0
              )
              <= body.current_price_to!,
          )

      }





      const total =
        filtered.length





      const lastPage =
        Math.ceil(
          total / perPage,
        )





      const start =
        (page - 1) * perPage





      const data =
        filtered.slice(
          start,
          start + perPage,
        )





      return HttpResponse.json({

        data,


        meta:{

          current_page:
            page,


          from:
            total
              ? start + 1
              : 0,


          last_page:
            lastPage || 1,


          per_page:
            perPage,


          to:
            start + data.length,


          total,

        },

      })


    },
  ),





  http.post(
    '/auctions/:auctionUuid/bets',
    async ({
      params,
      request,
    }) => {


      const auctionUuid =
        params.auctionUuid as string





      const {
        price,
      } =
        await request.json() as {
          price:number
        }





      const auction =
        db.auctions.find(
          item =>
            item.main.order_uid === auctionUuid,
        )





      if(!auction){

        return HttpResponse.json(

          {
            message:
              'Auction not found',
          },

          {
            status:404,
          },

        )

      }





      if(
        auction.trading.can_set_bet === false
      ){

        return HttpResponse.json(

          {
            message:
              'Ставка недоступна',
          },

          {
            status:422,
          },

        )

      }





      const currentPrice =
        auction.trading.price?.current ?? 0





      const step =
        auction.trading.price?.step ?? 1





      const minimumPrice =
        currentPrice + step





      if(
        price <= 0 ||
        price < minimumPrice
      ){

        return HttpResponse.json(

          {
            message:
              `Минимальная ставка ${minimumPrice}`,
          },

          {
            status:422,
          },

        )

      }





      if(
        auction.trading.price
      ){

        auction.trading.price.current =
          price

      }





      auction.trading.your = {

        ...auction.trading.your,


        bet:
          true,


        last_bet:
          price,


        last_bet_with_vat:
          price,


        win:
          false,

      }





      db.bets.push({

        id:
          db.bets.length + 1,


        auction_id:
          auction.main.id,


        created_at:
          new Date().toISOString(),


        subscriber_id:
          db.currentUser.subscriberId,


        organization_id:
          db.currentUser.organizationId,


        organization_name:
          db.currentUser.organizationName,


        organization_inn:
          db.currentUser.organizationInn,


        contact_name:
          db.currentUser.contactName,


        contact_phone:
          db.currentUser.contactPhone,


        price_with_vat:
          price,


        price_no_vat:
          price,


        is_rejected:
          false,


        is_counter:
          false,


        is_win:
          false,


        place:
          1,


        run_number:
          0,


        cancel_reason:
          '',

      })





      saveMockState(
        db,
      )





      return HttpResponse.json(

        {
          success:true,
        },

        {
          status:200,
        },

      )


    },
  ),





  http.get(
    '/auctions/:auctionUuid/bets',
    ({ params }) => {


      const auctionUuid =
        params.auctionUuid as string





      const auction =
        db.auctions.find(
          item =>
            item.main.order_uid === auctionUuid,
        )





      if(!auction){

        return HttpResponse.json(

          {
            message:
              'Auction not found',
          },

          {
            status:404,
          },

        )

      }





      const bets =
        db.bets.filter(

          bet =>
            bet.auction_id === auction.main.id,

        )





      return HttpResponse.json({

        bets,

      })


    },
  ),


]

