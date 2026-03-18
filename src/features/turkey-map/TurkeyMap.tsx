import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { geoMercator, geoPath } from 'd3-geo'
import type { Feature, Geometry } from 'geojson'
import { provinceFromFeature } from './normalizeProvince'
import { ProvincePath } from './ProvincePath'
import type { ProvinceClickPayload, ProvinceInfo } from './types'
import { useTurkeyGeojson } from './useTurkeyGeojson'
import styles from './TurkeyMap.module.css'

export type TurkeyMapProps = {
  onProvinceClick?: (province: ProvinceClickPayload) => void
  selectedProvinceId?: string | null
  className?: string
}

type PathRow = { province: ProvinceInfo; d: string }

export function TurkeyMap({
  onProvinceClick,
  selectedProvinceId,
  className,
}: TurkeyMapProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 640, h: 420 })
  const { data, loading, error } = useTurkeyGeojson()

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const update = () => {
      const rect = el.getBoundingClientRect()
      const w = Math.max(320, Math.floor(rect.width))
      const h = Math.max(280, Math.floor(w * 0.62))
      setSize({ w, h })
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  /** Geometri + projeksiyon sadece veri veya boyut değişince hesaplanır */
  const pathRows = useMemo((): PathRow[] => {
    if (!data?.features?.length) return []
    const projection = geoMercator().fitSize([size.w, size.h], data)
    const pathGen = geoPath(projection)
    const rows: PathRow[] = []
    for (const feature of data.features as Feature<Geometry>[]) {
      const province = provinceFromFeature(feature)
      if (!province) continue
      const d = pathGen(feature)
      if (d) rows.push({ province, d })
    }
    return rows
  }, [data, size.w, size.h])

  const handleSvgClick = useCallback(
    (e: React.MouseEvent<SVGSVGElement>) => {
      const target = e.target as SVGElement
      if (target.tagName !== 'path') return
      const id = target.getAttribute('data-province-id')
      const name = target.getAttribute('data-province-name')
      if (id && name) onProvinceClick?.({ id, name })
    },
    [onProvinceClick],
  )

  if (error) {
    return (
      <div className={`${styles.wrap} ${className ?? ''}`} role="alert">
        <p className={styles.message}>{error}</p>
      </div>
    )
  }

  if (loading || !data || !pathRows.length) {
    return (
      <div className={`${styles.wrap} ${className ?? ''}`}>
        <p className={styles.message}>
          {loading ? 'Harita yükleniyor…' : 'Harita verisi bulunamadı.'}
        </p>
      </div>
    )
  }

  return (
    <div
      ref={wrapRef}
      className={`${styles.wrap} ${className ?? ''}`}
      aria-label="Türkiye ili haritası"
    >
      <svg
        className={styles.svg}
        width={size.w}
        height={size.h}
        viewBox={`0 0 ${size.w} ${size.h}`}
        role="img"
        onClick={handleSvgClick}
      >
        <title>Türkiye illeri — tıklayarak seçin</title>
        {pathRows.map(({ province, d }) => (
          <ProvincePath
            key={province.id}
            province={province}
            d={d}
            selected={selectedProvinceId === province.id}
          />
        ))}
      </svg>
    </div>
  )
}
