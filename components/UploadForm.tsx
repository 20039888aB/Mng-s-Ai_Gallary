'use client'

import { useState, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { CldUploadWidget } from 'next-cloudinary'
import Image from 'next/image'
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
  Loader2
} from 'lucide-react'
import axios from 'axios'

interface UploadedImage {
  public_id: string
  secure_url: string
  width: number
  height: number
  format: string
  bytes: number
  created_at: string
  resource_type: string
  display_name: string
}

interface PhotoData {
  title: string
  description: string
  location: string
  tags: string[]
  dateOriginal: string
  imageUrl: string
  publicId: string
  thumbnailUrl: string
  dimensions: {
    width: number
    height: number
  }
  fileSize: number
  format: string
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
    imageUrl: '',
    publicId: '',
    thumbnailUrl: '',
    dimensions: { width: 0, height: 0 },
    fileSize: 0,
    format: ''
  })
  const [tagInput, setTagInput] = useState('')
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Handle successful upload to Cloudinary
  const handleUploadSuccess = useCallback((result: any) => {
    if (result.event === 'success') {
      const imageData: UploadedImage = result.info
      setUploadedImages(prev => [...prev, imageData])
      
      // Set form data for the first image
      if (uploadedImages.length === 0) {
        setFormData(prev => ({
          ...prev,
          imageUrl: imageData.secure_url,
          publicId: imageData.public_id,
          thumbnailUrl: imageData.secure_url.replace('/upload/', '/upload/w_400,h_300,c_fill/'),
          dimensions: {
            width: imageData.width,
            height: imageData.height
          },
          fileSize: imageData.bytes,
          format: imageData.format,
          title: imageData.display_name || 'Untitled Photo'
        }))
      }
      
      setError('')
      setSuccess('Image uploaded successfully!')
    }
  }, [uploadedImages.length])

  // Handle upload error
  const handleUploadError = useCallback((error: any) => {
    console.error('Upload error:', error)
    setError('Upload failed. Please try again.')
    setSuccess('')
  }, [])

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
    
    if (!formData.imageUrl || !formData.title.trim()) {
      setError('Please upload an image and provide a title')
      return
    }

    setSaving(true)
    setError('')

    try {
      const response = await axios.post('/api/photos', {
        ...formData,
        uploadedBy: session?.user?.id
      })

      if (response.data.success) {
        setSuccess('Photo saved successfully!')
        setTimeout(() => {
          router.push('/')
        }, 1500)
      }
    } catch (error: any) {
      console.error('Save error:', error)
      setError(error.response?.data?.message || 'Failed to save photo')
    } finally {
      setSaving(false)
    }
  }

  // Select different uploaded image
  const selectImage = (imageIndex: number) => {
    const selectedImage = uploadedImages[imageIndex]
    setCurrentImageIndex(imageIndex)
    setFormData(prev => ({
      ...prev,
      imageUrl: selectedImage.secure_url,
      publicId: selectedImage.public_id,
      thumbnailUrl: selectedImage.secure_url.replace('/upload/', '/upload/w_400,h_300,c_fill/'),
      dimensions: {
        width: selectedImage.width,
        height: selectedImage.height
      },
      fileSize: selectedImage.bytes,
      format: selectedImage.format,
      title: selectedImage.display_name || 'Untitled Photo'
    }))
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
            Share your beautiful moments with the world. Upload high-quality images and add details to make them shine.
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
            <CldUploadWidget
              uploadPreset="unsigned_preset"
              options={{
                multiple: true,
                maxFiles: 5,
                resourceType: 'image',
                folder: 'felix-gallery',
                transformation: [
                  { quality: 'auto' },
                  { fetch_format: 'auto' }
                ]
              }}
              onUpload={handleUploadSuccess}
              onError={handleUploadError}
            >
              {({ open }) => (
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => open()}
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
                </motion.div>
              )}
            </CldUploadWidget>
          ) : (
            <div className="space-y-6">
              {/* Uploaded Images Preview */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {uploadedImages.map((image, index) => (
                  <motion.div
                    key={image.public_id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    onClick={() => selectImage(index)}
                    className={`relative cursor-pointer rounded-lg overflow-hidden ${
                      currentImageIndex === index ? 'ring-2 ring-primary-500' : ''
                    }`}
                  >
                    <Image
                      src={image.secure_url}
                      alt="Uploaded image"
                      width={200}
                      height={150}
                      className="w-full h-32 object-cover"
                    />
                    {currentImageIndex === index && (
                      <div className="absolute inset-0 bg-primary-500/20 flex items-center justify-center">
                        <CheckCircle className="w-6 h-6 text-primary-400" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Add more images button */}
              <CldUploadWidget
                uploadPreset="unsigned_preset"
                options={{
                  multiple: true,
                  maxFiles: 5 - uploadedImages.length,
                  resourceType: 'image',
                  folder: 'felix-gallery'
                }}
                onUpload={handleUploadSuccess}
                onError={handleUploadError}
              >
                {({ open }) => (
                  <motion.button
                    type="button"
                    onClick={() => open()}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full p-4 border border-dashed border-white/30 rounded-lg text-white/70 hover:text-white hover:border-primary-400 transition-colors duration-200"
                  >
                    + Add More Images ({uploadedImages.length}/5)
                  </motion.button>
                )}
              </CldUploadWidget>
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
              <h2 className="text-xl font-semibold text-white mb-6">
                Photo Details
              </h2>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
                  {/* Title */}
                  <div>
                    <label className="block text-white font-medium mb-2">
                      Title *
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => handleInputChange('title', e.target.value)}
                      className="input-field"
                      placeholder="Enter photo title"
                      required
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-white font-medium mb-2">
                      Description
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      rows={4}
                      className="input-field resize-none"
                      placeholder="Tell the story behind this photo..."
                    />
                  </div>

                  {/* Location */}
                  <div>
                    <label className="block text-white font-medium mb-2 flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      Location
                    </label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      className="input-field"
                      placeholder="Where was this photo taken?"
                    />
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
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
                        {formData.tags.map((tag, index) => (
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

                  {/* Image Info */}
                  <div className="p-4 bg-white/5 rounded-lg">
                    <h4 className="text-white font-medium mb-2">Image Information</h4>
                    <div className="space-y-1 text-sm text-white/70">
                      <div>Dimensions: {formData.dimensions.width} × {formData.dimensions.height}</div>
                      <div>Size: {(formData.fileSize / 1024 / 1024).toFixed(2)} MB</div>
                      <div>Format: {formData.format?.toUpperCase()}</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error/Success Messages */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-4 bg-red-500/20 border border-red-500/30 rounded-lg flex items-center space-x-2 text-red-300"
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
              className="p-4 bg-green-500/20 border border-green-500/30 rounded-lg flex items-center space-x-2 text-green-300"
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
                disabled={saving || !formData.title.trim()}
                className="btn-primary flex items-center space-x-2"
              >
                {saving ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Upload className="w-5 h-5" />
                )}
                <span>{saving ? 'Saving...' : 'Save Photo'}</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </motion.div>
  )
}

export default UploadForm