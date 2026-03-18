import type { Feature, Geometry } from 'geojson'
import type { ProvinceInfo } from './types'

function readName(properties: unknown): string | null {
  if (!properties || typeof properties !== 'object') return null
  const p = properties as Record<string, unknown>
  const raw = p.Name ?? p.name
  return typeof raw === 'string' ? raw : null
}

/**
 * Kaynak GeoJSON özelliklerinden ProvinceInfo üretir.
 * Alan adları değişirse sadece burayı güncellemek yeterli.
 */
export function provinceFromFeature(feature: Feature<Geometry>): ProvinceInfo | null {
  const raw = readName(feature.properties)
  if (!raw || typeof raw !== 'string') return null
  const name = raw.trim()
  if (!name) return null
  const id = name
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/\s+/g, '-')
  return { id, name }
}
