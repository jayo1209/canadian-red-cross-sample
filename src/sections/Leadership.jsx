import FadeIn from '../components/FadeIn'

export default function Leadership() {
  return (
    <section id="leadership" style={{ background: '#0A0A0A', padding: '8rem 2rem', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, right: 0, width: '40%', height: '100%', background: 'radial-gradient(ellipse at top right, rgba(237,27,46,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
      
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <FadeIn>
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ED1B2E', marginBottom: '0.5rem' }}>Leadership</div>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, color: 'white', lineHeight: 1.05 }}>Messages</h2>
          </div>
        </FadeIn>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(480px, 1fr))', gap: '3rem' }}>
          {/* Chair message */}
          <FadeIn delay={0.1} direction="left">
            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '1.25rem', padding: '3rem', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '2rem', right: '2rem', background: '#ED1B2E', borderRadius: '0.5rem', padding: '0.35rem 0.75rem' }}>
                <span style={{ color: 'white', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Chair</span>
              </div>
              <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ED1B2E', marginBottom: '0.5rem' }}>Message from the</div>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 900, color: 'white', marginBottom: '0.25rem' }}>Chair of the Board</h3>
              <div style={{ color: '#ED1B2E', fontWeight: 600, fontSize: '0.9rem', marginBottom: '2rem' }}>Miranda Hubbs</div>
              <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '2.5rem', fontWeight: 900, lineHeight: 1, marginBottom: '1rem' }}>"</div>
              <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                The past fiscal year marks the end of our five-year strategic plan, Vision 2025. At the outset, the Canadian Red Cross committed to advancing key strategic priorities related to the rising humanitarian needs in Canada and around the world. As we bring this cycle to a close, there is much of which to be proud.
              </p>
              <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                This year has been a pivotal time. In our governance role, the board of directors has aspired to learn from our experiences over the past year as we define the scope of the strategic vision that will guide the next five years.
              </p>
              <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Our work in Canada remains the bedrock of our capacity. In 2013, Typhoon Haiyan struck the Philippines. More than 12 years after that initial surge of support from Canada, the national society extends the impact of our support even further. <em>This is Universality in action.</em>
              </p>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem', color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>
                Miranda Hubbs — Chair, Board of Directors
              </div>
            </div>
          </FadeIn>

          {/* CEO message */}
          <FadeIn delay={0.2} direction="right">
            <div style={{ background: 'rgba(237,27,46,0.06)', border: '1px solid rgba(237,27,46,0.2)', borderRadius: '1.25rem', padding: '3rem', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '2rem', right: '2rem', background: 'rgba(237,27,46,0.15)', border: '1px solid rgba(237,27,46,0.4)', borderRadius: '0.5rem', padding: '0.35rem 0.75rem' }}>
                <span style={{ color: '#ED1B2E', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>CEO</span>
              </div>
              <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ED1B2E', marginBottom: '0.5rem' }}>Message from the</div>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 900, color: 'white', marginBottom: '0.25rem' }}>President & CEO</h3>
              <div style={{ color: '#ED1B2E', fontWeight: 600, fontSize: '0.9rem', marginBottom: '2rem' }}>Conrad Sauvé</div>
              <div style={{ color: 'rgba(237,27,46,0.4)', fontSize: '2.5rem', fontWeight: 900, lineHeight: 1, marginBottom: '1rem' }}>"</div>
              <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                The past year has been a remarkable time for the Canadian Red Cross as we have been engaged in increasingly complex responses and environments. This past year has been marked by successes in applying new modalities to challenges in our domestic and international operations.
              </p>
              <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                Last July when fire swept through the town of Jasper, deep in the Rocky Mountains, thousands of residents fled. Teams from the Canadian Red Cross mobilized quickly. Before this past year, managing a housing complex was not part of our services, but we evolved to help close that gap in Jasper.
              </p>
              <blockquote style={{ borderLeft: '3px solid #ED1B2E', paddingLeft: '1rem', color: 'rgba(255,255,255,0.85)', fontStyle: 'italic', lineHeight: 1.7, fontSize: '0.95rem' }}>
                "To fully appreciate our humanitarian impact, we must move beyond the numbers and see the emerging gaps where our services provide support."
              </blockquote>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1.5rem', marginTop: '1.5rem', color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>
                Conrad Sauvé — President & CEO
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Vision 2025 */}
        <FadeIn delay={0.1}>
          <div style={{ marginTop: '6rem', background: '#ED1B2E', borderRadius: '1.5rem', padding: '4rem', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', right: '-2rem', top: '-2rem', width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
            <div style={{ position: 'absolute', right: '5rem', bottom: '-4rem', width: 300, height: 300, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
            <div style={{ position: 'relative', zIndex: 1, maxWidth: 700 }}>
              <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginBottom: '0.5rem' }}>Summary of</div>
              <h3 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900, color: 'white', lineHeight: 1.1, marginBottom: '1.5rem' }}>
                Vision 2025: Reflections on the Past Five Years
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.85)', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '1rem' }}>
                From a global pandemic five years ago, through rising domestic disasters including the fires in Jasper, to the protracted armed conflicts in Europe and the Middle East — we find ourselves at a much different place from where we began.
              </p>
              <p style={{ color: 'rgba(255,255,255,0.85)', lineHeight: 1.8, fontSize: '1rem', fontWeight: 600 }}>
                As we look ahead to Vision 2030, the Canadian Red Cross will continue to meet the rising humanitarian needs in communities across Canada and around the world. No matter what the future holds, the Canadian Red Cross will be there to help.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
