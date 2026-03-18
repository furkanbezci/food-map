# Mimari

## Klasörler

| Yol | Amaç |
|-----|------|
| `src/app/` | Router, `AppProviders` (React Query vb.) |
| `src/pages/` | Rota bazlı sayfa bileşenleri |
| `src/features/` | İş özellikleri (ör. `turkey-map`) |
| `src/shared/ui/` | Uygulama geneli UI primitifleri (`Button`, `Card`, `Stack`) |
| `src/shared/lib/` | `cn()` vb. yardımcılar |
| `src/shared/config/` | `env`, `queryClient` fabrikası |
| `src/shared/hooks/` | Genel hook’lar |

## Alias

`@/` → `src/` (örn. `@/shared/ui`)

## Kütüphaneler

- **React Router** — sayfa ve ileride `/ankara` gibi rotalar
- **TanStack Query** — API / JSON yükleme, cache
- **Zod** — form ve env şemaları
- **clsx** + `cn()` — sınıf birleştirme

## Komutlar

- `npm run format` — Prettier
- `npm run test` — Vitest (izleme)
- `npm run test:run` — CI için tek sefer

## Önerilen sonraki adımlar

- Mekan verisi: `src/features/places/` veya `src/entities/place`
- Husky + lint-staged (commit öncesi format/lint)
- i18n gerekiyorsa `react-i18next`
