'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { Heart, Eye, Download, Calendar, MapPin } from 'lucide-react'
import ImageLightbox from './ImageLightbox'
import LoadingSpinner from './LoadingSpinner'

// Sample data - replace with actual API call
const samplePhotos = [
  {
    id: '1',
    title: 'Golden Hour Reflection',
    description: 'A beautiful sunset reflecting on the calm lake waters',
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
    views: 1249,
    likes: 89,
    dateOriginal: '2024-01-15',
    location: 'Lake Tahoe, CA',
    aspectRatio: 1.33,
  },
  {
    id: '2',
    title: 'Mountain Peak',
    description: 'Majestic mountain peak piercing through morning clouds',
    imageUrl: 'https://images.unsplash.com/photo-1464822759844-d150b343c800?w=800&h=600&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1464822759844-d150b343c800?w=400&h=300&fit=crop',
    views: 2156,
    likes: 156,
    dateOriginal: '2024-02-20',
    location: 'Swiss Alps',
    aspectRatio: 0.75,
  },
  {
    id: '3',
    title: 'Urban Geometry',
    description: 'Modern architecture creating interesting geometric patterns',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop',
    views: 856,
    likes: 67,
    dateOriginal: '2024-03-10',
    location: 'New York, NY',
    aspectRatio: 1.5,
  },
  {
    id: '4',
    title: 'Ocean Waves',
    description: 'Powerful waves crashing against rocky cliffs',
    imageUrl: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800&h=600&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=400&h=300&fit=crop',
    views: 1834,
    likes: 124,
    dateOriginal: '2024-04-05',
    location: 'Big Sur, CA',
    aspectRatio: 1.2,
  },
  {
    id: '5',
    title: 'Forest Path',
    description: 'A mystical path winding through ancient forest',
    imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
    views: 1567,
    likes: 98,
    dateOriginal: '2024-05-12',
    location: 'Olympic Forest, WA',
    aspectRatio: 0.8,
  },
  {
    id: '6',
    title: 'Desert Dunes',
    description: 'Rolling sand dunes under starlit sky',
    imageUrl: 'https://images.unsplash.com/photo-1420650238332-30a5ad0d3d85?w=800&h=600&fit=crop',
    thumbnailUrl: 'https://images.unsplash.com/photo-1420650238332-30a5ad0d3d85?w=400&h=300&fit=crop',
    views: 923,
    likes: 76,
    dateOriginal: '2024-06-18',
    location: 'Sahara Desert',
    aspectRatio: 1.4,
  },
]

const GalleryContent = () => {
  const [photos, setPhotos] = useState(samplePhotos)
  const [loading, setLoading] = useState(false)
  const [selectedPhoto, setSelectedPhoto] = useState(null)
  const [filter, setFilter] = useState('all')
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  // Load photos (replace with actual API call)
  useEffect(() => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
    }, 1000)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9,
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div ref={ref} id="gallery" className="space-y-8">
      {/* Gallery Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
          Photo <span className="text-gradient animate-text-glow">Gallery</span>
        </h2>
        <p className="text-white/70 max-w-2xl mx-auto">
          Explore a curated collection of stunning photographs capturing life's most beautiful moments
        </p>
      </motion.div>

      {/* Filter Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex justify-center mb-8"
      >
        <div className="flex space-x-2 bg-white/5 backdrop-blur-sm rounded-2xl p-2 border border-white/10">
          {['all', 'nature', 'urban', 'landscape'].map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-xl font-medium transition-all duration-300 capitalize ${
                filter === category
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Masonry Gallery */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            variants={itemVariants}
            whileHover={{ y: -10 }}
            transition={{ duration: 0.3 }}
            className="group cursor-pointer"
            onClick={() => setSelectedPhoto(photo)}
            style={{
              gridRowEnd: `span ${Math.ceil(photo.aspectRatio * 10)}`,
            }}
          >
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 shadow-xl group-hover:shadow-2xl transition-all duration-500">
              {/* Image */}
              <div className="relative aspect-auto">
                <Image
                  src={photo.thumbnailUrl}
                  alt={photo.title}
                  width={400}
                  height={300}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Hover Actions */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="flex space-x-3">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-200"
                    >
                      <Eye className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-200"
                    >
                      <Heart className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-200"
                    >
                      <Download className="w-5 h-5" />
                    </motion.button>
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-4 space-y-2">
                <h3 className="font-semibold text-white text-lg leading-tight">
                  {photo.title}
                </h3>
                
                {photo.description && (
                  <p className="text-white/70 text-sm line-clamp-2">
                    {photo.description}
                  </p>
                )}
                
                {/* Metadata */}
                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <div className="flex items-center space-x-4 text-xs text-white/60">
                    <div className="flex items-center space-x-1">
                      <Eye className="w-3 h-3" />
                      <span>{photo.views}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Heart className="w-3 h-3" />
                      <span>{photo.likes}</span>
                    </div>
                  </div>
                  
                  {photo.location && (
                    <div className="flex items-center space-x-1 text-xs text-white/60">
                      <MapPin className="w-3 h-3" />
                      <span>{photo.location}</span>
                    </div>
                  )}
                </div>
                
                {photo.dateOriginal && (
                  <div className="flex items-center space-x-1 text-xs text-white/50">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(photo.dateOriginal).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Load More Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="flex justify-center pt-8"
      >
        <button className="btn-primary">
          Load More Photos
        </button>
      </motion.div>

      {/* Lightbox */}
      {selectedPhoto && (
        <ImageLightbox
          photo={selectedPhoto}
          photos={photos}
          onClose={() => setSelectedPhoto(null)}
          onNext={(nextPhoto) => setSelectedPhoto(nextPhoto)}
          onPrev={(prevPhoto) => setSelectedPhoto(prevPhoto)}
        />
      )}
    </div>
  )
}

export default GalleryContent