import { v2 as cloudinary } from 'cloudinary'

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
})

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

// Upload image with progress tracking
export const uploadImageWithProgress = async (file, options = {}) => {
  return new Promise((resolve, reject) => {
    const uploadOptions = {
      folder: 'felix-gallery',
      resource_type: 'auto',
      quality: 'auto',
      format: 'auto',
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