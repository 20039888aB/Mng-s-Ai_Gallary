'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import imageCompression from 'browser-image-compression'
import { 
  Upload, 
  Camera, 
  X, 
  MapPin, 
  Calendar, 
  Tag, 
  FileImage,
  CheckCircle,
  AlertCircle,
  Loader2,
  ImageIcon,
  FileText
} from 'lucide-react'

interface UploadedImage {
  file: File
  preview: string
  name: string
  size: number
  type: string
}

interface PhotoData {
  title: string
  description: string
  location: string
  tags: string[]
  dateOriginal: string
}

const UploadForm = () => {
  const { data: session } = useSession()
  const router = useRouter()
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([])
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [formData, setFormData] = useState<PhotoData>({
    title: '',
    description: '',
    location: '',
    tags: [],
    dateOriginal: '',
  })
  const [tagInput, setTagInput] = useState('')
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [uploadProgress, setUploadProgress] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Handle file selection with compression
  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setUploading(true)
    setError('')

    try {
      const newImages: UploadedImage[] = []
      
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        if (!file.type.startsWith('image/')) continue

        let processedFile = file
        let preview = URL.createObjectURL(file)

        // Compress image if it's large (over 1MB)
        const maxSizeBeforeCompression = 1 * 1024 * 1024 // 1MB
        if (file.size > maxSizeBeforeCompression) {
          try {
            const options = {
              maxSizeMB: 2, // Maximum file size in MB
              maxWidthOrHeight: 1920, // Maximum width or height
              useWebWorker: true,
              fileType: file.type,
            }

            processedFile = await imageCompression(file, options)
            preview = URL.createObjectURL(processedFile)
            
            console.log(`📦 Compressed: ${(file.size / 1024 / 1024).toFixed(2)}MB → ${(processedFile.size / 1024 / 1024).toFixed(2)}MB`)
          } catch (compressionError) {
            console.warn('Compression failed, using original:', compressionError)
            // Use original file if compression fails
          }
        }

        newImages.push({
          file: processedFile,
          preview,
          name: file.name,
          size: processedFile.size,
          type: processedFile.type,
        })
      }

      setUploadedImages(prev => [...prev, ...newImages])
      
      // Set form data for the first image
      if (uploadedImages.length === 0 && newImages.length > 0) {
        const firstImage = newImages[0]
        const imageName = firstImage.name.replace(/\.[^/.]+$/, '') // Remove extension
        setFormData(prev => ({
          ...prev,
          title: imageName || 'Untitled Photo'
        }))
      }
    } catch (error: any) {
      console.error('File processing error:', error)
      setError('Failed to process images. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  // Remove uploaded image
  const removeImage = (index: number) => {
    setUploadedImages(prev => {
      const newImages = prev.filter((_, i) => i !== index)
      if (currentImageIndex >= newImages.length && newImages.length > 0) {
        setCurrentImageIndex(newImages.length - 1)
      } else if (newImages.length === 0) {
        setCurrentImageIndex(0)
      }
      return newImages
    })
  }

  // Handle form field changes
  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  // Handle tag addition
  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim().toLowerCase())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim().toLowerCase()]
      }))
      setTagInput('')
    }
  }

  // Remove tag
  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }))
  }

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (uploadedImages.length === 0) {
      setError('Please upload at least one image')
      return
    }

    if (!formData.title.trim()) {
      setError('Please provide a title for your photo')
      return
    }

    setSaving(true)
    setError('')
    setUploadProgress(0)

    try {
      // Upload each image
      for (let i = 0; i < uploadedImages.length; i++) {
        const image = uploadedImages[i]
        setUploadProgress(((i + 1) / uploadedImages.length) * 100)

        // Create FormData for upload
        const uploadFormData = new FormData()
        uploadFormData.append('file', image.file)
        uploadFormData.append('title', i === 0 ? formData.title : `${formData.title} (${i + 1})`)
        uploadFormData.append('description', formData.description || '')
        uploadFormData.append('location', formData.location || '')
        uploadFormData.append('tags', JSON.stringify(formData.tags))
        uploadFormData.append('dateOriginal', formData.dateOriginal || '')

        // Get image dimensions
        const img = new window.Image()
        const dimensions = await new Promise<{ width: number; height: number }>((resolve) => {
          img.onload = () => {
            resolve({ width: img.width, height: img.height })
          }
          img.src = image.preview
        })

        uploadFormData.append('dimensions', JSON.stringify(dimensions))
        uploadFormData.append('fileSize', image.size.toString())
        uploadFormData.append('format', image.type.split('/')[1] || 'jpeg')

        // Upload to server
        const uploadResponse = await fetch('/api/upload', {
          method: 'POST',
          body: uploadFormData,
        })

        if (!uploadResponse.ok) {
          const errorData = await uploadResponse.json()
          throw new Error(errorData.message || `Failed to upload image ${i + 1}`)
        }

        const uploadData = await uploadResponse.json()
        if (!uploadData.success) {
          throw new Error(uploadData.message || `Failed to upload image ${i + 1}`)
        }
      }

      setSuccess(`Successfully uploaded ${uploadedImages.length} photo(s)!`)
      setTimeout(() => {
        router.push('/')
        router.refresh()
      }, 2000)
    } catch (error: any) {
      console.error('Upload error:', error)
      setError(error.message || 'Failed to upload photos. Please try again.')
      setUploadProgress(0)
    } finally {
      setSaving(false)
    }
  }

  // Select different uploaded image
  const selectImage = (imageIndex: number) => {
    setCurrentImageIndex(imageIndex)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Camera className="w-16 h-16 text-primary-400 mx-auto mb-4" />
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
            Upload New <span className="text-gradient">Photo</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto">
            Share your beautiful moments. Add a name and location to remember where each photo was taken.
          </p>
        </motion.div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Upload Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="card p-8"
        >
          <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
            <Upload className="w-5 h-5 mr-2" />
            Upload Images
          </h2>

          {uploadedImages.length === 0 ? (
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-white/30 rounded-2xl p-12 text-center cursor-pointer hover:border-primary-400 hover:bg-white/5 transition-all duration-300"
            >
              <FileImage className="w-16 h-16 text-white/40 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                Choose Images to Upload
              </h3>
              <p className="text-white/60 mb-4">
                Drag and drop your images here, or click to browse
              </p>
              <div className="text-sm text-white/50">
                Supports: JPG, PNG, GIF, WebP • Max 10MB per file
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileSelect}
                className="hidden"
              />
            </motion.div>
          ) : (
            <div className="space-y-6">
              {/* Uploaded Images Preview */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {uploadedImages.map((image, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className={`relative cursor-pointer rounded-lg overflow-hidden group ${
                      currentImageIndex === index ? 'ring-2 ring-primary-500' : ''
                    }`}
                    onClick={() => selectImage(index)}
                  >
                    <div className="relative w-full h-32">
                      <Image
                        src={image.preview}
                        alt={`Uploaded image ${index + 1}`}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                      {currentImageIndex === index && (
                        <div className="absolute inset-0 bg-primary-500/20 flex items-center justify-center">
                          <CheckCircle className="w-6 h-6 text-primary-400" />
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          removeImage(index)
                        }}
                        className="absolute top-2 right-2 w-6 h-6 bg-red-500/80 hover:bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-4 h-4 text-white" />
                      </button>
                    </div>
                    <p className="text-xs text-white/70 mt-1 truncate px-1">{image.name}</p>
                  </motion.div>
                ))}
              </div>

              {/* Add more images button */}
              <motion.button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full p-4 border border-dashed border-white/30 rounded-lg text-white/70 hover:text-white hover:border-primary-400 transition-colors duration-200"
              >
                + Add More Images ({uploadedImages.length}/10)
              </motion.button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>
          )}
        </motion.div>

        {/* Form Fields - only show if images are uploaded */}
        <AnimatePresence>
          {uploadedImages.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="card p-8"
            >
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                Photo Details & Location
              </h2>

              <div className="space-y-6">
                {/* Title - Prominent */}
                <div>
                  <label className="block text-white font-semibold mb-2 text-lg">
                    Photo Name / Title *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    className="input-field text-lg"
                    placeholder="Give your photo a memorable name..."
                    required
                  />
                  <p className="text-white/50 text-sm mt-1">This will help you remember this photo in the future</p>
                </div>

                {/* Location - Enhanced */}
                <div>
                  <label className="block text-white font-semibold mb-2 text-lg flex items-center">
                    <MapPin className="w-5 h-5 mr-2 text-primary-400" />
                    Where was this photo taken? *
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    className="input-field text-lg"
                    placeholder="e.g., Nairobi, Kenya | Times Square, New York | Beach at Mombasa..."
                    required
                  />
                  <p className="text-white/50 text-sm mt-1">Add the location so you can remember where this was taken</p>
                </div>

                {/* Description - Enhanced */}
                <div>
                  <label className="block text-white font-semibold mb-2 text-lg">
                    Description / Story
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    rows={5}
                    className="input-field resize-none text-base"
                    placeholder="Tell the story behind this photo... What was happening? Who was there? What made this moment special?"
                  />
                  <p className="text-white/50 text-sm mt-1">Add details to help you remember this moment</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Date Taken */}
                  <div>
                    <label className="block text-white font-medium mb-2 flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      Date Taken
                    </label>
                    <input
                      type="date"
                      value={formData.dateOriginal}
                      onChange={(e) => handleInputChange('dateOriginal', e.target.value)}
                      className="input-field"
                    />
                  </div>

                  {/* Tags */}
                  <div>
                    <label className="block text-white font-medium mb-2 flex items-center">
                      <Tag className="w-4 h-4 mr-1" />
                      Tags
                    </label>
                    <div className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                        className="input-field flex-1"
                        placeholder="Add tags..."
                      />
                      <motion.button
                        type="button"
                        onClick={addTag}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors duration-200"
                      >
                        Add
                      </motion.button>
                    </div>
                    
                    {/* Tag List */}
                    {formData.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {formData.tags.map((tag) => (
                          <motion.span
                            key={tag}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex items-center gap-1 px-3 py-1 bg-primary-500/20 text-primary-300 rounded-full text-sm"
                          >
                            {tag}
                            <button
                              type="button"
                              onClick={() => removeTag(tag)}
                              className="hover:text-white"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </motion.span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Image Info */}
                {uploadedImages[currentImageIndex] && (
                  <div className="p-4 bg-white/5 rounded-lg">
                    <h4 className="text-white font-medium mb-2">Current Image Information</h4>
                    <div className="space-y-1 text-sm text-white/70">
                      <div>File: {uploadedImages[currentImageIndex].name}</div>
                      <div>Size: {(uploadedImages[currentImageIndex].size / 1024 / 1024).toFixed(2)} MB</div>
                      <div>Type: {uploadedImages[currentImageIndex].type}</div>
                      <div>Total Images: {uploadedImages.length}</div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Upload Progress */}
        {saving && uploadProgress > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="card p-6"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-medium">Uploading...</span>
              <span className="text-white/70 text-sm">{Math.round(uploadProgress)}%</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2">
              <motion.div
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${uploadProgress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.div>
        )}

        {/* Error/Success Messages */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-4 bg-red-500/20 border-2 border-red-500/50 rounded-lg flex items-center space-x-2 text-red-300"
            >
              <AlertCircle className="w-5 h-5" />
              <span>{error}</span>
            </motion.div>
          )}

          {success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-4 bg-green-500/20 border-2 border-green-500/50 rounded-lg flex items-center space-x-2 text-green-300"
            >
              <CheckCircle className="w-5 h-5" />
              <span>{success}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Submit Button */}
        <AnimatePresence>
          {uploadedImages.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex justify-end space-x-4"
            >
              <motion.button
                type="button"
                onClick={() => router.back()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-ghost"
                disabled={saving}
              >
                Cancel
              </motion.button>
              
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={saving || !formData.title.trim() || !formData.location.trim()}
                className="btn-primary flex items-center space-x-2"
              >
                {saving ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Uploading...</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-5 h-5" />
                    <span>Upload {uploadedImages.length} Photo{uploadedImages.length > 1 ? 's' : ''}</span>
                  </>
                )}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </motion.div>
  )
}

export default UploadForm

