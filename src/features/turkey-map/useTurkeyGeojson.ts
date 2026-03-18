import { useEffect, useState } from 'react'
import type { FeatureCollection, Geometry, GeoJsonProperties } from 'geojson'

const GEO_URL = '/data/tr-provinces.geojson'

export function useTurkeyGeojson() {
  const [data, setData] = useState<FeatureCollection<
    Geometry,
    GeoJsonProperties
  > | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    fetch(GEO_URL)
      .then((r) => {
        if (!r.ok) throw new Error(`Harita verisi yüklenemedi (${r.status})`)
        return r.json()
      })
      .then((json: FeatureCollection) => {
        if (!cancelled) {
          setData(json)
          setLoading(false)
        }
      })
      .catch((e: Error) => {
        if (!cancelled) {
          setError(e.message ?? 'Bilinmeyen hata')
          setLoading(false)
        }
      })
    return () => {
      cancelled = true
    }
  }, [])

  return { data, loading, error }
}
