import { z } from 'zod'

import {
  auctionStatuses,
  auctionTypes,
} from './auction-filter.options'


const tradingStatusSchema =
  z.enum(
    auctionStatuses,
  )


const auctionTypeSchema =
  z.enum(
    auctionTypes,
  )



export const auctionFilterSchema =
  z.object({

    page:
      z.coerce.number()
        .optional()
        .default(1),


    cargo_num:
      z.string()
        .optional(),


    auc_type:
      z.array(
        auctionTypeSchema,
      )
      .optional(),


    status:
      z.array(
        tradingStatusSchema,
      )
      .optional(),


    statuses:
      z.array(
        z.coerce.number(),
      )
      .optional(),


    load_city:
      z.string()
        .optional(),


    unload_city:
      z.string()
        .optional(),


    load_date_from:
      z.string()
        .optional(),


    load_date_to:
      z.string()
        .optional(),


    is_available:
      z.boolean()
        .optional(),


    is_bidder:
      z.boolean()
        .optional(),


    current_price_from:
      z.coerce.number()
        .optional(),


    current_price_to:
      z.coerce.number()
        .optional(),

  })


export type AuctionFilterValues =
  z.infer<typeof auctionFilterSchema>

  export const auctionSearchSchema =
  z.object({

    page:
      z.coerce.number()
        .optional()
        .default(1),


    cargo_num:
      z.string()
        .optional(),


    auc_type:
      z.union([
        auctionTypeSchema,
        z.array(auctionTypeSchema),
      ])
      .optional(),


    status:
      z.union([
        tradingStatusSchema,
        z.array(tradingStatusSchema),
      ])
      .optional(),


    statuses:
      z.union([
        z.coerce.number(),
        z.array(z.coerce.number()),
      ])
      .optional(),

  })