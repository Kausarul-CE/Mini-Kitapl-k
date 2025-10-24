import React from 'react'
import KitapKarti from './KitapKarti'

export default function KitapListe({ kitaplar, favoriler, toggleFavori }) {
  if (!kitaplar.length) {
    return <p className="text-gray-500">Aramaya uyan kitap bulunamadı.</p>
  }
  return (
    <div className="flex flex-col gap-4">
      {kitaplar.map(k => <KitapKarti key={k.id} {...k} favorideMi={favoriler.includes(k.id)} toggleFavori={toggleFavori} />)}
    </div>
  )
}
