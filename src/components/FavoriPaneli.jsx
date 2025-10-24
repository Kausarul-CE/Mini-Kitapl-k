import React from 'react'

export default function FavoriPaneli({ kitaplar, favoriler, toggleFavori }) {
  const favoriKitaplar = kitaplar.filter(k => favoriler.includes(k.id))
  return (
    <div className="border rounded-lg p-4 bg-gray-50 shadow-sm">
      <h3 className="font-semibold mb-3">Favoriler ({favoriKitaplar.length})</h3>
      <ul className="space-y-2">
        {favoriKitaplar.length === 0 && <li className="text-gray-500">Henüz favori yok.</li>}
        {favoriKitaplar.map(k => (
          <li key={k.id} className="flex justify-between items-center">
            <span>{k.baslik}</span>
            <button onClick={() => toggleFavori(k.id)} className="text-sm border rounded px-2 py-1">Kaldır</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
