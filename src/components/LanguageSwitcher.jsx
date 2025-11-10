import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LanguageSwitcher = () => {
  const [currentLang, setCurrentLang] = useState('marathi')
  const [isOpen, setIsOpen] = useState(false)

  const languages = [
    { code: 'marathi', label: 'मराठी', flag: '🇮🇳' },
    { code: 'english', label: 'English', flag: '🇬🇧' }
  ]

  const currentLanguage = languages.find(lang => lang.code === currentLang) || languages[0]

  const handleLanguageChange = (langCode) => {
    setCurrentLang(langCode)
    setIsOpen(false)
    // Here you can add logic to change website language
    // For now, it just shows an alert
    if (langCode === 'english') {
      alert('English version coming soon! / इंग्रजी आवृत्ती लवकरच येत आहे!')
    }
  }

  return (
    <div className="fixed top-6 right-6 z-50">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        className="relative"
      >
        {/* Main Button */}
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-orange-500 to-green-500 text-white rounded-full p-4 shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 flex items-center gap-2"
        >
          <span className="text-2xl">{currentLanguage.flag}</span>
          <span className="font-bold text-lg font-marathi hidden sm:inline">{currentLanguage.label}</span>
          <motion.span
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="text-xl"
          >
            ▼
          </motion.span>
        </motion.button>

        {/* Language Options */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="absolute top-full right-0 mt-2 bg-white rounded-2xl shadow-2xl overflow-hidden border-2 border-orange-200"
            >
              {languages.map((lang, index) => (
                <motion.button
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang.code)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ backgroundColor: '#FFF7ED', x: 5 }}
                  className={`
                    w-full px-6 py-4 flex items-center gap-3 transition-all duration-300
                    ${currentLang === lang.code ? 'bg-orange-100 text-orange-600' : 'text-gray-700'}
                  `}
                >
                  <span className="text-2xl">{lang.flag}</span>
                  <span className="font-bold text-lg font-marathi whitespace-nowrap">{lang.label}</span>
                  {currentLang === lang.code && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="ml-auto text-orange-600"
                    >
                      ✓
                    </motion.span>
                  )}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pulsing Ring Animation */}
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-500 to-green-500 opacity-30"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0, 0.3]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.div>
    </div>
  )
}

export default LanguageSwitcher
