import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaPhone, FaUserTie } from 'react-icons/fa'
import { useLanguage } from '../contexts/LanguageContext'

const TeamPage = () => {
  const { t } = useLanguage()
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  // Main Officials
  const mainTeam = [
    {
      name: t('teamPage.officialsNames.sarpanch'),
      position: t('teamPage.sarpanch'),
      phone: '+91 94203 39720',
      gradient: 'from-orange-500 to-red-600',
      image: '/imges/Sarpanch-img.webp',
    },
    {
      name: t('teamPage.officialsNames.upSarpanch'),
      position: t('teamPage.upSarpanch'),
      phone: '+91 96890 69663',
      gradient: 'from-orange-400 to-amber-600',
      image: '/imges/Upsarpanch.webp',
    },
    {
      name: t('teamPage.officialsNames.gpOfficer'),
      position: t('teamPage.gpOfficer'),
      phone: '+91 7620650052',
      gradient: 'from-yellow-500 to-orange-600',
      image: '/imges/ग्रामपंचायत-अधिकारी.webp',
    },
    {
      name: t('teamPage.officialsNames.revenueOfficer'),
      position: t('teamPage.revenueOfficer'),
      phone: '+91 9039739870',
      gradient: 'from-yellow-400 to-yellow-600',
      image: '/imges/MahasulAdhikari.webp',
    },
  ]

  // Gram Panchayat Members
  const members = [
    { name: t('teamPage.membersNames.member1'), position: t('teamPage.member'), phone: '+91 77560 19554' },
    { name: t('teamPage.membersNames.member2'), position: t('teamPage.member'), phone: '+91 94212 23255' },
    { name: t('teamPage.membersNames.member3'), position: t('teamPage.member'), phone: '+91 95529 28787' },
    { name: t('teamPage.membersNames.member4'), position: t('teamPage.member'), phone: '+91 98201 15747' },
    { name: t('teamPage.membersNames.member5'), position: t('teamPage.member'), phone: '+91 93260 98991' },
    { name: t('teamPage.membersNames.member6'), position: t('teamPage.member'), phone: '+91 93227 44508' },
  ]

  // Staff Members
  const staff = [
    { name: t('teamPage.staffNames.staff1'), position: t('teamPage.staff'), phone: '+91 95277 79791' },
    { name: t('teamPage.staffNames.staff2'), position: t('teamPage.waterSupplyStaff'), phone: '+91 99220 92936' },
    { name: t('teamPage.staffNames.staff3'), position: t('teamPage.sanitationCoordinator'), phone: '+91 9975853365' },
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
              className="relative max-w-4xl"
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
                  {t('teamPage.pageTitle')}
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

      {/* Main Officials Section */}
      <section className="py-20 bg-gradient-to-b from-white via-orange-50/30 to-white relative overflow-hidden">
        {/* Animated Background Elements */}
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 bg-orange-200 rounded-full opacity-10 blur-3xl"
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
          className="absolute bottom-20 right-10 w-64 h-64 bg-yellow-200 rounded-full opacity-10 blur-3xl"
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

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ duration: 0.5, type: "spring", bounce: 0.5 }}
              className="inline-block mb-4"
            >
              <FaUserTie className="text-6xl text-orange-600 mx-auto" />
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 font-marathi">
              {t('teamPage.officialsTitle')}
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 mx-auto rounded-full"></div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="text-gray-600 font-marathi text-lg mt-4"
            >
              {t('teamPage.officialsSubtitle')}
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mainTeam.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 50, rotateX: -20 }}
                animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.15,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  y: -20, 
                  scale: 1.05,
                  rotateY: 5,
                  transition: { duration: 0.3 }
                }}
                className="relative group"
                style={{ perspective: '1000px' }}
              >
                {/* Animated Glow Effect */}
                <motion.div 
                  className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${member.gradient} opacity-0 group-hover:opacity-40 blur-2xl transition-opacity duration-500`}
                  animate={{ 
                    scale: [1, 1.15, 1],
                    rotate: [0, 5, 0]
                  }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                ></motion.div>

                {/* Shadow */}
                <div className="absolute inset-0 transform translate-y-4">
                  <div className="w-full h-full bg-gray-400 opacity-20 blur-xl rounded-3xl"></div>
                </div>

                {/* Card */}
                <div className="relative bg-white rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden transform-gpu border-2 border-transparent group-hover:border-orange-200">
                  {/* Top Gradient Bar with Animation */}
                  <motion.div 
                    className={`h-3 bg-gradient-to-r ${member.gradient}`}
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
                  ></motion.div>
                  
                  {/* Image Section with Decorative Elements */}
                  <div className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white">
                    <div className="p-6 pb-4">
                      <div className="relative overflow-hidden rounded-2xl aspect-[3/4] border-4 border-white shadow-lg">
                        <motion.img 
                          src={member.image} 
                          alt={member.name}
                          className="w-full h-full object-cover object-top"
                          whileHover={{ scale: 1.15, rotate: 2 }}
                          transition={{ duration: 0.5 }}
                        />
                        {/* Gradient Overlay on Hover */}
                        <div className={`absolute inset-0 bg-gradient-to-t ${member.gradient} opacity-0 group-hover:opacity-30 transition-opacity duration-300`}></div>
                        
                        {/* Decorative Corner */}
                        <motion.div
                          className="absolute top-2 right-2 w-8 h-8 border-t-4 border-r-4 border-white rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity"
                          animate={{
                            scale: [1, 1.2, 1],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                          }}
                        />
                      </div>
                    </div>
                    
                    {/* Floating Badge */}
                    <motion.div
                      className={`absolute top-8 -right-2 px-4 py-2 bg-gradient-to-r ${member.gradient} text-white rounded-l-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                      initial={{ x: 50 }}
                      whileHover={{ x: 0 }}
                    >
                      <span className="text-xs font-bold">VIP</span>
                    </motion.div>
                  </div>

                  {/* Content Section */}
                  <div className="p-6 pt-4 text-center relative">
                    {/* Animated Divider */}
                    <motion.div 
                      className={`w-16 h-1.5 bg-gradient-to-r ${member.gradient} mx-auto mb-4 rounded-full`}
                      animate={{
                        width: ['64px', '80px', '64px'],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    ></motion.div>
                    
                    {/* Position Badge */}
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className={`inline-block px-4 py-2 bg-gradient-to-r ${member.gradient} rounded-full mb-3`}
                    >
                      <h3 className="text-xl font-bold font-marathi text-white">
                        {member.position}
                      </h3>
                    </motion.div>
                    
                    {/* Name */}
                    <h4 className="text-lg font-semibold text-gray-800 mb-5 font-marathi leading-tight">
                      {member.name}
                    </h4>
                    
                    {/* Phone Button with Enhanced Animation */}
                    <motion.a
                      href={`tel:${member.phone}`}
                      whileHover={{ scale: 1.08, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`inline-flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r ${member.gradient} text-white rounded-full font-semibold text-base shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden group/btn`}
                    >
                      {/* Shine Effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover/btn:opacity-30"
                        animate={{
                          x: ['-100%', '200%'],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          repeatDelay: 1,
                        }}
                      />
                      <motion.div
                        animate={{ rotate: [0, 15, 0, -15, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <FaPhone className="text-sm relative z-10" />
                      </motion.div>
                      <span className="relative z-10">{member.phone}</span>
                    </motion.a>
                  </div>

                  {/* Bottom Gradient Bar */}
                  <motion.div 
                    className={`h-2 bg-gradient-to-r ${member.gradient}`}
                    animate={{
                      backgroundPosition: ['100% 50%', '0% 50%', '100% 50%'],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    style={{
                      backgroundSize: '200% 200%',
                    }}
                  ></motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gram Panchayat Members Section */}
      <section className="py-20 bg-gradient-to-b from-orange-50 via-white to-orange-50 relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(251, 146, 60, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(249, 115, 22, 0.1) 0%, transparent 50%)',
          }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, type: "spring", bounce: 0.5 }}
              viewport={{ once: true }}
              className="inline-block mb-4"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-3xl">👥</span>
              </div>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 font-marathi">
              {t('teamPage.membersTitle')}
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 mx-auto rounded-full"></div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
              className="text-gray-600 font-marathi text-lg mt-4"
            >
              {t('teamPage.membersSubtitle')}
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.03 }}
                className="relative group"
              >
                {/* Glow Effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                />

                <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-t-4 border-orange-500">
                  {/* Decorative Corner Pattern */}
                  <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
                    <motion.div
                      className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-orange-200 to-red-200 rounded-full opacity-50"
                      animate={{
                        scale: [1, 1.3, 1],
                        rotate: [0, 90, 0],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                      }}
                    />
                  </div>

                  <div className="p-6 relative">
                    {/* Member Number Badge */}
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
                      viewport={{ once: true }}
                      className="absolute top-4 left-4 w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg"
                    >
                      {index + 1}
                    </motion.div>

                    <div className="pt-8">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="inline-block px-4 py-2 bg-gradient-to-r from-orange-100 to-red-100 rounded-full mb-3"
                      >
                        <h3 className="text-lg font-bold text-orange-700 font-marathi">
                          {member.position}
                        </h3>
                      </motion.div>
                      
                      <h4 className="text-xl font-semibold text-gray-800 mb-5 font-marathi leading-tight">
                        {member.name}
                      </h4>
                      
                      <motion.a
                        href={`tel:${member.phone}`}
                        whileHover={{ scale: 1.05, x: 5 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center space-x-2 px-5 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-300 relative overflow-hidden group/btn"
                      >
                        {/* Button Shine Effect */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover/btn:opacity-20"
                          animate={{
                            x: ['-100%', '200%'],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            repeatDelay: 1,
                          }}
                        />
                        <motion.div
                          animate={{ rotate: [0, 15, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          <FaPhone className="text-xs relative z-10" />
                        </motion.div>
                        <span className="relative z-10">{member.phone}</span>
                      </motion.a>
                    </div>
                  </div>

                  {/* Bottom Accent */}
                  <motion.div
                    className="h-1 bg-gradient-to-r from-orange-500 to-red-500"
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

      {/* Staff Members Section */}
      <section className="py-20 bg-gradient-to-b from-white via-yellow-50/30 to-white relative overflow-hidden">
        {/* Animated Background Elements */}
        <motion.div
          className="absolute top-10 right-10 w-72 h-72 bg-yellow-200 rounded-full opacity-10 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0, rotate: 180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, type: "spring", bounce: 0.5 }}
              viewport={{ once: true }}
              className="inline-block mb-4"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-3xl">⚙️</span>
              </div>
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 font-marathi">
              {t('teamPage.staffTitle')}
            </h2>
            <div className="w-32 h-1.5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 mx-auto rounded-full"></div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
              className="text-gray-600 font-marathi text-lg mt-4"
            >
              {t('teamPage.staffSubtitle')}
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {staff.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30, rotateY: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15, type: "spring" }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.05, rotateY: 5 }}
                className="relative group"
                style={{ perspective: '1000px' }}
              >
                {/* Animated Glow */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-3xl opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                  }}
                />

                <div className="relative bg-gradient-to-br from-yellow-50 via-orange-50 to-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-yellow-200 group-hover:border-yellow-300">
                  {/* Top Decorative Bar */}
                  <motion.div
                    className="h-3 bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400"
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

                  {/* Decorative Pattern */}
                  <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden opacity-20">
                    <motion.div
                      className="absolute -top-12 -right-12 w-24 h-24 bg-gradient-to-br from-yellow-300 to-orange-300 rounded-full"
                      animate={{
                        rotate: [0, 360],
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 8,
                        repeat: Infinity,
                      }}
                    />
                  </div>

                  <div className="p-8 relative">
                    {/* Staff Icon Badge */}
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      transition={{ delay: index * 0.15 + 0.3, type: "spring", bounce: 0.6 }}
                      viewport={{ once: true }}
                      className="absolute top-6 right-6 w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg"
                    >
                      <span className="text-xl">🔧</span>
                    </motion.div>

                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="inline-block px-4 py-2 bg-gradient-to-r from-yellow-200 to-orange-200 rounded-full mb-4"
                    >
                      <h3 className="text-base font-bold text-yellow-800 font-marathi break-words">
                        {member.position}
                      </h3>
                    </motion.div>
                    
                    <h4 className="text-xl font-semibold text-gray-800 mb-6 font-marathi leading-tight">
                      {member.name}
                    </h4>
                    
                    <motion.a
                      href={`tel:${member.phone}`}
                      whileHover={{ scale: 1.08, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-full font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group/btn"
                    >
                      {/* Shine Effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover/btn:opacity-30"
                        animate={{
                          x: ['-100%', '200%'],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          repeatDelay: 1,
                        }}
                      />
                      <motion.div
                        animate={{ rotate: [0, 15, 0, -15, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <FaPhone className="text-xs relative z-10" />
                      </motion.div>
                      <span className="relative z-10">{member.phone}</span>
                    </motion.a>
                  </div>

                  {/* Bottom Decorative Bar */}
                  <motion.div
                    className="h-2 bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400"
                    animate={{
                      backgroundPosition: ['100% 50%', '0% 50%', '100% 50%'],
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

      {/* Office Contact Section - Fixed Marathi Text */}
      <section className="py-20 bg-gradient-to-b from-orange-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            viewport={{ once: true }}
            className="relative max-w-4xl mx-auto"
          >
            <div className="absolute inset-0 overflow-hidden rounded-3xl">
              <motion.div 
                className="absolute top-0 left-0 w-96 h-96 bg-yellow-200 rounded-full opacity-20 blur-3xl"
                animate={{ 
                  x: [0, 50, 0],
                  y: [0, 30, 0],
                  scale: [1, 1.2, 1]
                }}
                transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
              />
              <motion.div 
                className="absolute bottom-0 right-0 w-96 h-96 bg-orange-200 rounded-full opacity-20 blur-3xl"
                animate={{ 
                  x: [0, -50, 0],
                  y: [0, -30, 0],
                  scale: [1, 1.2, 1]
                }}
                transition={{ repeat: Infinity, duration: 8, ease: "easeInOut", delay: 1 }}
              />
            </div>

            <div className="relative bg-gradient-to-br from-yellow-50 via-orange-50 to-white rounded-3xl shadow-2xl overflow-hidden border border-orange-100">
              <div className="p-8 md:p-12 text-center">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.6, type: "spring", bounce: 0.5 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-full shadow-lg mb-6"
                >
                  <motion.span 
                    className="text-4xl"
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  >
                    📞
                  </motion.span>
                </motion.div>

                <motion.h3 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="text-3xl md:text-4xl font-bold mb-8 font-marathi bg-gradient-to-r from-orange-600 to-yellow-600 bg-clip-text text-transparent"
                >
                  {t('teamPage.officeContactTitle')}
                </motion.h3>

                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 flex-wrap">
                  <motion.a
                    href="tel:+917620650052"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-3 px-6 py-4 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group w-full sm:w-auto justify-center"
                  >
                    <motion.div
                      animate={{ rotate: [0, 15, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                      <FaPhone className="text-orange-600 text-xl group-hover:text-orange-700" />
                    </motion.div>
                    <span className="font-bold text-gray-800 text-base sm:text-lg whitespace-nowrap">+91 7620650052</span>
                  </motion.a>

                  <div className="hidden sm:block w-px h-12 bg-gradient-to-b from-transparent via-orange-300 to-transparent"></div>

                  <motion.a
                    href="mailto:gpshedgewadi@gmail.com"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-3 px-6 py-4 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group w-full sm:w-auto justify-center"
                  >
                    <motion.span
                      animate={{ y: [0, -5, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="text-2xl"
                    >
                      ✉️
                    </motion.span>
                    <span className="font-bold text-gray-800 text-base sm:text-lg break-all">gpshedgewadi@gmail.com</span>
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default TeamPage
