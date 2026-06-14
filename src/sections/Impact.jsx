import { motion } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import AnimatedNumber from '../components/AnimatedNumber'

const regions = [
  { name: 'YUKON', pos: { left: '12%', top: '12%' }, text: 'Emergency Support Services partnership with Government of Yukon for wildfires, flooding and personal disasters.', color: '#ED1B2E' },
  { name: 'ALBERTA', pos: { left: '22%', top: '30%' }, text: 'Ferocious fires in Jasper forced thousands to flee. ~1/3 of the town destroyed. Red Cross supported Jasperites throughout.', color: '#ED1B2E' },
  { name: 'SASKATCHEWAN', pos: { left: '38%', top: '30%' }, text: 'Wildfires in Peter Ballantyne Cree Nation. Supported 2,500+ community members with accommodation, meals, and wellness support.', color: '#C0392B' },
  { name: 'MANITOBA', pos: { left: '52%', top: '32%' }, text: 'First Nation evacuations due to wildfires. Aided 5,000+ community members, distributing 11,500+ emergency supplies.', color: '#C0392B' },
  { name: 'ONTARIO', pos: { left: '65%', top: '42%' }, text: 'Severe flooding in Halton Region. Door-to-door visits to 1,600+ households in Burlington.', color: '#E74C3C' },
  { name: 'QUEBEC', pos: { left: '75%', top: '35%' }, text: '270 personal disasters responded to in Montreal, supporting 1,420+ individuals. 40 individuals assisted daily nationally.', color: '#922B21' },
  { name: 'ATLANTIC CANADA', pos: { left: '87%', top: '40%' }, text: 'Largest evacuation in Newfoundland history near Labrador City. 270+ volunteers deployed, 3,291 households aided.', color: '#CB4335' },
]

