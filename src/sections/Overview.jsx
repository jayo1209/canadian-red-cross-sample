import FadeIn from '../components/FadeIn'

const principles = ['Humanity','Impartiality','Neutrality','Independence','Voluntary Service','Unity','Universality']
const colors = ['#ED1B2E','#C0392B','#E74C3C','#922B21','#CB4335','#7B241C','#EC7063']

export default function Overview() {
  return (
    <section id="overview" style={{ background: 'white', padding: '8rem 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        {/* About & Indigenous - 2 col */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '4rem', marginBottom: '8rem' }}>
          <FadeIn delay={0.1}>
            <div style={{ borderLeft: '3px solid #ED1B2E', paddingLeft: '1.5rem' }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ED1B2E', marginBottom: '0.5rem' }}>About</div>
              <h2 style={{ fontSize: '2.2rem', fontWeight: 900, lineHeight: 1.1, marginBottom: '1.5rem' }}>This Report</h2>
              <p style={{ color: '#4A4A4A', lineHeight: 1.8, fontSize: '1rem' }}>
                This report recognizes the impacts, achievements, and remarkable resilience and strength of our humanitarian efforts between <strong>April 1, 2024 and March 31, 2025</strong>—both in Canada and around the world.
              </p>
              <p style={{ color: '#4A4A4A', lineHeight: 1.8, marginTop: '1rem', fontSize: '0.9rem' }}>
                The Canadian Red Cross Society, incorporated under the Canadian Red Cross Society Act, 1909, is a nationally registered charity.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.25}>
            <div style={{ background: '#F7F7F7', borderRadius: '1rem', padding: '2.5rem' }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ED1B2E', marginBottom: '0.5rem' }}>Indigenous</div>
              <h2 style={{ fontSize: '2rem', fontWeight: 900, lineHeight: 1.1, marginBottom: '1.5rem' }}>Acknowledgement</h2>
              <p style={{ color: '#4A4A4A', lineHeight: 1.8, fontSize: '0.9rem' }}>
                The Canadian Red Cross acknowledges the Indigenous Peoples, the traditional stewards of the land now known as Canada. The Indigenous Peoples, including First Nations, Métis, and Inuit Peoples, have been caretakers of this land since time immemorial. As an organization committed to reconciliation, we give thanks for the deep learnings and understanding this relationship entails.
              </p>
            </div>
          </FadeIn>
        </div>

        {/* Mission/Vision/Values */}
        <FadeIn delay={0.1}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ED1B2E', marginBottom: '0.5rem' }}>Overview of</div>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, lineHeight: 1.05 }}>The Canadian Red Cross</h2>
          </div>
        </FadeIn>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem', marginBottom: '5rem' }}>
          {[
            { label: 'Our Mission', text: 'We help people and communities in Canada and around the world in times of need and support them in strengthening their resilience.' },
            { label: 'Our Vision', text: 'The Canadian Red Cross is the leading humanitarian organization through which people voluntarily demonstrate their caring for others in need.' },
            { label: 'Our Values', text: 'Respect, dignity and inclusiveness. Integrity, accountability, effectiveness, transparency, and adaptability. Quality and safety.' },
          ].map((item, i) => (
            <FadeIn key={item.label} delay={i * 0.15}>
              <div style={{
                background: i === 0 ? '#ED1B2E' : '#0A0A0A',
                color: 'white', borderRadius: '1rem', padding: '2.5rem',
                height: '100%',
              }}>
                <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.7, marginBottom: '1rem' }}>{item.label}</div>
                <p style={{ lineHeight: 1.7, fontSize: '0.95rem' }}>{item.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Fundamental Principles */}
        <FadeIn>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#9A9A9A' }}>Our Fundamental Principles</div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
            {principles.map((p, i) => (
              <div key={p} style={{
                background: colors[i], color: 'white', padding: '0.6rem 1.5rem',
                borderRadius: '2rem', fontSize: '0.85rem', fontWeight: 700,
                letterSpacing: '0.05em',
              }}>{p}</div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
