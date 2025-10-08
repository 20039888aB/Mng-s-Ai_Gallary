'use client'

import { motion } from 'framer-motion'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { Camera, Upload, ArrowDown, Sparkles } from 'lucide-react'

const HeroSection = () => {
  const { data: session } = useSession()

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Animated elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-1/4 right-1/4 w-32 h-32 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-xl"
        />
        <motion.div
          animate={{
            rotate: [360, 0],
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute bottom-1/3 left-1/4 w-24 h-24 bg-gradient-to-r from-pink-500/10 to-yellow-500/10 rounded-full blur-xl"
        />
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-4xl mx-auto"
        >
          {/* Main heading */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative mb-6"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-4 leading-tight">
              <span className="block">Capturing</span>
              <span className="text-gradient">Life's Moments</span>
            </h1>
            
            {/* Decorative sparkles */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-4 -right-4 md:-top-8 md:-right-8"
            >
              <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-yellow-400 opacity-70" />
            </motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              className="absolute -bottom-4 -left-4 md:-bottom-8 md:-left-8"
            >
              <Sparkles className="w-4 h-4 md:w-6 md:h-6 text-blue-400 opacity-50" />
            </motion.div>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl lg:text-2xl text-white/80 mb-8 max-w-2xl mx-auto font-light leading-relaxed"
          >
            A stunning gallery where every photograph tells a story and every story deserves to be beautifully presented.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex justify-center items-center space-x-8 mb-10 text-sm md:text-base"
          >
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">250+</div>
              <div className="text-white/60">Photos</div>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">12</div>
              <div className="text-white/60">Collections</div>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">2K+</div>
              <div className="text-white/60">Views</div>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            {session ? (
              <>
                <Link href="/upload" className="btn-primary flex items-center space-x-2 group">
                  <Upload className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                  <span>Upload Photos</span>
                </Link>
                <Link href="#gallery" className="btn-ghost flex items-center space-x-2">
                  <Camera className="w-5 h-5" />
                  <span>View Gallery</span>
                </Link>
              </>
            ) : (
              <>
                <Link href="/login" className="btn-primary flex items-center space-x-2">
                  <Camera className="w-5 h-5" />
                  <span>Explore Gallery</span>
                </Link>
                <Link href="#preview" className="btn-ghost">
                  <span>See Preview</span>
                </Link>
              </>
            )}
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="flex flex-col items-center space-y-2"
          >
            <span className="text-white/60 text-sm">Discover amazing photos</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-5 h-5 text-white/60" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating camera icon */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ 
          duration: 6, 
          repeat: Infinity, 
          ease: 'easeInOut' 
        }}
        className="absolute top-1/4 right-8 hidden lg:block"
      >
        <div className="w-16 h-16 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl flex items-center justify-center">
          <Camera className="w-8 h-8 text-white/40" />
        </div>
      </motion.div>
    </section>
  )
}

export default HeroSection