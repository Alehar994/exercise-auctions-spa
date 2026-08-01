import { useMutation, useQueryClient } from '@tanstack/react-query'
import { setBet } from '../../../shared/api/auctions.api'
import type { AuctionUuid } from '../../../shared/api/contracts'
import { auctionKeys } from './auction.keys'
import { useToastStore } from '../../../shared/store/toast.store'


export function useSetBetMutation(
  auctionUuid: AuctionUuid,
) {

  const queryClient = useQueryClient()

  const {showToast,} = useToastStore()


  return useMutation({

    mutationFn:(price:number)=>
      setBet(
        auctionUuid,
        {
          price,
        },
      ),


    onSuccess:()=>{

  showToast(
    'Ставка принята',
    'success',
  )


  queryClient.invalidateQueries({
    queryKey:
      auctionKeys.detail(
        auctionUuid,
      ),
  })


  queryClient.invalidateQueries({
    queryKey:
      auctionKeys.bets(
        auctionUuid,
      ),
  })


  queryClient.invalidateQueries({
    queryKey:
      auctionKeys.lists(),
  })

},

onError:(error)=>{

  showToast(
    error.message,
    'error',
  )

},

  })

}