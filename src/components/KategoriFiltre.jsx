import React from 'react'

export default function KategoriFiltre({ kategori, setKategori }) {
  const kategoriler = ['Tümü','Web','CS','Tasarım']
  return (
    <select
      value={kategori}
      onChange={(e) => setKategori(e.target.value)}
      className="border border-gray-300 rounded-lg p-3"
    >
      {kategoriler.map(k => <option key={k} value={k}>{k}</option>)}
    </select>
  )
}
