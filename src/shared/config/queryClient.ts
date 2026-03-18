import { QueryClient } from '@tanstack/react-query'

/** Uygulama geneli varsayılan cache davranışı */
export function createAppQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        retry: 1,
        refetchOnWindowFocus: import.meta.env.PROD,
      },
    },
  })
}
