import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, LineChart, Line } from 'recharts'
import FadeIn from '../components/FadeIn'
import AnimatedNumber from '../components/AnimatedNumber'

const revenueData = [
  { name: 'Humanitarian Services', value: 336.0, color: '#ED1B2E' },
  { name: 'Health', value: 74.4, color: '#C0392B' },
  { name: 'Fundraising', value: 108.4, color: '#E74C3C' },
]

const expenseData = [
  { year: 'FY2024', programs: 499.3, fundraising: 47.8, governance: 20.8 },
  { year: 'FY2025', programs: 447.7, fundraising: 51.2, governance: 13.7 },
]

const ghgData = [
  { year: '2019', value: 9800 },
  { year: '2020', value: 7200 },
  { year: '2021', value: 6800 },
  { year: '2022', value: 8100 },
  { year: '2023', value: 9100 },
  { year: '2024', value: 8624 },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: '#0A0A0A', border: '1px solid rgba(237,27,46,0.3)', borderRadius: '0.5rem', padding: '0.75rem 1rem' }}>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem', marginBottom: '0.25rem' }}>{label}</p>
        {payload.map(p => (
          <p key={p.name} style={{ color: 'white', fontWeight: 700, fontSize: '0.9rem' }}>
            {p.name}: <span style={{ color: '#ED1B2E' }}>{typeof p.value === 'number' ? `$${p.value}M` : p.value}</span>
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function Financials() {
  return (
    <section id="financials" style={{ background: '#F7F7F7', padding: '8rem 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <FadeIn>
          <div style={{ marginBottom: '4rem' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ED1B2E', marginBottom: '0.5rem' }}>Year at a Glance — The Organization</div>
            <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, lineHeight: 1.05 }}>2024–25 Financial & <span style={{ color: '#ED1B2E' }}>Operational Review</span></h2>
          </div>
        </FadeIn>

        {/* Top KPIs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
          {[
            { label: 'Operating Revenues', value: '$518.8M', sub: '2024: $572.4M', bg: '#ED1B2E', color: 'white' },
            { label: 'Operating Surplus', value: '$6.2M', sub: '2024: $4.5M', bg: '#0A0A0A', color: 'white' },
            { label: 'Net Assets', value: '$235.2M', sub: 'As of March 31, 2025', bg: 'white', color: '#0A0A0A' },
            { label: 'Legacy Fund', value: '$87.1M', sub: '2024: $80.3M', bg: 'white', color: '#0A0A0A' },
          ].map((k, i) => (
            <FadeIn key={k.label} delay={i * 0.08}>
              <div style={{ background: k.bg, borderRadius: '1rem', padding: '2rem', border: k.bg === 'white' ? '1px solid #E5E5E5' : 'none' }}>
                <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: k.bg === '#ED1B2E' ? 'rgba(255,255,255,0.7)' : k.bg === '#0A0A0A' ? 'rgba(255,255,255,0.5)' : '#9A9A9A', marginBottom: '0.75rem' }}>{k.label}</div>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: k.bg === '#ED1B2E' || k.bg === '#0A0A0A' ? 'white' : '#0A0A0A', lineHeight: 1 }}>{k.value}</div>
                <div style={{ fontSize: '0.75rem', color: k.bg === '#ED1B2E' ? 'rgba(255,255,255,0.6)' : k.bg === '#0A0A0A' ? 'rgba(255,255,255,0.4)' : '#9A9A9A', marginTop: '0.5rem' }}>{k.sub}</div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Charts row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
          <FadeIn delay={0.1}>
            <div style={{ background: 'white', borderRadius: '1rem', padding: '2rem', border: '1px solid #E5E5E5' }}>
              <h4 style={{ fontWeight: 800, marginBottom: '0.5rem' }}>Operating Revenues by Program</h4>
              <p style={{ color: '#9A9A9A', fontSize: '0.8rem', marginBottom: '2rem' }}>Total: $518.8M</p>
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={revenueData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={3}>
                    {revenueData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val) => `$${val}M`} contentStyle={{ background: '#0A0A0A', border: '1px solid rgba(237,27,46,0.3)', borderRadius: '0.5rem', color: 'white' }} />
                  <Legend iconType="circle" iconSize={8} formatter={(val) => <span style={{ color: '#4A4A4A', fontSize: '0.8rem' }}>{val}</span>} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div style={{ background: 'white', borderRadius: '1rem', padding: '2rem', border: '1px solid #E5E5E5' }}>
              <h4 style={{ fontWeight: 800, marginBottom: '0.5rem' }}>Operating Expenses Comparison</h4>
              <p style={{ color: '#9A9A9A', fontSize: '0.8rem', marginBottom: '2rem' }}>FY2024 vs FY2025 ($ Millions)</p>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={expenseData} barCategoryGap="40%">
                  <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9A9A9A' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#9A9A9A' }} tickFormatter={v => `$${v}M`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend iconType="square" iconSize={8} formatter={(val) => <span style={{ color: '#4A4A4A', fontSize: '0.78rem', textTransform: 'capitalize' }}>{val}</span>} />
                  <Bar dataKey="programs" name="Programs" fill="#ED1B2E" radius={[4,4,0,0]} />
                  <Bar dataKey="fundraising" name="Fundraising" fill="#C0392B" radius={[4,4,0,0]} />
                  <Bar dataKey="governance" name="Governance" fill="#E5E5E5" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </FadeIn>
        </div>

        {/* Environmental */}
        <FadeIn delay={0.1}>
          <div style={{ background: '#0A0A0A', borderRadius: '1.5rem', padding: '3rem', marginBottom: '4rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '3rem', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ED1B2E', marginBottom: '0.5rem' }}>Environmental</div>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 900, color: 'white', marginBottom: '1.5rem' }}>Performance</h3>
                <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                  Annual GHG emissions in 2024 were 12% below our 2019 baseline. Fleet emissions 20% below baseline; facility emissions 38% below.
                </p>
                <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                  {[{ val: '12%', label: 'Below 2019 baseline' }, { val: '20%', label: 'Fleet emissions reduction' }, { val: '38%', label: 'Facility emissions reduction' }].map(s => (
                    <div key={s.label}>
                      <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#ED1B2E' }}>{s.val}</div>
                      <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.5)', marginTop: '0.25rem' }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.75rem', marginBottom: '1rem', letterSpacing: '0.05em' }}>ANNUAL GHG EMISSIONS (METRIC TONNES CO₂)</p>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={ghgData} barCategoryGap="30%">
                    <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.4)' }} />
                    <YAxis hide />
                    <Tooltip contentStyle={{ background: '#1C1C1C', border: '1px solid rgba(237,27,46,0.3)', borderRadius: '0.5rem', color: 'white', fontSize: '0.8rem' }} formatter={(v) => [`${v.toLocaleString()} tCO₂`, 'Emissions']} />
                    <Bar dataKey="value" fill="#ED1B2E" radius={[3,3,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                  <div style={{ width: 24, height: 2, background: 'rgba(255,255,255,0.3)', borderTop: '2px dashed rgba(255,255,255,0.3)' }} />
                  <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.72rem' }}>2025 Target: 20% below baseline</span>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Digital & Governance */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem' }}>
          {[
            {
              label: 'Digital Transformation',
              title: 'A Major Milestone',
              points: [
                'Expanded emergency management information system (EMIS)',
                'HumaniT volunteer management system deployed coast-to-coast',
                'AI-powered companion for personnel learning journeys',
                'Enterprise data governance framework established',
              ],
            },
            {
              label: 'Risk Management',
              title: 'Comprehensive Readiness',
              points: [
                'Rigorous monitoring of internal and external risk factors',
                'Domestic responses to wildfires, flooding, climate events',
                'Indigenous community cultural responsiveness integration',
                'Sustained commitment to conflict-affected regions globally',
              ],
            },
          ].map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.1}>
              <div style={{ background: 'white', borderRadius: '1rem', padding: '2.5rem', border: '1px solid #E5E5E5', height: '100%' }}>
                <div style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ED1B2E', marginBottom: '0.5rem' }}>{item.label}</div>
                <h4 style={{ fontSize: '1.4rem', fontWeight: 900, marginBottom: '1.5rem' }}>{item.title}</h4>
                <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {item.points.map(p => (
                    <li key={p} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#ED1B2E', marginTop: '0.5rem', flexShrink: 0 }} />
                      <span style={{ color: '#4A4A4A', fontSize: '0.875rem', lineHeight: 1.6 }}>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
