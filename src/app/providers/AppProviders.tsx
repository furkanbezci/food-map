import { QueryClientProvider } from '@tanstack/react-query'
import { type ReactNode, useState } from 'react'
import { createAppQueryClient } from '@/shared/config/queryClient'

type Props = { children: ReactNode }

export function AppProviders({ children }: Props) {
  const [queryClient] = useState(() => createAppQueryClient())

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}
