import './App.css'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Overview from './sections/Overview'
import Leadership from './sections/Leadership'
import Impact from './sections/Impact'
import World from './sections/World'
import Donors from './sections/Donors'
import Financials from './sections/Financials'
import Governance from './sections/Governance'
import Footer from './sections/Footer'

function App() {
  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <Hero />
      <Overview />
      <Leadership />
      <Impact />
      <World />
      <Donors />
      <Financials />
      <Governance />
      <Footer />
    </div>
  )
}

export default App
