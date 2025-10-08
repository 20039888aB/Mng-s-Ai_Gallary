import mongoose from 'mongoose'
import bcryptjs from 'bcryptjs'
import dotenv from 'dotenv'

// Load environment variables
dotenv.config({ path: '.env.local' })

// User schema (inline for script)
const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['admin', 'user'],
    default: 'user',
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

// Hash password before saving
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next()
  
  try {
    const salt = await bcryptjs.genSalt(12)
    this.password = await bcryptjs.hash(this.password, salt)
    next()
  } catch (error) {
    next(error)
  }
})

const User = mongoose.models.User || mongoose.model('User', UserSchema)

async function createAdmin() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })

    console.log('✅ Connected to MongoDB')

    // Check if admin already exists
    const existingAdmin = await User.findOne({ 
      $or: [
        { username: 'admin' },
        { email: 'admin@felixgallery.com' }
      ]
    })

    if (existingAdmin) {
      console.log('⚠️  Admin user already exists!')
      console.log(`Username: ${existingAdmin.username}`)
      console.log(`Email: ${existingAdmin.email}`)
      process.exit(0)
    }

    // Create admin user
    const adminUser = new User({
      username: 'admin',
      email: 'admin@felixgallery.com',
      password: 'admin123456', // Change this in production!
      role: 'admin',
      isActive: true,
    })

    await adminUser.save()

    console.log('🎉 Admin user created successfully!')
    console.log('📧 Email: admin@felixgallery.com')
    console.log('👤 Username: admin')
    console.log('🔑 Password: admin123456')
    console.log('')
    console.log('⚠️  IMPORTANT: Please change the admin password after first login!')
    console.log('🔒 For production, update the password in this script before running.')

  } catch (error) {
    console.error('❌ Error creating admin user:', error.message)
    
    if (error.code === 11000) {
      console.log('⚠️  User with this username or email already exists')
    }
  } finally {
    await mongoose.disconnect()
    console.log('📊 Database connection closed')
    process.exit(0)
  }
}

// Run the script
createAdmin()