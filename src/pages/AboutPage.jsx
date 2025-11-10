import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaMapMarkerAlt, FaBus, FaTrain, FaUsers, FaMale, FaFemale, FaHome, FaGraduationCap, FaLandmark, FaHistory } from 'react-icons/fa'
import { useLanguage } from '../contexts/LanguageContext'

const AboutPage = () => {
  const { t } = useLanguage()
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const statistics = [
    { icon: <FaUsers />, label: t('aboutPage.totalPopulation'), value: '1030', subtext: t('aboutPage.census2011') },
    { icon: <FaMale />, label: t('aboutPage.male'), value: '512', subtext: '' },
    { icon: <FaFemale />, label: t('aboutPage.female'), value: '518', subtext: '' },
    { icon: <FaHome />, label: t('aboutPage.families'), value: '239', subtext: '' },
    { icon: <FaGraduationCap />, label: t('aboutPage.literacyRate'), value: '79.4%', subtext: '' },
    { icon: <FaMale />, label: t('aboutPage.maleLiteracy'), value: '81%', subtext: '' },
    { icon: <FaFemale />, label: t('aboutPage.femaleLiteracy'), value: '78%', subtext: '' },
  ]

  const nearbyVillages = [
    t('villages.charan'),
    t('villages.khirvade'),
    t('villages.yelapur'),
    t('villages.shirala'),
    t('villages.khujgaon'),
    t('villages.hategaon')
  ]

  const faqs = [
    {
      question: t('aboutPage.faq1.question'),
      answer: t('aboutPage.faq1.answer')
    },
    {
      question: t('aboutPage.faq2.question'),
      answer: t('aboutPage.faq2.answer')
    },
    {
      question: t('aboutPage.faq3.question'),
      answer: t('aboutPage.faq3.answer')
    },
    {
      question: t('aboutPage.faq4.question'),
      answer: t('aboutPage.faq4.answer')
    },
    {
      question: t('aboutPage.faq5.question'),
      answer: t('aboutPage.faq5.answer')
    },
    {
      question: t('aboutPage.faq6.question'),
      answer: t('aboutPage.faq6.answer')
    }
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
                  {t('aboutPage.pageTitle')}
                </motion.h1>

                {/* Animated Underline */}
                <motion.div 
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="w-48 h-1.5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 mx-auto rounded-full mt-4"
                />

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

      {/* About Village Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-marathi text-gray-900">
              {t('aboutPage.aboutTitle')}
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Mahiti Image 1 - More Animated */}
            <motion.div
              initial={{ opacity: 0, x: -50, rotateY: -15 }}
              animate={inView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
              transition={{ duration: 1, delay: 0.2, type: "spring" }}
              whileHover={{ scale: 1.05, rotateY: 5, z: 50 }}
              className="relative"
              style={{ perspective: "1000px" }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                <motion.img 
                  src="/imges/Mahiti_1.webp" 
                  alt="शेडगेवाडी गाव" 
                  className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-110"
                  whileHover={{ scale: 1.1 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:from-orange-600/40 transition-all duration-500"></div>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="absolute bottom-0 left-0 right-0 p-6 text-white"
                >
                  <h3 className="text-2xl font-bold font-marathi mb-2">{t('aboutPage.villageImage')}</h3>
                  <p className="text-sm font-marathi">{t('aboutPage.ourBeautifulVillage')}</p>
                </motion.div>
              </div>
              {/* Floating Border Effect */}
              <motion.div
                className="absolute -inset-2 bg-gradient-to-r from-orange-500 to-green-500 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 3 }}
              />
            </motion.div>

            {/* Village Description */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-6"
            >
              <p className="text-2xl text-gray-700 leading-relaxed font-marathi">
                {t('aboutPage.villageDescription1')}
              </p>
              <p className="text-2xl text-gray-700 leading-relaxed font-marathi">
                {t('aboutPage.villageDescription2')}
              </p>
              <div className="bg-gradient-to-r from-orange-100 to-green-100 p-6 rounded-xl border-l-4 border-orange-500">
                <p className="text-xl font-bold text-gray-900 font-marathi">
                  {t('aboutPage.ourMission')}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Statistics Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6"
          >
            {statistics.map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-xl shadow-lg p-6 text-center border-t-4 border-orange-500"
              >
                <div className="text-4xl text-orange-600 mb-3 flex justify-center">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-black text-gray-900 mb-2">{stat.value}</h3>
                <p className="text-sm font-bold text-gray-700 font-marathi">{stat.label}</p>
                {stat.subtext && <p className="text-xs text-gray-500 mt-1 font-marathi">{stat.subtext}</p>}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Transportation Section with Mahiti Image 2 */}
      <section className="py-20 bg-gradient-to-b from-orange-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-marathi text-gray-900">
              {t('aboutPage.transportTitle')}
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 mx-auto rounded-full"></div>
          </motion.div>

          {/* Mahiti Image 2 - More Animated */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateX: -15 }}
            whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
            transition={{ duration: 1, type: "spring" }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03, rotateX: 2, y: -10 }}
            className="mb-12 max-w-4xl mx-auto relative"
            style={{ perspective: "1000px" }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              <motion.img 
                src="/imges/Mahiti_2.webp" 
                alt="शेडगेवाडी दळणवळण" 
                className="w-full h-[500px] object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-900/50 via-transparent to-transparent group-hover:from-green-600/30 transition-all duration-500"></div>
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="absolute bottom-0 left-0 right-0 p-8 text-white"
              >
                <h3 className="text-3xl font-bold font-marathi mb-2">{t('aboutPage.transportImage')}</h3>
                <p className="text-lg font-marathi">{t('aboutPage.modernTransport')}</p>
              </motion.div>
            </div>
            {/* Animated Glow Effect */}
            <motion.div
              className="absolute -inset-3 bg-gradient-to-r from-green-500 via-orange-500 to-green-500 rounded-2xl opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, 0]
              }}
              transition={{ repeat: Infinity, duration: 4 }}
            />
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-2xl text-gray-700 leading-relaxed mb-12 text-center font-marathi"
            >
              {t('aboutPage.transportDescription')}
            </motion.p>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Bus Service Box - More Animated */}
              <motion.div
                initial={{ opacity: 0, x: -50, rotateY: -15 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.05, 
                  rotateY: 5,
                  boxShadow: "0 25px 50px -12px rgba(251, 146, 60, 0.5)"
                }}
                className="bg-gradient-to-br from-orange-100 via-orange-200 to-red-100 rounded-2xl p-10 shadow-2xl relative overflow-hidden group"
                style={{ perspective: "1000px" }}
              >
                {/* Animated Background Pattern */}
                <motion.div
                  className="absolute inset-0 opacity-10"
                  animate={{
                    backgroundPosition: ["0% 0%", "100% 100%"],
                  }}
                  transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
                  style={{
                    backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(251, 146, 60, 0.3) 10px, rgba(251, 146, 60, 0.3) 20px)"
                  }}
                />
                
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  <FaBus className="text-7xl text-orange-600 mb-6 drop-shadow-lg" />
                </motion.div>
                <h3 className="text-3xl font-bold mb-6 font-marathi text-gray-900">{t('aboutPage.busService')}</h3>
                <ul className="space-y-4 text-gray-800 font-marathi text-xl font-medium">
                  <motion.li
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="flex items-center"
                  >
                    <span className="text-orange-600 mr-3 text-2xl">🚌</span>
                    {t('aboutPage.publicBusStop')}
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex items-center"
                  >
                    <span className="text-orange-600 mr-3 text-2xl">🚍</span>
                    {t('aboutPage.privateBusService')}
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex items-center"
                  >
                    <span className="text-orange-600 mr-3 text-2xl">🔄</span>
                    {t('aboutPage.regularTransport')}
                  </motion.li>
                </ul>
                
                {/* Glow Effect */}
                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                />
              </motion.div>

              {/* Railway Service Box - More Animated */}
              <motion.div
                initial={{ opacity: 0, x: 50, rotateY: 15 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.05, 
                  rotateY: -5,
                  boxShadow: "0 25px 50px -12px rgba(34, 197, 94, 0.5)"
                }}
                className="bg-gradient-to-br from-green-100 via-green-200 to-teal-100 rounded-2xl p-10 shadow-2xl relative overflow-hidden group"
                style={{ perspective: "1000px" }}
              >
                {/* Animated Background Pattern */}
                <motion.div
                  className="absolute inset-0 opacity-10"
                  animate={{
                    backgroundPosition: ["0% 0%", "100% 100%"],
                  }}
                  transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
                  style={{
                    backgroundImage: "repeating-linear-gradient(-45deg, transparent, transparent 10px, rgba(34, 197, 94, 0.3) 10px, rgba(34, 197, 94, 0.3) 20px)"
                  }}
                />
                
                <motion.div
                  animate={{ x: [-5, 5, -5] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <FaTrain className="text-7xl text-green-600 mb-6 drop-shadow-lg" />
                </motion.div>
                <h3 className="text-3xl font-bold mb-6 font-marathi text-gray-900">{t('aboutPage.railwayFacility')}</h3>
                <ul className="space-y-4 text-gray-800 font-marathi text-xl font-medium">
                  <motion.li
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="flex items-center"
                  >
                    <span className="text-green-600 mr-3 text-2xl">🚂</span>
                    {t('aboutPage.karadRailwayStation')}
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex items-center"
                  >
                    <span className="text-green-600 mr-3 text-2xl">🔗</span>
                    {t('aboutPage.nearbyRailConnection')}
                  </motion.li>
                  <motion.li
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex items-center"
                  >
                    <span className="text-green-600 mr-3 text-2xl">✨</span>
                    {t('aboutPage.easyTravelFacility')}
                  </motion.li>
                </ul>
                
                {/* Glow Effect */}
                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Nearby Villages Section */}
      <section className="py-20 bg-gradient-to-b from-green-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-marathi text-gray-900">
              {t('aboutPage.nearbyVillagesTitle')}
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-5xl mx-auto">
            {nearbyVillages.map((village, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="bg-white rounded-xl shadow-lg p-6 text-center border-t-4 border-orange-500"
              >
                <FaMapMarkerAlt className="text-3xl text-orange-600 mb-3 mx-auto" />
                <p className="text-lg font-bold text-gray-900 font-marathi">{village}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-marathi text-gray-900">
              {t('aboutPage.faqTitle')}
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 mx-auto rounded-full"></div>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-r from-orange-50 to-green-50 rounded-xl shadow-lg overflow-hidden border-l-4 border-orange-500"
              >
                <div className="p-6">
                  <h3 className="text-xl font-bold text-orange-600 mb-3 font-marathi flex items-start">
                    <span className="text-2xl mr-3">→</span>
                    {faq.question}
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed font-marathi pl-8">
                    {faq.answer}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}

export default AboutPage
