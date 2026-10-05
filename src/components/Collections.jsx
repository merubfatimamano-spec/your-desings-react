import { artStyle } from '../App.jsx'

export default function Collections({ categories, onPick }) {
  return (
    <section id="collections" className="container section">
      <h2 className="title">Shop by category</h2>
      <div className="grid">
        {categories.map((c) => (
          <button key={c.id} className="card" style={artStyle(c)} onClick={() => onPick(c.id)}>
            <span>{c.name}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
