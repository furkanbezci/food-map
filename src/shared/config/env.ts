import { z } from 'zod'

/**
 * İstemci ortam değişkenleri — build zamanında gömülür.
 * Yeni VITE_* ekledikçe şemayı güncelleyin.
 */
const clientEnvSchema = z.object({
  MODE: z.string(),
  VITE_APP_TITLE: z.string().optional(),
})

export const env = clientEnvSchema.parse({
  MODE: import.meta.env.MODE,
  VITE_APP_TITLE: import.meta.env.VITE_APP_TITLE,
})

export const appTitle = env.VITE_APP_TITLE ?? 'Türkiye Haritası'
