import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useLanguage } from '../contexts/LanguageContext'
import { 
  FaUsers, FaSchool, FaBuilding, FaHome, FaStore, FaUniversity, 
  FaHospital, FaChartLine, FaMale, FaFemale, FaChild, FaMapMarkerAlt,
  FaLightbulb, FaHandHoldingHeart
} from 'react-icons/fa'

const AboutNew = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })
  
  const { t } = useLanguage()

  // Village Statistics with icons - All boxes
  const statistics = [
    { icon: <FaUsers className="text-2xl" />, labelKey: 'about.establishment', value: '1989', subtext: '(Link :- 12/06/1989 Natwade)', color: 'from-orange-400 to-red-500' },
    { icon: <FaUsers className="text-2xl" />, labelKey: 'about.population', value: '2001', subtext: '(Census - 2011)', color: 'from-pink-400 to-rose-500' },
    { icon: <FaMale className="text-2xl" />, labelKey: 'about.male', value: '512', subtext: '', color: 'from-blue-400 to-indigo-500' },
    { icon: <FaChild className="text-2xl" />, labelKey: 'about.female', value: '518', subtext: '', color: 'from-orange-400 to-amber-500' },
    { icon: <FaHome className="text-2xl" />, labelKey: 'about.families', value: '239', subtext: '', color: 'from-red-400 to-pink-500' },
    { icon: <FaUsers className="text-2xl" />, labelKey: 'about.voters', value: '689', subtext: '', color: 'from-purple-400 to-indigo-500' },
    { icon: <FaSchool className="text-2xl" />, labelKey: 'about.area', value: '3km/sq', subtext: '', color: 'from-green-400 to-teal-500' },
    { icon: <FaMapMarkerAlt className="text-2xl" />, labelKey: 'about.tvLicense', value: '67', subtext: '', color: 'from-yellow-400 to-orange-500' },
    { icon: <FaBuilding className="text-2xl" />, labelKey: 'about.anganwadi', value: '2', subtext: '', color: 'from-cyan-400 to-blue-500' },
    { icon: <FaStore className="text-2xl" />, labelKey: 'about.shilpaParishad', value: '1', subtext: '(Lakudi)', color: 'from-orange-400 to-red-500' },
    { icon: <FaHospital className="text-2xl" />, labelKey: 'about.postOffice', value: '1', subtext: '(Lakudi)', color: 'from-red-400 to-pink-500' },
    { icon: <FaUniversity className="text-2xl" />, labelKey: 'about.talathiOffice', value: '1', subtext: '(Lakudi)', color: 'from-indigo-400 to-purple-500' },
    { icon: <FaHospital className="text-2xl" />, labelKey: 'about.healthCenter', value: '1', subtext: '(Lakudi)', color: 'from-green-400 to-emerald-500' },
    { icon: <FaStore className="text-2xl" />, labelKey: 'about.grinding', value: '278', subtext: '', color: 'from-amber-400 to-orange-500' },
    { icon: <FaBuilding className="text-2xl" />, labelKey: 'about.publicToilet', value: '1', subtext: '', color: 'from-teal-400 to-cyan-500' },
  ]

  return (
    <section id="about" className="py-16 md:py-20 bg-gradient-to-b from-orange-50 via-yellow-50 to-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-marathi text-gray-900">
            {t('about.title')}
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* Statistics Grid - Enhanced Design */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-20 relative"
        >
          {/* Background Decorative Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              className="absolute top-10 left-10 w-40 h-40 bg-orange-300 rounded-full opacity-10 blur-3xl"
              animate={{
                x: [0, 50, 0],
                y: [0, 30, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="absolute bottom-10 right-10 w-40 h-40 bg-pink-300 rounded-full opacity-10 blur-3xl"
              animate={{
                x: [0, -50, 0],
                y: [0, -30, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 md:gap-7 relative">
            {statistics.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8, y: 30, rotateY: -20 }}
                animate={inView ? { opacity: 1, scale: 1, y: 0, rotateY: 0 } : {}}
                transition={{ 
                  duration: 0.7, 
                  delay: 0.3 + index * 0.06,
                  type: "spring",
                  stiffness: 120,
                  damping: 12
                }}
                whileHover={{ 
                  scale: 1.1, 
                  y: -12,
                  rotateY: 5,
                  rotateX: 5,
                  transition: { 
                    duration: 0.4,
                    type: "spring",
                    stiffness: 300
                  }
                }}
                className="group relative"
                style={{ perspective: "1000px" }}
              >
                {/* Enhanced Glow Effect */}
                <motion.div
                  className={`absolute -inset-2 bg-gradient-to-br ${stat.color} rounded-3xl opacity-0 group-hover:opacity-50 blur-2xl transition-opacity duration-500`}
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                {/* Main Card with 3D Effect */}
                <div 
                  className={`relative bg-gradient-to-br ${stat.color} overflow-hidden transition-all duration-500 shadow-xl group-hover:shadow-2xl rounded-3xl border-2 border-white/20`}
                  style={{
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* Animated Background Pattern */}
                  <motion.div
                    className="absolute inset-0 opacity-10"
                    animate={{
                      backgroundPosition: ['0% 0%', '100% 100%'],
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      repeatType: 'reverse',
                    }}
                    style={{
                      backgroundImage: 'radial-gradient(circle, white 2px, transparent 2px)',
                      backgroundSize: '20px 20px',
                    }}
                  />

                  {/* Shine Effect on Hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30"
                    animate={{
                      x: ['-100%', '200%'],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      repeatDelay: 2,
                    }}
                  />

                  {/* Corner Decorations */}
                  <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-white/30 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-white/30 rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Content */}
                  <div className="relative p-5 md:p-7 flex flex-col items-center justify-center text-center">
                    {/* Icon with enhanced styling */}
                    <motion.div 
                      className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-white rounded-full shadow-2xl mb-4 md:mb-5 text-gray-700 border-4 border-white/50"
                      animate={{
                        rotate: [0, 8, -8, 0],
                        scale: [1, 1.08, 1],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      whileHover={{
                        rotate: 360,
                        scale: 1.15,
                        transition: { duration: 0.6 }
                      }}
                    >
                      <span className="text-2xl md:text-3xl">{stat.icon}</span>
                    </motion.div>
                    
                    {/* Label with better typography */}
                    <h5 className="text-white font-extrabold text-base md:text-lg mb-3 md:mb-4 font-marathi leading-tight px-2 drop-shadow-lg">
                      {t(stat.labelKey)}
                    </h5>
                    
                    {/* Value with animation */}
                    <motion.p 
                      className="text-white font-black text-3xl md:text-4xl mb-2 md:mb-3 drop-shadow-xl"
                      whileHover={{
                        scale: 1.15,
                        textShadow: "0 0 20px rgba(255,255,255,0.8)",
                      }}
                    >
                      {stat.value}
                    </motion.p>
                    
                    {/* Subtext */}
                    {stat.subtext && (
                      <p className="text-white text-xs md:text-sm font-marathi opacity-95 leading-tight drop-shadow">{stat.subtext}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Text Content + Vision & Mission */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
            {/* Section Title for Text Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h3 className="text-4xl md:text-5xl font-bold font-marathi text-gray-900 mb-4">
                {t('about.villageInfo')}
              </h3>
              <div className="w-32 h-1.5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 mx-auto rounded-full"></div>
            </motion.div>

            {/* Text Content with Enhanced Animations and Modern Cards */}
            <div className="space-y-8 text-gray-700 leading-relaxed font-marathi mb-16">
              <motion.div
                initial={{ opacity: 0, x: -50, rotateY: -10 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                whileHover={{ 
                  scale: 1.03,
                  x: 15,
                  transition: { duration: 0.3 }
                }}
                className="relative group"
                style={{ perspective: "1000px" }}
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-red-400 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>
                <div className="relative bg-white p-6 md:p-8 rounded-2xl border-l-8 border-orange-500 shadow-lg hover:shadow-2xl transition-all duration-500">
                  <div className="flex items-start gap-4">
                    <motion.div 
                      className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl flex items-center justify-center shadow-lg"
                      animate={{
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                      }}
                    >
                      <span className="text-3xl">🏘️</span>
                    </motion.div>
                    <motion.p
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.2, duration: 0.5 }}
                      className="flex-1 text-lg md:text-xl text-gray-800 leading-relaxed"
                    >
                      {t('about.para1')}
                    </motion.p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -50, rotateY: -10 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                whileHover={{ 
                  scale: 1.03,
                  x: 15,
                  transition: { duration: 0.3 }
                }}
                className="relative group"
                style={{ perspective: "1000px" }}
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>
                <div className="relative bg-white p-6 md:p-8 rounded-2xl border-l-8 border-blue-500 shadow-lg hover:shadow-2xl transition-all duration-500">
                  <div className="flex items-start gap-4">
                    <motion.div 
                      className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg"
                      animate={{
                        rotate: [0, -5, 5, 0],
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: 0.5
                      }}
                    >
                      <span className="text-3xl">🤝</span>
                    </motion.div>
                    <motion.p
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.3, duration: 0.5 }}
                      className="flex-1 text-lg md:text-xl text-gray-800 leading-relaxed"
                    >
                      {t('about.para2')}
                    </motion.p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -50, rotateY: -10 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                whileHover={{ 
                  scale: 1.03,
                  x: 15,
                  transition: { duration: 0.3 }
                }}
                className="relative group"
                style={{ perspective: "1000px" }}
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-green-400 to-emerald-400 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>
                <div className="relative bg-white p-6 md:p-8 rounded-2xl border-l-8 border-green-500 shadow-lg hover:shadow-2xl transition-all duration-500">
                  <div className="flex items-start gap-4">
                    <motion.div 
                      className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg"
                      animate={{
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: 1
                      }}
                    >
                      <span className="text-3xl">🎓</span>
                    </motion.div>
                    <motion.p
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.4, duration: 0.5 }}
                      className="flex-1 text-lg md:text-xl text-gray-800 leading-relaxed"
                    >
                      {t('about.para3')}
                    </motion.p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -50, rotateY: -10 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                whileHover={{ 
                  scale: 1.03,
                  x: 15,
                  transition: { duration: 0.3 }
                }}
                className="relative group"
                style={{ perspective: "1000px" }}
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 to-indigo-400 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>
                <div className="relative bg-white p-6 md:p-8 rounded-2xl border-l-8 border-purple-500 shadow-lg hover:shadow-2xl transition-all duration-500">
                  <div className="flex items-start gap-4">
                    <motion.div 
                      className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg"
                      animate={{
                        rotate: [0, -5, 5, 0],
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: 1.5
                      }}
                    >
                      <span className="text-3xl">📍</span>
                    </motion.div>
                    <motion.p
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.5, duration: 0.5 }}
                      className="flex-1 text-lg md:text-xl text-gray-800 leading-relaxed"
                    >
                      {t('about.para4')}
                    </motion.p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -50, rotateY: -10 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                whileHover={{ 
                  scale: 1.03,
                  x: 15,
                  transition: { duration: 0.3 }
                }}
                className="relative group"
                style={{ perspective: "1000px" }}
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-pink-400 to-rose-400 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>
                <div className="relative bg-white p-6 md:p-8 rounded-2xl border-l-8 border-pink-500 shadow-lg hover:shadow-2xl transition-all duration-500">
                  <div className="flex items-start gap-4">
                    <motion.div 
                      className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-pink-400 to-rose-500 rounded-2xl flex items-center justify-center shadow-lg"
                      animate={{
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: 2
                      }}
                    >
                      <span className="text-3xl">❤️</span>
                    </motion.div>
                    <motion.p
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.6, duration: 0.5 }}
                      className="flex-1 text-lg md:text-xl text-gray-800 leading-relaxed"
                    >
                      {t('about.para5')}
                    </motion.p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Vision & Mission - Modern Banner Style */}
            <div className="space-y-6">
              {/* Vision Banner */}
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.8 }}
                whileHover={{ 
                  scale: 1.02,
                  x: 10,
                  transition: { duration: 0.3 }
                }}
                className="group relative"
              >
                {/* Shadow Layer */}
                <div className="absolute inset-0 transform translate-y-3 translate-x-2">
                  <div className="w-full h-full bg-gradient-to-r from-orange-400 to-yellow-500 opacity-30 blur-lg" style={{ clipPath: 'polygon(0 0, 95% 0, 100% 50%, 95% 100%, 0 100%)' }}></div>
                </div>
                
                {/* Main Banner */}
                <div className="relative bg-gradient-to-r from-orange-500 via-orange-400 to-yellow-400 shadow-xl overflow-hidden" style={{ clipPath: 'polygon(0 0, 95% 0, 100% 50%, 95% 100%, 0 100%)' }}>
                  {/* Decorative Pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute right-20 top-0 bottom-0 w-32 bg-white transform skew-x-12"></div>
                    <div className="absolute right-32 top-0 bottom-0 w-8 bg-white transform skew-x-12"></div>
                    <div className="absolute right-40 top-0 bottom-0 w-4 bg-white transform skew-x-12"></div>
                  </div>
                  
                  <div className="relative flex items-center p-6 md:p-8">
                    {/* Icon Circle - Larger and Animated */}
                    <motion.div 
                      className="flex-shrink-0 w-24 h-24 md:w-32 md:h-32 bg-white rounded-full flex items-center justify-center shadow-2xl mr-6"
                      animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      whileHover={{ 
                        scale: 1.2,
                        rotate: 360,
                        transition: { duration: 0.6 }
                      }}
                    >
                      <span className="text-5xl md:text-6xl">🎯</span>
                    </motion.div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-3xl md:text-4xl font-bold font-marathi mb-3 text-white drop-shadow-lg">
                        {t('vision.title')}
                      </h3>
                      <p className="text-white text-lg md:text-xl leading-relaxed font-marathi drop-shadow font-semibold">
                        {t('vision.description')}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Mission Banner */}
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 1 }}
                whileHover={{ 
                  scale: 1.02,
                  x: 10,
                  transition: { duration: 0.3 }
                }}
                className="group relative"
              >
                {/* Shadow Layer */}
                <div className="absolute inset-0 transform translate-y-3 translate-x-2">
                  <div className="w-full h-full bg-gradient-to-r from-blue-400 to-cyan-500 opacity-30 blur-lg" style={{ clipPath: 'polygon(0 0, 95% 0, 100% 50%, 95% 100%, 0 100%)' }}></div>
                </div>
                
                {/* Main Banner */}
                <div className="relative bg-gradient-to-r from-blue-500 via-blue-400 to-cyan-400 shadow-xl overflow-hidden" style={{ clipPath: 'polygon(0 0, 95% 0, 100% 50%, 95% 100%, 0 100%)' }}>
                  {/* Decorative Pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute right-20 top-0 bottom-0 w-32 bg-white transform skew-x-12"></div>
                    <div className="absolute right-32 top-0 bottom-0 w-8 bg-white transform skew-x-12"></div>
                    <div className="absolute right-40 top-0 bottom-0 w-4 bg-white transform skew-x-12"></div>
                  </div>
                  
                  <div className="relative flex items-center p-6 md:p-8">
                    {/* Icon Circle - Larger and Animated */}
                    <motion.div 
                      className="flex-shrink-0 w-24 h-24 md:w-32 md:h-32 bg-white rounded-full flex items-center justify-center shadow-2xl mr-6"
                      animate={{
                        scale: [1, 1.1, 1],
                        y: [0, -10, 0],
                      }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      whileHover={{ 
                        scale: 1.2,
                        rotate: [0, -10, 10, -10, 0],
                        transition: { duration: 0.5 }
                      }}
                    >
                      <span className="text-5xl md:text-6xl">🚀</span>
                    </motion.div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-3xl md:text-4xl font-bold font-marathi mb-3 text-white drop-shadow-lg">
                        {t('mission.title')}
                      </h3>
                      <p className="text-white text-lg md:text-xl leading-relaxed font-marathi drop-shadow font-semibold">
                        {t('mission.description')}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

      </div>
    </section>
  )
}

export default AboutNew
