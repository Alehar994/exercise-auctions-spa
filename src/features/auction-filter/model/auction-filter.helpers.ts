import type {
  AuctionFilterValues,
} from '../model/auction-filter.schema'


export function cleanAuctionFilters(
  values: AuctionFilterValues,
) {

  const result:
    Record<string, unknown> = {}



  Object.entries(values)
    .forEach(
      ([key,value]) => {


        if(value === undefined) {
          return
        }


        if(value === '') {
          return
        }


        if(value === false) {
          return
        }



        if(
          key === 'auc_type' ||
          key === 'status' ||
          key === 'statuses'
        ){

          if(
            Array.isArray(value) &&
            value.length > 0
          ){

            result[key] =
              value[0]

          }
          return
        }



        result[key] =
          value

      },
    )


  return result

}