import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane } from 'react-icons/fa'
import { useState } from 'react'

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Here you would typically send the form data to a backend
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', phone: '', message: '' })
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
      icon: <FaPhone />,
      title: 'दूरध्वनी',
      info: '+91 7620650052',
      link: 'tel:+917620650052',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: <FaEnvelope />,
      title: 'ईमेल',
      info: 'gpshedgewadi@gmail.com',
      link: 'mailto:gpshedgewadi@gmail.com',
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: <FaClock />,
      title: 'कार्यालय वेळ',
      info: 'सोमवार - शुक्रवार: 10:00 - 18:00',
      link: null,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
    },
  ]

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 font-marathi">
            संपर्क साधा
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Side - Location Card with View Map Button */}
          <div className="space-y-6">
            {/* Location Hero Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8 }}
              className="relative bg-gradient-to-br from-orange-500 to-red-600 rounded-3xl shadow-2xl overflow-hidden h-[400px]"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src="/imges/amazing-forest-sunset-scaled.jpg"
                  alt="गावाचे दर्शन"
                  className="w-full h-full object-cover opacity-40"
                />
              </div>
              
              {/* Content */}
              <div className="relative h-full flex flex-col items-center justify-center text-center p-8">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={inView ? { y: 0, opacity: 1 } : {}}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  <FaMapMarkerAlt className="text-7xl mb-6 mx-auto text-white drop-shadow-lg" />
                  <h3 className="text-5xl md:text-6xl font-black mb-6 font-marathi text-white drop-shadow-lg">गावाचे दर्शन</h3>
                  <p className="text-2xl md:text-3xl mb-10 font-marathi leading-relaxed text-white font-bold drop-shadow-md">
                    शेडगेवाडी पो. नाठवडे तालुका शिराळा जिल्हा सांगली ४१५४०५
                  </p>
                  <motion.a
                    href="https://maps.app.goo.gl/NBA3txotAFzutXxm7"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-block px-12 py-5 bg-white text-orange-600 rounded-full font-black text-xl shadow-lg hover:shadow-xl transition-all duration-300 font-marathi hover:bg-gray-100"
                  >
                    गुगल मॅप वर पहा
                  </motion.a>
                </motion.div>
              </div>

              {/* Animated Corner Decoration */}
              <motion.div
                className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-bl-full"
                animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
            </motion.div>

            {/* Contact Info - Chat Style Bubbles */}
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className={`${item.bgColor} rounded-2xl p-7 shadow-lg hover:shadow-xl transition-all duration-300`}
                >
                  <div className="flex items-center space-x-5">
                    <motion.div
                      className={`bg-gradient-to-br ${item.color} p-5 rounded-xl text-white text-3xl shadow-md`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      {item.icon}
                    </motion.div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800 mb-2 font-marathi text-xl">{item.title}</h4>
                      {item.link ? (
                        <a
                          href={item.link}
                          className="text-gray-700 hover:text-gray-900 transition font-medium text-lg"
                        >
                          {item.info}
                        </a>
                      ) : (
                        <p className="text-gray-700 font-medium font-marathi text-lg">{item.info}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 font-marathi">संदेश पाठवा</h3>

              {submitted ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="text-2xl font-bold text-gray-800 mb-2 font-marathi">धन्यवाद!</h4>
                  <p className="text-gray-600 font-marathi text-lg">तुमचा संदेश पाठवला गेला आहे.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-gray-800 font-bold mb-3 text-lg font-marathi">नाव *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition text-lg font-marathi"
                      placeholder="तुमचे नाव"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-800 font-bold mb-3 text-lg font-marathi">ईमेल *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-5 py-4 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition text-lg"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-800 font-bold mb-3 text-lg font-marathi">दूरध्वनी</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-5 py-4 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition text-lg"
                      placeholder="+91 1234567890"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-800 font-bold mb-3 text-lg font-marathi">संदेश *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="w-full px-5 py-4 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition resize-none text-lg font-marathi"
                      placeholder="तुमचा संदेश येथे लिहा..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-bold text-xl hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center space-x-2 font-marathi"
                  >
                    <span>संदेश पाठवा</span>
                    <FaPaperPlane className="text-xl" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
