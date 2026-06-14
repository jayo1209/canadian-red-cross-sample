import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  size: Math.random() * 4 + 2,
  x: Math.random() * 100,
  y: Math.random() * 100,
  duration: Math.random() * 8 + 6,
  delay: Math.random() * 4,
}))

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} style={{
      minHeight: '100vh', background: '#0A0A0A', position: 'relative',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden',
    }}>
      {/* Red gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(237,27,46,0.25) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Grid lines */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.06,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      {/* Floating particles */}
      {particles.map(p => (
        <motion.div key={p.id}
          style={{
            position: 'absolute', left: `${p.x}%`, top: `${p.y}%`,
            width: p.size, height: p.size, borderRadius: '50%',
            background: p.id % 3 === 0 ? '#ED1B2E' : 'rgba(255,255,255,0.3)',
          }}
          animate={{ y: [-20, 20, -20], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      <motion.div style={{ y, opacity, textAlign: 'center', position: 'relative', zIndex: 2, padding: '0 2rem' }}>
        {/* Year badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: 'rgba(237,27,46,0.15)', border: '1px solid rgba(237,27,46,0.4)',
            borderRadius: '2rem', padding: '0.4rem 1.2rem', marginBottom: '2rem',
          }}
        >
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#ED1B2E' }} />
          <span style={{ color: '#ED1B2E', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
            Annual Report 2024 / 2025
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <div style={{ fontSize: 'clamp(0.8rem, 2vw, 1rem)', color: '#ED1B2E', fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: '1rem' }}>
            Canadian Red Cross
          </div>
          <h1 style={{
            fontSize: 'clamp(3rem, 10vw, 8rem)', fontWeight: 900, color: 'white',
            lineHeight: 0.95, letterSpacing: '-0.03em', marginBottom: '1.5rem',
          }}>
            There When<br />
            <span style={{ color: '#ED1B2E' }}>It Matters</span><br />
            Most
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          style={{ color: 'rgba(255,255,255,0.6)', fontSize: 'clamp(1rem, 2vw, 1.25rem)', maxWidth: '560px', margin: '0 auto 3rem', fontWeight: 300 }}
        >
          A year of remarkable resilience and humanitarian impact — in Canada and around the world.
        </motion.p>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          style={{ display: 'flex', gap: '3rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          {[
            { num: '$518.8M', label: 'Operating Revenues' },
            { num: '720K', label: 'Donors' },
            { num: '904K+', label: 'People Trained' },
            { num: '168K+', label: 'Individuals Supported' },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 900, color: 'white', lineHeight: 1 }}>{s.num}</div>
              <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.45)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '0.4rem' }}>{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          style={{ position: 'absolute', bottom: '-12vh', left: '50%', transform: 'translateX(-50%)' }}
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div style={{ width: 1, height: 60, background: 'linear-gradient(to bottom, rgba(237,27,46,0.8), transparent)', margin: '0 auto' }} />
        </motion.div>
      </motion.div>
    </section>
  )
}
