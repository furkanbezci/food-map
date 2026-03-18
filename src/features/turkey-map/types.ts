/** Uygulama içi il bilgisi (GeoJSON adapter çıktısı) */
export type ProvinceInfo = {
  /** Benzersiz anahtar (şimdilik normalize edilmiş isim) */
  id: string
  /** Görünen ad */
  name: string
}

export type ProvinceClickPayload = ProvinceInfo
