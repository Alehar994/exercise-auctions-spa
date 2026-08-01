import { Link, useNavigate, useParams, useSearch } from '@tanstack/react-router'
import { useAuctionQuery } from '../../../entities/auction/api/use-auction-query'
import { mapAuctionDetails } from '../../../entities/auction/model/auction-details.mapper'
import styles from './auction-details-page.module.css'
import { Skeleton } from '../../../shared/ui/skeleton/skeleton.component'



export function AuctionDetailsPage() {

  const {
    auctionUuid,
  } = useParams({
    from:'/auctions/$auctionUuid',
  })


  const {
  data,
  isLoading,
  error,
} = useAuctionQuery(auctionUuid)

  const navigate = useNavigate()


const search = useSearch({
  from:'/auctions/$auctionUuid',
})


  if(isLoading){

return (

  <div>

    <Skeleton
      width="180px"
      height="40px"
    />


    <br />


    <Skeleton
      height="300px"
    />

  </div>

)

}


  if(error){
    return (
      <h1>
        Ошибка загрузки
      </h1>
    )
  }


  const auction =
  data
    ? mapAuctionDetails(data)
    : null


  return (
  <main className={styles.page}>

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


    <h1 className={styles.title}>
      Детали аукциона
    </h1>


    <section className={styles.card}>


  {/* Основная информация */}

  <div className={styles.section}>

    <h2 className={styles.subtitle}>
      Основная информация
    </h2>


    <div className={styles.row}>

      <span className={styles.label}>
        Номер
      </span>

      <span className={styles.value}>
        {auction?.cargoNumber}
      </span>

    </div>



    <div className={styles.row}>

      <span className={styles.label}>
        Тип
      </span>

      <span className={styles.value}>
        {auction?.type}
      </span>

    </div>



    <div className={styles.row}>

  <span className={styles.label}>
    Цена
  </span>

  <span className={styles.price}>
  {
    auction?.noViewCargoPrice
      ? 'Цена скрыта'
      : `${auction?.price ?? '-'} ₽`
  }
</span>

</div>


  </div>


  {/* Организатор */}

  <div className={styles.section}>


    <h2 className={styles.subtitle}>
      Организатор
    </h2>



    <div className={styles.row}>

      <span className={styles.label}>
        Компания
      </span>

      <span className={styles.value}>
        {data?.organizer.organization_name}
      </span>

    </div>



    <div className={styles.row}>

      <span className={styles.label}>
        ИНН
      </span>

      <span className={styles.value}>
        {data?.organizer.organization_inn}
      </span>

    </div>



    <div className={styles.row}>

      <span className={styles.label}>
        КПП
      </span>

      <span className={styles.value}>
        {data?.organizer.organization_kpp}
      </span>

    </div>


  </div>


  {/* Маршрут */}

  <div className={styles.section}>


    <h2 className={styles.subtitle}>
      Маршрут
    </h2>



    {
      data?.routes.map(
        route => (

          <div
            key={route.row_num}
            className={styles.routeCard}
          >


            <div className={styles.row}>


              <span className={styles.label}>
                Тип
              </span>


              <span className={styles.value}>
                {
                  route.op_type === 'Loading'
                    ? 'Погрузка'
                    : 'Выгрузка'
                }
              </span>


            </div>




            <div className={styles.row}>


              <span className={styles.label}>
                Город
              </span>


              <span className={styles.value}>
                {route.location?.city_name}
              </span>


            </div>





            <div className={styles.row}>


              <span className={styles.label}>
                Адрес
              </span>


              <span className={styles.value}>
                {route.location?.loading_address}
              </span>


            </div>





            <div className={styles.row}>


              <span className={styles.label}>
                Дата
              </span>


              <span className={styles.value}>
                {
                  route.start_date
                    ? new Date(
                        route.start_date,
                      ).toLocaleString()
                    : '-'
                }
              </span>


            </div>



          </div>

        ),
      )
    }


  </div>


{/* Груз */}

<div className={styles.section}>

  <h2 className={styles.subtitle}>
    Груз
  </h2>



  <div className={styles.row}>

    <span className={styles.label}>
      Тип кузова
    </span>

    <span className={styles.value}>
      {data?.cargo.body_type ?? '-'}
    </span>

  </div>



  <div className={styles.row}>

    <span className={styles.label}>
      Вес
    </span>

    <span className={styles.value}>
      {
        data?.cargo.car?.weight
          ? `${data.cargo.car.weight} т`
          : '-'
      }
    </span>

  </div>



  <div className={styles.row}>

    <span className={styles.label}>
      Объем
    </span>

    <span className={styles.value}>
      {
        data?.cargo.car?.volume
          ? `${data.cargo.car.volume} м³`
          : '-'
      }
    </span>

  </div>




  <div className={styles.row}>

    <span className={styles.label}>
      Расстояние
    </span>

    <span className={styles.value}>
      {
        data?.cargo.distance
          ? `${data.cargo.distance} км`
          : '-'
      }
    </span>

  </div>




  {
    data?.cargo.temp_from !== null &&
    data?.cargo.temp_from !== undefined && (

      <div className={styles.row}>

        <span className={styles.label}>
          Температура
        </span>


        <span className={styles.value}>

          {data.cargo.temp_from}

          {' ... '}

          {data.cargo.temp_to}

          {' °C'}

        </span>

      </div>

    )
  }





  <div className={styles.row}>

    <span className={styles.label}>
      Международный
    </span>


    <span className={styles.value}>

      {
        data?.cargo.is_international
          ? 'да'
          : 'нет'
      }

    </span>


  </div>





  <div className={styles.row}>

    <span className={styles.label}>
      Количество машин
    </span>


    <span className={styles.value}>

      {
        data?.cargo.truck_count ?? '-'
      }

    </span>


  </div>



</div>


{/* Оплата */}

<div className={styles.section}>

  <h2 className={styles.subtitle}>
    Оплата
  </h2>



  <div className={styles.row}>

    <span className={styles.label}>
      Форма оплаты
    </span>


    <span className={styles.value}>
      {
        data?.payment.form ?? '-'
      }
    </span>


  </div>



  <div className={styles.row}>

    <span className={styles.label}>
      Условия
    </span>


    <span className={styles.value}>
      {
        data?.payment.condition ?? '-'
      }
    </span>


  </div>




  <div className={styles.row}>

    <span className={styles.label}>
      Отсрочка
    </span>


    <span className={styles.value}>

      {
        data?.payment.delay
          ? `${data.payment.delay} дней`
          : '-'
      }

    </span>


  </div>




  <div className={styles.row}>

    <span className={styles.label}>
      Предоплата
    </span>


    <span className={styles.value}>
      {
        data?.payment.prepay ?? '-'
      }
    </span>


  </div>


</div>


{/* Контакты */}

{
  !data?.trading.hide_points_address_and_contacts && (

    <div className={styles.section}>

      <h2 className={styles.subtitle}>
        Контакты
      </h2>



      {
        data?.contacts.length === 0 && (

          <div className={styles.value}>
            Контакты отсутствуют
          </div>

        )
      }




      {
        data?.contacts.map(
          contact => (

            <div
              key={contact.uid}
              className={styles.routeCard}
            >


              <div className={styles.row}>

                <span className={styles.label}>
                  Имя
                </span>


                <span className={styles.value}>
                  {contact.name ?? '-'}
                </span>

              </div>




              <div className={styles.row}>

                <span className={styles.label}>
                  Телефон
                </span>


                <span className={styles.value}>
                  {contact.phone ?? '-'}
                </span>

              </div>




              <div className={styles.row}>

                <span className={styles.label}>
                  Email
                </span>


                <span className={styles.value}>
                  {contact.email ?? '-'}
                </span>

              </div>



            </div>

          ),
        )
      }


    </div>

  )
}

  {/* Торги */}

  <div className={styles.section}>


    <h2 className={styles.subtitle}>
      Торги
    </h2>


    <div className={styles.row}>

      <span className={styles.label}>
        Статус
      </span>

      <span className={styles.value}>
        {data?.trading.status}
      </span>

    </div>



    <div className={styles.row}>

      <span className={styles.label}>
        Моя ставка
      </span>

      <span className={styles.value}>
        {
          data?.trading.your?.last_bet ?? 
          'нет'
        }
      </span>

    </div>



    <div className={styles.row}>

      <span className={styles.label}>
        Участвую
      </span>

      <span className={styles.value}>
        {
          data?.trading.is_bidder
            ? 'да'
            : 'нет'
        }
      </span>

    </div>


  </div>



  {/* Кнопки */}

  <div className={styles.actions}>


    {
      data?.trading.can_set_bet && (

        <Link
          className={styles.button}
          to="/auctions/$auctionUuid/bet"
          params={{
            auctionUuid,
          }}
        >
          Сделать ставку
        </Link>

      )
    }





    {
      !data?.hide_bets_history && (

        <Link
          className={styles.button}
          to="/auctions/$auctionUuid/bets"
          params={{
            auctionUuid,
          }}
        >
          История ставок
        </Link>

      )
    }


  </div>


</section>

  </main>
)
}