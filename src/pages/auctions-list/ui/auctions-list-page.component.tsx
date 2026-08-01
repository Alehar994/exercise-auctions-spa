import {
  useNavigate,
  useSearch,
} from '@tanstack/react-router'


import {
  mapAuctionListItemToCardVm,
} from '../../../entities/auction/model/auction-card.mapper'


import {
  AuctionCard,
} from '../../../entities/auction/ui/auction-card.component'


import {
  useAuctionsQuery,
} from '../../../entities/auction/api/use-auctions-query'


import {
  parseAuctionFilters,
} from '../../../features/auction-filter/model/auction-filter.parser'


import {
  AuctionFilterForm,
} from '../../../features/auction-filter/ui/auction-filter-form.component'


import {
  Skeleton,
} from '../../../shared/ui/skeleton/skeleton.component'


import styles from './auctions-list-page.module.css'
import { Pagination } from '../../../shared/ui/pagination/pagination.component'



export function AuctionsListPage() {


  const navigate =
    useNavigate()


  const search =
    useSearch({
      from:'/auctions',
    })


  const filters =
    parseAuctionFilters(
      search,
    )



  const query =
    useAuctionsQuery({

      per_page:20,

      ...filters,

    })



  const meta =
    query.data?.meta


  const currentPage =
    meta?.current_page ?? 1


  const lastPage =
    meta?.last_page ?? 1



  if(query.isLoading){

return (
  <div>

    <Skeleton
      count={3}
      width="300px"
      height="120px"
    />

  </div>
)

}



  if(query.error){

    return (

      <h1>
        Ошибка загрузки
      </h1>

    )

  }



  const auctions =
    query.data?.data?.map(
      mapAuctionListItemToCardVm,
    )
    
    

  if(
  auctions &&
  auctions.length === 0
){
  return (
    <div className={styles.page}>

      <h1 className={styles.title}>
        Список аукционов
      </h1>

      <AuctionFilterForm />

      <div className={styles.empty}>
        Аукционов нет
      </div>

    </div>
  )
}


  return (
  <div className={styles.page}>

    <h1 className={styles.title}>
      Список аукционов
    </h1>


    <div className={styles.content}>

      <AuctionFilterForm />


      <div className={styles.list}>

        {
          auctions?.map(
            auction => (

              <AuctionCard
                key={auction.id}
                auction={auction}
              />

            ),
          )
        }

      </div>


      <Pagination

  currentPage={
    currentPage
  }

  lastPage={
    lastPage
  }

  onChange={
    page =>
      navigate({
        to:'/auctions',
        search:{
          ...search,
          page,
        },
      })
  }

/>


    </div>

  </div>
)

}