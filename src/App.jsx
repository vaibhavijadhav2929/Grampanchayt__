import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './contexts/LanguageContext'
import NavbarCompact from './components/NavbarCompact'
import HeroSlider from './components/HeroSlider'
import AboutNew from './components/AboutNew'
import Team from './components/Team'
import Schemes from './components/Schemes'
import Gallery from './components/Gallery'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import TeamPage from './pages/TeamPage'
import SchemesPage from './pages/SchemesPage'
import GalleryPage from './pages/GalleryPage'

function LoadingScreen() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-orange-100 via-yellow-100 to-green-100">
      <div className="text-center">
        <div className="w-20 h-20 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">लोड होत आहे...</h2>
      </div>
    </div>
  )
}

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setLoading(false)
    }, 1000)
  }, [])

  if (loading) {
    return <LoadingScreen />
  }

  return (
    <LanguageProvider>
      <Router>
        <div className="overflow-x-hidden bg-gradient-to-b from-orange-50 via-yellow-50 to-green-50">
          <Routes>
          {/* Home Page */}
          <Route path="/" element={
            <>
              <NavbarCompact />
              <HeroSlider />
              <AboutNew />
              <Team />
              <Schemes />
              <Footer />
              <ScrollToTop />
            </>
          } />
          
          {/* About/Mahiti Page */}
          <Route path="/mahiti" element={
            <>
              <NavbarCompact />
              <AboutPage />
              <Footer />
              <ScrollToTop />
            </>
          } />
          
          {/* Contact Page */}
          <Route path="/contact" element={
            <>
              <NavbarCompact />
              <ContactPage />
              <Footer />
              <ScrollToTop />
            </>
          } />
          
          {/* Team Page */}
          <Route path="/team" element={
            <>
              <NavbarCompact />
              <TeamPage />
              <Footer />
              <ScrollToTop />
            </>
          } />
          
          {/* Schemes Page */}
          <Route path="/schemes" element={
            <>
              <NavbarCompact />
              <SchemesPage />
              <Footer />
              <ScrollToTop />
            </>
          } />
          
          {/* Gallery Page */}
          <Route path="/gallery" element={
            <>
              <NavbarCompact />
              <GalleryPage />
              <Footer />
              <ScrollToTop />
            </>
          } />
          </Routes>
        </div>
      </Router>
    </LanguageProvider>
  )
}

export default App
