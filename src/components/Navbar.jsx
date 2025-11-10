import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaTimes, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'मुख्यपृष्ठ', href: '#home' },
    { name: 'माहिती', href: '#about' },
    { name: 'सेवा', href: '#services' },
    { name: 'पदाधिकारी', href: '#team' },
    { name: 'योजना व अभियाने', href: '#schemes' },
    { name: 'छायाचित्रे', href: '#gallery' },
    { name: 'संपर्क', href: '#contact' },
  ]

  // Historical figures images for scrolling
  const leftImages = [
    { src: '/imges/जिजाऊ.png', name: 'जिजाऊ' },
    { src: '/imges/छत्रपती-संभाजी-महाराज.png', name: 'छ. संभाजी महाराज' },
    { src: '/imges/तुकाराम-महाराज.png', name: 'तुकाराम महाराज' },
    { src: '/imges/शहाजीराजे-भोसले.png', name: 'शहाजीराजे भोसले' },
  ]

  const rightImages = [
    { src: '/imges/shahu-maharj.png', name: 'शाहू महाराज' },
    { src: '/imges/maharj.png', name: 'शिवाजी महाराज' },
    { src: '/imges/gandiji.png', name: 'महात्मा गांधी' },
    { src: '/imges/ambedkar.png', name: 'डॉ. बाबासाहेब आंबेडकर' },
  ]

  return (
    <>
      {/* Top Info Bar */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-2 hidden md:block">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-6">
              <a href="mailto:gpshedgewadi@gmail.com" className="flex items-center hover:text-primary-100 transition">
                <FaEnvelope className="mr-2" />
                gpshedgewadi@gmail.com
              </a>
              <a href="tel:+917620650052" className="flex items-center hover:text-primary-100 transition">
                <FaPhone className="mr-2" />
                +91 7620650052
              </a>
            </div>
            <div className="flex items-center">
              <FaMapMarkerAlt className="mr-2" />
              शेडगेवाडी पो. नाठवडे तालुका शिराळा जिल्हा सांगली ४१५४०५
            </div>
          </div>
        </div>
      </div>

      {/* Historical Figures Section - Visible on all devices */}
      <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-green-600 py-3 md:py-4 overflow-hidden shadow-md border-y-2 border-orange-700">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between gap-2 md:gap-4">
            {/* Left Scrolling Images */}
            <motion.div 
              className="flex items-center overflow-hidden flex-1"
              initial={{ x: -100 }}
              animate={{ x: 0 }}
              transition={{ duration: 1 }}
            >
              <div className="flex space-x-3 md:space-x-5 animate-scroll">
                {leftImages.map((img, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    className="flex-shrink-0 group relative"
                  >
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full blur-sm opacity-60 group-hover:opacity-100 transition-opacity"></div>
                      <img
                        src={img.src}
                        alt={img.name}
                        className="relative w-14 h-14 md:w-24 md:h-24 rounded-full object-cover border-3 md:border-4 border-white shadow-2xl transition-all duration-300 ring-2 ring-orange-300"
                      />
                      <div className="hidden md:block absolute -bottom-10 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-r from-orange-600 to-orange-500 text-white px-3 py-1 rounded-full shadow-lg text-xs font-semibold whitespace-nowrap z-10">
                        {img.name}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Center Text with Flag */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex items-center space-x-2 md:space-x-4 px-3 md:px-8 bg-white/95 backdrop-blur-sm rounded-full shadow-xl py-2 md:py-3"
            >
              <img src="/imges/FLAG.png" alt="Flag" className="w-8 h-8 md:w-12 md:h-12 animate-wave drop-shadow-lg" />
              <div className="text-center">
                <p className="bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent font-bold text-sm md:text-2xl">
                  मुलख्यांत | माहिती |
                </p>
                <p className="text-orange-700 font-semibold text-xs md:text-base hidden md:block">
                  आयाच्याचेयात पदाधिकारी
                </p>
              </div>
              <img src="/imges/FLAG.png" alt="Flag" className="w-8 h-8 md:w-12 md:h-12 animate-wave-reverse drop-shadow-lg" />
            </motion.div>

            {/* Right Scrolling Images */}
            <motion.div 
              className="flex items-center overflow-hidden flex-1"
              initial={{ x: 100 }}
              animate={{ x: 0 }}
              transition={{ duration: 1 }}
            >
              <div className="flex space-x-3 md:space-x-5 animate-scroll-reverse justify-end">
                {rightImages.map((img, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.15, rotate: -5 }}
                    className="flex-shrink-0 group relative"
                  >
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-green-300 to-green-500 rounded-full blur-sm opacity-60 group-hover:opacity-100 transition-opacity"></div>
                      <img
                        src={img.src}
                        alt={img.name}
                        className="relative w-14 h-14 md:w-24 md:h-24 rounded-full object-cover border-3 md:border-4 border-white shadow-2xl transition-all duration-300 ring-2 ring-green-300"
                      />
                      <div className="hidden md:block absolute -bottom-10 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-r from-green-600 to-green-500 text-white px-3 py-1 rounded-full shadow-lg text-xs font-semibold whitespace-nowrap z-10">
                        {img.name}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-3"
            >
              <img 
                src="/imges/भाटशिरगांव.png" 
                alt="ग्रामपंचायत शेडगेवाडी लोगो" 
                className="w-14 h-14 md:w-20 md:h-20 object-contain drop-shadow-lg"
              />
              <div className={`${scrolled ? '' : 'bg-white/80 backdrop-blur-sm px-4 py-2 rounded-lg shadow-md'}`}>
                <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                  ग्रामपंचायत शेडगेवाडी
                </h1>
                <p className="text-xs md:text-sm text-gray-700 font-semibold">एकत्र येऊ, शेडगेवाडीला उज्ज्वल बनवू</p>
              </div>
            </motion.div>

            {/* Desktop Menu */}
            <div className={`hidden lg:flex items-center space-x-1 ${scrolled ? '' : 'bg-white/80 backdrop-blur-sm px-4 py-2 rounded-lg shadow-md'}`}>
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="px-4 py-2 rounded-lg text-gray-700 hover:text-white hover:bg-gradient-to-r hover:from-primary-500 hover:to-secondary-500 transition-all duration-300 font-semibold"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </motion.a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`lg:hidden text-gray-700 hover:text-primary-600 transition p-2 rounded-lg hover:bg-primary-50 ${scrolled ? '' : 'bg-white/80 backdrop-blur-sm shadow-md'}`}
            >
              {isOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-gradient-to-b from-white to-gray-50 border-t-2 border-primary-500"
            >
              <div className="container mx-auto px-4 py-4 space-y-2">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="block px-6 py-4 rounded-xl text-gray-700 hover:text-white hover:bg-gradient-to-r hover:from-primary-500 hover:to-secondary-500 transition-all duration-300 font-semibold shadow-sm hover:shadow-md"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  )
}

export default Navbar
