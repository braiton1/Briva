import { useEffect, useState } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Benefits from './components/Benefits'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Portfolio from './components/Portfolio'
import ApprovalFirst from './components/ApprovalFirst'
import Pricing from './components/Pricing'
import Purpose from './components/Purpose'
import ServiceScope from './components/ServiceScope'
import Faq from './components/Faq'
import LegalPage from './components/LegalPage'

type LegalRoute = 'condiciones' | 'privacidad' | null

function readLegalRoute(): LegalRoute {
  if (window.location.hash === '#/condiciones-del-servicio') return 'condiciones'
  if (window.location.hash === '#/politica-de-privacidad') return 'privacidad'
  return null
}

function App() {
  const [legalRoute, setLegalRoute] = useState<LegalRoute>(readLegalRoute)

  useEffect(() => {
    function handleHashChange() {
      setLegalRoute(readLegalRoute())
      window.scrollTo({ top: 0 })
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  if (legalRoute) {
    return <LegalPage page={legalRoute} />
  }

  return (
    <>
      <Header />

      <main>
        <Hero />
        <Portfolio />
        <Purpose />
        <Pricing />
        <ServiceScope />
        <Benefits />
        <ApprovalFirst />
        <Faq />
        <Contact />
      </main>
      <Footer/>
    </>
  )
}

export default App
