import { createRootRoute, createRoute, createRouter, redirect } from '@tanstack/react-router'
import { AppShell } from './app-shell.component'
import { AuctionBetPage } from '../pages/auction-bet/ui/auction-bet-page.component'
import { AuctionBetsPage } from '../pages/auction-bets/ui/auction-bets-page.component'
import { AuctionDetailsPage } from '../pages/auction-details/ui/auction-details-page.component'
import { AuctionsListPage } from '../pages/auctions-list/ui/auctions-list-page.component'
import { auctionSearchSchema } from '../features/auction-filter/model/auction-filter.schema'



const rootRoute = createRootRoute({
  component: AppShell,
})

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  beforeLoad: () => {
    throw redirect({ to: '/auctions' })
  },
})

const auctionsListRoute = createRoute({
  getParentRoute: () => rootRoute,

  path: '/auctions',

  validateSearch: auctionSearchSchema,

  component: AuctionsListPage,
})

const auctionDetailsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/auctions/$auctionUuid',
  component: AuctionDetailsPage,
})

const auctionBetsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/auctions/$auctionUuid/bets',
  component: AuctionBetsPage,
})

const auctionBetRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/auctions/$auctionUuid/bet',
  component: AuctionBetPage,
})

const routeTree = rootRoute.addChildren([
  indexRoute,
  auctionsListRoute,
  auctionDetailsRoute,
  auctionBetsRoute,
  auctionBetRoute,
])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
