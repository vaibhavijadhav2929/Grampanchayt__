import { motion } from 'framer-motion'

const InfiniteScroll = () => {
  // Historical figures images
  const images = [
    { src: '/imges/जिजाऊ.png', name: 'जिजाऊ' },
    { src: '/imges/छत्रपती-संभाजी-महाराज.png', name: 'छ. संभाजी महाराज' },
    { src: '/imges/तुकाराम-महाराज.png', name: 'तुकाराम महाराज' },
    { src: '/imges/शहाजीराजे-भोसले.png', name: 'शहाजीराजे भोसले' },
    { src: '/imges/shahu-maharj.png', name: 'शाहू महाराज' },
    { src: '/imges/maharj.png', name: 'शिवाजी महाराज' },
    { src: '/imges/gandiji.png', name: 'महात्मा गांधी' },
    { src: '/imges/ambedkar.png', name: 'डॉ. बाबासाहेब आंबेडकर' },
  ]

  // Duplicate images 3 times for seamless infinite scroll
  const allImages = [...images, ...images, ...images]

  return (
    <div className="relative bg-gradient-to-r from-orange-600 via-orange-500 to-green-600 py-6 md:py-8 overflow-hidden">
      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-700 via-yellow-400 to-green-700" />
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
            backgroundSize: '25px 25px'
          }}
        />
      </div>

      {/* Center Text Banner */}
      <div className="relative z-10 text-center mb-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center space-x-3 bg-white/95 backdrop-blur-sm px-6 md:px-10 py-3 md:py-4 rounded-full shadow-2xl border-2 border-white"
        >
          <motion.img 
            src="/imges/FLAG.png" 
            alt="Flag" 
            className="w-8 h-8 md:w-12 md:h-12"
            animate={{ rotate: [-5, 5, -5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <div>
            <h2 className="text-xl md:text-3xl font-bold bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">
              मुख्यांत | माहिती
            </h2>
            <p className="text-xs md:text-sm text-orange-700 font-semibold hidden md:block">
              आयाच्याचेयात पदाधिकारी
            </p>
          </div>
          <motion.img 
            src="/imges/FLAG.png" 
            alt="Flag" 
            className="w-8 h-8 md:w-12 md:h-12"
            animate={{ rotate: [5, -5, 5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </div>

      {/* Infinite Scrolling Images Container */}
      <div className="relative overflow-hidden">
        <motion.div 
          className="flex space-x-4 md:space-x-8"
          animate={{
            x: [0, -2400] // Adjust based on total width
          }}
          transition={{
            x: {
              duration: 40,
              repeat: Infinity,
              ease: "linear",
            }
          }}
        >
          {allImages.map((img, index) => (
            <motion.div
              key={`img-${index}`}
              className="flex-shrink-0 group relative cursor-pointer"
              whileHover={{ scale: 1.15, zIndex: 50 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative">
                {/* Glow Effect */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-yellow-300 via-orange-400 to-green-400 rounded-full blur-md opacity-60 group-hover:opacity-100 transition-opacity"
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [0, 180, 360]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
                
                {/* Image */}
                <img
                  src={img.src}
                  alt={img.name}
                  className="relative w-20 h-20 md:w-28 md:h-28 rounded-full object-cover border-4 border-white shadow-2xl transition-all duration-300 ring-2 ring-yellow-300 group-hover:ring-4 group-hover:ring-yellow-400"
                />
                
                {/* Name Tooltip - Shows on Hover */}
                <div className="absolute -bottom-10 md:-bottom-14 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-r from-orange-600 to-green-600 text-white px-4 py-2 rounded-full shadow-xl text-xs md:text-sm font-bold whitespace-nowrap z-50 pointer-events-none">
                  {img.name}
                  <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-orange-600 rotate-45" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Gradient Fade Edges */}
      <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-orange-600 to-transparent pointer-events-none z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-green-600 to-transparent pointer-events-none z-10" />
      
      {/* Decorative Bottom Border */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-700 via-yellow-400 to-green-700" />
    </div>
  )
}

export default InfiniteScroll
