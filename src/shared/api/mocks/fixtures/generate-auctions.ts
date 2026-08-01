import type { AuctionDetails } from '../../contracts'
import { auction001 } from './auction-001.fixture'


const auctionTypes = [
  'Down',
  'Up',
  'Request',
  'FixPrice',
] as const


const tradingStatuses = [
  'NotParticipating',
  'Leading',
  'Losing',
  'Winner',
  'Confirmed',
] as const


const loadCities = [
  'Москва',
  'Пермь',
  'Екатеринбург',
  'Казань',
  'Самара',
] as const


const unloadCities = [
  'Санкт-Петербург',
  'Москва',
  'Уфа',
  'Тула',
  'Новосибирск',
] as const


const organizations = [
  'ООО Логистика',
  'ООО Транс-Сервис',
  'ООО Север-Транс',
  'ООО АвтоГруз',
] as const



export function generateAuctions(
  count:number,
): AuctionDetails[] {


  return Array.from({
    length: count,
  }).map((_, index) => {


    const auctionType =
      auctionTypes[
        index % auctionTypes.length
      ]


    const status =
      tradingStatuses[
        index % tradingStatuses.length
      ]


    const loadCity =
      loadCities[
        index % loadCities.length
      ]


    const unloadCity =
      unloadCities[
        index % unloadCities.length
      ]


    const organization =
      organizations[
        index % organizations.length
      ]


    const price =
      20000 + index * 1500


    return {

      ...auction001,


      main:{
        ...auction001.main,

        id:
          1000 + index,


        order_uid:
          `a0000001-0000-4000-8000-${String(index).padStart(12,'0')}`,


        cargo_num:
          `ГР-${String(index).padStart(7,'0')}`,


        auc_type:
          auctionType,


        created_at:
          new Date(
            2026,
            6,
            1 + index % 28,
          ).toISOString(),

      },


      organizer:{
        ...auction001.organizer,

        organization_name:
          organization,

      },


      cargo:{
        ...auction001.cargo,

        weight:
          5 + (index % 20),

        volume:
          20 + (index % 60),

        body_type:
          index % 2 === 0
            ? 'тентованный'
            : 'рефрижератор',

      },


      trading:{
        ...auction001.trading,


        status_mobile:
          status,


        is_bidder:
          index % 3 === 0,


        can_set_bet:
          index % 2 === 0,


        price:{
          ...auction001.trading.price,

          current:
            price,

          current_no_vat:
            Math.round(
              price / 1.2,
            ),

        },


        your:{
          ...auction001.trading.your,

          bet:
            index % 3 === 0,

          last_bet:
            index % 3 === 0
              ? price - 1000
              : null,

        },

      },


      routes:
        auction001.routes.map(
          (route, routeIndex) => ({

            ...route,

            location:{
              ...route.location,

              city_name:
                routeIndex === 0
                  ? loadCity
                  : unloadCity,

            },


          }),
        ),


    }

  })

}