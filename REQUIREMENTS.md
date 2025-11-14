# 📋 Complete Requirements Checklist for Felix Life Gallery

This document outlines all requirements needed to complete and deploy your website.

---

## 🔴 CRITICAL REQUIREMENTS (Must Complete)

### 1. Environment Variables Setup
**Status:** ❌ Missing `.env.local` file

Create a `.env.local` file in the root directory with the following variables:

```env
# App Configuration
NEXT_PUBLIC_BASE_URL=http://localhost:3000
NEXTAUTH_SECRET=your-32-character-secret-key-here
NEXTAUTH_URL=http://localhost:3000

# MongoDB Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/felix-gallery?retryWrites=true&w=majority

# Cloudinary Image Storage
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Email Configuration (SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
EMAIL_FROM=noreply@yourdomain.com

# Admin Registration Secret
ADMIN_REGISTER_SECRET=your-secure-admin-secret-key
```

**How to get these values:**
- **NEXTAUTH_SECRET**: Generate using `openssl rand -base64 32` or any random 32+ character string
- **MONGODB_URI**: Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **Cloudinary**: Sign up at [Cloudinary](https://cloudinary.com) and get credentials from dashboard
- **SMTP**: Use Gmail with app password (see setup instructions below)
- **ADMIN_REGISTER_SECRET**: Create a secure random string

---

### 2. Missing Pages/Components
**Status:** ❌ Missing implementation

#### A. Forgot Password Page
- **Location**: `app/forgot/page.tsx` - **MISSING**
- **Required**: Form to submit email for password reset
- **API**: `/api/forgot` exists and is ready

#### B. Reset Password Page  
- **Location**: `app/reset/[token]/page.tsx` - **MISSING**
- **Required**: Form to reset password using token from email
- **API**: `/api/reset` exists and is ready

---

### 3. Database Setup

#### A. MongoDB Atlas Account
- [ ] Create MongoDB Atlas account
- [ ] Create a new cluster (free tier available)
- [ ] Create database user
- [ ] Whitelist your IP address (or use 0.0.0.0/0 for development)
- [ ] Get connection string
- [ ] Add connection string to `.env.local`

#### B. Create Admin User
- [ ] Run: `npm run create-admin` (after setting up `.env.local`)
- [ ] Default credentials:
  - Username: `admin`
  - Email: `admin@felixgallery.com`
  - Password: `admin123456`
- [ ] ⚠️ **IMPORTANT**: Change password immediately after first login!

---

### 4. Cloudinary Setup

#### A. Account Setup
- [ ] Create Cloudinary account at [cloudinary.com](https://cloudinary.com)
- [ ] Get credentials from dashboard:
  - Cloud Name
  - API Key
  - API Secret
- [ ] Add credentials to `.env.local`

#### B. Upload Preset Configuration
- [ ] Go to Cloudinary Dashboard → Settings → Upload
- [ ] Create new **unsigned** upload preset
- [ ] Name it: `unsigned_preset`
- [ ] Set folder to: `felix-gallery`
- [ ] Enable auto-optimization
- [ ] Save preset

**Note**: The upload form uses `next-cloudinary` which may need the preset name configured in the component.

---

### 5. Email Service Setup (SMTP)

#### A. Gmail Setup (Recommended)
- [ ] Enable 2-Factor Authentication on Gmail account
- [ ] Go to Google Account → Security → App Passwords
- [ ] Generate new app password for "Mail"
- [ ] Use app password in `SMTP_PASS` (not your regular password)
- [ ] Add email credentials to `.env.local`

#### B. Alternative Email Services
- SendGrid, Mailgun, or AWS SES can be used
- Update `SMTP_HOST`, `SMTP_PORT` accordingly

---

### 6. Missing Dependencies

#### A. dotenv Package
- [ ] Install: `npm install dotenv`
- **Note**: Currently only used in `create-admin.mjs` script

---

## 🟡 IMPORTANT REQUIREMENTS (Should Complete)

### 7. Hero Background Images
**Status:** ⚠️ Placeholder images exist

Replace placeholder images in `public/images/`:
- [ ] `hero-bg-1.jpg` - Abstract digital visualization
- [ ] `hero-bg-2.jpg` - Person coding on laptop
- [ ] `hero-bg-3.jpg` - Hexagonal tessellation
- [ ] `hero-bg-4.jpg` - Gaming peripherals

**Requirements:**
- Format: JPG or WebP
- Dimensions: 1920x1080px minimum
- File size: Under 500KB each
- High quality but web-optimized

---

### 8. Signup Page Enhancement
**Status:** ⚠️ Missing admin secret field

The signup page (`app/signup/page.tsx`) needs:
- [ ] Add `secret` field for admin registration
- [ ] Update form to include admin secret input
- [ ] Validate secret matches `ADMIN_REGISTER_SECRET`

**Current Issue**: Signup form doesn't send `secret` field required by `/api/auth/register`

---

### 9. Upload API Route
**Status:** ⚠️ Directory exists but no route file

- [ ] Check if `app/api/upload/route.js` is needed
- [ ] Current implementation uses client-side Cloudinary upload
- [ ] May need server-side upload route for additional features

---

## 🟢 OPTIONAL ENHANCEMENTS (Nice to Have)

### 10. Production Deployment

#### A. Vercel Deployment (Recommended)
- [ ] Push code to GitHub
- [ ] Connect repository to Vercel
- [ ] Add all environment variables in Vercel dashboard
- [ ] Update `NEXT_PUBLIC_BASE_URL` and `NEXTAUTH_URL` to production URL
- [ ] Deploy

#### B. Alternative Platforms
- Railway
- Netlify
- AWS Amplify
- DigitalOcean App Platform

---

### 11. Security Enhancements
- [ ] Change default admin password
- [ ] Use strong `NEXTAUTH_SECRET` (32+ characters)
- [ ] Use strong `ADMIN_REGISTER_SECRET`
- [ ] Enable HTTPS in production
- [ ] Set up proper CORS policies
- [ ] Configure CSP headers (partially done in `next.config.js`)

---

### 12. Testing Checklist
- [ ] Test user registration (with admin secret)
- [ ] Test login functionality
- [ ] Test password reset flow (forgot → email → reset)
- [ ] Test photo upload
- [ ] Test photo gallery display
- [ ] Test image lightbox
- [ ] Test category filtering
- [ ] Test search functionality
- [ ] Test responsive design on mobile/tablet

---

### 13. Additional Features (Future)
- [ ] Photo editing/deletion
- [ ] User profile management
- [ ] Photo comments system
- [ ] Favorites/bookmarks
- [ ] Social sharing
- [ ] Analytics integration
- [ ] SEO optimization
- [ ] Sitemap generation
- [ ] RSS feed

---

## 📝 Quick Start Checklist

Follow this order to get your site running:

1. ✅ **Install Dependencies**
   ```bash
   cd felix-life-gallery
   npm install
   npm install dotenv  # If not already installed
   ```

2. ✅ **Set Up MongoDB**
   - Create MongoDB Atlas account
   - Create cluster and database
   - Get connection string

3. ✅ **Set Up Cloudinary**
   - Create account
   - Get credentials
   - Create unsigned upload preset

4. ✅ **Set Up Email (Gmail)**
   - Enable 2FA
   - Generate app password

5. ✅ **Create `.env.local`**
   - Copy template above
   - Fill in all values

6. ✅ **Create Admin User**
   ```bash
   npm run create-admin
   ```

7. ✅ **Create Missing Pages**
   - `app/forgot/page.tsx`
   - `app/reset/[token]/page.tsx`

8. ✅ **Fix Signup Page**
   - Add admin secret field

9. ✅ **Replace Hero Images**
   - Add 4 hero background images

10. ✅ **Test Everything**
    - Start dev server: `npm run dev`
    - Test all features
    - Fix any issues

11. ✅ **Deploy to Production**
    - Push to GitHub
    - Deploy to Vercel/Railway/etc.
    - Update environment variables

---

## 🐛 Known Issues to Fix

1. **Signup Page**: Missing `secret` field for admin registration
2. **Forgot Password Page**: Page doesn't exist
3. **Reset Password Page**: Page doesn't exist
4. **dotenv**: May need to be added to dependencies
5. **Upload Preset**: Need to verify Cloudinary preset name matches code

---

## 📞 Support Resources

- **Next.js Docs**: https://nextjs.org/docs
- **MongoDB Atlas**: https://www.mongodb.com/cloud/atlas
- **Cloudinary Docs**: https://cloudinary.com/documentation
- **NextAuth Docs**: https://next-auth.js.org
- **Vercel Deployment**: https://vercel.com/docs

---

## ✅ Completion Status

- [ ] Environment variables configured
- [ ] MongoDB connected
- [ ] Cloudinary configured
- [ ] Email service configured
- [ ] Admin user created
- [ ] Missing pages created
- [ ] Signup page fixed
- [ ] Hero images replaced
- [ ] All features tested
- [ ] Deployed to production

---

**Last Updated**: 2024
**Project**: Felix Life Gallery
**Version**: 1.0.0

