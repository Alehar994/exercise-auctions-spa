import {
  auctionFilterSchema,
  type AuctionFilterValues,
} from './auction-filter.schema'


export function parseAuctionFilters(
  search: unknown,
): AuctionFilterValues {


  if(
    typeof search !== 'object' ||
    search === null
  ){

    return auctionFilterSchema.parse({})

  }



  const raw =
    search as Record<string, unknown>



  const normalized = {


    ...raw,


    auc_type:

      typeof raw.auc_type === 'string'

        ? [
            raw.auc_type,
          ]

        : Array.isArray(raw.auc_type)

          ? raw.auc_type

          : undefined,



    status:

      typeof raw.status === 'string'

        ? [
            raw.status,
          ]

        : Array.isArray(raw.status)

          ? raw.status

          : undefined,



    statuses:

      typeof raw.statuses === 'number'

        ? [
            raw.statuses,
          ]

        : typeof raw.statuses === 'string'

          ? [
              Number(raw.statuses),
            ]

          : Array.isArray(raw.statuses)

            ? raw.statuses

            : undefined,

  }



  const result =
    auctionFilterSchema.safeParse(
      normalized,
    )



  if(!result.success){

    console.log(
      result.error,
    )


    return auctionFilterSchema.parse({})

  }



  return result.data

}
