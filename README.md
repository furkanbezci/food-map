# Türkiye il haritası (React)

Vite + React + TypeScript. İl sınırları SVG ile çizilir; beyaz-gri dolgu, siyah çizgi; iller tıklanabilir.

## Çalıştırma

```bash
npm install
npm run dev
```

## Harita verisi

`public/data/tr-provinces.geojson`, [uyasarkocal/borders-of-turkey](https://github.com/uyasarkocal/borders-of-turkey) `lvl1-TR.geojson` kaynağının sadeleştirilmiş (Turf simplify) kopyasıdır — **CC0 1.0**.

## Yapı

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — klasörler, alias (`@/`), kütüphaneler
- `src/app/` — router, React Query provider
- `src/pages/` — sayfalar
- `src/features/turkey-map/` — harita
- `src/shared/ui` — `Button`, `Card`, `Stack`, `cn()`
- Ölçek: [docs/PERFORMANS_VE_OLCEK.md](docs/PERFORMANS_VE_OLCEK.md)

## Komutlar

- `npm run format` — Prettier
- `npm run test` / `npm run test:run` — Vitest

`.env.example` dosyasından kopyalayarak `VITE_APP_TITLE` vb. ayarlayabilirsin.

## GitHub’a gönderme

1. [GitHub](https://github.com/new) üzerinde **yeni boş repo** oluştur (README ekleme; çakışma olmasın).
2. Terminalde (kendi kullanıcı ve repo adınla):

```bash
cd /path/to/new-project
git commit -m "feat: Türkiye haritası + React iskeleti"   # henüz commit yoksa
git remote add origin https://github.com/KULLANICI/REPO.git
git push -u origin main
```

SSH kullanıyorsan: `git@github.com:KULLANICI/REPO.git`

**Not:** `.env` git’e girmez (`.gitignore`). Gizli anahtar koyma.
