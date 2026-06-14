import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'Overview', href: '#overview' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Impact', href: '#impact' },
  { label: 'World', href: '#world' },
  { label: 'Donors', href: '#donors' },
  { label: 'Financials', href: '#financials' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? 'rgba(10,10,10,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.08)' : 'none',
        transition: 'background 0.4s, border 0.4s',
        padding: '1rem 2rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <svg width="32" height="32" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="16" fill="#ED1B2E"/>
          <rect x="13" y="7" width="6" height="18" fill="white"/>
          <rect x="7" y="13" width="18" height="6" fill="white"/>
        </svg>
        <span style={{ color: 'white', fontWeight: 800, fontSize: '0.95rem', letterSpacing: '-0.02em' }}>
          Canadian Red Cross
        </span>
      </div>

      <div style={{ display: 'flex', gap: '2rem' }} className="nav-links">
        {links.map(l => (
          <a key={l.href} href={l.href} style={{
            color: 'rgba(255,255,255,0.75)', textDecoration: 'none',
            fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.05em',
            textTransform: 'uppercase', transition: 'color 0.2s',
          }}
            onMouseEnter={e => e.target.style.color = '#ED1B2E'}
            onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.75)'}
          >{l.label}</a>
        ))}
      </div>

      <a href="https://www.redcross.ca" target="_blank" rel="noopener noreferrer" style={{
        background: '#ED1B2E', color: 'white', padding: '0.5rem 1.25rem',
        borderRadius: '2rem', fontSize: '0.8rem', fontWeight: 700,
        textDecoration: 'none', letterSpacing: '0.03em',
      }}>Donate</a>
    </motion.nav>
  )
}
