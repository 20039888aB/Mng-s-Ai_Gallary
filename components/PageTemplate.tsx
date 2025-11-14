'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'
import Image from 'next/image'

interface PageTemplateProps {
  title: string
  subtitle?: string
  backgroundImage: string
  children: ReactNode
  className?: string
}

export default function PageTemplate({
  title,
  subtitle,
  backgroundImage,
  children,
  className = '',
}: PageTemplateProps) {
  return (
    <div className={`relative min-h-screen overflow-hidden ${className}`}>
      {/* Background Image with Overlay */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-purple-900/90 to-slate-900/95 z-10" />
        <Image
          src={backgroundImage}
          alt="Background"
          fill
          className="object-cover opacity-30"
          priority
          unoptimized
        />
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-accent-500/10 animate-pulse" />
      </div>

      {/* Content */}
      <div className="relative z-20 py-12 px-4">
        <div className="container mx-auto max-w-7xl">
          {/* Title Section with Tadaa Effect - Optimized */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              transition: {
                duration: 0.4,
                ease: "easeOut"
              }
            }}
            className="text-center mb-12"
          >
            <h1
              className="text-5xl md:text-7xl font-display font-bold mb-4 animate-tadaa"
              style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #a78bfa 50%, #ec4899 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'drop-shadow(0 0 30px rgba(167, 139, 250, 0.5))',
              }}
            >
              {title}
            </h1>
            {subtitle && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ 
                  opacity: 1,
                  transition: { delay: 0.2, duration: 0.3 }
                }}
                className="text-xl md:text-2xl text-white/70 font-light"
              >
                {subtitle}
              </motion.p>
            )}
          </motion.div>

          {/* Glass Morphism Content Container - Optimized */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: 1,
              transition: { duration: 0.3 }
            }}
            className="backdrop-blur-glass rounded-3xl p-6 md:p-8 lg:p-12 border border-white/20 shadow-2xl"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(20px) saturate(180%)',
              WebkitBackdropFilter: 'blur(20px) saturate(180%)',
            }}
          >
            {children}
          </motion.div>
        </div>
      </div>

      {/* Floating decorative elements - Reduced for performance */}
      <div className="fixed inset-0 pointer-events-none z-10">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-32 h-32 rounded-full bg-gradient-to-br from-primary-500/10 to-accent-500/10 blur-3xl"
            initial={{
              x: `${20 + i * 25}%`,
              y: `${15 + i * 20}%`,
            }}
            animate={{
              x: [`${20 + i * 25}%`, `${25 + i * 25}%`, `${20 + i * 25}%`],
              y: [`${15 + i * 20}%`, `${20 + i * 20}%`, `${15 + i * 20}%`],
            }}
            transition={{
              duration: 15 + i * 3,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  )
}

