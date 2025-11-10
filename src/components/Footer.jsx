import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'
import { useLanguage } from '../contexts/LanguageContext'

const Footer = () => {
  const { t } = useLanguage()
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: t('footer.home'), href: '/' },
    { name: t('footer.history'), href: '/mahiti' },
    { name: t('footer.officials'), href: '/team' },
    { name: t('footer.implementedSchemes'), href: '/schemes' },
    { name: t('footer.photos'), href: '/gallery' },
    { name: t('footer.notify'), href: '/contact' },
  ]

  const phoneNumbers = [
    { title: t('footer.sarpanch'), number: '+91 94203 39720', href: 'tel:+919420339720' },
    { title: t('footer.upSarpanch'), number: '+91 96890 69663', href: 'tel:+919689069663' },
    { title: t('footer.gpOfficer'), number: '+91 7620650052', href: 'tel:+917620650052' },
  ]

  return (
    <footer className="relative overflow-hidden">
      {/* Main Content with Gradient Background */}
      <div className="relative bg-gradient-to-br from-orange-50 via-yellow-50 to-green-50 py-20">
        {/* Animated Background Elements */}
        <motion.div
          className="absolute top-10 left-10 w-64 h-64 bg-orange-200 rounded-full opacity-20 blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-10 right-10 w-64 h-64 bg-green-200 rounded-full opacity-20 blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          {/* Centered Logo and Info Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            {/* Logo */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
              viewport={{ once: true }}
              className="inline-block mb-8"
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="w-40 h-40 md:w-48 md:h-48 bg-white rounded-full p-4 shadow-2xl border-4 border-orange-500 mx-auto">
                  <img 
                    src="/imges/भाटशिरगांव.png" 
                    alt="Logo" 
                    className="w-full h-full object-contain"
                  />
                </div>
                {/* Glow Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full opacity-0 blur-2xl"
                  animate={{
                    opacity: [0, 0.3, 0],
                    scale: [0.9, 1.1, 0.9],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                />
              </motion.div>
            </motion.div>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black font-marathi mb-3 text-gray-900">
                {t('navbar.logoTitle')}
              </h2>
              <motion.div 
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                viewport={{ once: true }}
                className="w-64 h-1.5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 mx-auto rounded-full mb-6"
              />
              <p className="text-xl md:text-2xl text-gray-700 font-marathi font-semibold max-w-3xl mx-auto leading-relaxed">
                {t('footer.mission')}
              </p>
            </motion.div>
          </motion.div>

          {/* Three Column Layout */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-3xl">🔗</span>
                </div>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900 font-marathi text-center">{t('footer.quickLinksTitle')}</h3>
              <ul className="space-y-4">
                {quickLinks.map((link) => (
                  <motion.li 
                    key={link.name}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Link 
                      to={link.href} 
                      className="text-gray-700 hover:text-orange-600 transition-colors duration-300 font-marathi flex items-center group text-xl md:text-2xl font-semibold"
                    >
                      <motion.span 
                        className="mr-3 text-2xl md:text-3xl text-orange-600"
                        whileHover={{ x: 3 }}
                      >
                        →
                      </motion.span>
                      {link.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Phone Numbers */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <FaPhone className="text-3xl text-white" />
                </div>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900 font-marathi text-center">{t('footer.phoneNumbersTitle')}</h3>
              <ul className="space-y-5 text-gray-800">
                {phoneNumbers.map((phone) => (
                  <motion.li 
                    key={phone.title}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                    className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl p-5"
                  >
                    <p className="text-orange-600 font-bold text-xl md:text-2xl mb-3 font-marathi">{phone.title}</p>
                    <a href={phone.href} className="flex items-center space-x-3 hover:text-orange-600 transition-colors text-xl md:text-2xl font-semibold">
                      <FaPhone className="text-orange-600 text-lg md:text-xl" />
                      <span>{phone.number}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Office Address */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <FaMapMarkerAlt className="text-3xl text-white" />
                </div>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900 font-marathi text-center">{t('footer.officeTitle')}</h3>
              <ul className="space-y-5 text-gray-800">
                <motion.li 
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5"
                >
                  <div className="flex items-start space-x-4">
                    <FaMapMarkerAlt className="text-green-600 text-2xl md:text-3xl mt-1 flex-shrink-0" />
                    <p className="text-xl md:text-2xl font-semibold font-marathi leading-relaxed">{t('navbar.location')}</p>
                  </div>
                </motion.li>
                <motion.li 
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5"
                >
                  <div className="flex items-center space-x-4">
                    <FaEnvelope className="text-green-600 text-xl md:text-2xl flex-shrink-0" />
                    <a href="mailto:gpshedgewadi@gmail.com" className="hover:text-green-600 transition-colors text-xl md:text-2xl font-semibold break-all">gpshedgewadi@gmail.com</a>
                  </div>
                </motion.li>
                <motion.li 
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5"
                >
                  <div className="flex items-center space-x-4">
                    <FaPhone className="text-green-600 text-xl md:text-2xl flex-shrink-0" />
                    <a href="tel:+917620650052" className="hover:text-green-600 transition-colors text-xl md:text-2xl font-semibold">+91 ७६२०६५००५२</a>
                  </div>
                </motion.li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Bar with Gradient */}
      <div className="relative bg-gradient-to-r from-orange-600 via-red-600 to-orange-600 py-6 overflow-hidden">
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
            backgroundSize: '30px 30px',
          }}
        />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.p 
            className="text-xl md:text-2xl font-bold text-white font-marathi mb-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {t('footer.copyright').replace('2025', currentYear)}
          </motion.p>
          <motion.p 
            className="text-base md:text-lg text-white font-marathi"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {t('footer.developedBy')}{' '}
            <motion.a
              href="https://www.infoyashonand.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline hover:text-yellow-300 transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Infoyashonand Technology Pvt. Ltd.
            </motion.a>
          </motion.p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
