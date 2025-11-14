import { v2 as cloudinary } from 'cloudinary'

// Verify required environment variables are set
const requiredEnvVars = [
  'CLOUDINARY_CLOUD_NAME',
  'CLOUDINARY_API_KEY',
  'CLOUDINARY_API_SECRET'
]

const missingVars = requiredEnvVars.filter(varName => !process.env[varName])

if (missingVars.length > 0) {
  console.error('Missing required Cloudinary environment variables:', missingVars.join(', '))
  throw new Error('Missing required Cloudinary configuration')
}

// Configure Cloudinary
try {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'duy2cxyu5',
    api_key: process.env.CLOUDINARY_API_KEY || '913673958446632',
    api_secret: process.env.CLOUDINARY_API_SECRET || '5pCpbK1zsr2t-yRUPPv2xne7Fx0',
    secure: true,
  })
  console.log('✅ Cloudinary configured successfully')
} catch (error) {
  console.error('❌ Failed to configure Cloudinary:', error)
  throw error
}

export default cloudinary

// Utility functions for image transformations
export const getOptimizedImageUrl = (publicId, options = {}) => {
  const {
    width = 800,
    height = 600,
    crop = 'fill',
    quality = 'auto',
    format = 'auto',
    ...otherOptions
  } = options

  return cloudinary.url(publicId, {
    width,
    height,
    crop,
    quality,
    format,
    ...otherOptions,
  })
}

export const getThumbnailUrl = (publicId) => {
  return cloudinary.url(publicId, {
    width: 400,
    height: 300,
    crop: 'fill',
    quality: 'auto',
    format: 'auto',
  })
}

export const getFullSizeUrl = (publicId) => {
  return cloudinary.url(publicId, {
    quality: 'auto',
    format: 'auto',
  })
}

// Upload image with progress tracking and compression
export const uploadImageWithProgress = async (file, options = {}) => {
  return new Promise((resolve, reject) => {
    const uploadOptions = {
      folder: 'mngs-ai-gallery',
      resource_type: 'auto',
      quality: 'auto:good', // Better compression
      format: 'auto',
      eager: [
        { width: 1920, height: 1080, crop: 'limit', quality: 'auto:good' },
        { width: 1280, height: 720, crop: 'limit', quality: 'auto:good' },
        { width: 640, height: 480, crop: 'limit', quality: 'auto:good' }
      ],
      ...options,
    }

    cloudinary.uploader.upload(file, uploadOptions, (error, result) => {
      if (error) {
        reject(error)
      } else {
        resolve(result)
      }
    })
  })
}

// Compress image buffer using sharp (server-side)
export const compressImage = async (buffer, options = {}) => {
  try {
    const sharp = (await import('sharp')).default
    
    const {
      maxWidth = 1920,
      maxHeight = 1920,
      quality = 85,
      format = 'jpeg'
    } = options

    const image = sharp(buffer)
    const metadata = await image.metadata()

    // Calculate new dimensions maintaining aspect ratio
    let width = metadata.width
    let height = metadata.height

    if (width > maxWidth || height > maxHeight) {
      const ratio = Math.min(maxWidth / width, maxHeight / height)
      width = Math.round(width * ratio)
      height = Math.round(height * ratio)
    }

    // Compress the image
    const compressedBuffer = await image
      .resize(width, height, {
        fit: 'inside',
        withoutEnlargement: true
      })
      .toFormat(format, {
        quality,
        mozjpeg: format === 'jpeg',
        webp: format === 'webp'
      })
      .toBuffer()

    return compressedBuffer
  } catch (error) {
    console.error('Image compression error:', error)
    // Return original buffer if compression fails
    return buffer
  }
}

// Get file size in MB
export const getFileSizeMB = (bytes) => {
  return (bytes / (1024 * 1024)).toFixed(2)
}
