import { Pool } from 'pg'

const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  throw new Error(
    'Please define the DATABASE_URL environment variable inside .env.local'
  )
}

// Create a connection pool
const pool = new Pool({
  connectionString,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
})

// Handle pool errors
pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err)
  process.exit(-1)
})

// Global is used here to maintain a cached connection across hot reloads
let cached = global.pgPool

if (!cached) {
  cached = global.pgPool = { pool, promise: null }
}

// Initialize database tables
async function initDatabase() {
  const client = await pool.connect()
  try {
    // Create users table
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(30) UNIQUE NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(10) DEFAULT 'user' CHECK (role IN ('admin', 'user')),
        avatar TEXT,
        nickname VARCHAR(50),
        bio TEXT,
        description TEXT,
        is_active BOOLEAN DEFAULT true,
        reset_password_token VARCHAR(255),
        reset_password_expire TIMESTAMP,
        last_login TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Add profile columns if they don't exist (for existing databases)
    await client.query(`
      DO $$ 
      BEGIN
        IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='users' AND column_name='nickname') THEN
          ALTER TABLE users ADD COLUMN nickname VARCHAR(50);
        END IF;
        IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='users' AND column_name='bio') THEN
          ALTER TABLE users ADD COLUMN bio TEXT;
        END IF;
        IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='users' AND column_name='description') THEN
          ALTER TABLE users ADD COLUMN description TEXT;
        END IF;
      END $$;
    `)

    // Create photos table
    await client.query(`
      CREATE TABLE IF NOT EXISTS photos (
        id SERIAL PRIMARY KEY,
        title VARCHAR(100) NOT NULL,
        description TEXT,
        image_url TEXT NOT NULL,
        public_id VARCHAR(255) NOT NULL,
        thumbnail_url TEXT,
        tags TEXT[],
        location VARCHAR(255),
        camera_make VARCHAR(100),
        camera_model VARCHAR(100),
        camera_lens VARCHAR(100),
        camera_aperture VARCHAR(50),
        camera_shutter VARCHAR(50),
        camera_iso VARCHAR(50),
        camera_focal_length VARCHAR(50),
        dimensions_width INTEGER,
        dimensions_height INTEGER,
        file_size BIGINT,
        format VARCHAR(10) CHECK (format IN ('jpg', 'jpeg', 'png', 'webp', 'gif', 'bmp', 'tiff')),
        uploaded_by INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        is_public BOOLEAN DEFAULT true,
        is_featured BOOLEAN DEFAULT false,
        views INTEGER DEFAULT 0,
        likes INTEGER DEFAULT 0,
        download_count INTEGER DEFAULT 0,
        date_original TIMESTAMP,
        date_uploaded TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_modified TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        metadata JSONB DEFAULT '{}',
        colors_dominant TEXT[],
        colors_palette TEXT[],
        folder VARCHAR(255) DEFAULT 'felix-gallery',
        "order" INTEGER DEFAULT 0,
        status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'archived', 'deleted'))
      )
    `)

    // Create indexes
    await client.query(`
      CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
      CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
      CREATE INDEX IF NOT EXISTS idx_users_reset_token ON users(reset_password_token);
      CREATE INDEX IF NOT EXISTS idx_photos_uploaded_by ON photos(uploaded_by);
      CREATE INDEX IF NOT EXISTS idx_photos_date_uploaded ON photos(date_uploaded DESC);
      CREATE INDEX IF NOT EXISTS idx_photos_status ON photos(status);
      CREATE INDEX IF NOT EXISTS idx_photos_is_featured ON photos(is_featured);
      CREATE INDEX IF NOT EXISTS idx_photos_tags ON photos USING GIN(tags);
      CREATE INDEX IF NOT EXISTS idx_photos_title ON photos USING GIN(to_tsvector('english', title));
      CREATE INDEX IF NOT EXISTS idx_photos_description ON photos USING GIN(to_tsvector('english', description));
    `)

    console.log('✅ Database tables initialized successfully')
  } catch (error) {
    console.error('❌ Error initializing database:', error)
    throw error
  } finally {
    client.release()
  }
}

// Connect to the database and initialize tables
async function dbConnect() {
  if (cached.promise) {
    return cached.promise
  }

  cached.promise = (async () => {
    await initDatabase()
    return pool
  })()

  return cached.promise
}

export { pool, initDatabase, dbConnect }
export default pool

