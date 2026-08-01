import {
  Link,
  useSearch,
} from '@tanstack/react-router'

import {
  useQueryClient,
} from '@tanstack/react-query'

import type {
  AuctionCardViewModel,
} from '../model/auction-card.vm'

import {
  getAuction,
} from '../../../shared/api/auctions.api'

import {
  auctionKeys,
} from '../api/auction.keys'

import styles from './auction-card.module.css'


interface Props {

  auction:
    AuctionCardViewModel

}



export function AuctionCard({
  auction,
}: Props) {


  const queryClient = useQueryClient()

  const search = useSearch({
  from:'/auctions',
})



  function handleMouseEnter() {

    queryClient.prefetchQuery({

      queryKey:
        auctionKeys.detail(
          auction.auctionUuid,
        ),


      queryFn:
        () =>
          getAuction(
            auction.auctionUuid,
          ),

    })

  }

  


  return (

    <article

      className={styles.card}

      onMouseEnter={
        handleMouseEnter
      }

    >


      <Link

  to="/auctions/$auctionUuid"

  params={{
    auctionUuid:
      auction.auctionUuid,
  }}

  search={search}

  className={styles.link}

>


        <div className={styles.header}>


          <div className={styles.cargo}>

            {auction.cargoNumber}

          </div>



          <span className={styles.badge}>

            {auction.type}

          </span>


        </div>




        <div className={styles.route}>

          {auction.loadCity}

          {' → '}

          {auction.unloadCity}

        </div>




        <div className={styles.meta}>


          <span>
            {auction.status}
          </span>


          <span>
            {auction.tradingStatus}
          </span>


        </div>




        <div className={styles.meta}>


          <span>
            {auction.bodyType}
          </span>


          <span>
            {auction.weight ?? '-'} т
          </span>


          <span>
            {auction.volume ?? '-'} м³
          </span>


        </div>




        <div className={styles.price}>

          {auction.price ?? '-'} ₽

        </div>



      </Link>




      {
        auction.hasBet && (

          <div className={styles.badge}>
            Моя ставка
          </div>

        )
      }





      <Link

        to="/auctions/$auctionUuid/bet"

        params={{
          auctionUuid:
            auction.auctionUuid,
        }}

        className={styles.button}

      >

        {
          auction.canSetBet

          ? 'Сделать ставку'

          : 'Ставка недоступна'

        }


      </Link>



    </article>

  )

}