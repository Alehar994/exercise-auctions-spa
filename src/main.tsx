import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from '@tanstack/react-router'
import { Toast } from './shared/ui/toast/toast.component'

import './index.css'

import { queryClient } from './app/query-client'
import { router } from './app/router'


async function enableMocking() {
  if (import.meta.env.DEV) {
    const { worker } =
      await import('./shared/api/mocks/browser')

    await worker.start({
  onUnhandledRequest: 'bypass',
})
  }
}

enableMocking().then(() => {
  createRoot(
    document.getElementById('root')!
  ).render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <Toast />
      </QueryClientProvider>
    </StrictMode>,
  )
})