import { NextResponse } from 'next/server'
import dbConnect from '../../../../lib/dbConnect'
import User from '../../../../models/User'

export async function POST(request) {
  try {
    const body = await request.json()
    const { username, email, password, secret, role = 'user' } = body

    // Verify admin secret
    if (secret !== process.env.ADMIN_REGISTER_SECRET) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized - Invalid admin secret' },
        { status: 401 }
      )
    }

    // Validate required fields
    if (!username || !email || !password) {
      return NextResponse.json(
        { success: false, message: 'Username, email, and password are required' },
        { status: 400 }
      )
    }

    // Validate password strength
    if (password.length < 6) {
      return NextResponse.json(
        { success: false, message: 'Password must be at least 6 characters long' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: 'Please provide a valid email address' },
        { status: 400 }
      )
    }

    await dbConnect()

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { username }]
    })

    if (existingUser) {
      const field = existingUser.email === email ? 'email' : 'username'
      return NextResponse.json(
        { success: false, message: `User with this ${field} already exists` },
        { status: 409 }
      )
    }

    // Create new user
    const userData = {
      username: username.trim(),
      email: email.toLowerCase().trim(),
      password,
      role: role || 'user',
      isActive: true,
    }

    const user = new User(userData)
    await user.save()

    // Return user data without password
    const userResponse = {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
      createdAt: user.createdAt,
    }

    return NextResponse.json(
      {
        success: true,
        message: 'User created successfully',
        user: userResponse,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Registration error:', error)

    // Handle mongoose validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message)
      return NextResponse.json(
        { success: false, message: 'Validation error', errors: validationErrors },
        { status: 400 }
      )
    }

    // Handle duplicate key errors
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0]
      return NextResponse.json(
        { success: false, message: `User with this ${field} already exists` },
        { status: 409 }
      )
    }

    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}