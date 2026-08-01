import {
  Link,
  useNavigate,
  useParams,
  useSearch,
} from '@tanstack/react-router'

import {
  useSetBetMutation,
} from '../../../entities/auction/api/use-set-bet-mutation'

import {
  useAuctionQuery,
} from '../../../entities/auction/api/use-auction-query'


import {
  useForm,
} from 'react-hook-form'


import {
  zodResolver,
} from '@hookform/resolvers/zod'


import {
  createAuctionBetSchema,
  type AuctionBetFormInput,
  type AuctionBetFormValues,
} from '../model/auction-bet.schema'


import styles from './auction-bet-page.module.css'



export function AuctionBetPage() {


  const {
    auctionUuid,
  } = useParams({
    from:'/auctions/$auctionUuid/bet',
  })


  const navigate =
    useNavigate()



  const search =
    useSearch({
      from:'/auctions/$auctionUuid/bet',
    })



  const {
    data:auction,
    isLoading,
  } =
    useAuctionQuery(
      auctionUuid,
    )



  const mutation =
    useSetBetMutation(
      auctionUuid,
    )



  const currentPrice =
    auction?.trading.price?.current ?? 0



  const step =
    auction?.trading.price?.step ?? 1



  const schema =
  createAuctionBetSchema(
    currentPrice,
    step,
    auction?.trading.price?.max,
  )



  const {
    register,
    handleSubmit,
    formState:{
      errors,
    },
  } =
    useForm<
      AuctionBetFormInput,
      unknown,
      AuctionBetFormValues
    >({

      resolver:
        zodResolver(schema),


      defaultValues:{
        price:
          currentPrice + step,
      },

    })




  function onSubmit(
    values:AuctionBetFormValues,
  ){

    mutation.mutate(
      values.price,
    )

  }



  if(isLoading){

    return (

      <main className={styles.page}>

        <section className={styles.card}>

          Загрузка...

        </section>

      </main>

    )

  }




  return (

    <main className={styles.page}>


      <section className={styles.card}>


        <div className={styles.actions}>


          <Link

            className={styles.back}

            to="/auctions/$auctionUuid"

            params={{
              auctionUuid,
            }}

          >
            ← К деталям

          </Link>


          <button

            className={styles.back}

            onClick={() =>
              navigate({
                to:'/auctions',
                search,
              })
            }

          >

            ← К списку

          </button>


        </div>


        <h1 className={styles.title}>

          Установить ставку

        </h1>


        <form

          className={styles.form}

          onSubmit={
            handleSubmit(
              onSubmit,
            )
          }

        >


          <div className={styles.info}>


            <p>
              Текущая ставка:
              {' '}
              {currentPrice} ₽
            </p>


            <p>
              Минимальная ставка:
              {' '}
              {currentPrice + step} ₽
            </p>
            

            {
  auction?.trading.price?.max && (

    <p>
      Максимальная ставка:
      {' '}
      {auction.trading.price.max} ₽
    </p>

  )
}

            <p>
              Шаг:
              {' '}
              {step} ₽
            </p>


          </div>


          <input

            className={styles.input}

            type="number"

            {...register('price')}

          />


          {
            errors.price && (

              <p className={styles.error}>

                {errors.price.message}

              </p>

            )
          }


          <button

            className={styles.button}

            disabled={
              mutation.isPending
            }

          >

            {
              mutation.isPending
                ? 'Отправка...'
                : 'Сделать ставку'
            }

          </button>

        </form>

      </section>

    </main>

  )

}
