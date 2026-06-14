import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer style={{ background: '#0A0A0A', padding: '5rem 2rem 3rem', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 50% 80% at 50% 100%, rgba(237,27,46,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <svg width="40" height="40" viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="20" fill="#ED1B2E"/>
                <rect x="16" y="9" width="8" height="22" fill="white"/>
                <rect x="9" y="16" width="22" height="8" fill="white"/>
              </svg>
              <div>
                <div style={{ color: 'white', fontWeight: 800, fontSize: '0.95rem' }}>Canadian Red Cross</div>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem' }}>Croix-Rouge Canadienne</div>
              </div>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', lineHeight: 1.7 }}>
              We help people and communities in Canada and around the world in times of need and support them in strengthening their resilience.
            </p>
          </div>

          <div>
            <h5 style={{ color: 'white', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>National Office</h5>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', lineHeight: 2 }}>
              <div>400 Cooper Street, Suite 8000</div>
              <div>Ottawa, ON K2P 2H8</div>
              <div>613.740.1900</div>
              <div>feedback@redcross.ca</div>
            </div>
          </div>

          <div>
            <h5 style={{ color: 'white', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>Annual Report 2024/25</h5>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {['Overview', 'Leadership Messages', 'Domestic Impact', 'International Support', 'The Power of Humanity', 'Financial Review', 'Governance'].map(link => (
                <span key={link} style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', cursor: 'default' }}>{link}</span>
              ))}
            </div>
          </div>

          <div>
            <h5 style={{ color: 'white', fontWeight: 700, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>Make a Difference</h5>
            <a href="https://www.redcross.ca" target="_blank" rel="noopener noreferrer" style={{
              display: 'inline-block', background: '#ED1B2E', color: 'white',
              padding: '0.85rem 2rem', borderRadius: '2rem', fontWeight: 700,
              fontSize: '0.9rem', textDecoration: 'none', letterSpacing: '0.03em',
            }}>Donate Now</a>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', marginTop: '1rem', lineHeight: 1.6 }}>
              For a list of all Canadian Red Cross offices, visit redcross.ca
            </p>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem' }}>© 2025 Canadian Red Cross Society. All rights reserved.</p>
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem' }}>2024/2025 Annual Report — Digital Edition</p>
        </div>
      </div>
    </footer>
  )
}
