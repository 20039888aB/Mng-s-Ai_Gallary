# 🔐 Environment Variables Setup

## Quick Setup Instructions

1. **Copy the example file:**
   ```bash
   cp .env.example .env.local
   ```

2. **Your secret key is already set:**
   - `NEXTAUTH_SECRET=e4f9cc17a2b8d54f93ee62c78a1b4f6de3a1c9b8f24e7d1ab93f0cd5a6e2b47c` ✅

3. **Update the following in `.env.local`:**

### Required Variables:

#### MongoDB (Required)
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/felix-gallery?retryWrites=true&w=majority
```
- Get this from [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a free cluster
- Create a database user
- Whitelist your IP (or use 0.0.0.0/0 for development)
- Copy the connection string

#### Cloudinary (You mentioned these are already set)
```env
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```
- Get these from your [Cloudinary Dashboard](https://cloudinary.com/console)
- Settings → Product Environment Credentials

#### Email/SMTP (Optional - for password reset)
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
EMAIL_FROM=noreply@yourdomain.com
```
- For Gmail: Enable 2FA → Generate App Password
- Use the app password (not your regular password)

### Production URLs

When deploying, update:
```env
NEXTAUTH_URL=https://your-domain.com
NEXT_PUBLIC_BASE_URL=https://your-domain.com
```

## ✅ Current Status

- ✅ NEXTAUTH_SECRET - Set with your provided key
- ⚠️ MONGODB_URI - Needs to be configured
- ⚠️ Cloudinary - You mentioned these are set, verify they're in `.env.local`
- ⚠️ SMTP - Optional, only needed for password reset

## 🔒 Security Notes

- Never commit `.env.local` to git (it's in `.gitignore`)
- The `.env.example` file is safe to commit (no real secrets)
- Change default admin password after first login
- Use strong passwords for production

## 📝 Logo Setup

Your logo should be placed at:
- `public/logo.png` (or `.jpg`, `.webp`, `.svg`)

The navbar will automatically use it. If the logo file doesn't exist, it will fall back to the camera icon.

---

**Next Steps:**
1. Create `.env.local` from `.env.example`
2. Add your MongoDB connection string
3. Verify Cloudinary credentials are correct
4. Place your logo at `public/logo.png`
5. Run `npm run create-admin` to create your admin account
6. Start the dev server: `npm run dev`

