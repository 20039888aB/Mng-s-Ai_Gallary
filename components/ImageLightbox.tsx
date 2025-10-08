'use client'

import { useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight, Heart, Download, Share, MapPin, Calendar } from 'lucide-react'

interface Photo {
  id: string
  title: string
  description?: string
  imageUrl: string
  views: number
  likes: number
  dateOriginal?: string
  location?: string
}

interface ImageLightboxProps {
  photo: Photo
  photos: Photo[]
  onClose: () => void
  onNext: (photo: Photo) => void
  onPrev: (photo: Photo) => void
}

const ImageLightbox = ({ photo, photos, onClose, onNext, onPrev }: ImageLightboxProps) => {
  const currentIndex = photos.findIndex(p => p.id === photo.id)
  const isFirst = currentIndex === 0
  const isLast = currentIndex === photos.length - 1

  // Handle keyboard navigation
  const handleKeyPress = useCallback((e: KeyboardEvent) => {
    switch (e.key) {
      case 'Escape':
        onClose()
        break
      case 'ArrowLeft':
        if (!isFirst) {
          onPrev(photos[currentIndex - 1])
        }
        break
      case 'ArrowRight':
        if (!isLast) {
          onNext(photos[currentIndex + 1])
        }
        break
    }
  }, [currentIndex, isFirst, isLast, onClose, onNext, onPrev, photos])

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress)
    document.body.style.overflow = 'hidden'
    
    return () => {
      document.removeEventListener('keydown', handleKeyPress)
      document.body.style.overflow = 'unset'
    }
  }, [handleKeyPress])

  const handleNext = () => {
    if (!isLast) {
      onNext(photos[currentIndex + 1])
    }
  }

  const handlePrev = () => {
    if (!isFirst) {
      onPrev(photos[currentIndex - 1])
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-50 flex items-center justify-center"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-sm cursor-pointer"
        />

        {/* Content */}
        <div className="relative z-10 w-full h-full flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative max-w-6xl w-full max-h-[90vh] bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="absolute top-0 left-0 right-0 z-20 p-6 bg-gradient-to-b from-black/50 to-transparent">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <h3 className="text-xl font-semibold text-white">{photo.title}</h3>
                  <div className="text-white/60 text-sm">
                    {currentIndex + 1} of {photos.length}
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white hover:bg-white/20 transition-colors duration-200"
                    title="Like"
                  >
                    <Heart className="w-5 h-5" />
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white hover:bg-white/20 transition-colors duration-200"
                    title="Download"
                  >
                    <Download className="w-5 h-5" />
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white hover:bg-white/20 transition-colors duration-200"
                    title="Share"
                  >
                    <Share className="w-5 h-5" />
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onClose}
                    className="p-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white hover:bg-white/20 transition-colors duration-200"
                    title="Close (Esc)"
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Image Container */}
            <div className="relative w-full h-full flex items-center justify-center">
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="relative max-w-full max-h-full"
              >
                <Image
                  src={photo.imageUrl}
                  alt={photo.title}
                  width={1200}
                  height={800}
                  className="max-w-full max-h-[70vh] object-contain rounded-lg"
                  priority
                />
              </motion.div>
            </div>

            {/* Navigation Arrows */}
            <AnimatePresence>
              {!isFirst && (
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handlePrev}
                  className="absolute left-6 top-1/2 -translate-y-1/2 p-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white hover:bg-white/20 transition-all duration-200"
                  title="Previous (Arrow Left)"
                >
                  <ChevronLeft className="w-6 h-6" />
                </motion.button>
              )}
              
              {!isLast && (
                <motion.button
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleNext}
                  className="absolute right-6 top-1/2 -translate-y-1/2 p-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white hover:bg-white/20 transition-all duration-200"
                  title="Next (Arrow Right)"
                >
                  <ChevronRight className="w-6 h-6" />
                </motion.button>
              )}
            </AnimatePresence>

            {/* Footer Info */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
              <div className="space-y-3">
                {photo.description && (
                  <p className="text-white/90 text-lg leading-relaxed max-w-3xl">
                    {photo.description}
                  </p>
                )}
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6 text-sm text-white/70">
                    <div className="flex items-center space-x-1">
                      <Heart className="w-4 h-4" />
                      <span>{photo.likes} likes</span>
                    </div>
                    
                    {photo.location && (
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{photo.location}</span>
                      </div>
                    )}
                    
                    {photo.dateOriginal && (
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(photo.dateOriginal).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="text-xs text-white/50">
                    Press ESC to close, arrow keys to navigate
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

export default ImageLightbox