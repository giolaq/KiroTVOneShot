import { useState, useEffect, useRef, useCallback } from 'react'

const CONTENT = {
  rows: [
    {
      title: 'Continue Watching',
      items: [
        { id: 1, title: 'Cosmic Journey', year: 2024, duration: '2h 15m', description: 'An epic space adventure following a crew of astronauts as they venture beyond our solar system to discover new worlds and encounter mysterious alien civilizations.' },
        { id: 2, title: 'The Last Kingdom', year: 2023, duration: '1h 45m', description: 'A medieval tale of honor, betrayal, and the fight for survival in a land torn apart by war and political intrigue.' },
        { id: 3, title: 'Digital Dreams', year: 2024, duration: '2h 30m', description: 'In a future where reality and virtual worlds blur, one programmer discovers a conspiracy that threatens both realms.' },
        { id: 4, title: 'Ocean Deep', year: 2023, duration: '1h 55m', description: 'A documentary exploring the mysterious depths of our oceans and the incredible creatures that call it home.' },
        { id: 5, title: 'Mountain Peak', year: 2024, duration: '2h 10m', description: 'Follow a team of climbers as they attempt to conquer the world\'s most dangerous peaks.' },
      ]
    },
    {
      title: 'Trending Now',
      items: [
        { id: 6, title: 'Neon Nights', year: 2024, duration: '1h 50m', description: 'A noir thriller set in a rain-soaked cyberpunk city where a detective hunts a killer who leaves cryptic messages.' },
        { id: 7, title: 'Family Ties', year: 2023, duration: '2h 5m', description: 'A heartwarming comedy about three generations living under one roof and the chaos that ensues.' },
        { id: 8, title: 'Speed Demons', year: 2024, duration: '2h 20m', description: 'High-octane racing action as drivers compete in the most dangerous street races around the world.' },
        { id: 9, title: 'Silent Echo', year: 2023, duration: '1h 40m', description: 'A psychological thriller about a woman who begins hearing voices that predict the future.' },
        { id: 10, title: 'Wild Safari', year: 2024, duration: '1h 35m', description: 'Experience the African savanna through stunning cinematography and intimate wildlife encounters.' },
      ]
    },
    {
      title: 'New Releases',
      items: [
        { id: 11, title: 'Quantum Break', year: 2024, duration: '2h 25m', description: 'When a physics experiment goes wrong, a scientist gains the ability to manipulate time itself.' },
        { id: 12, title: 'Love in Paris', year: 2024, duration: '1h 55m', description: 'A romantic comedy about two strangers who keep running into each other in the City of Light.' },
        { id: 13, title: 'Dark Forest', year: 2024, duration: '2h', description: 'A group of hikers discover that the ancient forest they\'re exploring holds terrifying secrets.' },
        { id: 14, title: 'Robot Revolution', year: 2024, duration: '2h 15m', description: 'In 2150, robots demand equal rights, sparking a global debate about consciousness and humanity.' },
        { id: 15, title: 'Chef\'s Table', year: 2024, duration: '1h 30m', description: 'Go behind the scenes with world-renowned chefs as they create culinary masterpieces.' },
      ]
    }
  ]
}

export default function App() {
  const [focusedRow, setFocusedRow] = useState(0)
  const [focusedCol, setFocusedCol] = useState(0)
  const [selectedItem, setSelectedItem] = useState(null)
  const [buttonFocused, setButtonFocused] = useState(false)
  const rowRefs = useRef([])

  const scrollToFocused = useCallback((rowIndex, colIndex) => {
    const row = rowRefs.current[rowIndex]
    if (row) {
      const card = row.children[colIndex]
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
      }
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedItem) {
        if (e.key === 'Escape' || e.key === 'Backspace' || (e.key === 'Enter' && buttonFocused)) {
          setSelectedItem(null)
          setButtonFocused(false)
        } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          setButtonFocused(!buttonFocused)
        }
        return
      }

      switch (e.key) {
        case 'ArrowRight':
          setFocusedCol(prev => {
            const newCol = Math.min(prev + 1, CONTENT.rows[focusedRow].items.length - 1)
            scrollToFocused(focusedRow, newCol)
            return newCol
          })
          break
        case 'ArrowLeft':
          setFocusedCol(prev => {
            const newCol = Math.max(prev - 1, 0)
            scrollToFocused(focusedRow, newCol)
            return newCol
          })
          break
        case 'ArrowDown':
          setFocusedRow(prev => {
            const newRow = Math.min(prev + 1, CONTENT.rows.length - 1)
            setFocusedCol(col => Math.min(col, CONTENT.rows[newRow].items.length - 1))
            return newRow
          })
          break
        case 'ArrowUp':
          setFocusedRow(prev => {
            const newRow = Math.max(prev - 1, 0)
            setFocusedCol(col => Math.min(col, CONTENT.rows[newRow].items.length - 1))
            return newRow
          })
          break
        case 'Enter':
          const item = CONTENT.rows[focusedRow].items[focusedCol]
          setSelectedItem(item)
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [focusedRow, focusedCol, selectedItem, buttonFocused, scrollToFocused])

  if (selectedItem) {
    return (
      <div className="detail-screen">
        <div className="detail-image" />
        <div className="detail-content">
          <h1 className="detail-title">{selectedItem.title}</h1>
          <div className="detail-meta">
            <span>{selectedItem.year}</span>
            <span>•</span>
            <span>{selectedItem.duration}</span>
          </div>
          <p className="detail-description">{selectedItem.description}</p>
          <button 
            className={`back-button ${buttonFocused ? 'focused' : ''}`}
            onClick={() => setSelectedItem(null)}
          >
            ← Back to Browse
          </button>
        </div>
        <div className="focus-hint">Press ENTER or BACKSPACE to go back</div>
      </div>
    )
  }

  return (
    <div className="app">
      <h1 className="app-title">TV App</h1>
      {CONTENT.rows.map((row, rowIndex) => (
        <div key={row.title} className="row">
          <h2 className="row-title">{row.title}</h2>
          <div className="row-content" ref={el => rowRefs.current[rowIndex] = el}>
            {row.items.map((item, colIndex) => (
              <div
                key={item.id}
                className={`card ${focusedRow === rowIndex && focusedCol === colIndex ? 'focused' : ''}`}
                onClick={() => setSelectedItem(item)}
              >
                <span className="card-title">{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="focus-hint">Use arrow keys to navigate • Press ENTER to select</div>
    </div>
  )
}
