import { motion } from 'framer-motion'
import FadeIn from '../components/FadeIn'

const regions = [
  { name: 'Caribbean', color: '#ED1B2E', text: 'Hurricane Beryl destroyed 90%+ of homes on some islands. Red Cross provided funds, supplies and expertise to severely affected areas.' },
  { name: 'Ukraine', color: '#E74C3C', text: 'Three years after escalation of conflict, Canadian Red Cross supports Ukrainian Red Cross Society and displaced people in neighbouring countries.' },
  { name: 'Middle East', color: '#C0392B', text: '90% of Gaza population (1.9 million people) displaced. Supporting the Red Cross Field Hospital in Rafah with equipment and personnel.' },
  { name: 'Afghanistan', color: '#922B21', text: '6 mobile health teams across 6 provinces reached 59,000+ people. 23,000+ out-patient services, 900+ women received family-planning services.' },
  { name: 'DR Congo', color: '#CB4335', text: 'Mpox epidemic — 38,000+ confirmed cases. Red Cross supported limiting spread while strengthening community prevention capacity.' },
  { name: 'Somalia', color: '#E67E22', text: 'Partnered with Somali Red Crescent Society on health response, menstrual hygiene kits, and epidemic preparedness training.' },
  { name: 'Nepal', color: '#D35400', text: 'Long-standing partnership strengthening healthcare efficiency and mental health support in rural communities.' },
]

const fieldHospital = [
  { label: 'Patient visits', value: '77,012' },
  { label: 'Babies born', value: '406' },
  { label: 'Surgeries performed', value: '3,208' },
]

export default function World() {
  return (
    <section id="world" style={{ background: '#0A0A0A', padding: '8rem 2rem', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 40% at 30% 50%, rgba(237,27,46,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
      
      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <FadeIn>
          <div style={{ marginBottom: '4rem' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ED1B2E', marginBottom: '0.5rem' }}>Year at a Glance — International</div>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, color: 'white', lineHeight: 1.05 }}>Your Support <span style={{ color: '#ED1B2E' }}>Around the World</span></h2>
          </div>
        </FadeIn>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '5rem' }}>
          {regions.map((r, i) => (
            <FadeIn key={r.name} delay={i * 0.07}>
              <motion.div whileHover={{ borderColor: r.color, background: 'rgba(255,255,255,0.06)' }} transition={{ duration: 0.2 }}
                style={{ border: '1px solid rgba(255,255,255,0.08)', borderRadius: '1rem', padding: '1.75rem', height: '100%' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: r.color }} />
                  <span style={{ color: r.color, fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase' }}>{r.name}</span>
                </div>
                <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.875rem', lineHeight: 1.7 }}>{r.text}</p>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        {/* Gaza Field Hospital Feature */}
        <FadeIn delay={0.1}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '3rem', alignItems: 'center', background: 'rgba(237,27,46,0.05)', border: '1px solid rgba(237,27,46,0.15)', borderRadius: '1.5rem', padding: '3.5rem' }}>
            <div>
              <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ED1B2E', marginBottom: '0.5rem' }}>Providing Vital Healthcare</div>
              <h3 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 900, color: 'white', marginBottom: '1.5rem', lineHeight: 1.1 }}>The Red Cross Field Hospital, Rafah, Gaza</h3>
              <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                Since May 2024, the Red Cross Field Hospital has been operating around the clock to care for people in need — treating wounds, providing mental health care, and delivering babies into the world.
              </p>
              <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, fontSize: '0.9rem' }}>
                The Canadian Red Cross has provided humanitarian experts, surgical equipment, medicines, diagnostic tools, and disinfection materials — all vital in a setting where access to critical supplies is scarce.
              </p>
            </div>
            <div>
              <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ED1B2E', marginBottom: '1.5rem' }}>Field Hospital Impact (May 2024 – March 2025)</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {fieldHospital.map(item => (
                  <div key={item.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1.25rem' }}>
                    <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>{item.label}</span>
                    <span style={{ color: 'white', fontWeight: 900, fontSize: '1.4rem' }}>{item.value}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '2rem', background: 'rgba(237,27,46,0.1)', border: '1px solid rgba(237,27,46,0.3)', borderRadius: '0.75rem', padding: '1.25rem' }}>
                <div style={{ fontSize: '0.75rem', color: '#ED1B2E', fontWeight: 700, marginBottom: '0.5rem' }}>Meet Baby Nous</div>
                <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.8rem', lineHeight: 1.6 }}>
                  Baby Nous — weighing 6.2 pounds — is one of 406 babies born at the field hospital. Each baby is a testament to the resilience of life, even in the most challenging circumstances.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