export default function Impact() {
  return (
    <section id="impact" style={{ background: 'white', padding: '8rem 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <FadeIn>
          <div style={{ marginBottom: '4rem' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ED1B2E', marginBottom: '0.5rem' }}>Year at a Glance — Domestic</div>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, lineHeight: 1.05, maxWidth: 700 }}>
              Your Contribution Has Made an <span style={{ color: '#ED1B2E' }}>Impact Across the Country</span>
            </h2>
          </div>
        </FadeIn>

        {/* Map area - simplified visual */}
        <FadeIn delay={0.2}>
          <div style={{ background: '#F7F7F7', borderRadius: '1.5rem', padding: '3rem', marginBottom: '4rem', position: 'relative' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {regions.map((r, i) => (
                <motion.div key={r.name}
                  whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(237,27,46,0.15)' }}
                  transition={{ duration: 0.2 }}
                  style={{ background: 'white', borderRadius: '1rem', padding: '1.5rem', borderTop: `3px solid ${r.color}`, cursor: 'default' }}
                >
                  <div style={{ background: r.color, color: 'white', display: 'inline-block', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.1em', padding: '0.25rem 0.6rem', borderRadius: '0.25rem', marginBottom: '0.75rem' }}>{r.name}</div>
                  <p style={{ color: '#4A4A4A', fontSize: '0.85rem', lineHeight: 1.6 }}>{r.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Jasper Feature */}
        <FadeIn delay={0.1}>
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ED1B2E', marginBottom: '0.5rem' }}>Feature Story</div>
            <h3 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 900 }}>Jasper: <span style={{ color: '#ED1B2E' }}>Hope Amongst the Ashes</span></h3>
          </div>
        </FadeIn>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
          <FadeIn delay={0.15}>
            <div>
              <blockquote style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)', fontWeight: 600, lineHeight: 1.5, color: '#0A0A0A', borderLeft: '4px solid #ED1B2E', paddingLeft: '1.5rem', marginBottom: '2rem' }}>
                "When you donate to the Red Cross, it gets to where it needs to be and it's helping everybody that needs it."
              </blockquote>
              <p style={{ color: '#4A4A4A', fontSize: '0.85rem' }}>— Tiffany Toussaint, evacuated from Jasper due to wildfires</p>
              <p style={{ color: '#4A4A4A', lineHeight: 1.8, marginTop: '1.5rem', fontSize: '0.95rem' }}>
                Last summer, ashes fell from the sky like snow as wildfires grew closer to Jasper. In endless lines of bumper-to-bumper traffic, people left their homes with hope they would be spared. Red Cross was there at every step.
              </p>
            </div>
          </FadeIn>

          {/* Timeline */}
          <FadeIn delay={0.25}>
            <div style={{ background: '#0A0A0A', borderRadius: '1rem', padding: '2rem', color: 'white' }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ED1B2E', marginBottom: '1.5rem' }}>Response Timeline</div>
              {[
                { phase: 'Immediate', title: 'Reception Centres', text: '6 Red Cross-supported sites across the region' },
                { phase: 'Continued', title: 'Humanitarian Service Centre', text: 'Essential services in Hinton for displaced Jasperites' },
                { phase: 'Re-entry', title: 'Re-Entry Support Centre', text: 'Clean-up kits, N-95 masks, blankets, financial assistance' },
                { phase: 'Ongoing', title: 'Recovery Programming', text: 'Personalized support for individuals, businesses & nonprofits' },
              ].map((t, i) => (
                <div key={t.phase} style={{ display: 'flex', gap: '1rem', marginBottom: i < 3 ? '1.5rem' : 0 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ED1B2E', flexShrink: 0, marginTop: '0.25rem' }} />
                    {i < 3 && <div style={{ width: 1, flex: 1, background: 'rgba(237,27,46,0.3)', marginTop: '0.25rem' }} />}
                  </div>
                  <div style={{ paddingBottom: i < 3 ? '1.5rem' : 0 }}>
                    <div style={{ fontSize: '0.65rem', color: '#ED1B2E', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{t.phase}</div>
                    <div style={{ fontWeight: 700, marginBottom: '0.25rem', fontSize: '0.9rem' }}>{t.title}</div>
                    <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.8rem' }}>{t.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Jasper Stats */}
        <FadeIn delay={0.1}>
          <div style={{ background: '#ED1B2E', borderRadius: '1.5rem', padding: '3rem' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginBottom: '1rem' }}>How Our Donors Were There for Jasper*</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '2rem' }}>
              {[
                { num: '$3M+', label: 'Emergency Financial Assistance' },
                { num: '4,000+', label: 'Eligible Households Supported' },
                { num: '460+', label: 'Personnel Mobilized' },
                { num: '4,200+', label: 'Mental Health Conversations' },
                { num: '8,800+', label: 'Emergency Supplies Provided' },
                { num: '$4.2M+', label: 'Early Recovery Assistance' },
              ].map(s => (
                <div key={s.label} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontWeight: 900, color: 'white', lineHeight: 1 }}>{s.num}</div>
                  <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.75)', marginTop: '0.5rem', lineHeight: 1.4 }}>{s.label}</div>
                </div>
              ))}
            </div>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem', marginTop: '2rem' }}>* Figures as of October 31, 2024</p>
          </div>
        </FadeIn>

        {/* Community Health */}
        <div style={{ marginTop: '6rem' }}>
          <FadeIn>
            <div style={{ marginBottom: '3rem' }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ED1B2E', marginBottom: '0.5rem' }}>Community</div>
              <h3 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 900 }}>Health and Prevention</h3>
              <p style={{ color: '#4A4A4A', maxWidth: 600, marginTop: '1rem', lineHeight: 1.7 }}>Supporting health and well-being for people and communities through vital services, training and education across Canada.</p>
            </div>
          </FadeIn>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {[
              { title: 'Health Equipment Loan Program', stat: '168,000+', statLabel: 'Individuals Assisted', text: '314,000+ pieces of equipment loaned including walkers, wheelchairs, specialized beds and bathroom aids.' },
              { title: 'First Aid Training', stat: '904,000+', statLabel: 'People Trained', text: 'Wilderness & Remote First Aid, Biker Down Motorcyclist First Aid and Marine First Aid courses across Canada.' },
              { title: 'Friendly Calls', stat: '3M', statLabel: 'Minutes of Support', text: 'Close to 3 million minutes of emotional support provided, helping 36,000+ people feel seen, heard and connected.' },
              { title: 'Mobile Food Bank', stat: '21,000+', statLabel: 'Food Hampers Delivered', text: 'Supporting 1,100+ clients in Toronto with 671,000+ pounds of food delivered by 1,200+ volunteers.' },
              { title: 'Social Prescribing', stat: '$4.43', statLabel: 'Return per $1 Invested', text: 'Research shows every $1 invested in social prescribing returns up to $4.43 in societal benefit.' },
              { title: 'Community Preparedness', stat: '40+', statLabel: 'Preparedness Webinars', text: 'Hosted 40+ preparedness webinars engaging 1,500 participants on emergency preparedness, extreme heat and wildfire safety.' },
            ].map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.08}>
                <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.2 }}
                  style={{ background: '#F7F7F7', borderRadius: '1rem', padding: '2rem', height: '100%' }}
                >
                  <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#ED1B2E', lineHeight: 1 }}><AnimatedNumber value={item.stat.replace(/[^0-9.]/g, '')} suffix={item.stat.replace(/[0-9.,]/g, '')} /></div>
                  <div style={{ fontSize: '0.7rem', color: '#9A9A9A', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>{item.statLabel}</div>
                  <h4 style={{ fontWeight: 800, fontSize: '1rem', marginBottom: '0.75rem' }}>{item.title}</h4>
                  <p style={{ color: '#4A4A4A', fontSize: '0.85rem', lineHeight: 1.6 }}>{item.text}</p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
