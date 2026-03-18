# Performans ve ölçeklenebilirlik

## Mevcut durum

| Konu | Yaklaşım |
|------|----------|
| GeoJSON | Tek seferlik fetch, sadeleştirilmiş dosya (~180 KB) |
| Projeksiyon / `d` path | `useMemo` — yalnızca veri veya SVG boyutu değişince |
| Hover | **CSS** (`:hover`) — fare hareketi 81 `path` için React state tetiklemez |
| Seçim | `ProvincePath` + `memo` — sadece seçili/seçimsiz path’ler güncellenir |
| Tıklama | **Delegation** — tek `onClick` SVG üzerinde, daha az closure |

## Kare odak kutusu

Path üzerinde `tabIndex` + `:focus` outline, tarayıcıda **dikdörtgen** odak çizerdi. Kaldırıldı; görsel geri bildirim seçim + CSS hover ile.

İleride tam erişilebilirlik için: gizli liste + roving tabindex veya il arama kutusu tercih edilebilir.

## Büyüyen proje için öneriler

1. **Code splitting:** Harita sayfası `React.lazy(() => import('…/turkey-map'))` + `Suspense` ile ana bundle şişmez.
2. **Durum:** İl seçimi birçok ekranda kullanılacaksa `Context` / Zustand / URL query (`?il=…`) merkezi kaynak yapın.
3. **Veri:** GeoJSON’u CDN veya API’den versiyonlu çekmek; büyük veride **TopoJSON** + client decode.
4. **Marker fazı:** Projeksiyonu `useMapProjection` hook’unda paylaşın; marker sayısı çoksa canvas katmanı veya cluster düşünün.
5. **Test / lint:** CI’da `npm run build` + kritik etkileşim testleri.
