import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaTimes, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'

const NavbarNew = () => {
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
    { name: 'योजना', href: '#schemes' },
    { name: 'छायाचित्रे', href: '#gallery' },
    { name: 'संपर्क', href: '#contact' },
  ]

  return (
    <>
      {/* Top Contact Bar */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-r from-orange-600 via-orange-500 to-green-600 text-white py-2 md:py-3 hidden md:block"
      >
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-xs md:text-sm">
            <div className="flex items-center space-x-4 md:space-x-6">
              <motion.a 
                href="mailto:gpshedgewadi@gmail.com" 
                className="flex items-center hover:text-yellow-200 transition-all duration-300"
                whileHover={{ scale: 1.05, x: 3 }}
              >
                <FaEnvelope className="mr-2" />
                gpshedgewadi@gmail.com
              </motion.a>
              <motion.a 
                href="tel:+917620650052" 
                className="flex items-center hover:text-yellow-200 transition-all duration-300"
                whileHover={{ scale: 1.05, x: 3 }}
              >
                <FaPhone className="mr-2" />
                +91 7620650052
              </motion.a>
            </div>
            <motion.div 
              className="flex items-center"
              whileHover={{ scale: 1.02 }}
            >
              <FaMapMarkerAlt className="mr-2" />
              शेडगेवाडी पो. नाठवडे तालुका शिराळा जिल्हा सांगली
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Main Navbar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, type: "spring" }}
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-white shadow-2xl' 
            : 'bg-white shadow-lg'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-3 md:py-4">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center space-x-3"
            >
              <motion.img 
                src="/imges/भाटशिरगांव.png" 
                alt="ग्रामपंचायत शेडगेवाडी लोगो" 
                className="w-12 h-12 md:w-16 md:h-16 object-contain"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.8 }}
              />
              <div>
                <motion.h1 
                  className="text-lg md:text-2xl font-bold bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent"
                  whileHover={{ scale: 1.05 }}
                >
                  ग्रामपंचायत शेडगेवाडी
                </motion.h1>
                <p className="text-xs md:text-sm text-gray-600 font-semibold">
                  एकत्र येऊ, शेडगेवाडीला उज्ज्वल बनवू
                </p>
              </div>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, type: "spring" }}
                  whileHover={{ scale: 1.08, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative px-4 py-2 text-gray-700 font-bold text-sm md:text-base rounded-lg overflow-hidden group"
                  onClick={() => setIsOpen(false)}
                >
                  {/* Hover Background */}
                  <span className="absolute inset-0 bg-gradient-to-r from-orange-500 to-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                  
                  {/* Text */}
                  <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                    {item.name}
                  </span>
                  
                  {/* Bottom Border Animation */}
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-orange-500 to-green-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </motion.a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="lg:hidden text-white bg-gradient-to-r from-orange-500 to-green-500 p-3 rounded-lg shadow-lg"
            >
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
              </motion.div>
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-gradient-to-b from-orange-50 to-green-50 border-t-2 border-orange-200"
            >
              <div className="container mx-auto px-4 py-4 space-y-2">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    className="block px-6 py-3 rounded-lg text-gray-800 hover:text-white bg-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-green-500 transition-all duration-300 font-bold shadow-md"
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

export default NavbarNew
