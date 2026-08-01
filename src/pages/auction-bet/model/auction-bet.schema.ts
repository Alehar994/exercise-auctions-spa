import { z } from 'zod'


export function createAuctionBetSchema(
  currentPrice:number,
  step:number,
  maxPrice?:number | null,
) {

  const minPrice =
    currentPrice + step


  let priceSchema =
    z.coerce
      .number({
        message:
          'Введите сумму ставки',
      })

      .positive(
        'Ставка должна быть больше 0',
      )

      .min(
        minPrice,
        `Минимальная ставка ${minPrice}`,
      )


  if (
    maxPrice !== undefined &&
    maxPrice !== null
  ) {

    priceSchema =
      priceSchema.max(
        maxPrice,
        `Максимальная ставка ${maxPrice}`,
      )

  }


  return z.object({

    price:
      priceSchema,

  })

}


export type AuctionBetFormInput =
 z.input<
   ReturnType<typeof createAuctionBetSchema>
 >


export type AuctionBetFormValues =
 z.output<
   ReturnType<typeof createAuctionBetSchema>
 >