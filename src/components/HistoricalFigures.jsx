import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'

const HistoricalFigures = () => {
  const scrollRef = useRef(null)

  // All historical figures combined
  const allFigures = [
    { src: '/imges/जिजाऊ.png', name: 'जिजाऊ' },
    { src: '/imges/छत्रपती-संभाजी-महाराज.png', name: 'छ. संभाजी महाराज' },
    { src: '/imges/तुकाराम-महाराज.png', name: 'तुकाराम महाराज' },
    { src: '/imges/शहाजीराजे-भोसले.png', name: 'शहाजीराजे भोसले' },
    { src: '/imges/maharj.png', name: 'शिवाजी महाराज' },
    { src: '/imges/shahu-maharj.png', name: 'शाहू महाराज' },
    { src: '/imges/gandiji.png', name: 'महात्मा गांधी' },
    { src: '/imges/ambedkar.png', name: 'डॉ. बाबासाहेब आंबेडकर' },
  ]

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    // Only enable auto-scroll on desktop (screens wider than 768px)
    const isDesktop = window.innerWidth >= 768
    if (!isDesktop) return

    let scrollAmount = 0
    const scrollSpeed = 0.8 // Adjust speed here
    let interval

    const autoScroll = () => {
      scrollAmount += scrollSpeed
      
      // Reset scroll when reaching the end of first set
      if (scrollAmount >= scrollContainer.scrollWidth / 2) {
        scrollAmount = 0
      }
      
      scrollContainer.scrollLeft = scrollAmount
    }

    interval = setInterval(autoScroll, 20)

    // Pause on hover
    const handleMouseEnter = () => {
      if (interval) clearInterval(interval)
    }
    
    const handleMouseLeave = () => {
      if (interval) clearInterval(interval)
      interval = setInterval(autoScroll, 20)
    }

    scrollContainer.addEventListener('mouseenter', handleMouseEnter)
    scrollContainer.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      if (interval) clearInterval(interval)
      scrollContainer.removeEventListener('mouseenter', handleMouseEnter)
      scrollContainer.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <div className="bg-gradient-to-r from-orange-50 via-white to-orange-50 py-6 border-y-2 border-orange-200 shadow-sm overflow-hidden">
      <div
        ref={scrollRef}
        className="flex items-center gap-6 md:gap-8 px-4 overflow-x-auto md:overflow-x-hidden scroll-smooth"
        style={{ 
          scrollbarWidth: 'thin', 
          WebkitOverflowScrolling: 'touch',
          scrollbarColor: '#fb923c #fed7aa'
        }}
      >
        {/* Show single array on mobile, duplicate on desktop for seamless loop */}
        {(window.innerWidth >= 768 ? [...allFigures, ...allFigures] : allFigures).map((figure, index) => (
          <motion.div
            key={`figure-${index}`}
            whileHover={{ scale: 1.08 }}
            className="group relative cursor-pointer flex-shrink-0"
          >
            <div className="flex flex-col items-center">
              <img
                src={figure.src}
                alt={figure.name}
                loading="eager"
                className="w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-full object-cover border-3 border-orange-400 shadow-xl transition-all duration-300 group-hover:border-orange-600 group-hover:shadow-2xl"
                style={{ imageRendering: 'crisp-edges' }}
              />
              <p className="mt-2 text-xs md:text-sm lg:text-base font-bold text-gray-900 text-center font-marathi whitespace-nowrap">
                {figure.name}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default HistoricalFigures
