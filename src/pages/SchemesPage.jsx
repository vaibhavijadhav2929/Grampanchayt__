import { motion } from 'framer-motion'
import { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'

const SchemesPage = () => {
  const { t } = useLanguage()
  const [selectedScheme, setSelectedScheme] = useState(null)

  const schemes = [
    {
      id: 1,
      title: t('schemesPage.schemesList.scheme1.title'),
      shortDesc: t('schemesPage.schemesList.scheme1.shortDesc'),
      description: t('schemesPage.schemesList.scheme1.description'),
      image: '/imges/Pradhanavas4-1.webp',
      bgColor: 'from-orange-500 to-red-600',
      icon: '🏘️',
      category: t('schemesPage.schemesList.scheme1.category'),
      link: 'https://rdd.maharashtra.gov.in/event/%E0%A4%AE%E0%A5%81%E0%A4%96%E0%A5%8D%E0%A4%AF%E0%A4%AE%E0%A4%82%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A5%80-%E0%A4%B8%E0%A4%AE%E0%A5%83%E0%A4%A7%E0%A5%8D%E0%A4%A6-%E0%A4%AA%E0%A4%82%E0%A4%9A%E0%A4%BE%E0%A4%AF/'
    },
    {
      id: 2,
      title: t('schemesPage.schemesList.scheme2.title'),
      shortDesc: t('schemesPage.schemesList.scheme2.shortDesc'),
      description: t('schemesPage.schemesList.scheme2.description'),
      image: '/imges/nregatwo.webp',
      bgColor: 'from-blue-500 to-cyan-600',
      icon: '⚒️',
      category: t('schemesPage.schemesList.scheme2.category'),
      link: 'https://nrega.dord.gov.in/MGNREGA_new/Nrega_home.aspx'
    },
    {
      id: 3,
      title: t('schemesPage.schemesList.scheme3.title'),
      shortDesc: t('schemesPage.schemesList.scheme3.shortDesc'),
      description: t('schemesPage.schemesList.scheme3.description'),
      image: '/imges/swchha.png',
      bgColor: 'from-green-500 to-emerald-600',
      icon: '🏠',
      category: t('schemesPage.schemesList.scheme3.category'),
      link: 'https://swadeshlive.com/viklang-awas-yojana-2025/'
    },
    {
      id: 4,
      title: t('schemesPage.schemesList.scheme4.title'),
      shortDesc: t('schemesPage.schemesList.scheme4.shortDesc'),
      description: t('schemesPage.schemesList.scheme4.description'),
      image: '/imges/mid-day-mill_1650433853-1.webp',
      bgColor: 'from-yellow-500 to-orange-600',
      icon: '📋',
      category: t('schemesPage.schemesList.scheme4.category'),
      link: 'https://plan.maharashtra.gov.in/%E0%A4%9C%E0%A4%BF%E0%A4%B2%E0%A5%8D%E0%A4%B9%E0%A4%BE-%E0%A4%B5%E0%A4%BE%E0%A4%B0%E0%A5%8D%E0%A4%B7%E0%A4%BF%E0%A4%95-%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A5%87-%E0%A4%B8%E0%A4%82%E0%A4%A7/'
    },
    {
      id: 5,
      title: t('schemesPage.schemesList.scheme5.title'),
      shortDesc: t('schemesPage.schemesList.scheme5.shortDesc'),
      description: t('schemesPage.schemesList.scheme5.description'),
      image: '/imges/Pradhanavas4-1.webp',
      bgColor: 'from-purple-500 to-pink-600',
      icon: '💰',
      category: t('schemesPage.schemesList.scheme5.category'),
      link: 'https://fincomindia.nic.in/commission-reports-fifteenth'
    },
    {
      id: 6,
      title: t('schemesPage.schemesList.scheme6.title'),
      shortDesc: t('schemesPage.schemesList.scheme6.shortDesc'),
      description: t('schemesPage.schemesList.scheme6.description'),
      image: '/imges/nregatwo.webp',
      bgColor: 'from-indigo-500 to-blue-600',
      icon: '🏆',
      category: t('schemesPage.schemesList.scheme6.category'),
      link: 'https://www.abhijeetbharat.com/Encyc/2024/2/6/distribution-of-sant-gadge-baba-gram-swachhta-abhiyan-award.html#/google_vignette'
    },
    {
      id: 7,
      title: t('schemesPage.schemesList.scheme7.title'),
      shortDesc: t('schemesPage.schemesList.scheme7.shortDesc'),
      description: t('schemesPage.schemesList.scheme7.description'),
      image: '/imges/swchha.png',
      bgColor: 'from-teal-500 to-green-600',
      icon: '💧',
      category: t('schemesPage.schemesList.scheme7.category'),
      link: 'https://jaljeevanmission.gov.in/'
    },
    {
      id: 8,
      title: t('schemesPage.schemesList.scheme8.title'),
      shortDesc: t('schemesPage.schemesList.scheme8.shortDesc'),
      description: t('schemesPage.schemesList.scheme8.description'),
      image: '/imges/mid-day-mill_1650433853-1.webp',
      bgColor: 'from-green-600 to-emerald-700',
      icon: '🌳',
      category: t('schemesPage.schemesList.scheme8.category'),
      link: 'https://majhivasundhara.in/mar/majhi-vasundhara-abhiyan'
    },
    {
      id: 9,
      title: t('schemesPage.schemesList.scheme9.title'),
      shortDesc: t('schemesPage.schemesList.scheme9.shortDesc'),
      description: t('schemesPage.schemesList.scheme9.description'),
      image: '/imges/Pradhanavas4-1.webp',
      bgColor: 'from-rose-500 to-red-600',
      icon: '🤝',
      category: t('schemesPage.schemesList.scheme9.category'),
      link: 'https://sjsa.maharashtra.gov.in/scheme/%E0%A4%85%E0%A4%A8%E0%A5%81%E0%A4%B8%E0%A5%82%E0%A4%9A%E0%A4%BF%E0%A4%A4-%E0%A4%9C%E0%A4%BE%E0%A4%A4%E0%A5%80-%E0%A4%B5-%E0%A4%A8%E0%A4%B5%E0%A4%AC%E0%A5%8C%E0%A4%A7%E0%A5%8D%E0%A4%A7-%E0%A4%98-2/'
    },
    {
      id: 10,
      title: t('schemesPage.schemesList.scheme10.title'),
      shortDesc: t('schemesPage.schemesList.scheme10.shortDesc'),
      description: t('schemesPage.schemesList.scheme10.description'),
      image: '/imges/nregatwo.webp',
      bgColor: 'from-lime-500 to-green-600',
      icon: '🌱',
      category: t('schemesPage.schemesList.scheme10.category'),
      link: 'https://www.xn--i1bj3fqcyde.xn--11b7cb3a6a.xn--h2brj9c/spotlight/%E0%A4%B8%E0%A5%8D%E0%A4%B5%E0%A4%9A%E0%A5%8D%E0%A4%9B-%E0%A4%AD%E0%A4%BE%E0%A4%B0%E0%A4%A4-%E0%A4%85%E0%A4%AD%E0%A4%BF%E0%A4%AF%E0%A4%BE%E0%A4%A8-%E0%A4%8F%E0%A4%95-%E0%A4%95%E0%A4%A6%E0%A4%AE-%E0%A4%B8%E0%A5%8D%E0%A4%B5%E0%A4%9A%E0%A5%8D%E0%A4%9B%E0%A4%A4%E0%A4%BE-%E0%A4%95%E0%A5%80-%E0%A4%93%E0%A4%B0'
    },
  ]



  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-green-50">
      {/* Hero Section with Animated Box Title */}
      <motion.section 
        className="relative py-16 md:py-20 overflow-visible bg-gradient-to-b from-orange-50 to-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex justify-center items-center">
            {/* Animated Title Box */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: -50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.8,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 25px 50px -12px rgba(249, 115, 22, 0.4)"
              }}
              className="relative max-w-5xl"
            >
              {/* Main Box with Border */}
              <div className="relative bg-white rounded-2xl shadow-2xl border-4 border-orange-500 px-8 py-6 md:px-12 md:py-8 overflow-hidden">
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
                    backgroundImage: 'radial-gradient(circle, rgba(249, 115, 22, 0.5) 2px, transparent 2px)',
                    backgroundSize: '30px 30px',
                  }}
                />

                {/* Corner Decorations */}
                <motion.div
                  className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-orange-400 rounded-tl-2xl"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.div
                  className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-orange-400 rounded-br-2xl"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                />

                {/* Title Text */}
                <motion.h1 
                  className="relative text-2xl md:text-3xl lg:text-4xl font-bold font-marathi text-gray-900 text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                >
                  {t('schemesPage.pageTitle')}
                </motion.h1>

                {/* Animated Underline */}
                <motion.div 
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="w-48 h-1.5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 mx-auto rounded-full mt-4"
                />

                {/* Subtitle */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  className="relative text-base md:text-lg text-gray-700 text-center font-marathi mt-4"
                >
                  {t('schemesPage.pageSubtitle')}
                </motion.p>

                {/* Floating Particles */}
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-orange-400 rounded-full"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      y: [0, -20, 0],
                      opacity: [0.3, 0.8, 0.3],
                      scale: [1, 1.5, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: i * 0.5,
                    }}
                  />
                ))}
              </div>

              {/* Outer Glow Effect */}
              <motion.div
                className="absolute -inset-2 bg-gradient-to-r from-orange-500 via-red-500 to-orange-500 rounded-2xl opacity-0 blur-xl"
                animate={{ 
                  opacity: [0, 0.3, 0],
                  scale: [0.95, 1.05, 0.95]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Schemes Info Section with yogna_1.webp */}
      <section className="py-16 bg-gradient-to-b from-white to-orange-50/30 relative overflow-hidden">
        {/* Animated Background Elements */}
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-orange-200 rounded-full opacity-10 blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-72 h-72 bg-yellow-200 rounded-full opacity-10 blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />

        {/* Floating Particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 bg-orange-400 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 15, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            
            {/* Image Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateY: -15, x: -100 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0, x: 0 }}
              transition={{ 
                duration: 1.2, 
                type: "spring",
                stiffness: 80,
                damping: 15
              }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
                rotateX: 2,
                boxShadow: "0 30px 60px -15px rgba(249, 115, 22, 0.4)"
              }}
              className="relative group"
              style={{ perspective: "1000px" }}
            >
              {/* Main Image Container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <motion.img 
                  src="/imges/yogna_1.webp" 
                  alt={t('schemesPage.implementedSchemesLabel')}
                  className="w-full h-[500px] object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-orange-900/60 via-transparent to-transparent group-hover:from-orange-600/40 transition-all duration-500"></div>
                
                {/* Decorative Corners */}
                <motion.div
                  className="absolute top-4 right-4 w-16 h-16 border-t-4 border-r-4 border-white rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                  animate={{
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
                <motion.div
                  className="absolute bottom-4 left-4 w-16 h-16 border-b-4 border-l-4 border-white rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                  animate={{
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: 1
                  }}
                />

                {/* Image Label */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  viewport={{ once: true }}
                  className="absolute bottom-0 left-0 right-0 p-6 text-white"
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="inline-block"
                  >
                    <h3 className="text-2xl font-bold font-marathi mb-2 drop-shadow-lg">{t('schemesPage.implementedSchemesLabel')}</h3>
                    <p className="text-sm font-marathi drop-shadow-md">{t('schemesPage.implementedSchemesSubLabel')}</p>
                  </motion.div>
                </motion.div>
              </div>

              {/* Floating Glow Effect */}
              <motion.div
                className="absolute -inset-3 bg-gradient-to-r from-orange-500 via-red-500 to-orange-500 rounded-3xl opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, 0]
                }}
                transition={{ repeat: Infinity, duration: 4 }}
              />
            </motion.div>

            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {/* Heading */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 font-marathi mb-4">
                  {t('schemesPage.implementedSchemes')}
                </h2>
                <motion.div 
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  className="w-32 h-1.5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-full"
                  animate={{
                    width: ['128px', '160px', '128px'],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                />
              </motion.div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                viewport={{ once: true }}
                className="text-xl md:text-2xl text-gray-700 leading-relaxed font-marathi"
              >
                {t('schemesPage.implementedSchemesDesc')}
              </motion.p>

              {/* Highlight Box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="relative bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-50 p-8 rounded-3xl border-2 border-orange-300 shadow-xl overflow-hidden group"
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
                    backgroundImage: 'radial-gradient(circle, rgba(249, 115, 22, 0.5) 2px, transparent 2px)',
                    backgroundSize: '30px 30px',
                  }}
                />
                
                {/* Decorative Corner */}
                <motion.div
                  className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-orange-400 to-yellow-400 opacity-20 rounded-bl-full"
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                />

                <div className="relative flex items-start space-x-4">
                  <motion.div
                    animate={{
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                    }}
                    className="flex-shrink-0"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-2xl flex items-center justify-center shadow-lg">
                      <span className="text-3xl">🎯</span>
                    </div>
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="text-xl font-extrabold text-orange-700 font-marathi mb-2">{t('schemesPage.ourGoal')}</h3>
                    <p className="text-lg font-semibold text-gray-800 font-marathi leading-relaxed">
                      {t('schemesPage.ourGoalText')}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Feature List */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                {[
                  { icon: '🏘️', text: t('schemesPage.features.ruralDev') },
                  { icon: '⚒️', text: t('schemesPage.features.employment') },
                  { icon: '🎓', text: t('schemesPage.features.education') },
                  { icon: '🏥', text: t('schemesPage.features.health') },
                  { icon: '🌳', text: t('schemesPage.features.environment') }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.9 + index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ x: 10, scale: 1.02 }}
                    className="flex items-center space-x-3 text-gray-800 font-marathi text-lg bg-white/50 backdrop-blur-sm p-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <span className="text-3xl">{item.icon}</span>
                    <span className="font-semibold">{item.text}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Schemes Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {schemes.map((scheme, index) => (
            <motion.div
              key={scheme.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group cursor-pointer"
              onClick={() => setSelectedScheme(scheme)}
            >
              {/* Card */}
              <div className="relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden h-full">
                {/* Image Section */}
                <div className="relative h-56 overflow-hidden">
                  <motion.img
                    src={scheme.image}
                    alt={scheme.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  />
                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t ${scheme.bgColor} opacity-60`} />
                  
                  {/* Icon Badge */}
                  <motion.div
                    className="absolute top-4 right-4 w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg"
                    animate={{
                      rotate: [0, 10, -10, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <span className="text-4xl">{scheme.icon}</span>
                  </motion.div>

                  {/* Category Badge */}
                  <div className={`absolute bottom-4 left-4 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full`}>
                    <span className="text-sm font-bold text-gray-800 font-marathi">{scheme.category}</span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6">
                  <h3 className="text-2xl font-extrabold text-gray-900 mb-3 font-marathi leading-tight">
                    {scheme.title}
                  </h3>
                  <p className="text-gray-600 font-marathi text-base leading-relaxed mb-4">
                    {scheme.shortDesc}
                  </p>
                  
                  {/* Read More Button */}
                  <motion.a
                    href={scheme.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`block w-full py-3 bg-gradient-to-r ${scheme.bgColor} text-white font-bold rounded-xl font-marathi text-lg shadow-md hover:shadow-lg transition-all duration-300 text-center`}
                  >
                    {t('schemesPage.moreInfo')}
                  </motion.a>
                </div>

                {/* Decorative Corner */}
                <div className="absolute top-0 left-0 w-20 h-20 overflow-hidden">
                  <motion.div
                    className={`absolute -top-10 -left-10 w-20 h-20 bg-gradient-to-br ${scheme.bgColor} opacity-20 rounded-full`}
                    animate={{
                      scale: [1, 1.5, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal for Scheme Details */}
      {selectedScheme && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedScheme(null)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header with Image */}
            <div className="relative h-80 overflow-hidden rounded-t-3xl">
              <img
                src={selectedScheme.image}
                alt={selectedScheme.title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${selectedScheme.bgColor} opacity-70`} />
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedScheme(null)}
                className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors"
              >
                <span className="text-2xl">✕</span>
              </button>

              {/* Icon */}
              <div className="absolute bottom-6 left-6">
                <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-xl">
                  <span className="text-5xl">{selectedScheme.icon}</span>
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-8">
              <div className={`inline-block px-4 py-2 bg-gradient-to-r ${selectedScheme.bgColor} text-white rounded-full mb-4`}>
                <span className="font-bold font-marathi">{selectedScheme.category}</span>
              </div>
              
              <h2 className="text-4xl font-extrabold text-gray-900 mb-6 font-marathi leading-tight">
                {selectedScheme.title}
              </h2>
              
              <p className="text-gray-700 font-marathi text-xl leading-relaxed mb-8">
                {selectedScheme.description}
              </p>

              {/* Action Button */}
              <motion.a
                href={selectedScheme.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`block w-full py-4 bg-gradient-to-r ${selectedScheme.bgColor} text-white font-bold rounded-xl font-marathi text-xl shadow-lg hover:shadow-xl transition-all duration-300 text-center`}
              >
                {t('schemesPage.moreInfoBtn')}
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}

export default SchemesPage
