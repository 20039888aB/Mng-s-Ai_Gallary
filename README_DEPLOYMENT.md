# 🚀 Quick Start - Mng's AI Gallery

## Admin Credentials

**Username:** `admin`  
**Email:** `admin@mngsai.com`  
**Password:** `MngsAI2024!Secure`

⚠️ **Change password after first login!**

## Setup Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   - Copy `.env.example` to `.env.local`
   - Add your PostgreSQL `DATABASE_URL`
   - Add your Cloudinary credentials
   - Your `NEXTAUTH_SECRET` is already set

3. **Create admin user:**
   ```bash
   npm run create-admin
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

5. **Deploy to production:**
   - Push to GitHub
   - Deploy on Vercel/Railway/Render
   - Add environment variables
   - Run `npm run create-admin` on production database

## Database Setup

Use any PostgreSQL provider:
- **Neon** (Free): https://neon.tech
- **Supabase** (Free): https://supabase.com
- **Railway** (Free): https://railway.app

Connection string format:
```
postgresql://user:password@host:port/database?sslmode=require
```

## Full Documentation

See `DEPLOYMENT.md` for complete deployment guide.

