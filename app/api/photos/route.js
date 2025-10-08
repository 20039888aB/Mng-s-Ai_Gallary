import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import dbConnect from '../../../lib/dbConnect'
import Photo from '../../../models/Photo'

export async function GET(request) {
  try {
    await dbConnect()

    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit')) || 20
    const skip = parseInt(searchParams.get('skip')) || 0
    const category = searchParams.get('category')
    const search = searchParams.get('search')
    const featured = searchParams.get('featured')

    let query = { status: 'active', isPublic: true }

    // Add category filter
    if (category && category !== 'all') {
      query.tags = { $in: [category] }
    }

    // Add search filter
    if (search) {
      const searchRegex = new RegExp(search, 'i')
      query.$or = [
        { title: searchRegex },
        { description: searchRegex },
        { tags: { $in: [searchRegex] } },
        { location: searchRegex }
      ]
    }

    // Add featured filter
    if (featured === 'true') {
      query.isFeatured = true
    }

    const photos = await Photo.find(query)
      .sort({ dateUploaded: -1 })
      .skip(skip)
      .limit(limit)
      .populate('uploadedBy', 'username avatar')
      .lean()

    // Get total count for pagination
    const total = await Photo.countDocuments(query)

    return NextResponse.json({
      success: true,
      data: photos,
      pagination: {
        total,
        limit,
        skip,
        hasMore: skip + limit < total
      }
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
    const session = await getServerSession()
    
    if (!session) {
      return NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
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
      format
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
      uploadedBy: session.user.id,
      isPublic: true,
      status: 'active'
    }

    const photo = new Photo(photoData)
    await photo.save()

    // Populate uploadedBy for response
    await photo.populate('uploadedBy', 'username avatar')

    return NextResponse.json({
      success: true,
      message: 'Photo uploaded successfully',
      data: photo
    }, { status: 201 })
  } catch (error) {
    console.error('Upload photo error:', error)

    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message)
      return NextResponse.json(
        { success: false, message: 'Validation error', errors: validationErrors },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, message: 'Failed to save photo' },
      { status: 500 }
    )
  }
}