# 🚀 Deployment Guide - Mng's AI Gallery

Complete guide to deploy your gallery to production.

## 📋 Pre-Deployment Checklist

- [ ] PostgreSQL database set up (local or cloud)
- [ ] Cloudinary account configured
- [ ] Environment variables configured
- [ ] Admin user created
- [ ] Code tested locally
- [ ] GitHub repository ready

## 🔐 Admin Credentials

**Default Admin Account:**
- **Username:** `admin`
- **Email:** `admin@mngsai.com`
- **Password:** `MngsAI2024!Secure`

⚠️ **IMPORTANT:** Change the password immediately after first login!

## 📦 Step 1: Install Dependencies

```bash
npm install
```

This will install:
- PostgreSQL client (`pg`)
- Next.js and React
- NextAuth for authentication
- Cloudinary for image storage
- All other dependencies

## 🗄️ Step 2: Set Up PostgreSQL Database

### Option A: Local PostgreSQL

1. Install PostgreSQL on your machine
2. Create a database:
   ```sql
   CREATE DATABASE mngs_ai_gallery;
   ```
3. Get connection string:
   ```
   postgresql://username:password@localhost:5432/mngs_ai_gallery
   ```

### Option B: Cloud PostgreSQL (Recommended for Production)

**Recommended Providers:**
- **Neon** (Free tier available): https://neon.tech
- **Supabase** (Free tier): https://supabase.com
- **Railway** (Free tier): https://railway.app
- **Render** (Free tier): https://render.com
- **AWS RDS** (Paid)
- **DigitalOcean** (Paid)

**Example (Neon):**
1. Sign up at https://neon.tech
2. Create a new project
3. Copy the connection string
4. It will look like:
   ```
   postgresql://user:password@ep-xxx.region.aws.neon.tech/dbname?sslmode=require
   ```

## ⚙️ Step 3: Environment Variables

Create `.env.local` file:

```env
# NextAuth Configuration
NEXTAUTH_SECRET=e4f9cc17a2b8d54f93ee62c78a1b4f6de3a1c9b8f24e7d1ab93f0cd5a6e2b47c
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_BASE_URL=http://localhost:3000

# PostgreSQL Database
DATABASE_URL=postgresql://username:password@host:port/database?sslmode=require

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Email Configuration (Optional - for password reset)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
EMAIL_FROM=noreply@yourdomain.com
```

**For Production:**
- Update `NEXTAUTH_URL` to your production domain
- Update `NEXT_PUBLIC_BASE_URL` to your production domain
- Use production database connection string

## 👤 Step 4: Create Admin User

```bash
npm run create-admin
```

This will create the admin user with the credentials shown above.

## 🧪 Step 5: Test Locally

```bash
npm run dev
```

Visit `http://localhost:3000` and test:
- [ ] Login with admin credentials
- [ ] Upload a photo
- [ ] View gallery
- [ ] All pages load correctly

## 📤 Step 6: Push to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Mng's AI Gallery"

# Add remote (replace with your repo URL)
git remote add origin https://github.com/yourusername/mngs-ai-gallery.git

# Push to GitHub
git push -u origin main
```

## 🌐 Step 7: Deploy to Production

### Option A: Vercel (Recommended - Easiest)

1. **Sign up** at https://vercel.com
2. **Import** your GitHub repository
3. **Configure Environment Variables:**
   - Go to Project Settings → Environment Variables
   - Add all variables from `.env.local`
   - Update URLs to production domain
4. **Deploy** - Vercel will automatically deploy
5. **Update Database:** Run `npm run create-admin` on your production database

**Vercel automatically:**
- Builds your Next.js app
- Provides HTTPS
- Handles deployments
- Free tier available

### Option B: Railway

1. Sign up at https://railway.app
2. New Project → Deploy from GitHub
3. Add PostgreSQL service
4. Add environment variables
5. Deploy

### Option C: Render

1. Sign up at https://render.com
2. New Web Service → Connect GitHub
3. Add PostgreSQL database
4. Configure environment variables
5. Deploy

### Option D: DigitalOcean App Platform

1. Sign up at https://digitalocean.com
2. Create App → Connect GitHub
3. Add PostgreSQL database
4. Configure environment variables
5. Deploy

## 🔧 Post-Deployment Steps

1. **Update Environment Variables:**
   - Set `NEXTAUTH_URL` to your production URL
   - Set `NEXT_PUBLIC_BASE_URL` to your production URL

2. **Create Admin User:**
   - Connect to your production database
   - Run: `npm run create-admin`

3. **Test Everything:**
   - Login at `/login`
   - Upload photos
   - Verify all features work

4. **Change Admin Password:**
   - Login with default credentials
   - Change password immediately

## 📝 Environment Variables for Production

```env
# Production URLs
NEXTAUTH_URL=https://yourdomain.com
NEXT_PUBLIC_BASE_URL=https://yourdomain.com

# Database (Production)
DATABASE_URL=postgresql://user:pass@host:port/db?sslmode=require

# Cloudinary (Same as development)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Email (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
EMAIL_FROM=noreply@yourdomain.com
```

## 🐛 Troubleshooting

### Database Connection Issues
- Verify `DATABASE_URL` is correct
- Check if database allows connections from your IP
- For cloud databases, ensure SSL is enabled

### Authentication Issues
- Verify `NEXTAUTH_SECRET` is set
- Check `NEXTAUTH_URL` matches your domain
- Clear browser cookies and try again

### Image Upload Issues
- Verify Cloudinary credentials
- Check Cloudinary upload preset is configured
- Verify file size limits

### Build Errors
- Run `npm install` to ensure all dependencies are installed
- Check Node.js version (requires 18+)
- Review build logs for specific errors

## 🔒 Security Checklist

- [ ] Changed default admin password
- [ ] Using strong `NEXTAUTH_SECRET`
- [ ] Database credentials are secure
- [ ] HTTPS enabled in production
- [ ] Environment variables not committed to git
- [ ] Cloudinary credentials are secure

## 📊 Database Schema

The database will automatically create these tables:
- `users` - User accounts (admin only)
- `photos` - Photo metadata and information

Tables are created automatically on first connection.

## 🎯 Quick Deploy Commands

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
# Edit .env.local with your credentials

# 3. Create admin user
npm run create-admin

# 4. Test locally
npm run dev

# 5. Build for production
npm run build

# 6. Start production server
npm start
```

## 📞 Support

If you encounter issues:
1. Check the error logs
2. Verify all environment variables are set
3. Ensure database is accessible
4. Check Cloudinary configuration

---

**Ready to deploy?** Follow the steps above and your gallery will be live in minutes! 🚀

