# 🐘 PostgreSQL Migration Complete!

Your gallery has been successfully migrated from MongoDB to PostgreSQL.

## ✅ What's Been Changed

1. **Database:** MongoDB → PostgreSQL
2. **Models:** Mongoose schemas → PostgreSQL tables
3. **API Routes:** Updated to use PostgreSQL
4. **Admin Script:** Updated to create admin in PostgreSQL
5. **Image Upload:** Backend API endpoint created

## 📊 Database Schema

### Users Table
- `id` (SERIAL PRIMARY KEY)
- `username` (VARCHAR, UNIQUE)
- `email` (VARCHAR, UNIQUE)
- `password` (VARCHAR, hashed)
- `role` (VARCHAR: 'admin' or 'user')
- `avatar` (TEXT)
- `is_active` (BOOLEAN)
- `reset_password_token` (VARCHAR)
- `reset_password_expire` (TIMESTAMP)
- `last_login` (TIMESTAMP)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

### Photos Table
- `id` (SERIAL PRIMARY KEY)
- `title` (VARCHAR)
- `description` (TEXT)
- `image_url` (TEXT)
- `public_id` (VARCHAR)
- `thumbnail_url` (TEXT)
- `tags` (TEXT[])
- `location` (VARCHAR)
- Camera metadata fields
- Dimensions, file size, format
- `uploaded_by` (INTEGER, FK to users)
- `is_public` (BOOLEAN)
- `is_featured` (BOOLEAN)
- `views`, `likes`, `download_count` (INTEGER)
- `date_original`, `date_uploaded`, `last_modified` (TIMESTAMP)
- `metadata` (JSONB)
- `colors_dominant`, `colors_palette` (TEXT[])
- `folder` (VARCHAR)
- `order` (INTEGER)
- `status` (VARCHAR: 'active', 'archived', 'deleted')

## 🔑 Admin Credentials

**Username:** `admin`  
**Email:** `admin@mngsai.com`  
**Password:** `MngsAI2024!Secure`

## 🚀 Next Steps

1. **Set up PostgreSQL database:**
   - Local PostgreSQL, or
   - Cloud provider (Neon, Supabase, Railway, etc.)

2. **Update `.env.local`:**
   ```env
   DATABASE_URL=postgresql://user:password@host:port/database?sslmode=require
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Create admin user:**
   ```bash
   npm run create-admin
   ```

5. **Start development:**
   ```bash
   npm run dev
   ```

## 📝 API Endpoints

### Authentication
- `POST /api/auth/[...nextauth]` - Login (NextAuth)
- `POST /api/auth/register` - Disabled (403)
- `POST /api/forgot` - Password reset request
- `POST /api/reset` - Password reset

### Photos
- `GET /api/photos` - Get all photos (admin only)
- `POST /api/photos` - Create photo (admin only)
- `POST /api/upload` - Upload image file (admin only)

## 🔒 Security

- Only admin users can login
- All routes protected
- Registration disabled
- Admin-only access to gallery

## 📚 Files Changed

- `lib/db.js` - PostgreSQL connection pool
- `lib/dbConnect.js` - Database initialization
- `lib/user.js` - User model (PostgreSQL)
- `lib/photo.js` - Photo model (PostgreSQL)
- `app/api/**` - All API routes updated
- `scripts/create-admin.mjs` - Admin creation script

## 🎯 Ready to Deploy!

Your gallery is now ready for deployment. See `DEPLOYMENT.md` for complete instructions.

