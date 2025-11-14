import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../../../lib/auth'
import cloudinary, { compressImage, getFileSizeMB } from '../../../../lib/cloudinary'
import dbConnect from '../../../../lib/dbConnect'
import User from '../../../../lib/user'

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user?.role !== 'admin') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized. Admin access required.' },
        { status: 403 }
      )
    }

    await dbConnect()

    const formData = await request.formData()
    const file = formData.get('file')

    if (!file || !(file instanceof Blob)) {
      return NextResponse.json(
        { success: false, message: 'No file uploaded or invalid file type.' },
        { status: 400 }
      )
    }

    // Convert file to buffer
    const bytes = await file.arrayBuffer()
    let buffer = Buffer.from(bytes)
    const originalSize = buffer.length

    // Compress avatar image (always compress avatars for optimal size)
    if (file.type?.startsWith('image/')) {
      console.log(`📦 Compressing avatar: ${getFileSizeMB(originalSize)}MB`)
      try {
        buffer = await compressImage(buffer, {
          maxWidth: 400,
          maxHeight: 400,
          quality: 90,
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
          folder: 'mngs-ai-gallery/avatars',
          resource_type: 'image',
          transformation: [
            { width: 200, height: 200, crop: 'fill', gravity: 'face' },
            { quality: 'auto:good', fetch_format: 'auto' }
          ],
        },
        (error, result) => {
          if (error) reject(error)
          else resolve(result)
        }
      ).end(buffer)
    })

    // Update user avatar in database
    const userId = parseInt(session.user.id)
    const updatedUser = await User.updateAvatar(userId, uploadResult.secure_url)

    if (!updatedUser) {
      return NextResponse.json(
        { success: false, message: 'Failed to update avatar in database.' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Profile picture uploaded successfully',
      data: {
        avatar: uploadResult.secure_url,
        user: updatedUser
      },
    }, { status: 200 })

  } catch (error) {
    console.error('Avatar upload API error:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to upload profile picture', error: error.message },
      { status: 500 }
    )
  }
}

