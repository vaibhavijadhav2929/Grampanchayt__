import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaTimes } from 'react-icons/fa'
import { useLanguage } from '../contexts/LanguageContext'

const NavbarCompact = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { language, setLanguage, t } = useLanguage()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: t('nav.home'), href: '/', isRoute: true },
    { name: t('nav.about'), href: '/mahiti', isRoute: true },
    { name: t('nav.team'), href: '/team', isRoute: true },
    { name: t('nav.schemes'), href: '/schemes', isRoute: true },
    { name: t('nav.gallery'), href: '/gallery', isRoute: true },
    { name: t('nav.contact'), href: '/contact', isRoute: true },
  ]

  // Historical figures for scrolling banner
  const historicalFigures = [
    { src: '/imges/जिजाऊ.png', name: 'जिजाऊ' },
    { src: '/imges/छत्रपती-संभाजी-महाराज.png', name: 'छ. संभाजी महाराज' },
    { src: '/imges/तुकाराम-महाराज.png', name: 'तुकाराम महाराज' },
    { src: '/imges/शहाजीराजे-भोसले.png', name: 'शहाजीराजे भोसले' },
    { src: '/imges/maharj.png', name: 'शिवाजी महाराज' },
    { src: '/imges/shahu-maharj.png', name: 'शाहू महाराज' },
    { src: '/imges/gandiji.png', name: 'महात्मा गांधी' },
    { src: '/imges/ambedkar.png', name: 'डॉ. बाबासाहेब आंबेडकर' },
  ]

  return (
    <>
      {/* Unified Navbar - Single Section */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'shadow-2xl' : 'shadow-lg'} bg-white w-full`}>
        {/* Top Section - Contact Info & Historical Figures */}
        <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-green-600 py-2 md:py-4">
          <div className="container mx-auto px-2 md:px-4">
            <div className="flex items-center justify-between gap-2 md:gap-4">
              {/* Left: Contact Info - Compact on Mobile */}
              <div className="flex flex-col gap-1 md:gap-2 text-white flex-shrink-0">
                <a href="mailto:gpshedgewadi@gmail.com" className="flex items-center hover:scale-105 transition-transform">
                  <span className="mr-1 md:mr-2 text-base md:text-xl">✉️</span>
                  <span className="font-bold text-xs md:text-base lg:text-lg">gpshedgewadi@gmail.com</span>
                </a>
                <a href="tel:+917620650052" className="flex items-center hover:scale-105 transition-transform">
                  <span className="mr-1 md:mr-2 text-base md:text-xl">📞</span>
                  <span className="font-bold text-xs md:text-base lg:text-lg">+91 7620650052</span>
                </a>
              </div>

              {/* Center: Historical Figures - Perfect Squares */}
              <div className="flex items-center gap-1 sm:gap-2 md:gap-3 lg:gap-4 overflow-x-auto flex-shrink">
                {historicalFigures.map((figure, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="group relative flex-shrink-0"
                  >
                    <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-md overflow-hidden border-2 md:border-3 lg:border-4 border-white shadow-lg md:shadow-xl">
                      <motion.img
                        src={figure.src}
                        alt={figure.name}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                    {/* Name on hover */}
                    <div className="hidden md:block absolute -bottom-10 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white text-orange-600 px-3 py-1.5 rounded-lg text-sm font-bold whitespace-nowrap z-20 font-marathi shadow-xl">
                      {figure.name}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Right: Location - Hidden on mobile */}
              <div className="hidden lg:flex items-center gap-3 text-white flex-shrink-0">
                <a href="https://maps.app.goo.gl/NBA3txotAFzutXxm7" target="_blank" rel="noopener noreferrer" className="flex items-center hover:scale-105 transition-transform">
                  <span className="mr-2 text-xl md:text-2xl">📍</span>
                  <span className="font-bold text-sm md:text-base lg:text-lg font-marathi">{t('navbar.location')}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Main Navigation Section */}
        <div className="bg-white py-4 md:py-5 shadow-sm border-b border-gray-200">
          <div className="container mx-auto px-4">
            <div className="flex flex-row items-center justify-between lg:justify-center gap-4 lg:gap-8">
              {/* Left Navigation Items - Desktop */}
              <div className="hidden lg:flex items-center gap-1">
                {navItems.slice(0, 3).map((item, index) => (
                  <div key={item.name} className="flex items-center">
                    {item.isRoute ? (
                      <Link to={item.href}>
                        <motion.div
                          whileHover={{ scale: 1.03 }}
                          className={`
                            font-bold text-2xl transition-colors duration-300 font-marathi
                            ${
                              location.pathname === item.href
                                ? 'text-orange-600 border-b-4 border-orange-600 pb-1'
                                : 'text-gray-900 hover:text-orange-500'
                            }
                          `}
                        >
                          {item.name}
                        </motion.div>
                      </Link>
                    ) : (
                      <motion.a
                        href={item.href}
                        whileHover={{ scale: 1.03 }}
                        className="font-bold text-2xl transition-colors duration-300 font-marathi text-gray-900 hover:text-orange-500"
                      >
                        {item.name}
                      </motion.a>
                    )}
                    <span className="text-gray-400 mx-2 lg:mx-3 font-normal text-2xl">|</span>
                  </div>
                ))}
              </div>

              {/* Center Logo & Text */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col lg:flex-row items-center gap-2 lg:gap-3"
              >
                {/* Logo Circle */}
                <div className="w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-full bg-white border-3 border-orange-500 shadow-lg flex items-center justify-center">
                  <img 
                    src="/imges/भाटशिरगांव.png" 
                    alt="Logo" 
                    className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 object-contain"
                  />
                </div>
                
                {/* Text beside logo - Always visible on desktop */}
                <div className="text-center lg:text-left hidden lg:block">
                  <p className="text-xl lg:text-2xl xl:text-3xl font-bold text-gray-900 leading-tight font-marathi">
                    {t('navbar.logoTitle')}
                  </p>
                  <p className="text-base lg:text-lg xl:text-xl text-gray-700 font-medium font-marathi">
                    {t('navbar.logoSubtitle')}
                  </p>
                </div>
              </motion.div>

              {/* Right Navigation Items - Desktop */}
              <div className="hidden lg:flex items-center gap-1">
                {navItems.slice(3).map((item, index) => (
                  <div key={item.name} className="flex items-center">
                    {index === 0 && <span className="text-gray-400 mx-2 lg:mx-3 font-normal text-2xl">|</span>}
                    {item.isRoute ? (
                      <Link to={item.href}>
                        <motion.div
                          whileHover={{ scale: 1.03 }}
                          className={`
                            font-bold text-2xl transition-colors duration-300 font-marathi
                            ${
                              location.pathname === item.href
                                ? 'text-orange-600 border-b-4 border-orange-600 pb-1'
                                : 'text-gray-900 hover:text-orange-500'
                            }
                          `}
                        >
                          {item.name}
                        </motion.div>
                      </Link>
                    ) : (
                      <motion.a
                        href={item.href}
                        whileHover={{ scale: 1.03 }}
                        className="font-bold text-2xl transition-colors duration-300 font-marathi text-gray-900 hover:text-orange-500"
                      >
                        {item.name}
                      </motion.a>
                    )}
                    {index < navItems.slice(3).length - 1 && (
                      <span className="text-gray-400 mx-2 lg:mx-3 font-normal text-2xl">|</span>
                    )}
                  </div>
                ))}
                
                {/* Language Toggle Button */}
                <span className="text-gray-400 mx-2 lg:mx-3 font-normal text-2xl">|</span>
                <motion.div 
                  className="flex items-center bg-gray-100 rounded-full p-1 shadow-md"
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.button
                    onClick={() => setLanguage('mr')}
                    className={`px-3 py-1.5 rounded-full font-bold text-sm transition-all duration-300 ${
                      language === 'mr'
                        ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                    whileTap={{ scale: 0.95 }}
                  >
                    मराठी
                  </motion.button>
                  <motion.button
                    onClick={() => setLanguage('en')}
                    className={`px-3 py-1.5 rounded-full font-bold text-sm transition-all duration-300 ${
                      language === 'en'
                        ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                    whileTap={{ scale: 0.95 }}
                  >
                    ENG
                  </motion.button>
                </motion.div>
              </div>

              {/* Language Toggle Button - Mobile */}
              <motion.div 
                className="lg:hidden flex items-center bg-gray-100 rounded-full p-1 shadow-md ml-auto mr-2"
                whileHover={{ scale: 1.05 }}
              >
                <motion.button
                  onClick={() => setLanguage('mr')}
                  className={`px-2 py-1 rounded-full font-bold text-xs transition-all duration-300 ${
                    language === 'mr'
                      ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg'
                      : 'text-gray-600'
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  मराठी
                </motion.button>
                <motion.button
                  onClick={() => setLanguage('en')}
                  className={`px-2 py-1 rounded-full font-bold text-xs transition-all duration-300 ${
                    language === 'en'
                      ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg'
                      : 'text-gray-600'
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  ENG
                </motion.button>
              </motion.div>

              {/* Mobile Menu Button - Accessible - Positioned on Right */}
              <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="lg:hidden text-white bg-orange-500 hover:bg-orange-600 p-3 rounded-lg shadow-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
                aria-label="Toggle menu"
                aria-expanded={isOpen}
              >
                {isOpen ? <FaTimes size={24} className="text-white" /> : <FaBars size={24} className="text-white" />}
              </motion.button>

            </div>
          </div>
        </div>

        {/* Mobile Menu - Enhanced with Active States */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t-2 border-orange-500 w-full overflow-hidden shadow-lg"
            >
              <div className="w-full px-4 py-4 space-y-2 max-h-[70vh] overflow-y-auto">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    {item.isRoute ? (
                      <Link to={item.href} onClick={() => setIsOpen(false)}>
                        <div
                          className={`
                            block px-5 py-4 text-xl transition-all duration-300 font-bold font-marathi rounded-lg
                            ${
                              location.pathname === item.href
                                ? 'text-white bg-gradient-to-r from-orange-500 to-orange-600 shadow-md'
                                : 'text-gray-800 hover:text-orange-600 hover:bg-orange-50'
                            }
                          `}
                        >
                          {item.name}
                        </div>
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="block px-5 py-4 text-xl transition-all duration-300 font-bold font-marathi text-gray-800 hover:text-orange-600 hover:bg-orange-50 rounded-lg"
                      >
                        {item.name}
                      </a>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  )
}

export default NavbarCompact
