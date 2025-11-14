import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../../lib/auth'
import dbConnect from '../../../lib/dbConnect'
import Photo from '../../../lib/photo'

export async function GET(request) {
  try {
    // Protect API - only admin can access photos
    const session = await getServerSession(authOptions)
    
    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized. Admin access required.' },
        { status: 403 }
      )
    }

    await dbConnect()

    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit')) || 20
    const skip = parseInt(searchParams.get('skip')) || 0
    const category = searchParams.get('category')
    const search = searchParams.get('search')
    const featured = searchParams.get('featured')

    const result = await Photo.find({
      limit,
      skip,
      category,
      search,
      featured,
      status: 'active',
      isPublic: true,
    })

    // Transform data to match frontend expectations
    const photos = result.photos.map(photo => ({
      id: photo.id,
      title: photo.title,
      description: photo.description,
      imageUrl: photo.image_url,
      publicId: photo.public_id,
      thumbnailUrl: photo.thumbnail_url,
      tags: photo.tags || [],
      location: photo.location,
      camera: {
        make: photo.camera_make,
        model: photo.camera_model,
        lens: photo.camera_lens,
        settings: {
          aperture: photo.camera_aperture,
          shutter: photo.camera_shutter,
          iso: photo.camera_iso,
          focalLength: photo.camera_focal_length,
        },
      },
      dimensions: {
        width: photo.dimensions_width,
        height: photo.dimensions_height,
      },
      fileSize: photo.file_size,
      format: photo.format,
      uploadedBy: {
        id: photo.uploaded_by,
        username: photo.uploaded_by_username,
        avatar: photo.uploaded_by_avatar,
      },
      isPublic: photo.is_public,
      isFeatured: photo.is_featured,
      views: photo.views,
      likes: photo.likes,
      downloadCount: photo.download_count,
      dateOriginal: photo.date_original,
      dateUploaded: photo.date_uploaded,
      lastModified: photo.last_modified,
      status: photo.status,
    }))

    return NextResponse.json({
      success: true,
      data: photos,
      pagination: result,
    })
  } catch (error) {
    console.error('Get photos error:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to fetch photos' },
      { status: 500 }
    )
  }
}

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions)
    
    // Only admin users can upload photos
    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized. Admin access required.' },
        { status: 403 }
      )
    }

    await dbConnect()

    const body = await request.json()
    const {
      title,
      description,
      imageUrl,
      publicId,
      thumbnailUrl,
      tags,
      location,
      dateOriginal,
      dimensions,
      fileSize,
      format,
      camera,
    } = body

    // Validate required fields
    if (!title || !imageUrl || !publicId) {
      return NextResponse.json(
        { success: false, message: 'Title, image URL, and public ID are required' },
        { status: 400 }
      )
    }

    // Create new photo
    const photoData = {
      title: title.trim(),
      description: description?.trim() || '',
      imageUrl,
      publicId,
      thumbnailUrl: thumbnailUrl || imageUrl,
      tags: tags || [],
      location: location?.trim() || '',
      dateOriginal: dateOriginal ? new Date(dateOriginal) : undefined,
      dimensions: dimensions || {},
      fileSize: fileSize || 0,
      format: format || '',
      camera: camera || {},
      uploadedBy: parseInt(session.user.id),
    }

    const photo = await Photo.create(photoData)

    // Transform response
    const photoResponse = {
      id: photo.id,
      title: photo.title,
      description: photo.description,
      imageUrl: photo.image_url,
      publicId: photo.public_id,
      thumbnailUrl: photo.thumbnail_url,
      tags: photo.tags || [],
      location: photo.location,
      uploadedBy: {
        id: photo.uploaded_by,
        username: photo.uploaded_by_username,
        avatar: photo.uploaded_by_avatar,
      },
      dateUploaded: photo.date_uploaded,
    }

    return NextResponse.json({
      success: true,
      message: 'Photo uploaded successfully',
      data: photoResponse,
    }, { status: 201 })
  } catch (error) {
    console.error('Upload photo error:', error)

    return NextResponse.json(
      { success: false, message: error.message || 'Failed to save photo' },
      { status: 500 }
    )
  }
}
