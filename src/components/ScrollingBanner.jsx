import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const ScrollingBanner = () => {
  const [isPaused, setIsPaused] = useState(false)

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

  // Duplicate images for seamless infinite scroll
  const allLeftImages = [...leftImages, ...leftImages, ...leftImages]
  const allRightImages = [...rightImages, ...rightImages, ...rightImages]

  return (
    <div className="relative bg-gradient-to-r from-orange-600 via-orange-500 to-green-600 py-3 md:py-4 overflow-hidden shadow-lg border-y-2 border-orange-700">
      {/* Decorative Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
          backgroundSize: '20px 20px'
        }}></div>
      </div>

      <div className="container mx-auto px-2 md:px-4 relative z-10">
        <div className="flex items-center justify-between gap-2 md:gap-4">
          {/* Left Scrolling Images - Auto Scroll */}
          <div className="flex-1 overflow-hidden relative">
            <motion.div 
              className="flex space-x-3 md:space-x-5"
              animate={{
                x: isPaused ? 0 : [0, -400]
              }}
              transition={{
                x: {
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                  repeatType: "loop"
                }
              }}
              onHoverStart={() => setIsPaused(true)}
              onHoverEnd={() => setIsPaused(false)}
            >
              {allLeftImages.map((img, index) => (
                <motion.div
                  key={`left-${index}`}
                  whileHover={{ scale: 1.15, rotate: 5, zIndex: 50 }}
                  className="flex-shrink-0 group relative cursor-pointer"
                >
                  <div className="relative">
                    {/* Glow Effect */}
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full blur-md opacity-60 group-hover:opacity-100 transition-opacity"
                      animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.6, 0.8, 0.6]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    <img
                      src={img.src}
                      alt={img.name}
                      className="relative w-16 h-16 md:w-24 md:h-24 rounded-full object-cover border-3 md:border-4 border-white shadow-2xl transition-all duration-300 ring-2 ring-orange-300 group-hover:ring-4 group-hover:ring-yellow-400"
                    />
                    {/* Name Tooltip */}
                    <div className="absolute -bottom-8 md:-bottom-12 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-r from-orange-600 to-orange-500 text-white px-4 py-2 rounded-full shadow-xl text-xs md:text-sm font-semibold whitespace-nowrap z-50 pointer-events-none">
                      {img.name}
                      <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-orange-600 rotate-45"></div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Center Text with Flag - Enhanced */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2 md:space-x-4 px-4 md:px-8 bg-white/95 backdrop-blur-sm rounded-full shadow-2xl py-2 md:py-4 border-2 border-white relative overflow-hidden"
          >
            {/* Animated Background */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-orange-200/30 via-transparent to-green-200/30"
              animate={{
                x: [-200, 200]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            
            <motion.img 
              src="/imges/FLAG.png" 
              alt="Flag" 
              className="w-10 h-10 md:w-14 md:h-14 relative z-10 drop-shadow-lg"
              animate={{
                rotate: [-5, 5, -5]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <div className="text-center relative z-10">
              <motion.p 
                className="bg-gradient-to-r from-orange-600 via-orange-500 to-green-600 bg-clip-text text-transparent font-bold text-base md:text-3xl"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                मुख्यांत | माहिती |
              </motion.p>
              <p className="text-orange-700 font-semibold text-xs md:text-lg hidden md:block">
                आयाच्याचेयात पदाधिकारी
              </p>
            </div>
            <motion.img 
              src="/imges/FLAG.png" 
              alt="Flag" 
              className="w-10 h-10 md:w-14 md:h-14 relative z-10 drop-shadow-lg"
              animate={{
                rotate: [5, -5, 5]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>

          {/* Right Scrolling Images - Auto Scroll (Reverse) */}
          <div className="flex-1 overflow-hidden relative">
            <motion.div 
              className="flex space-x-3 md:space-x-5 justify-end"
              animate={{
                x: isPaused ? 0 : [0, 400]
              }}
              transition={{
                x: {
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                  repeatType: "loop"
                }
              }}
              onHoverStart={() => setIsPaused(true)}
              onHoverEnd={() => setIsPaused(false)}
            >
              {allRightImages.map((img, index) => (
                <motion.div
                  key={`right-${index}`}
                  whileHover={{ scale: 1.15, rotate: -5, zIndex: 50 }}
                  className="flex-shrink-0 group relative cursor-pointer"
                >
                  <div className="relative">
                    {/* Glow Effect */}
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-br from-green-300 to-green-500 rounded-full blur-md opacity-60 group-hover:opacity-100 transition-opacity"
                      animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.6, 0.8, 0.6]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.5
                      }}
                    />
                    <img
                      src={img.src}
                      alt={img.name}
                      className="relative w-16 h-16 md:w-24 md:h-24 rounded-full object-cover border-3 md:border-4 border-white shadow-2xl transition-all duration-300 ring-2 ring-green-300 group-hover:ring-4 group-hover:ring-green-400"
                    />
                    {/* Name Tooltip */}
                    <div className="absolute -bottom-8 md:-bottom-12 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-r from-green-600 to-green-500 text-white px-4 py-2 rounded-full shadow-xl text-xs md:text-sm font-semibold whitespace-nowrap z-50 pointer-events-none">
                      {img.name}
                      <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-green-600 rotate-45"></div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Decorative Line */}
      <motion.div 
        className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-700 via-yellow-500 to-green-700"
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear"
        }}
      />
    </div>
  )
}

export default ScrollingBanner
