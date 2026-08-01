import {
  useNavigate,
  useSearch,
} from '@tanstack/react-router'

import {
  useEffect,
  useState,
} from 'react'

import {
  parseAuctionFilters,
} from '../model/auction-filter.parser'

import {
  cleanAuctionFilters,
} from '../model/auction-filter.helpers'

import {
  auctionTypes,
  auctionStatuses,
  auctionTradingStatuses,
  auctionStatusMap,
} from '../model/auction-filter.options'

import type {
  AuctionFilterValues,
} from '../model/auction-filter.schema'

import {
  mockCities,
} from '../../../shared/api/mocks/fixtures/cities'

import styles from './auction-filter-form.module.css'



export function AuctionFilterForm() {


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



  const [cargoNum,setCargoNum] =
    useState('')



  const [aucType,setAucType] =
    useState<
      NonNullable<AuctionFilterValues['auc_type']>[number] | ''
    >('')



  const [status,setStatus] =
    useState<
      NonNullable<AuctionFilterValues['status']>[number] | ''
    >('')



  const [auctionStatus,setAuctionStatus] =
    useState<
      keyof typeof auctionStatusMap | ''
    >('')



  const [isAvailable,setIsAvailable] =
    useState(false)



  const [isBidder,setIsBidder] =
    useState(false)



  const [loadCity,setLoadCity] =
    useState('')



  const [unloadCity,setUnloadCity] =
    useState('')



  const [priceFrom,setPriceFrom] =
    useState('')



  const [priceTo,setPriceTo] =
    useState('')



  const [loadDateFrom,setLoadDateFrom] =
    useState('')



  const [loadDateTo,setLoadDateTo] =
    useState('')




  useEffect(()=>{


    setCargoNum(
      filters.cargo_num ?? '',
    )


    setAucType(
      filters.auc_type?.[0] ?? '',
    )


    setStatus(
      filters.status?.[0] ?? '',
    )



    const currentAuctionStatus =
      filters.statuses?.[0]



    if(currentAuctionStatus){


      const entry =
        Object.entries(
          auctionStatusMap,
        )
        .find(
          ([,value]) =>
            value === currentAuctionStatus,
        )



      setAuctionStatus(
        entry
          ? entry[0] as keyof typeof auctionStatusMap
          : '',
      )


    } else {


      setAuctionStatus('')


    }




    setIsAvailable(
      filters.is_available ?? false,
    )



    setIsBidder(
      filters.is_bidder ?? false,
    )



    setLoadCity(
      filters.load_city ?? '',
    )



    setUnloadCity(
      filters.unload_city ?? '',
    )



    setPriceFrom(
      filters.current_price_from?.toString() ?? '',
    )



    setPriceTo(
      filters.current_price_to?.toString() ?? '',
    )



    setLoadDateFrom(
      filters.load_date_from ?? '',
    )



    setLoadDateTo(
      filters.load_date_to ?? '',
    )


  },[
    search,
  ])





  function submit(){


  navigate({

    to:'/auctions',


    search:
      cleanAuctionFilters({

        cargo_num:
          cargoNum,


        load_city:
          loadCity,


        unload_city:
          unloadCity,


        auc_type:
  aucType
    ? [aucType]
    : undefined,


status:
  status
    ? [status]
    : undefined,


statuses:
  auctionStatus
    ? [
        auctionStatusMap[
          auctionStatus
        ],
      ]
    : undefined,



        is_available:
          isAvailable,



        is_bidder:
          isBidder,



        current_price_from:
          priceFrom
            ? Number(priceFrom)
            : undefined,



        current_price_to:
          priceTo
            ? Number(priceTo)
            : undefined,



        load_date_from:
          loadDateFrom,



        load_date_to:
          loadDateTo,



        page:1,

      }),

  })


}

  function handleReset(){


    setCargoNum('')


    setAucType('')


    setStatus('')


    setAuctionStatus('')


    setIsAvailable(false)


    setIsBidder(false)


    setLoadCity('')


    setUnloadCity('')


    setPriceFrom('')


    setPriceTo('')


    setLoadDateFrom('')


    setLoadDateTo('')


    navigate({

      to:'/auctions',

      search:{},

    })


  }

  return (

    <section className={styles.form}>


      <div className={styles.group}>

        <label className={styles.label}>
          Номер заявки
        </label>


        <input

          className={styles.input}

          value={cargoNum}

          placeholder="ГР-0000000"

          onChange={
            e =>
              setCargoNum(
                e.target.value,
              )
          }

        />

      </div>




      <div className={styles.group}>


        <label className={styles.label}>
          Тип аукциона
        </label>


        <select

          className={styles.select}

          value={aucType}

          onChange={
            e => {

              const value =
                e.target.value


              setAucType(
                value === ''
                  ? ''
                  : value as NonNullable<AuctionFilterValues['auc_type']>[number],
              )

            }
          }

        >

          <option value="">
            Все типы
          </option>


          {
            auctionTypes.map(
              type => (

                <option
                  key={type}
                  value={type}
                >

                  {type}

                </option>

              ),
            )
          }


        </select>


      </div>





      <div className={styles.group}>


        <label className={styles.label}>
          Статус участия
        </label>


        <select

          className={styles.select}

          value={status}

          onChange={
            e => {

              const value =
                e.target.value


              setStatus(
                value === ''
                  ? ''
                  : value as NonNullable<AuctionFilterValues['status']>[number],
              )

            }
          }

        >

          <option value="">
            Все статусы
          </option>


          {
            auctionStatuses.map(
              item => (

                <option
                  key={item}
                  value={item}
                >

                  {item}

                </option>

              ),
            )
          }


        </select>


      </div>





      <div className={styles.group}>


        <label className={styles.label}>
          Статус аукциона
        </label>


        <select

          className={styles.select}

          value={auctionStatus}

          onChange={
            e =>
              setAuctionStatus(
                e.target.value as keyof typeof auctionStatusMap | '',
              )
          }

        >

          <option value="">
            Все статусы
          </option>


          {
            auctionTradingStatuses.map(
              item => (

                <option
                  key={item}
                  value={item}
                >

                  {item}

                </option>

              ),
            )
          }


        </select>


      </div>





      <div className={styles.group}>


        <label className={styles.label}>
          Погрузка
        </label>


        <select

          className={styles.select}

          value={loadCity}

          onChange={
            e =>
              setLoadCity(
                e.target.value,
              )
          }

        >

          <option value="">
            Любой город
          </option>


          {
            mockCities.map(
              city => (

                <option
                  key={city}
                  value={city}
                >

                  {city}

                </option>

              ),
            )
          }


        </select>


      </div>





      <div className={styles.group}>


        <label className={styles.label}>
          Выгрузка
        </label>


        <select

          className={styles.select}

          value={unloadCity}

          onChange={
            e =>
              setUnloadCity(
                e.target.value,
              )
          }

        >

          <option value="">
            Любой город
          </option>


          {
            mockCities.map(
              city => (

                <option
                  key={city}
                  value={city}
                >

                  {city}

                </option>

              ),
            )
          }


        </select>


      </div>





      <div className={styles.row}>


        <div className={styles.group}>


          <label className={styles.label}>
            Цена от
          </label>


          <input

            className={styles.input}

            type="number"

            value={priceFrom}

            onChange={
              e =>
                setPriceFrom(
                  e.target.value,
                )
            }

          />


        </div>




        <div className={styles.group}>


          <label className={styles.label}>
            Цена до
          </label>


          <input

            className={styles.input}

            type="number"

            value={priceTo}

            onChange={
              e =>
                setPriceTo(
                  e.target.value,
                )
            }

          />


        </div>


      </div>





      <div className={styles.row}>


        <div className={styles.group}>


          <label className={styles.label}>
            Загрузка от
          </label>


          <input

            className={styles.input}

            type="datetime-local"

            value={loadDateFrom}

            onChange={
              e =>
                setLoadDateFrom(
                  e.target.value,
                )
            }

          />


        </div>




        <div className={styles.group}>


          <label className={styles.label}
          >
            Загрузка до
          </label>


          <input

            className={styles.input}

            type="datetime-local"

            value={loadDateTo}

            onChange={
              e =>
                setLoadDateTo(
                  e.target.value,
                )
            }

          />


        </div>


      </div>





      <div className={styles.checks}>


        <label className={styles.checkbox}>


          <input

            type="checkbox"

            checked={isAvailable}

            onChange={
              e =>
                setIsAvailable(
                  e.target.checked,
                )
            }

          />


          <span>
            Только доступные
          </span>


        </label>





        <label className={styles.checkbox}>


          <input

            type="checkbox"

            checked={isBidder}

            onChange={
              e =>
                setIsBidder(
                  e.target.checked,
                )
            }

          />


          <span>
            Я участвую
          </span>


        </label>


      </div>





      <div className={styles.actions}>


        <button

          className={styles.button}

          type="button"

          onClick={submit}

        >

          Найти

        </button>





        <button

          className={`${styles.button} ${styles.reset}`}

          type="button"

          onClick={handleReset}

        >

          Сбросить

        </button>


      </div>


    </section>

  )

}