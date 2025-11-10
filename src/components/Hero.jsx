import { motion, AnimatePresence } from 'framer-motion'
import { FaArrowDown } from 'react-icons/fa'
import { useState, useEffect } from 'react'

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  const backgroundImages = [
    '/imges/amazing-forest-sunset-scaled.jpg',
    '/imges/cane-field-4362528_1920-scaled.jpg',
    '/imges/rice-field-scaled.jpg',
  ]

  const rotatingWords = ['शेडगेवाडी', 'आपले गाव', 'आमचे गाव..!']

  // Auto-slide background images
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % backgroundImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  // Auto-typing animation
  useEffect(() => {
    const currentWord = rotatingWords[currentWordIndex]
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentWord.length) {
          setDisplayText(currentWord.slice(0, displayText.length + 1))
        } else {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(currentWord.slice(0, displayText.length - 1))
        } else {
          setIsDeleting(false)
          setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length)
        }
      }
    }, isDeleting ? 100 : 150)

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, currentWordIndex])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image Slider */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          {backgroundImages.map((image, index) => (
            index === currentSlide && (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 1.5 }}
                className="absolute inset-0"
              >
                <img
                  src={image}
                  alt={`शेडगेवाडी ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/60"></div>
              </motion.div>
            )
          ))}
        </AnimatePresence>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20 bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full">
        {backgroundImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 rounded-full border-2 ${
              index === currentSlide 
                ? 'bg-primary-500 border-primary-500 w-8 h-3' 
                : 'bg-white/70 border-white w-3 h-3 hover:bg-white'
            }`}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Heading with Auto-Typing */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.9), -1px -1px 2px rgba(0,0,0,0.5)' }}>
                ग्रामपंचायत
              </span>
              <br />
              <span className="text-primary-400 drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] inline-flex items-center justify-center" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.9), -1px -1px 2px rgba(0,0,0,0.5)' }}>
                {displayText}
                <span className="animate-pulse ml-1 text-white">|</span>
              </span>
            </h1>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-3xl text-white mb-8 font-bold"
            style={{ textShadow: '2px 2px 6px rgba(0,0,0,0.9), -1px -1px 3px rgba(0,0,0,0.7)' }}
          >
            एकत्र येऊ, शेडगेवाडीला उज्ज्वल बनवू..!
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-white mb-12 max-w-2xl mx-auto leading-relaxed font-medium bg-black/20 backdrop-blur-sm px-6 py-4 rounded-xl"
            style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.8)' }}
          >
            शेडगेवाडी ग्रामपंचायत गावच्या नागरिकांसाठी विविध सेवा व विकासाच्या योजना प्रदान करते.
            आमच्यासोबत गावाच्या विकासात सहभागी व्हा.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a
              href="#services"
              className="px-10 py-5 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-full font-bold text-lg hover:from-primary-600 hover:to-primary-700 transition-all duration-300 shadow-2xl hover:shadow-primary-500/50 transform hover:-translate-y-1 hover:scale-105"
            >
              आमच्या सेवा पहा
            </a>
            <a
              href="#contact"
              className="px-10 py-5 bg-white/95 backdrop-blur-sm text-primary-600 border-2 border-white rounded-full font-bold text-lg hover:bg-white transition-all duration-300 shadow-2xl hover:shadow-white/50 transform hover:-translate-y-1 hover:scale-105"
            >
              संपर्क साधा
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-16 md:mt-20"
          >
            {[
              { number: '1000+', label: 'नागरिक', gradient: 'from-orange-500 to-orange-600' },
              { number: '200+', label: 'कुटुंबे', gradient: 'from-green-500 to-green-600' },
              { number: '15+', label: 'सेवा', gradient: 'from-blue-500 to-blue-600' },
              { number: '24/7', label: 'सहाय्य', gradient: 'from-purple-500 to-purple-600' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative group"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity`}></div>
                <div className="relative bg-white/95 backdrop-blur-md rounded-2xl p-5 md:p-6 shadow-2xl border-2 border-white/50 group-hover:border-white transition-all duration-300">
                  <h3 className={`text-3xl md:text-5xl font-extrabold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2`}>
                    {stat.number}
                  </h3>
                  <p className="text-gray-800 font-bold text-sm md:text-base">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-20 md:bottom-24 right-8 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="bg-primary-500 text-white p-4 rounded-full shadow-2xl hover:bg-primary-600 transition-colors border-2 border-white"
        >
          <FaArrowDown size={24} />
        </motion.div>
      </motion.a>
    </section>
  )
}

export default Hero
