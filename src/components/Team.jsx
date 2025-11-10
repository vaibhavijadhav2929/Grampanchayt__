import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useLanguage } from '../contexts/LanguageContext'
import { FaPhone } from 'react-icons/fa'

const Team = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })
  
  const { t } = useLanguage()

  const team = [
    {
      nameKey: 'teamPage.officialsNames.sarpanch',
      positionKey: 'team.sarpanch',
      phone: '+91 94203 39720',
      gradient: 'from-orange-500 to-red-600',
      image: '/imges/Sarpanch-img.webp',
    },
    {
      nameKey: 'teamPage.officialsNames.upSarpanch',
      positionKey: 'team.upSarpanch',
      phone: '+91 96890 69663',
      gradient: 'from-orange-400 to-amber-600',
      image: '/imges/Upsarpanch.webp',
    },
    {
      nameKey: 'teamPage.officialsNames.gpOfficer',
      positionKey: 'team.gpOfficer',
      phone: '+91 7620650052',
      gradient: 'from-yellow-500 to-orange-600',
      image: '/imges/ग्रामपंचायत-अधिकारी.webp',
    },
    {
      nameKey: 'teamPage.officialsNames.revenueOfficer',
      positionKey: 'team.revenueOfficer',
      phone: '+91 9039739870',
      gradient: 'from-yellow-400 to-yellow-600',
      image: '/imges/MahasulAdhikari.webp',
    },
  ]

  return (
    <section id="team" className="py-20 bg-gradient-to-b from-white via-orange-50/20 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 font-marathi">
            {t('team.title')}
          </h2>
          <motion.div 
            className="w-32 h-1.5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 mx-auto rounded-full mb-4"
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
          ></motion.div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto font-marathi">
            {t('team.subtitle')}
          </p>
        </motion.div>

        {/* Team Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.nameKey}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.15,
                ease: "easeOut"
              }}
              whileHover={{ 
                y: -12, 
                transition: { duration: 0.3 }
              }}
              className="relative group"
            >
              {/* Subtle Glow Effect */}
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${member.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`}></div>

              {/* Card Shadow */}
              <div className="absolute inset-0 transform translate-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-full h-full bg-gray-300 opacity-30 blur-lg rounded-3xl"></div>
              </div>

              {/* Main Card */}
              <div className="relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
                {/* Top Accent Bar */}
                <div className={`h-1.5 bg-gradient-to-r ${member.gradient}`}></div>
                
                {/* Photo Section */}
                <div className="p-6 pb-4">
                  <div className="relative overflow-hidden rounded-2xl aspect-[3/4] bg-gray-100">
                    <motion.img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover object-top"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                    />
                    {/* Subtle Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-t ${member.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                  </div>
                </div>

                {/* Info Section */}
                <div className="px-6 pb-6 text-center">
                  {/* Divider */}
                  <div className={`w-12 h-0.5 bg-gradient-to-r ${member.gradient} mx-auto mb-3`}></div>
                  
                  {/* Position */}
                  <h3 className={`text-xl font-bold mb-2 font-marathi bg-gradient-to-r ${member.gradient} bg-clip-text text-transparent`}>
                    {t(member.positionKey)}
                  </h3>
                  
                  {/* Name */}
                  <h4 className="text-base font-semibold text-gray-700 mb-4 font-marathi leading-tight">
                    {t(member.nameKey)}
                  </h4>
                  
                  {/* Phone Button */}
                  <motion.a
                    href={`tel:${member.phone}`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`inline-flex items-center justify-center space-x-2 px-5 py-2.5 bg-gradient-to-r ${member.gradient} text-white rounded-full font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-300`}
                  >
                    <FaPhone className="text-xs" />
                    <span>{member.phone}</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  )
}

export default Team
