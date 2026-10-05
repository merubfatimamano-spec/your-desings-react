import { useEffect, useState } from 'react'
import { artStyle } from '../App.jsx'

export default function Showcase({ categories, onPick }) {
  const [i, setI] = useState(0)
  const n = categories.length

  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % n), 4000)
    return () => clearInterval(t)
  }, [n])

  const c = categories[i]
  return (
    <section className="container showcase">
      <div className="slide" style={artStyle(c)}>
        <div className="slide-caption">
          <h2>{c.name}</h2>
          <button className="btn btn-gold" onClick={() => onPick(c.id)}>Design this</button>
        </div>
        <button className="arrow left" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous">&#10094;</button>
        <button className="arrow right" onClick={() => setI((i + 1) % n)} aria-label="Next">&#10095;</button>
      </div>
      <div className="dots">
        {categories.map((x, k) => (
          <button key={x.id} className={k === i ? 'dot active' : 'dot'} onClick={() => setI(k)} aria-label={x.name} />
        ))}
      </div>
    </section>
  )
}
