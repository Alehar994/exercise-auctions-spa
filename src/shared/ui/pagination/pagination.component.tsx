import styles from './pagination.module.css'


interface Props {

  currentPage:number

  lastPage:number

  onChange:(page:number)=>void

}


export function Pagination({

  currentPage,

  lastPage,

  onChange,

}:Props) {


  if(lastPage <= 1){

    return null

  }


  return (

    <div className={styles.pagination}>


      <button

        disabled={
          currentPage <= 1
        }

        onClick={() =>
          onChange(
            currentPage - 1,
          )
        }

      >
        Назад
      </button>



      <span className={styles.page}>

        {currentPage}

        {' / '}

        {lastPage}

      </span>



      <button

        disabled={
          currentPage >= lastPage
        }

        onClick={() =>
          onChange(
            currentPage + 1,
          )
        }

      >
        Вперёд
      </button>


    </div>

  )

}