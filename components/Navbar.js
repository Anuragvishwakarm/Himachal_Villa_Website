'use client'
import { useEffect, useState } from 'react'

export default function Navbar({ onSchedule }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Cottages', href: '#cottages' },
    { label: 'Floor Plan', href: '#floorplan' },
    { label: 'Amenities', href: '#amenities' },
    { label: 'Location', href: '#location' },
    { label: 'Gallery', href: '#gallery' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-8 md:px-16 py-6 flex items-center justify-between ${
        scrolled ? 'nav-scrolled' : ''
      }`}
    >
      {/* Logo */}
      <a href="#" className="flex flex-col leading-tight">
        <span className="font-display text-[var(--gold)] text-base tracking-widest uppercase">
          Sadhori Heights
        </span>
        <span className="font-body text-mist text-[0.58rem] tracking-[0.35em] uppercase" style={{color:'rgba(201,216,216,0.7)'}}>
          Fatehpur Sadhori · Himachal Pradesh
        </span>
      </a>

      {/* Desktop links */}
      <ul className="hidden md:flex gap-10 items-center list-none">
        {links.map(l => (
          <li key={l.label}>
            <a
              href={l.href}
              className="font-body text-[0.72rem] tracking-[0.22em] uppercase transition-colors duration-300"
              style={{ color: 'rgba(201,216,216,0.85)' }}
              onMouseEnter={e => (e.target.style.color = 'var(--gold)')}
              onMouseLeave={e => (e.target.style.color = 'rgba(201,216,216,0.85)')}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        onClick={onSchedule}
        className="hidden md:block font-display text-[0.7rem] tracking-[0.18em] uppercase px-7 py-3 border transition-all duration-300 hover:scale-[1.03]"
        style={{ borderColor: 'var(--gold)', color: 'var(--gold)', background:'transparent' }}
        onMouseEnter={e => { e.currentTarget.style.background='var(--gold)'; e.currentTarget.style.color='#0d1f0d'; }}
        onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='var(--gold)'; }}
      >
        Book Site Visit
      </button>

      {/* Mobile hamburger */}
      <button
        className="md:hidden flex flex-col gap-1.5 cursor-pointer"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {[0,1,2].map(i => (
          <span
            key={i}
            className="block h-px w-6 transition-all duration-300"
            style={{ background:'var(--gold)', opacity: menuOpen && i===1 ? 0 : 1,
              transform: menuOpen ? (i===0 ? 'rotate(45deg) translateY(8px)' : i===2 ? 'rotate(-45deg) translateY(-8px)' : '') : 'none'
            }}
          />
        ))}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="absolute top-full left-0 right-0 border-t py-6 flex flex-col gap-5 px-8"
          style={{ background:'rgba(13,31,13,0.97)', borderColor:'rgba(201,168,76,0.15)' }}
        >
          {links.map(l => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="font-body text-sm tracking-widest uppercase"
              style={{ color:'rgba(201,216,216,0.85)' }}
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => { setMenuOpen(false); onSchedule(); }}
            className="font-display text-sm tracking-widest uppercase px-6 py-3 border mt-2 text-left"
            style={{ borderColor:'var(--gold)', color:'var(--gold)' }}
          >
            Book Site Visit
          </button>
        </div>
      )}
    </nav>
  )
}
