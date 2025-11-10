import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useLanguage } from '../contexts/LanguageContext'
import { FaHome, FaBook, FaLeaf, FaAward } from 'react-icons/fa'

const Schemes = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })
  
  const { t } = useLanguage()

  const schemes = [
    {
      titleKey: 'schemes.scheme1.title',
      descriptionKey: 'schemes.scheme1.description',
      image: '/imges/Pradhanavas4-1.webp',
      bgColor: 'from-red-400 to-orange-500',
      icon: '🏠',
      step: '01'
    },
    {
      titleKey: 'schemes.scheme2.title',
      descriptionKey: 'schemes.scheme2.description',
      image: '/imges/nregatwo.webp',
      bgColor: 'from-cyan-400 to-blue-500',
      icon: '⚒️',
      step: '02'
    },
    {
      titleKey: 'schemes.scheme3.title',
      descriptionKey: 'schemes.scheme3.description',
      image: '/imges/swchha.png',
      bgColor: 'from-yellow-400 to-amber-500',
      icon: '🧹',
      step: '03'
    },
    {
      titleKey: 'schemes.scheme4.title',
      descriptionKey: 'schemes.scheme4.description',
      image: '/imges/mid-day-mill_1650433853-1.webp',
      bgColor: 'from-green-400 to-emerald-500',
      icon: '🍽️',
      step: '04'
    },
  ]

  return (
    <section id="schemes" className="relative py-20 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(251, 146, 60, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(245, 158, 11, 0.3) 0%, transparent 50%)',
            backgroundSize: '100% 100%',
          }}
        />
      </div>
      
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 font-marathi">
            {t('schemes.title')}
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* 4 Enhanced Creative Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto px-4">
          {schemes.map((scheme, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60, scale: 0.9, rotateY: -15 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1, rotateY: 0 } : {}}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: -15,
                scale: 1.03,
                rotateY: 3,
                transition: { duration: 0.4, type: "spring", stiffness: 300 }
              }}
              className="relative group cursor-pointer"
              style={{ perspective: "1000px" }}
            >
              {/* Outer Glow Effect */}
              <motion.div
                className={`absolute -inset-3 bg-gradient-to-br ${scheme.bgColor} rounded-3xl opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500`}
                animate={{
                  scale: [1, 1.05, 1],
                  rotate: [0, 2, -2, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Main Card with Enhanced Styling */}
              <div 
                className="relative bg-gradient-to-br from-white via-white to-gray-50 rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 p-8 md:p-10 border-2 border-white overflow-hidden"
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Animated Background Pattern */}
                <motion.div
                  className="absolute inset-0 opacity-5"
                  animate={{
                    backgroundPosition: ['0% 0%', '100% 100%'],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    repeatType: 'reverse',
                  }}
                  style={{
                    backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.3) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                />

                {/* Top Decorative Bar */}
                <motion.div 
                  className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${scheme.bgColor}`}
                  initial={{ scaleX: 0 }}
                  animate={inView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
                />
                
                {/* Enhanced Number Badge - Top Left with Pulse */}
                <motion.div 
                  className={`absolute -top-5 -left-5 w-20 h-20 bg-gradient-to-br ${scheme.bgColor} rounded-2xl flex items-center justify-center shadow-2xl z-10 border-4 border-white`}
                  animate={{
                    scale: [1, 1.15, 1],
                    rotate: [0, 5, -5, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  whileHover={{
                    scale: 1.25,
                    rotate: 360,
                    transition: { duration: 0.6 }
                  }}
                >
                  <span className="text-white font-black text-3xl drop-shadow-lg">{scheme.step}</span>
                </motion.div>

                {/* Enhanced Dotted Line Decoration - Top Right */}
                <div className="absolute top-10 right-8 flex items-center gap-1.5">
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      className={`w-2 h-2 rounded-full bg-gradient-to-r ${scheme.bgColor} shadow-md`}
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.4, 1, 0.4],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.15,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                </div>

                {/* Content with Better Spacing */}
                <div className="pt-8 relative z-10">
                  {/* Title with Enhanced Icon */}
                  <div className="flex items-start gap-5 mb-6">
                    <motion.div 
                      className={`flex-shrink-0 w-20 h-20 bg-gradient-to-br ${scheme.bgColor} rounded-2xl flex items-center justify-center shadow-xl`}
                      animate={{
                        rotate: [0, 8, -8, 0],
                        scale: [1, 1.08, 1],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      whileHover={{
                        rotate: 360,
                        scale: 1.15,
                        transition: { duration: 0.6 }
                      }}
                    >
                      <span className="text-5xl drop-shadow-lg">{scheme.icon}</span>
                    </motion.div>
                    <h3 className="text-2xl md:text-3xl font-black text-gray-900 font-marathi leading-tight flex-1 pt-2">
                      {t(scheme.titleKey)}
                    </h3>
                  </div>

                  {/* Enhanced Description with Better Typography */}
                  <motion.p 
                    className="text-gray-700 font-marathi text-lg md:text-xl leading-relaxed font-medium pl-1"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: index * 0.2 + 0.5 }}
                  >
                    {t(scheme.descriptionKey)}
                  </motion.p>
                </div>

                {/* Enhanced Decorative Corner - Bottom Right */}
                <div className="absolute bottom-0 right-0 w-32 h-32 overflow-hidden rounded-br-3xl pointer-events-none">
                  <motion.div
                    className={`absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl ${scheme.bgColor} opacity-15 rounded-full`}
                    animate={{
                      scale: [1, 1.3, 1],
                      rotate: [0, 90, 0],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  <motion.div
                    className={`absolute bottom-4 right-4 w-20 h-20 bg-gradient-to-tl ${scheme.bgColor} opacity-20 rounded-full`}
                    animate={{
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 1
                    }}
                  />
                </div>

                {/* Corner Accent Lines */}
                <div className="absolute top-3 right-3 w-12 h-12 border-t-4 border-r-4 border-gray-200 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-3 left-3 w-12 h-12 border-b-4 border-l-4 border-gray-200 rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Enhanced Shine Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 pointer-events-none rounded-3xl"
                  animate={{
                    x: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatDelay: 3,
                  }}
                />

                {/* Floating Particles on Hover */}
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className={`absolute w-2 h-2 bg-gradient-to-r ${scheme.bgColor} rounded-full opacity-0 group-hover:opacity-60`}
                    style={{
                      top: `${20 + i * 25}%`,
                      right: `${10 + i * 15}%`,
                    }}
                    animate={{
                      y: [0, -20, 0],
                      opacity: [0, 0.6, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.3,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Schemes
