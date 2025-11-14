'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

const heroImages = [
  {
    src: '/images/15 hours 4k Abstract Fast Moving Relaxing Sci-fi Light Tunnel Screen saver Seamless Loop Animation.jpeg',
    alt: 'Abstract sci-fi light tunnel',
    overlay: 'from-blue-900/60 via-purple-900/40 to-orange-900/60'
  },
  {
    src: '/images/AI Chatbot Mobile App - Sakib Al Hasan.jpeg',
    alt: 'AI Chatbot mobile app design',
    overlay: 'from-slate-900/70 via-blue-900/50 to-cyan-900/60'
  },
  {
    src: '/images/download (8).jpeg',
    alt: 'Digital art visualization',
    overlay: 'from-purple-900/60 via-orange-900/40 to-red-900/60'
  },
  {
    src: '/images/download (9).jpeg',
    alt: 'Creative design artwork',
    overlay: 'from-slate-900/70 via-orange-900/40 to-blue-900/60'
  }
]

const HeroBackgroundSlideshow = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % heroImages.length
      )
    }, 3000) // Change every 3 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentImageIndex}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <Image
            src={heroImages[currentImageIndex].src}
            alt={heroImages[currentImageIndex].alt}
            fill
            className="object-cover"
            priority={currentImageIndex === 0}
            quality={90}
            sizes="100vw"
          />
          
          {/* Dynamic overlay based on image */}
          <div className={`absolute inset-0 bg-gradient-to-br ${heroImages[currentImageIndex].overlay}`} />
          
          {/* Additional overlay for text readability */}
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
      </AnimatePresence>

      {/* Subtle particle effect overlay */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.1, 0.8, 0.1],
              scale: [0.5, 1.5, 0.5],
            }}
            transition={{
              duration: Math.random() * 8 + 6,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Image indicator dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentImageIndex 
                ? 'bg-white scale-125' 
                : 'bg-white/40 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export default HeroBackgroundSlideshow
