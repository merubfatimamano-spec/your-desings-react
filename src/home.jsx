import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Showcase from './components/Showcase.jsx'
import Collections from './components/Collections.jsx'
import Studio from './components/Studio.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Footer from './components/Footer.jsx'
import StakeholderPortal from './components/StakeholderPortal.jsx'

// Clothing categories with online images
export const categories = [
  {
    id: 'western-male',
    name: 'Western Male',
    from: '#22313f',
    to: '#5b7a99',
    image:
      'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=900&q=80',
  },

  {
    id: 'western-female',
    name: 'Western Female',
    from: '#5a2a4a',
    to: '#c77dab',
    image:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80',
  },

  {
    id: 'eastern-male',
    name: 'Eastern Male (Kurta / Sherwani)',
    from: '#1f4d3f',
    to: '#6fb59b',
    image:
      'https://images.unsplash.com/photo-1610652492500-ded49ceeb378?auto=format&fit=crop&w=900&q=80',
  },

  {
    id: 'eastern-female',
    name: 'Eastern Female (Shalwar Kameez)',
    from: '#7a1f3d',
    to: '#e0748f',
    image:
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80',
  },

  {
    id: 'bottoms',
    name: 'Bottoms',
    from: '#3b3b4f',
    to: '#9a9ad0',
    image:
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=900&q=80',
  },

  {
    id: 'shirts',
    name: 'Shirts',
    from: '#2f5d73',
    to: '#8fc9de',
    image:
      'https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?auto=format&fit=crop&w=900&q=80',
  },

  {
    id: 'bridal-mates',
    name: 'Bridal Mates',
    from: '#8a4b1f',
    to: '#e5b37a',
    image:
      'https://images.unsplash.com/photo-1529634597503-139d3726fed5?auto=format&fit=crop&w=900&q=80',
  },

  {
    id: 'groom-mates',
    name: 'Groom Mates',
    from: '#4a3a1f',
    to: '#c9a24b',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80',
  },

  {
    id: 'bridal',
    name: 'Bridal (Lehenga / Gharara)',
    from: '#7d1230',
    to: '#d9a441',
    image:
      'https://images.unsplash.com/photo-1594736797933-d0d9c9d0f9c5?auto=format&fit=crop&w=900&q=80',
  },

  {
    id: 'groom',
    name: 'Groom (Sherwani / Waistcoat)',
    from: '#0f3d33',
    to: '#c9a24b',
    image:
      'https://images.unsplash.com/photo-1624610807420-6c5e3b9e4d0a?auto=format&fit=crop&w=900&q=80',
  },
]

export function artStyle(c) {
  return {
    backgroundImage: c.image
      ? `url(${c.image})`
      : `linear-gradient(135deg, ${c.from}, ${c.to})`,

    backgroundSize: 'cover',
    backgroundPosition: 'center',
  }
}

export default function App() {
  const [selected, setSelected] = useState('eastern-female')
  const [activeView, setActiveView] = useState('storefront')

  const pick = (id) => {
    setSelected(id)

    document
      .getElementById('studio')
      ?.scrollIntoView({ behavior: 'smooth' })
  }

  if (activeView !== 'storefront') {
    return (
      <StakeholderPortal
        view={activeView}
        setView={setActiveView}
        onBack={() => setActiveView('storefront')}
      />
    )
  }

  return (
    <>
      <Navbar onPortal={() => setActiveView('portal')} />

      <Hero />

      <Showcase
        categories={categories}
        onPick={pick}
      />

      <Collections
        categories={categories}
        onPick={pick}
      />

      <Studio
        categories={categories}
        selected={selected}
        setSelected={setSelected}
      />

      <HowItWorks />

      <Footer />
    </>
  )
}