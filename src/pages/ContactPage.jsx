import { motion } from 'framer-motion'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa'
import { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'

const ContactPage = () => {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    }, 3000)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const contactInfo = [
    {
      icon: <FaMapMarkerAlt />,
      titleKey: 'contact.visitUs',
      infoKey: 'contact.address',
      link: 'https://maps.app.goo.gl/NBA3txotAFzutXxm7',
    },
    {
      icon: <FaEnvelope />,
      titleKey: 'contact.emailUs',
      info: 'gpshedgewadi@gmail.com',
      link: 'mailto:gpshedgewadi@gmail.com',
    },
    {
      icon: <FaPhone />,
      titleKey: 'contact.callUs',
      info: '+91 7620650052',
      link: 'tel:+917620650052',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-green-50">
      {/* Hero Section */}
      <motion.section 
        className="relative py-16 md:py-20 overflow-visible bg-gradient-to-b from-orange-50 to-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex justify-center items-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: -50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
              whileHover={{ scale: 1.02, boxShadow: "0 25px 50px -12px rgba(249, 115, 22, 0.4)" }}
              className="relative max-w-5xl"
            >
              <div className="relative bg-white rounded-2xl shadow-2xl border-4 border-orange-500 px-8 py-6 md:px-12 md:py-8 overflow-hidden">
                <motion.div
                  className="absolute inset-0 opacity-5"
                  animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
                  transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
                  style={{
                    backgroundImage: 'radial-gradient(circle, rgba(249, 115, 22, 0.5) 2px, transparent 2px)',
                    backgroundSize: '30px 30px',
                  }}
                />
                <motion.div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-orange-400 rounded-tl-2xl" animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }} />
                <motion.div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-orange-400 rounded-br-2xl" animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 1 }} />
                <motion.h1 className="relative text-2xl md:text-3xl lg:text-4xl font-bold font-marathi text-gray-900 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }}>
                  {t('contact.title')}
                </motion.h1>
                <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 0.5 }} className="w-48 h-1.5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 mx-auto rounded-full mt-4" />
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }} className="relative text-base md:text-lg text-gray-700 text-center font-marathi mt-4">
                  {t('contact.subtitle')}
                </motion.p>
                {[...Array(6)].map((_, i) => (
                  <motion.div key={i} className="absolute w-2 h-2 bg-orange-400 rounded-full" style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%` }} animate={{ y: [0, -20, 0], opacity: [0.3, 0.8, 0.3], scale: [1, 1.5, 1] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }} />
                ))}
              </div>
              <motion.div className="absolute -inset-2 bg-gradient-to-r from-orange-500 via-red-500 to-orange-500 rounded-2xl opacity-0 blur-xl" animate={{ opacity: [0, 0.3, 0], scale: [0.95, 1.05, 0.95] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} />
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {/* Left - Enhanced Form */}
            <motion.div 
              initial={{ opacity: 0, x: -50, rotateY: -10 }} 
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }} 
              transition={{ duration: 0.8, type: "spring", stiffness: 80 }} 
              viewport={{ once: true }} 
              className="order-2 lg:order-1 relative"
              style={{ perspective: "1000px" }}
            >
              {/* Outer Glow Effect */}
              <motion.div
                className="absolute -inset-2 bg-gradient-to-br from-orange-400 via-red-400 to-pink-400 rounded-3xl opacity-0 blur-2xl"
                animate={{
                  opacity: [0, 0.2, 0],
                  scale: [0.95, 1.05, 0.95],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              <div className="relative bg-gradient-to-br from-white via-orange-50/30 to-white rounded-3xl shadow-2xl p-8 md:p-10 border-2 border-orange-200 overflow-hidden">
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

                {/* Decorative Corner Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-orange-200 to-transparent rounded-3xl opacity-50"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-pink-200 to-transparent rounded-3xl opacity-50"></div>

                {/* Floating Particles */}
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-orange-400 rounded-full"
                    style={{
                      top: `${20 + i * 15}%`,
                      right: `${10 + i * 10}%`,
                    }}
                    animate={{
                      y: [0, -20, 0],
                      opacity: [0.3, 0.8, 0.3],
                      scale: [1, 1.3, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: i * 0.4,
                    }}
                  />
                ))}

                <div className="relative z-10">
                  {/* Enhanced Title */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-8"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <motion.div
                        className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg"
                        animate={{
                          rotate: [0, 5, -5, 0],
                          scale: [1, 1.05, 1],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                        }}
                      >
                        <FaPaperPlane className="text-white text-2xl" />
                      </motion.div>
                      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 font-marathi">{t('contact.formTitle')}</h2>
                    </div>
                    <motion.div 
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="w-40 h-1.5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-full mb-4"
                    />
                    <p className="text-gray-700 font-marathi text-lg leading-relaxed font-medium">
                      {t('contact.formDescription')}
                    </p>
                  </motion.div>
                {submitted ? (
                  <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-12">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1, rotate: 360 }} transition={{ duration: 0.6, type: "spring" }} className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                      <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </motion.div>
                    <h4 className="text-3xl font-bold text-gray-900 mb-3 font-marathi">{t('contact.thankYou')}</h4>
                    <p className="text-gray-600 font-marathi text-xl">{t('contact.successMessage')}</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name Field */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      viewport={{ once: true }}
                    >
                      <label className="block text-gray-800 font-bold mb-3 text-lg font-marathi flex items-center gap-2">
                        <span className="text-orange-500">👤</span> {t('contact.name')}
                      </label>
                      <motion.input 
                        type="text" 
                        name="name" 
                        value={formData.name} 
                        onChange={handleChange} 
                        required 
                        whileFocus={{ scale: 1.02, borderColor: "#f97316" }}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-2xl focus:ring-4 focus:ring-orange-200 focus:border-orange-500 transition-all text-lg font-marathi bg-white shadow-sm hover:shadow-md" 
                        placeholder={t('contact.namePlaceholder')}
                      />
                    </motion.div>

                    {/* Phone Field */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      viewport={{ once: true }}
                    >
                      <label className="block text-gray-800 font-bold mb-3 text-lg font-marathi flex items-center gap-2">
                        <span className="text-orange-500">📱</span> {t('contact.phone')}
                      </label>
                      <motion.input 
                        type="tel" 
                        name="phone" 
                        value={formData.phone} 
                        onChange={handleChange} 
                        required 
                        whileFocus={{ scale: 1.02, borderColor: "#f97316" }}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-2xl focus:ring-4 focus:ring-orange-200 focus:border-orange-500 transition-all text-lg bg-white shadow-sm hover:shadow-md" 
                        placeholder={t('contact.phonePlaceholder')}
                      />
                    </motion.div>

                    {/* Email Field */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      viewport={{ once: true }}
                    >
                      <label className="block text-gray-800 font-bold mb-3 text-lg font-marathi flex items-center gap-2">
                        <span className="text-orange-500">📧</span> {t('contact.email')}
                      </label>
                      <motion.input 
                        type="email" 
                        name="email" 
                        value={formData.email} 
                        onChange={handleChange} 
                        whileFocus={{ scale: 1.02, borderColor: "#f97316" }}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-2xl focus:ring-4 focus:ring-orange-200 focus:border-orange-500 transition-all text-lg bg-white shadow-sm hover:shadow-md" 
                        placeholder={t('contact.emailPlaceholder')}
                      />
                    </motion.div>

                    {/* Subject Field */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                      viewport={{ once: true }}
                    >
                      <label className="block text-gray-800 font-bold mb-3 text-lg font-marathi flex items-center gap-2">
                        <span className="text-orange-500">📝</span> {t('contact.subject')}
                      </label>
                      <motion.input 
                        type="text" 
                        name="subject" 
                        value={formData.subject} 
                        onChange={handleChange} 
                        whileFocus={{ scale: 1.02, borderColor: "#f97316" }}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-2xl focus:ring-4 focus:ring-orange-200 focus:border-orange-500 transition-all text-lg font-marathi bg-white shadow-sm hover:shadow-md" 
                        placeholder={t('contact.subjectPlaceholder')}
                      />
                    </motion.div>

                    {/* Message Field */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.5 }}
                      viewport={{ once: true }}
                    >
                      <label className="block text-gray-800 font-bold mb-3 text-lg font-marathi flex items-center gap-2">
                        <span className="text-orange-500">💬</span> {t('contact.message')}
                      </label>
                      <motion.textarea 
                        name="message" 
                        value={formData.message} 
                        onChange={handleChange} 
                        required 
                        rows={5} 
                        whileFocus={{ scale: 1.02, borderColor: "#f97316" }}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-2xl focus:ring-4 focus:ring-orange-200 focus:border-orange-500 transition-all resize-none text-lg font-marathi bg-white shadow-sm hover:shadow-md" 
                        placeholder={t('contact.messagePlaceholder')}
                      />
                    </motion.div>

                    {/* Enhanced Submit Button */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.6 }}
                      viewport={{ once: true }}
                    >
                      <motion.button 
                        type="submit" 
                        whileHover={{ scale: 1.03, y: -3 }} 
                        whileTap={{ scale: 0.97 }} 
                        className="w-full px-8 py-5 bg-gradient-to-r from-orange-500 via-red-500 to-red-600 text-white rounded-2xl font-bold text-xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center space-x-3 font-marathi relative overflow-hidden group"
                      >
                        {/* Animated Background Shine */}
                        <motion.div 
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30" 
                          animate={{ x: ['-100%', '200%'] }} 
                          transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }} 
                        />
                        
                        {/* Pulsing Glow */}
                        <motion.div
                          className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 rounded-2xl"
                          animate={{
                            scale: [1, 1.05, 1],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                          }}
                        />
                        
                        <span className="relative z-10">{t('contact.submit')}</span>
                        <motion.div
                          animate={{
                            x: [0, 5, 0],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                          }}
                          className="relative z-10"
                        >
                          <FaPaperPlane className="text-xl" />
                        </motion.div>
                      </motion.button>
                    </motion.div>
                  </form>
                )}
                </div>
              </div>
            </motion.div>

            {/* Right - Info + Map */}
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="space-y-6 order-1 lg:order-2">
              {contactInfo.map((item, index) => (
                <motion.div key={item.titleKey} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.15 }} viewport={{ once: true }} whileHover={{ scale: 1.03, y: -5 }} className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-start space-x-4">
                      <motion.div className="flex-shrink-0 w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg" animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }} transition={{ duration: 3, repeat: Infinity }}>
                        {item.icon}
                      </motion.div>
                      <div className="flex-1">
                        <h3 className="text-xl md:text-2xl font-bold text-orange-600 font-marathi mb-2">{t(item.titleKey)}</h3>
                        {item.link ? (
                          <a href={item.link} target={item.link.startsWith('http') ? '_blank' : undefined} rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined} className="text-lg md:text-xl text-gray-700 hover:text-orange-600 transition font-semibold font-marathi break-words">
                            {item.infoKey ? t(item.infoKey) : item.info}
                          </a>
                        ) : (
                          <p className="text-lg md:text-xl text-gray-700 font-semibold font-marathi">{item.infoKey ? t(item.infoKey) : item.info}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
              {/* Google Map */}
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }} viewport={{ once: true }} className="relative rounded-3xl overflow-hidden shadow-2xl">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.8!2d74.1!3d17.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDAwJzAwLjAiTiA3NMKwMDYnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full"
                  title="Shedgewadi Location"
                ></iframe>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
