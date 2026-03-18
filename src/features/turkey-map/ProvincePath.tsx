import { memo } from 'react'
import type { ProvinceInfo } from './types'
import styles from './TurkeyMap.module.css'

type Props = {
  province: ProvinceInfo
  d: string
  selected: boolean
}

/**
 * Sadece `selected` veya `d` değişince yeniden render (81 il için seçim maliyeti düşük).
 */
export const ProvincePath = memo(function ProvincePath({
  province,
  d,
  selected,
}: Props) {
  return (
    <path
      d={d}
      data-province-id={province.id}
      data-province-name={province.name}
      className={`${styles.province} ${selected ? styles.provinceSelected : ''}`}
      aria-hidden="true"
    />
  )
})
