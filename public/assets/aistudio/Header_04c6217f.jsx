import { useEffect, useState } from 'react'
import { FIRM, NAV } from '../data.js'
import { useScrollSpy } from '../hooks.jsx'
import logo from '../assets/arham-quant-logo.png'
import logoWhite from '../assets/arham-quant-logo-white.png'
import Icon from './Icon.jsx'

const IDS = NAV.map((n) => n.id)
// Source images are 1015 × 160.
const RATIO = 1015 / 160

export function Logo({ height = 40, light = false }) {
  return (
    <a href="#home" className="logo" aria-label={`${FIRM.brand} home`}>
      <img
        src={light ? logoWhite : logo}
        alt={`${FIRM.brand} – ${FIRM.tagline}`}
        height={height}
        width={Math.round(height * RATIO)}
      />
    </a>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useScrollSpy(IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Logo />
        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={active === n.id ? 'is-active' : ''}
              onClick={() => setOpen(false)}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn btn-primary btn-sm header-cta">
          Get in touch
        </a>
        <button className="menu-btn" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <Icon name={open ? 'x' : 'menu'} />
        </button>
      </div>
    </header>
  )
}
