import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../../lib/auth'
import cloudinary, { compressImage, getFileSizeMB } from '../../../lib/cloudinary'
import dbConnect from '../../../lib/dbConnect'
import Photo from '../../../lib/photo'

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions)
    
    // Only admin users can upload
    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized. Admin access required.' },
        { status: 403 }
      )
    }

    await dbConnect()

    const formData = await request.formData()
    const file = formData.get('file')
    const title = formData.get('title') || 'Untitled Photo'
    const description = formData.get('description') || ''
    const tagsString = formData.get('tags')
    const tags = tagsString ? (typeof tagsString === 'string' ? JSON.parse(tagsString) : tagsString) : []
    const location = formData.get('location') || ''
    const dateOriginal = formData.get('dateOriginal') || null
    const dimensionsString = formData.get('dimensions')
    const dimensions = dimensionsString ? (typeof dimensionsString === 'string' ? JSON.parse(dimensionsString) : dimensionsString) : {}
    const fileSize = parseInt(formData.get('fileSize') || '0')
    const format = formData.get('format') || ''

    if (!file || !(file instanceof Blob)) {
      return NextResponse.json(
        { success: false, message: 'No file provided or invalid file type' },
        { status: 400 }
      )
    }

    if (!title || !title.trim()) {
      return NextResponse.json(
        { success: false, message: 'Title is required' },
        { status: 400 }
      )
    }

    if (!location || !location.trim()) {
      return NextResponse.json(
        { success: false, message: 'Location is required' },
        { status: 400 }
      )
    }

    // Convert file to buffer
    const bytes = await file.arrayBuffer()
    let buffer = Buffer.from(bytes)
    const originalSize = buffer.length

    // Compress image if it's large (over 2MB)
    const maxSizeBeforeCompression = 2 * 1024 * 1024 // 2MB
    if (originalSize > maxSizeBeforeCompression && file.type?.startsWith('image/')) {
      console.log(`📦 Compressing image: ${getFileSizeMB(originalSize)}MB`)
      try {
        buffer = await compressImage(buffer, {
          maxWidth: 1920,
          maxHeight: 1920,
          quality: 85,
          format: file.type?.includes('png') ? 'png' : 'jpeg'
        })
        console.log(`✅ Compressed to: ${getFileSizeMB(buffer.length)}MB (${Math.round((1 - buffer.length / originalSize) * 100)}% reduction)`)
      } catch (compressionError) {
        console.warn('⚠️ Compression failed, using original:', compressionError.message)
        // Continue with original buffer if compression fails
      }
    }

    // Upload to Cloudinary with optimized settings
    const uploadResult = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        {
          folder: 'mngs-ai-gallery',
          resource_type: 'auto',
          quality: 'auto:good', // Better compression
          format: 'auto',
          eager: [
            { width: 1920, height: 1080, crop: 'limit', quality: 'auto:good' },
            { width: 1280, height: 720, crop: 'limit', quality: 'auto:good' },
            { width: 640, height: 480, crop: 'limit', quality: 'auto:good' }
          ],
        },
        (error, result) => {
          if (error) reject(error)
          else resolve(result)
        }
      ).end(buffer)
    })

    // Save photo to database
    const photoData = {
      title: title.trim(),
      description: description.trim(),
      imageUrl: uploadResult.secure_url,
      publicId: uploadResult.public_id,
      thumbnailUrl: uploadResult.secure_url.replace('/upload/', '/upload/w_400,h_300,c_fill/'),
      tags: Array.isArray(tags) ? tags : [],
      location: location.trim(),
      dateOriginal: dateOriginal ? new Date(dateOriginal) : null,
      dimensions: {
        width: dimensions.width || uploadResult.width,
        height: dimensions.height || uploadResult.height,
      },
      fileSize: fileSize || uploadResult.bytes,
      format: format || uploadResult.format,
      uploadedBy: parseInt(session.user.id),
    }

    const photo = await Photo.create(photoData)

    return NextResponse.json({
      success: true,
      message: 'Photo uploaded successfully',
      data: {
        id: photo.id,
        title: photo.title,
        imageUrl: photo.image_url,
        publicId: photo.public_id,
      },
    }, { status: 201 })
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json(
      { success: false, message: error.message || 'Failed to upload photo' },
      { status: 500 }
    )
  }
}

