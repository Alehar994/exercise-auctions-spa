import styles from './skeleton.module.css'


interface Props {

  width?: string

  height?: string

  count?: number

  radius?: string

  className?: string

}


export function Skeleton({

  width = '100%',

  height = '20px',

  count = 1,

  radius = '8px',

  className,

}: Props) {


  return (

    <>

      {
        Array.from({
          length:count,
        }).map((_, index) => (

          <div

            key={index}

            className={
              `${styles.skeleton} ${className ?? ''}`
            }

            style={{
              width,
              height,
              borderRadius:radius,
            }}

          />

        ))
      }


    </>

  )

}