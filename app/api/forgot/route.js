import { NextResponse } from 'next/server'
import dbConnect from '../../../lib/dbConnect'
import User from '../../../models/User'
import transporter, { getPasswordResetEmailTemplate } from '../../../lib/mailer'

export async function POST(request) {
  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json(
        { success: false, message: 'Email is required' },
        { status: 400 }
      )
    }

    await dbConnect()

    // Find user by email
    const user = await User.findOne({ email: email.toLowerCase() })
    
    if (!user) {
      // Don't reveal if email exists or not for security
      return NextResponse.json({
        success: true,
        message: 'If an account with that email exists, you will receive a password reset link.'
      })
    }

    // Generate reset token
    const resetToken = user.generatePasswordResetToken()
    await user.save()

    // Create reset link
    const resetLink = `${process.env.NEXT_PUBLIC_BASE_URL}/reset/${resetToken}`

    // Send email
    const emailTemplate = getPasswordResetEmailTemplate(user.username, resetLink)
    
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: user.email,
      subject: 'Password Reset - Felix Life Gallery',
      html: emailTemplate.html,
      text: emailTemplate.text,
    })

    return NextResponse.json({
      success: true,
      message: 'If an account with that email exists, you will receive a password reset link.'
    })
  } catch (error) {
    console.error('Forgot password error:', error)
    
    return NextResponse.json(
      { success: false, message: 'Failed to process password reset request' },
      { status: 500 }
    )
  }
}