import React, { useState, useEffect } from 'react'
import AramaCubugu from './components/AramaCubugu'
import KategoriFiltre from './components/KategoriFiltre'
import KitapListe from './components/KitapListe'
import FavoriPaneli from './components/FavoriPaneli'

const sabitKitaplar = [
  { id: 1, baslik: "Web Development with React.js", yazar: "Alex Banks & Eve Porcello", kategori: "Web" },
  { id: 2, baslik: "Artificial Neural Networks", yazar: "Simon Haykin", kategori: "CS" },
  { id: 3, baslik: "Veri Yapıları", yazar: "A. Demir", kategori: "CS" },
  { id: 4, baslik: "Progressive Web Apps", yazar: "Jason Grigsby", kategori: "CS" },
  { id: 5, baslik: "UI/UX Temelleri", yazar: "N. Akın", kategori: "Tasarım" },
]

export default function App() {
  const [aramaMetni, setAramaMetni] = useState(localStorage.getItem('aramaMetni') || '')
  const [kategori, setKategori] = useState('Tümü')
  const [favoriler, setFavoriler] = useState(JSON.parse(localStorage.getItem('favoriler') || '[]'))

  useEffect(() => {
    localStorage.setItem('aramaMetni', aramaMetni)
  }, [aramaMetni])

  useEffect(() => {
    localStorage.setItem('favoriler', JSON.stringify(favoriler))
  }, [favoriler])

  const filtrelenmisKitaplar = sabitKitaplar.filter((kitap) => {
    const arama = (kitap.baslik + ' ' + kitap.yazar).toLowerCase().includes(aramaMetni.toLowerCase())
    const kategoriUygun = kategori === 'Tümü' || kitap.kategori === kategori
    return arama && kategoriUygun
  })

  const toggleFavori = (id) => {
    setFavoriler(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  return (
    <div className="max-w-5xl mx-auto p-6 font-sans">
      <h1 className="text-4xl font-extrabold mb-6">Mini Kitaplık</h1>
      <div className="flex gap-3 mb-6">
        <AramaCubugu aramaMetni={aramaMetni} setAramaMetni={setAramaMetni} />
        <KategoriFiltre kategori={kategori} setKategori={setKategori} />
      </div>
      <div className="flex gap-6">
        <div className="flex-1">
          <KitapListe kitaplar={filtrelenmisKitaplar} favoriler={favoriler} toggleFavori={toggleFavori} />
        </div>
        <div className="w-80">
          <FavoriPaneli kitaplar={sabitKitaplar} favoriler={favoriler} toggleFavori={toggleFavori} />
        </div>
      </div>
    </div>
  )
}
