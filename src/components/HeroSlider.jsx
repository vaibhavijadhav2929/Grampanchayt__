import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const { t } = useLanguage()

  const slides = [
    {
      image: '/imges/amazing-forest-sunset-scaled.jpg',
      title: t('hero.title1'),
      subtitle: t('hero.subtitle1'),
      description: t('hero.description1')
    },
    {
      image: '/imges/cane-field-4362528_1920-scaled.jpg',
      title: t('hero.title2'),
      subtitle: t('hero.subtitle2'),
      description: t('hero.description2')
    },
    {
      image: '/imges/rice-field-scaled.jpg',
      title: t('hero.title3'),
      subtitle: t('hero.subtitle3'),
      description: t('hero.description3')
    }
  ]

  // Auto-slide with faster transition (3 seconds instead of 5)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <section className="relative w-full h-[70vh] md:h-[75vh] overflow-hidden bg-black">
      {/* Background Slides */}
      <AnimatePresence initial={false}>
        {slides.map((slide, index) => (
          index === currentSlide && (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              {/* Background Image - Positioned to cover from bottom */}
              <div 
                className="absolute inset-0 bg-cover bg-bottom bg-no-repeat"
                style={{ backgroundImage: `url(${slide.image})` }}
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />
              
              {/* Content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="container mx-auto px-4 text-center">
                  {/* Falling Text Animation for Title */}
                  <h1 className="text-4xl md:text-7xl font-bold text-white mb-4 md:mb-6 overflow-visible pt-20" style={{ textShadow: '3px 3px 6px rgba(0,0,0,0.8)' }}>
                    {slide.title.split(' ').map((word, wordIndex) => (
                      <motion.span
                        key={wordIndex}
                        initial={{ y: -100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                          duration: 0.6,
                          delay: 0.3 + wordIndex * 0.15,
                          type: "spring",
                          stiffness: 100
                        }}
                        className="inline-block mr-3"
                      >
                        {word}
                      </motion.span>
                    ))}
                  </h1>
                  
                  {/* Falling Text Animation for Subtitle */}
                  <p className="text-xl md:text-4xl text-orange-400 font-bold mb-4 md:mb-6 overflow-visible" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
                    {slide.subtitle.split(' ').map((word, wordIndex) => (
                      <motion.span
                        key={wordIndex}
                        initial={{ y: -100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                          duration: 0.6,
                          delay: 0.8 + wordIndex * 0.15,
                          type: "spring",
                          stiffness: 100
                        }}
                        className="inline-block mr-3"
                      >
                        {word}
                      </motion.span>
                    ))}
                  </p>
                  
                  <motion.p
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.8 }}
                    className="text-base md:text-2xl text-white mb-8 md:mb-12 max-w-3xl mx-auto"
                    style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}
                  >
                    {slide.description}
                  </motion.p>
                  
                  <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.9, duration: 0.8 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                  >
                    <Link to="/mahiti">
                      <motion.button
                        whileHover={{ scale: 1.05, y: -3 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full font-bold text-lg shadow-2xl hover:shadow-orange-500/50 transition-all duration-300"
                      >
                        {t('hero.moreInfo')}
                      </motion.button>
                    </Link>
                    <Link to="/contact">
                      <motion.button
                        whileHover={{ scale: 1.05, y: -3 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 bg-white/90 backdrop-blur-sm text-orange-600 border-2 border-white rounded-full font-bold text-lg shadow-2xl hover:bg-white transition-all duration-300"
                      >
                        {t('hero.contactUs')}
                      </motion.button>
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )
        ))}
      </AnimatePresence>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 md:bottom-12 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {slides.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => setCurrentSlide(index)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide 
                ? 'bg-orange-500 w-12 h-3' 
                : 'bg-white/70 w-3 h-3 hover:bg-white'
            }`}
          />
        ))}
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 right-8 z-20 hidden md:block"
      >
        <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full border-2 border-white/50">
          <svg 
            className="w-6 h-6 text-white" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M19 14l-7 7m0 0l-7-7m7 7V3" 
            />
          </svg>
        </div>
      </motion.div>
    </section>
  )
}

export default HeroSlider
