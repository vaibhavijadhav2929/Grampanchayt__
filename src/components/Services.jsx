import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  FaFileAlt, 
  FaHome, 
  FaHeartbeat, 
  FaTint, 
  FaBolt, 
  FaBook, 
  FaShieldAlt, 
  FaMoneyCheckAlt 
} from 'react-icons/fa'

const Services = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const services = [
    {
      icon: <FaFileAlt />,
      title: 'जन्म-मृत्यू प्रमाणपत्र',
      description: 'जन्म आणि मृत्यू प्रमाणपत्रांसाठी ऑनलाइन अर्ज',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: <FaHome />,
      title: 'गृहनिर्माण योजना',
      description: 'प्रधानमंत्री आवास योजना आणि इतर गृहनिर्माण योजनांसाठी अर्ज',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: <FaHeartbeat />,
      title: 'आरोग्य सेवा',
      description: 'प्राथमिक आरोग्य केंद्र, लसीकरण आणि आरोग्य तपासणी सुविधा',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: <FaTint />,
      title: 'पाणी पुरवठा',
      description: 'स्वच्छ पिण्याच्या पाण्याची व्यवस्था आणि पाणी कनेक्शन सेवा',
      color: 'from-cyan-500 to-cyan-600',
    },
    {
      icon: <FaBolt />,
      title: 'वीज कनेक्शन',
      description: 'नवीन वीज कनेक्शन आणि वीज संबंधी तक्रारींचे निराकरण',
      color: 'from-yellow-500 to-yellow-600',
    },
    {
      icon: <FaBook />,
      title: 'शिक्षण सहाय्य',
      description: 'शिष्यवृत्ती, मिड-डे मील आणि शैक्षणिक सुविधांची माहिती',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: <FaShieldAlt />,
      title: 'सामाजिक सुरक्षा',
      description: 'वृद्धावस्था पेन्शन, अपंगत्व पेन्शन आणि इतर सामाजिक योजना',
      color: 'from-indigo-500 to-indigo-600',
    },
    {
      icon: <FaMoneyCheckAlt />,
      title: 'कर व परवाने',
      description: 'मालमत्ता कर, व्यावसायिक परवाना आणि इतर कर संबंधी सेवा',
      color: 'from-pink-500 to-pink-600',
    },
  ]

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 font-marathi">
            आमच्या सेवा
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            ग्रामपंचायत नागरिकांसाठी विविध सेवा पुरवते
          </p>
        </motion.div>

        {/* Infographic Style with Central Logo */}
        <div className="relative max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
            {/* Left Side - 4 Boxes */}
            <div className="w-full lg:flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.slice(0, 4).map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, x: -50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, x: 5 }}
                  className="relative group"
                >
                  {/* Connecting line to center */}
                  <div className="absolute top-1/2 right-0 w-8 h-0.5 bg-gradient-to-r from-gray-300 to-transparent opacity-50 hidden lg:block"></div>
                  
                  {/* Card */}
                  <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border-2 border-gray-100 hover:border-gray-200">
                    {/* Circular Icon */}
                    <div className="flex justify-center mb-4">
                      <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${service.color} flex items-center justify-center text-white text-3xl shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-all duration-300`}>
                        {service.icon}
                      </div>
                    </div>
                    
                    {/* Title */}
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center font-marathi">
                      {service.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-gray-600 text-base leading-relaxed text-center font-marathi">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Center Circle with Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="hidden lg:flex flex-shrink-0"
            >
              <div className="relative">
                {/* Outer rotating ring */}
                <div className="absolute inset-0 rounded-full border-4 border-dashed border-orange-300 animate-spin-slow" style={{ animationDuration: '20s' }}></div>
                
                {/* Main circle */}
                <div className="w-48 h-48 rounded-full bg-gradient-to-br from-orange-400 via-red-400 to-pink-400 flex items-center justify-center shadow-2xl relative overflow-hidden">
                  {/* Inner glow */}
                  <div className="absolute inset-2 rounded-full bg-white flex items-center justify-center shadow-inner p-4">
                    {/* Logo Image */}
                    <img 
                      src="/imges/भाटशिरगांव.png" 
                      alt="ग्राम पंचायत शेडगेवाडी" 
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Side - 4 Boxes */}
            <div className="w-full lg:flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.slice(4, 8).map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, x: 50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, x: -5 }}
                  className="relative group"
                >
                  {/* Connecting line to center */}
                  <div className="absolute top-1/2 left-0 w-8 h-0.5 bg-gradient-to-l from-gray-300 to-transparent opacity-50 hidden lg:block"></div>
                  
                  {/* Card */}
                  <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border-2 border-gray-100 hover:border-gray-200">
                    {/* Circular Icon */}
                    <div className="flex justify-center mb-4">
                      <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${service.color} flex items-center justify-center text-white text-3xl shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-all duration-300`}>
                        {service.icon}
                      </div>
                    </div>
                    
                    {/* Title */}
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center font-marathi">
                      {service.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-gray-600 text-base leading-relaxed text-center font-marathi">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Services
