import { useMemo, useState } from 'react'
import NavBar from '../components/NavBar.jsx'
import ItemCard from '../components/ItemCard.jsx'
import { items } from '../data/items.js'
import './ItemsPage.css'

function ItemsPage() {
  const [query, setQuery] = useState('')
  const filteredGates = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    if (!normalizedQuery) return items

    return items.filter((item) =>
      [item.name, item.category].some((field) => field.toLowerCase().includes(normalizedQuery)),
    )
  }, [query])

  return (
    <main className="gates-page">
      <NavBar />
      <div className="gates-content">
        <header className="gates-intro">
          <div className="gates-title-wrap">
            <span className="gates-title-accent" aria-hidden="true" />
            <h1>The gates</h1>
          </div>

          <div className="gate-search-wrap">
            <label className="sr-only" htmlFor="gate-search">Search gates</label>
            <input
              id="gate-search"
              className="gate-search"
              type="search"
              placeholder="Search a gate..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <p className="gate-count" aria-live="polite">
              Showing {filteredGates.length} of {items.length}
            </p>
          </div>
        </header>

        {filteredGates.length > 0 ? (
          <section className="gate-list" aria-label="Logic gates">
            {filteredGates.map((item) => (
              <ItemCard item={item} key={item.id} />
            ))}
          </section>
        ) : (
          <section className="gate-empty-state" aria-live="polite">
            <div className="empty-gate-art" aria-hidden="true">
              <span className="empty-gate-art__sun" />
              <span className="empty-gate-art__gate">
                <i />
                <i />
                <b />
              </span>
              <span className="empty-gate-art__spark" />
            </div>
            <p>Nothing found. Try another name.</p>
          </section>
        )}
      </div>
    </main>
  )
}

export default ItemsPage
