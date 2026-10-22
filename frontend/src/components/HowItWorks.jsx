const steps = [
  ['1. Choose fabric', 'Select a category and the fabric, colour and size you want.'],
  ['2. Design it', 'Describe neckline, sleeves, embroidery and fit in your own words.'],
  ['3. Pick your worker', 'Compare workers by speciality and rating, then place your order.'],
]

export default function HowItWorks() {
  return (
    <section id="how" className="how">
      <div className="container section">
        <h2 className="title">How it works</h2>
        <div className="steps">
          {steps.map(([t, d]) => (
            <div key={t}><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </div>
    </section>
  )
}
