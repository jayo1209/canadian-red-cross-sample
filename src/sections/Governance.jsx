import FadeIn from '../components/FadeIn'

const directors = [
  'Miranda Hubbs — Chair',
  'Richard (Dick) Fadden — Vice-Chair',
  'Amit Mehra — Past-Chair',
  'Lori Anne Companion',
  'Karine Dion',
  'Roma Dubczak',
  'Brenda Eaton — Audit & Finance Chair',
  'Marco Gagnon',
  'Christine Hanson — HR Committee Chair',
  'Aun Ali Khokhawala',
  'Drew Lafond',
  'Rima Naim — Quality Committee Chair',
  'Maureen Rogers',
  'Theresa Roessel',
  'Virginia West',
  'Steven Wheeler',
]

const committees = [
  { name: 'Audit & Finance', desc: 'Quarterly reviews of risks, financial performance, and internal controls. Includes independent internal audit function.' },
  { name: 'Quality Committee', desc: 'Ensures quality services consistent with strategic priorities. Oversees Quality Management Framework and Service Catalogue.' },
  { name: 'Governance Committee', desc: 'Supports board effectiveness, annual assessments, and engagement with all Members.' },
  { name: 'Human Resources', desc: 'Oversees CEO performance, succession plans, and strategic risks related to personnel.' },
  { name: 'Nomination Committee', desc: 'Coordinates recruitment of Directors and proposes election slate to Membership.' },
]

export default function Governance() {
  return (
    <section style={{ background: 'white', padding: '8rem 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <FadeIn>
          <div style={{ marginBottom: '4rem' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ED1B2E', marginBottom: '0.5rem' }}>Organizational</div>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, lineHeight: 1.05 }}>Governance & <span style={{ color: '#ED1B2E' }}>Accountability</span></h2>
            <p style={{ color: '#4A4A4A', maxWidth: 600, marginTop: '1rem', lineHeight: 1.7 }}>
              The governance structure is designed to have broad representation reflective of the diversity of Canada — pan-Canadian geography, official languages, Indigenous Peoples, gender equality, and demographic diversity.
            </p>
          </div>
        </FadeIn>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
          {/* Board */}
          <FadeIn delay={0.1}>
            <div>
              <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
                <div style={{ textAlign: 'center', background: '#ED1B2E', borderRadius: '1rem', padding: '1.25rem 2rem' }}>
                  <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'white', lineHeight: 1 }}>16</div>
                  <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.8)', marginTop: '0.25rem' }}>Board Directors</div>
                </div>
                <div style={{ textAlign: 'center', background: '#0A0A0A', borderRadius: '1rem', padding: '1.25rem 2rem' }}>
                  <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'white', lineHeight: 1 }}>16</div>
                  <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', marginTop: '0.25rem' }}>National Members</div>
                </div>
              </div>
              <h4 style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '1rem' }}>Board of Directors — Term 2023–2026</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {directors.map((d, i) => (
                  <div key={d} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', padding: '0.4rem 0', borderBottom: '1px solid #F7F7F7' }}>
                    <div style={{ width: 20, height: 20, borderRadius: '50%', background: i < 3 ? '#ED1B2E' : '#E5E5E5', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <span style={{ fontSize: '0.55rem', fontWeight: 700, color: i < 3 ? 'white' : '#9A9A9A' }}>{i + 1}</span>
                    </div>
                    <span style={{ fontSize: '0.82rem', color: '#4A4A4A' }}>{d}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Committees */}
          <FadeIn delay={0.15}>
            <div>
              <h4 style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '1.5rem' }}>Board Committees</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {committees.map(c => (
                  <div key={c.name} style={{ background: '#F7F7F7', borderRadius: '0.75rem', padding: '1.25rem' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#ED1B2E', marginBottom: '0.4rem' }}>{c.name}</div>
                    <p style={{ color: '#4A4A4A', fontSize: '0.82rem', lineHeight: 1.6 }}>{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
