import React from 'react'

export default function KitapKarti({ id, baslik, yazar, kategori, favorideMi, toggleFavori }) {
  return (
    <div className="border rounded-lg p-4 flex justify-between items-center shadow-sm bg-white">
      <div>
        <h3 className="font-semibold text-lg">{baslik}</h3>
        <p className="text-sm text-gray-600">{yazar} · {kategori}</p>
      </div>
      <button
        onClick={() => toggleFavori(id)}
        className={`px-4 py-2 rounded-lg font-medium ${favorideMi ? 'bg-yellow-300' : 'border border-gray-300'}`}
      >
        {favorideMi ? '★ Favoride' : '☆ Favori Ekle'}
      </button>
    </div>
  )
}
