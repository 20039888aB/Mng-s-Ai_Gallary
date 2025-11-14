import { Pool } from 'pg'
import bcryptjs from 'bcryptjs'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

// Get current directory
const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Load environment variables manually
try {
  const envPath = join(__dirname, '..', '.env.local')
  const envFile = readFileSync(envPath, 'utf-8')
  envFile.split('\n').forEach(line => {
    const trimmedLine = line.trim()
    if (trimmedLine && !trimmedLine.startsWith('#')) {
      const [key, ...valueParts] = trimmedLine.split('=')
      if (key && valueParts.length > 0) {
        const value = valueParts.join('=').trim()
        process.env[key.trim()] = value
      }
    }
  })
} catch (error) {
  console.log('⚠️  Could not load .env.local, using environment variables')
}

// Check if DATABASE_URL is set
if (!process.env.DATABASE_URL) {
  console.error('❌ Error: DATABASE_URL is not set!')
  console.log('')
  console.log('Please add this to your .env.local file:')
  console.log('DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/Ai_Gallary')
  console.log('')
  console.log('Replace YOUR_PASSWORD with your PostgreSQL password')
  process.exit(1)
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
})

async function createAdmin() {
  let client
  try {
    console.log('🔌 Connecting to PostgreSQL database...')
    client = await pool.connect()
    console.log('✅ Connected to PostgreSQL')
    // Initialize database tables first
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(30) UNIQUE NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(10) DEFAULT 'user' CHECK (role IN ('admin', 'user')),
        avatar TEXT,
        is_active BOOLEAN DEFAULT true,
        reset_password_token VARCHAR(255),
        reset_password_expire TIMESTAMP,
        last_login TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    console.log('✅ Connected to PostgreSQL')

    // Admin credentials
    const adminUsername = 'Mngola'
    const adminEmail = 'fmngolaonyango@gmail.com'
    const adminPassword = 'Mng@2609'

    // Check if admin already exists
    const existingAdmin = await client.query(
      `SELECT * FROM users WHERE username = $1 OR email = $2`,
      [adminUsername, adminEmail]
    )

    if (existingAdmin.rows.length > 0) {
      console.log('⚠️  Admin user already exists!')
      console.log(`Username: ${existingAdmin.rows[0].username}`)
      console.log(`Email: ${existingAdmin.rows[0].email}`)
      console.log(`Role: ${existingAdmin.rows[0].role}`)
      process.exit(0)
    }

    // Hash password
    const salt = await bcryptjs.genSalt(12)
    const hashedPassword = await bcryptjs.hash(adminPassword, salt)

    // Create admin user
    const result = await client.query(
      `INSERT INTO users (username, email, password, role, is_active, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
       RETURNING id, username, email, role`,
      [adminUsername, adminEmail, hashedPassword, 'admin', true]
    )

    const adminUser = result.rows[0]

    console.log('🎉 Admin user created successfully!')
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    console.log('📧 Email:', adminEmail)
    console.log('👤 Username:', adminUsername)
    console.log('🔑 Password:', adminPassword)
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
    console.log('')
    console.log('⚠️  IMPORTANT: Please change the admin password after first login!')
    console.log('🔒 Keep these credentials secure and never commit them to git.')

  } catch (error) {
    console.error('❌ Error creating admin user:', error.message)
    
    if (error.code === '23505') {
      console.log('⚠️  User with this username or email already exists')
    } else if (error.code === 'ECONNREFUSED' || error.message.includes('connect')) {
      console.error('')
      console.error('❌ Cannot connect to PostgreSQL database!')
      console.error('')
      console.error('Please check:')
      console.error('1. PostgreSQL is running')
      console.error('2. DATABASE_URL is correct in .env.local')
      console.error('3. Database "Ai_Gallary" exists')
      console.error('4. User "postgres" has access')
      console.error('')
      console.error('Current DATABASE_URL:', process.env.DATABASE_URL ? 'Set (hidden)' : 'NOT SET')
    } else if (error.message.includes('database') && error.message.includes('does not exist')) {
      console.error('')
      console.error('❌ Database "Ai_Gallary" does not exist!')
      console.error('')
      console.error('Please create it:')
      console.error('  psql -U postgres')
      console.error('  CREATE DATABASE "Ai_Gallary";')
    }
  } finally {
    if (client) {
      client.release()
    }
    await pool.end()
    console.log('📊 Database connection closed')
    process.exit(0)
  }
}

// Run the script
createAdmin()
