import { lazy, Suspense, useState } from 'react'
import { appTitle } from '@/shared/config/env'
import './home.css'

const TurkeyMap = lazy(() =>
  import('@/features/turkey-map').then((m) => ({ default: m.TurkeyMap })),
)

export function HomePage() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [selectedName, setSelectedName] = useState<string | null>(null)

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">{appTitle}</h1>
        <p className="page-sub">
          Bir ile tıklayın. Sınırlar siyah, arazi açık gri tonlarındadır.
        </p>
      </header>

      <main className="page-main">
        <Suspense fallback={<p className="page-loading">Harita yükleniyor…</p>}>
          <TurkeyMap
            selectedProvinceId={selectedId}
            onProvinceClick={({ id, name }) => {
              setSelectedId(id)
              setSelectedName(name)
            }}
          />
        </Suspense>
        {selectedName && (
          <p className="page-selection" aria-live="polite">
            Seçili il: <strong>{selectedName}</strong>
          </p>
        )}
      </main>
    </div>
  )
}
