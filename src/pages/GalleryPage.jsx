import { motion } from 'framer-motion'
import { useState } from 'react'
import { FaTimes, FaSearchPlus } from 'react-icons/fa'
import { useLanguage } from '../contexts/LanguageContext'

const GalleryPage = () => {
  const { t } = useLanguage()
  const [selectedImage, setSelectedImage] = useState(null)

  const images = [
    {
      url: '/imges/chaya_1.webp',
      title: t('galleryPage.gpInitiative'),
      category: t('galleryPage.developmentWork'),
    },
    {
      url: '/imges/chaya_2.webp',
      title: t('galleryPage.communityProgram'),
      category: t('galleryPage.socialService'),
    },
    {
      url: '/imges/chaya_3.webp',
      title: t('galleryPage.villageDevelopment'),
      category: t('galleryPage.infrastructure'),
    },
    {
      url: '/imges/chaya_4.webp',
      title: t('galleryPage.cleanlinessProgram'),
      category: t('galleryPage.cleanliness'),
    },
    {
      url: '/imges/chaya_5.webp',
      title: t('galleryPage.educationalInitiative'),
      category: t('galleryPage.education'),
    },
    {
      url: '/imges/chaya_6.webp',
      title: t('galleryPage.agriculturalDevelopment'),
      category: t('galleryPage.agriculture'),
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
                  {t('galleryPage.pageTitle')}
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

      {/* Information Section */}
      <section className="py-16 bg-white relative overflow-hidden">
        {/* Animated Background Elements */}
        <motion.div
          className="absolute top-10 right-10 w-64 h-64 bg-orange-200 rounded-full opacity-10 blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-10 left-10 w-64 h-64 bg-green-200 rounded-full opacity-10 blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-6xl mx-auto"
          >
            {/* Main Description */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-orange-50 via-yellow-50 to-white p-8 md:p-12 rounded-3xl shadow-2xl border-2 border-orange-200 mb-8 relative overflow-hidden"
            >
              {/* Decorative Corner */}
              <motion.div
                className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-400 to-yellow-400 opacity-10 rounded-bl-full"
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
              />

              <div className="relative">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4 mb-6"
                >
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
                      <span className="text-3xl">📸</span>
                    </div>
                  </motion.div>
                  <div className="flex-1">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-orange-700 font-marathi mb-4">{t('galleryPage.progressiveVillage')}</h2>
                  </div>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  viewport={{ once: true }}
                  className="text-xl md:text-2xl text-gray-700 leading-relaxed font-marathi mb-6"
                >
                  {t('galleryPage.description1')}
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  viewport={{ once: true }}
                  className="text-xl md:text-2xl text-gray-700 leading-relaxed font-marathi mb-6"
                >
                  {t('galleryPage.description2')}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-r from-orange-100 to-yellow-100 p-6 rounded-2xl border-l-4 border-orange-500"
                >
                  <p className="text-lg md:text-xl font-bold text-gray-900 font-marathi flex items-start">
                    <span className="text-3xl mr-3">✨</span>
                    <span>{t('galleryPage.glimpseText')}</span>
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid Section */}
      <section className="py-16 bg-gradient-to-b from-white to-orange-50/30 relative overflow-hidden">
        {/* Floating Particles */}
        {[...Array(10)].map((_, i) => (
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
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -15, scale: 1.03 }}
                className="relative group cursor-pointer"
                onClick={() => setSelectedImage(image)}
              >
                {/* Glow Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-3xl opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                />

                {/* Card */}
                <div className="relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden">
                  {/* Image Container */}
                  <div className="relative h-80 overflow-hidden">
                    <motion.img
                      src={image.url}
                      alt={image.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.15 }}
                      transition={{ duration: 0.5 }}
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                    
                    {/* Zoom Icon */}
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      whileHover={{ scale: 1, opacity: 1 }}
                      className="absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <FaSearchPlus className="text-white text-xl" />
                    </motion.div>

                    {/* Category Badge */}
                    <motion.div
                      initial={{ x: -100, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                      viewport={{ once: true }}
                      className="absolute top-4 left-4 px-4 py-2 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full shadow-lg"
                    >
                      <span className="text-sm font-bold text-white font-marathi">{image.category}</span>
                    </motion.div>

                    {/* Title */}
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 + 0.4 }}
                      viewport={{ once: true }}
                      className="absolute bottom-0 left-0 right-0 p-6 text-white"
                    >
                      <h3 className="text-2xl font-bold font-marathi mb-2 drop-shadow-lg">{image.title}</h3>
                      <motion.div
                        className="w-16 h-1 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-full"
                        animate={{
                          width: ['64px', '80px', '64px'],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                        }}
                      />
                    </motion.div>
                  </div>

                  {/* Bottom Accent */}
                  <motion.div
                    className="h-2 bg-gradient-to-r from-orange-500 via-yellow-500 to-orange-500"
                    animate={{
                      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    style={{
                      backgroundSize: '200% 200%',
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close Button */}
          <motion.button
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            className="absolute top-4 right-4 w-14 h-14 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-orange-500 transition-all duration-300 shadow-lg"
            onClick={() => setSelectedImage(null)}
          >
            <FaTimes className="text-2xl" />
          </motion.button>

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-6xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="w-full h-auto max-h-[70vh] object-contain bg-gray-100"
              />
              <div className="p-8 bg-gradient-to-r from-orange-50 to-yellow-50">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900 font-marathi mb-2">{selectedImage.title}</h3>
                    <div className="inline-block px-4 py-2 bg-gradient-to-r from-orange-500 to-yellow-500 text-white rounded-full">
                      <span className="font-bold font-marathi">{selectedImage.category}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}

export default GalleryPage
