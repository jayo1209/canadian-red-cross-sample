import { motion } from 'framer-motion'
import FadeIn from '../components/FadeIn'

const partners = [
  { name: 'Walmart Canada', detail: '$74M raised over 22 years. $3.81M from 2024 in-store campaign.' },
  { name: 'Canadian Tire Corporation', detail: '$7M+ donated since 2010. Disaster Response Alliance member since 2021.' },
  { name: 'Keurig Dr Pepper Canada', detail: 'Funds Mobile Food Bank and Meals on Wheels. First cause marketing campaign raised $100K.' },
  { name: 'Trottier Family Foundation', detail: '$625,000 five-year pledge to International Disaster Relief Fund.' },
  { name: 'Alan & Roula Rossy Foundation', detail: '$150,000 to Lebanon Humanitarian Needs Appeal.' },
  { name: 'Temerty Foundation', detail: 'Partnership since 2019 — Health in Emergencies services, mobile clinics and innovation.' },
]

const events = [
  { title: '28th Expérience Gastronomique', location: 'Quebec City, Fairmont Le Château Frontenac', raised: '$426,285', desc: '350+ guests, five renowned chefs. Funds go to emergency relief in Quebec.' },
  { title: '20th Annual Fundraising Event', location: 'Montreal, New City Gas, Griffintown', raised: '$746,075', desc: 'Theme: "A Journey of Unity and Resilience." Business leaders from across Canada united.' },
]

export default function Donors() {
  return (
    <section id="donors" style={{ background: 'white', padding: '8rem 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <FadeIn>
          <div style={{ marginBottom: '4rem' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ED1B2E', marginBottom: '0.5rem' }}>Year at a Glance — Philanthropy</div>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, lineHeight: 1.05 }}>The Power of <span style={{ color: '#ED1B2E' }}>Humanity</span></h2>
            <p style={{ color: '#4A4A4A', maxWidth: 600, marginTop: '1rem', lineHeight: 1.7 }}>Our donors are at the heart of everything we do. Donors of the Canadian Red Cross are humanitarians at heart, and we are thankful for each and every one of them.</p>
          </div>
        </FadeIn>

        {/* Big stat */}
        <FadeIn delay={0.1}>
          <div style={{ background: '#0A0A0A', borderRadius: '1.5rem', padding: '3.5rem', marginBottom: '4rem', display: 'flex', flexWrap: 'wrap', gap: '3rem', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ED1B2E', marginBottom: '1rem' }}>Individual Giving: Strength in Numbers</div>
              <div style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', fontWeight: 900, color: 'white', lineHeight: 1 }}>720,000</div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1rem', marginTop: '0.5rem' }}>Total Donors</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {[
                { stat: '~100,000', label: 'New donors joined this year' },
                { stat: '1 in 5', label: 'Donors chose monthly gifts' },
                { stat: '$5M+', label: 'Raised through Donor Advised Funds' },
              ].map(s => (
                <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#ED1B2E', minWidth: '6rem' }}>{s.stat}</div>
                  <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Corporate Partners */}
        <FadeIn delay={0.1}>
          <h3 style={{ fontSize: '1.6rem', fontWeight: 900, marginBottom: '2rem' }}>Corporate Partners</h3>
        </FadeIn>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
          {partners.map((p, i) => (
            <FadeIn key={p.name} delay={i * 0.08}>
              <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}
                style={{ border: '1px solid #E5E5E5', borderRadius: '1rem', padding: '1.75rem', height: '100%' }}
              >
                <h4 style={{ fontWeight: 800, fontSize: '1rem', marginBottom: '0.75rem', color: '#0A0A0A' }}>{p.name}</h4>
                <p style={{ color: '#4A4A4A', fontSize: '0.85rem', lineHeight: 1.6 }}>{p.detail}</p>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        {/* Fundraising Events */}
        <FadeIn delay={0.1}>
          <h3 style={{ fontSize: '1.6rem', fontWeight: 900, marginBottom: '2rem' }}>Signature Events</h3>
        </FadeIn>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
          {events.map((e, i) => (
            <FadeIn key={e.title} delay={i * 0.1}>
              <div style={{ background: '#ED1B2E', borderRadius: '1.25rem', padding: '2.5rem', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', right: '-1rem', bottom: '-1rem', width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
                <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginBottom: '0.5rem' }}>{e.location}</div>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 900, color: 'white', marginBottom: '1rem' }}>{e.title}</h4>
                <div style={{ fontSize: '2.5rem', fontWeight: 900, color: 'white', marginBottom: '0.5rem' }}>{e.raised}</div>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem', lineHeight: 1.6 }}>{e.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Legacy & Women in Philanthropy */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem' }}>
          <FadeIn delay={0.1}>
            <div style={{ background: '#F7F7F7', borderRadius: '1.25rem', padding: '2.5rem' }}>
              <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ED1B2E', marginBottom: '0.75rem' }}>Women in Philanthropy</div>
              <h4 style={{ fontSize: '1.3rem', fontWeight: 900, marginBottom: '1rem' }}>Jean Lam — 35+ Year Volunteer</h4>
              <p style={{ color: '#4A4A4A', fontSize: '0.875rem', lineHeight: 1.7 }}>A founding member of the Canadian Tiffany Circle, Officer of the Order of the Red Cross, and recipient of Queen Elizabeth II's Golden Jubilee Medal. Jean has served on the National Steering Committee and collaborated with compassionate women from across Canada and around the world.</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div style={{ background: '#F7F7F7', borderRadius: '1.25rem', padding: '2.5rem' }}>
              <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ED1B2E', marginBottom: '0.75rem' }}>Legacy Circle</div>
              <h4 style={{ fontSize: '1.3rem', fontWeight: 900, marginBottom: '1rem' }}>Gail Kelley — Legacy Donor</h4>
              <blockquote style={{ borderLeft: '3px solid #ED1B2E', paddingLeft: '1rem', color: '#0A0A0A', fontStyle: 'italic', fontSize: '0.9rem', lineHeight: 1.7 }}>
                "I will touch the lives of people I'll never meet. I hope my legacy gift will inspire others to think beyond themselves."
              </blockquote>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
