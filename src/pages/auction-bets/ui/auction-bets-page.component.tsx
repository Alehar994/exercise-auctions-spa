import { Link, useParams } from '@tanstack/react-router'
import { useAuctionBetsQuery } from '../../../entities/auction/api/use-auction-bets-query'
import { useAuctionQuery } from '../../../entities/auction/api/use-auction-query'
import styles from './auction-bets-page.module.css'
import { Skeleton } from '../../../shared/ui/skeleton/skeleton.component'


export function AuctionBetsPage() {

  const {
    auctionUuid,
  } = useParams({
    from:'/auctions/$auctionUuid/bets',
  })


  const betsQuery =
    useAuctionBetsQuery(
      auctionUuid,
    )


  const auctionQuery =
    useAuctionQuery(
      auctionUuid,
    )



  if(
    betsQuery.isLoading ||
    auctionQuery.isLoading
  ){

    return (

      <Skeleton
        count={5}
        height="90px"
      />

    )

  }



  if(
    betsQuery.error ||
    auctionQuery.error
  ){

    return <h1>Ошибка</h1>

  }



  if(
    auctionQuery.data?.hide_bets_history
  ){

    return (

      <main className={styles.page}>

        <h1 className={styles.title}>
          Ставки
        </h1>

        <div className={styles.empty}>
          История ставок скрыта
        </div>

      </main>

    )

  }



  const bets =
    betsQuery.data?.bets ?? []



  const participants =
    new Set(
      bets.map(
        bet =>
          bet.organization_id,
      ),
    ).size



  return (

    <main className={styles.page}>


      <h1 className={styles.title}>
        Ставки
      </h1>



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



        <Link
          className={styles.back}
          to="/auctions"
        >
          ← К списку
        </Link>


      </div>



      <div className={styles.empty}>

        Участников:
        {' '}
        {participants}

      </div>



      {
        bets.length === 0 && (

          <div className={styles.empty}>
            Ставок пока нет
          </div>

        )
      }



      <div className={styles.list}>


        {
          bets.map(
            bet => (

              <article
                key={bet.id}
                className={styles.item}
              >


                <div className={styles.organization}>

                  {bet.organization_name || 'Без названия'}

                </div>



                <div>

                  С НДС:
                  {' '}
                  {bet.price_with_vat ?? '-'}

                </div>



                <div>

                  Без НДС:
                  {' '}
                  {bet.price_no_vat ?? '-'}

                </div>



                <div>

                  Место:
                  {' '}
                  {bet.place ?? '-'}

                </div>



                <div>

                  {
                    bet.is_win
                      ? '🏆 Победитель'
                      : ''
                  }

                </div>



                {
                  bet.is_rejected && (

                    <div>

                      Ставка отменена

                      {
                        bet.cancel_reason && (
                          <>
                            :
                            {' '}
                            {bet.cancel_reason}
                          </>
                        )
                      }

                    </div>

                  )
                }



              </article>

            )
          )

        }


      </div>


    </main>

  )

}
