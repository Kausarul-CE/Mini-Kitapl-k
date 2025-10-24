import React from 'react'

export default function AramaCubugu({ aramaMetni, setAramaMetni }) {
  return (
    <input
      type="text"
      placeholder="Başlık veya yazar ara..."
      value={aramaMetni}
      onChange={(e) => setAramaMetni(e.target.value)}
      className="flex-1 border border-gray-300 rounded-lg p-3 shadow-sm"
    />
  )
}
