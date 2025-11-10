import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaLeaf, FaHandsHelping, FaGraduationCap, FaHeart } from 'react-icons/fa'

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const features = [
    {
      icon: <FaLeaf />,
      title: 'निसर्ग समृद्ध',
      description: 'हिरवळ, पाण्याचे स्त्रोत आणि नैसर्गिक सौंदर्य',
    },
    {
      icon: <FaHandsHelping />,
      title: 'एकजुटी',
      description: 'समुदायातील लोक एकमेकांच्या मदतीसाठी सदैव तयार',
    },
    {
      icon: <FaGraduationCap />,
      title: 'शिक्षण',
      description: 'दर्जेदार शिक्षण पुरवणाऱ्या शाळा',
    },
    {
      icon: <FaHeart />,
      title: 'संस्कृती',
      description: 'पारंपरिक मराठी जीवनशैली आणि सण-उत्सव',
    },
  ]

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-orange-50 via-yellow-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">आमच्याबद्दल माहिती</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1000"
                alt="गाव"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary-500 rounded-full opacity-20 blur-2xl"></div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-3xl font-bold text-gray-800 mb-6">
              शेडगेवाडी - निसर्गाच्या सान्निध्यात
            </h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              शेडगेवाडी हे महाराष्ट्रातील सांगली जिल्ह्यातील शिराळा तालुक्याच्या हृदयस्थानी वसलेले एक सुंदर आणि शांततामय गाव आहे. या गावाचे वैशिष्ट्य म्हणजे ते निसर्गाने समृद्ध असून हिरवळ, पाण्याचे स्त्रोत आणि नैसर्गिक सौंदर्य येथे सहज पाहायला मिळते.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              गावातील लोक मुख्यत्वे कृषी आणि संबंधित उपक्रमांमध्ये गुंतलेले आहेत. शेतीसह विविध लहान उद्योग आणि हस्तकला या भागातील लोकांच्या जीवनाचा भाग आहेत.
            </p>

            {/* Location Info - Clean Background */}
            <div className="bg-gradient-to-br from-orange-100 via-orange-50 to-green-100 p-6 rounded-2xl shadow-lg border-2 border-orange-200">
              <h4 className="font-bold text-gray-800 mb-4 text-xl">स्थान</h4>
              <ul className="space-y-3 text-gray-700 font-medium">
                <li className="flex items-center"><span className="text-2xl mr-3">📍</span> शिराळा मुख्यालयापासून: 27 कि.मी.</li>
                <li className="flex items-center"><span className="text-2xl mr-3">📍</span> सांगली जिल्हा मुख्यालयापासून: 90 कि.मी.</li>
                <li className="flex items-center"><span className="text-2xl mr-3">📍</span> चांदोली–कराड–मलकापूर रस्त्यावर</li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white text-2xl mb-4 shadow-lg">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h4>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1 }}
            className="bg-gradient-to-br from-primary-500 to-primary-600 text-white p-8 rounded-2xl shadow-xl"
          >
            <h3 className="text-2xl font-bold mb-4">🎯 दृष्टी</h3>
            <p className="leading-relaxed">
              शेडगेवाडी – निसर्गासोबत, संस्कृतीसह आणि शाश्वत विकासाच्या मार्गावर एक आदर्श गाव बनवणे, जिथे प्रत्येक रहिवासी सुखी, शिक्षित आणि प्रगतीशील जीवन जगतो.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="bg-gradient-to-br from-secondary-500 to-secondary-600 text-white p-8 rounded-2xl shadow-xl"
          >
            <h3 className="text-2xl font-bold mb-4">🚀 ध्येय</h3>
            <p className="leading-relaxed">
              गावातील प्रत्येक नागरिकाला उत्कृष्ट सेवा देऊन शेडगेवाडीचा सर्वांगीण व शाश्वत विकास साधणे हेच आमचे ध्येय आहे.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
