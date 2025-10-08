# 🖼️ Felix Life Gallery

A stunning, modern photo gallery built with Next.js 15, featuring beautiful animations, responsive design, and seamless image management powered by Cloudinary.

![Felix Life Gallery](https://img.shields.io/badge/Next.js-15-black) ![React](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-cyan) ![MongoDB](https://img.shields.io/badge/MongoDB-7-green) ![Cloudinary](https://img.shields.io/badge/Cloudinary-Image%20CDN-orange)

## ✨ Features

### 🎨 Modern Design
- **Stunning Animations**: Framer Motion powered smooth transitions
- **Responsive Design**: Perfect on desktop, tablet, and mobile
- **Glass Morphism UI**: Beautiful backdrop blur effects
- **Custom Gradients**: Eye-catching color schemes
- **Dark Theme**: Optimized for low-light viewing

### 📸 Gallery Features
- **Masonry Layout**: Pinterest-style photo grid
- **Image Lightbox**: Full-screen viewing with navigation
- **Smart Cropping**: Cloudinary's intelligent image optimization
- **Lazy Loading**: Fast loading with progressive enhancement
- **Search & Filter**: Find photos by title, tags, or location

### 🔐 Authentication & Security
- **NextAuth Integration**: Secure authentication system
- **Admin-Only Registration**: Controlled user access
- **Password Reset**: Email-based password recovery
- **Protected Routes**: Secure upload and management pages
- **Session Management**: Persistent login state

### 🚀 Performance
- **Next.js 15**: Latest features and optimizations
- **Image Optimization**: Next.js Image component with Cloudinary
- **Static Generation**: Fast loading times
- **Progressive Web App**: Offline-ready capabilities

### 📱 Mobile Experience
- **Touch Gestures**: Swipe navigation in lightbox
- **Hamburger Menu**: Smooth slide-out navigation
- **Responsive Grid**: Adapts to screen size
- **Fast Loading**: Optimized for mobile networks

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **Authentication**: NextAuth.js
- **Database**: MongoDB with Mongoose
- **Image Storage**: Cloudinary
- **Email**: Nodemailer
- **Icons**: Lucide React

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- MongoDB database
- Cloudinary account
- SMTP email service (Gmail recommended)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/20039888aB/gallary-next.js.git
   cd gallary-next.js
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your actual values:
   ```env
   # App Configuration
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-32-character-secret-key
   NEXTAUTH_URL=http://localhost:3000
   
   # MongoDB
   MONGODB_URI=your-mongodb-connection-string
   
   # Cloudinary
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   
   # Email
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   EMAIL_FROM=noreply@yourdomain.com
   
   # Admin
   ADMIN_REGISTER_SECRET=your-admin-secret
   ```

4. **Create admin user**
   ```bash
   npm run create-admin
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## 📝 Usage

### Admin Login
- **Username**: `admin`
- **Password**: `admin123456`
- **⚠️ Change the password immediately after first login**

### Uploading Photos
1. Login as admin
2. Click "Upload" in navigation
3. Drag & drop images or click to browse
4. Add title, description, tags, and location
5. Click "Save Photo"

### Managing Photos
- View all photos in the main gallery
- Click any photo to open lightbox view
- Use arrow keys or buttons to navigate
- Filter by categories using the filter buttons

## 🔧 Configuration

### Cloudinary Setup

1. **Create unsigned upload preset**:
   - Go to Cloudinary Dashboard → Settings → Upload
   - Create new unsigned preset named `unsigned_preset`
   - Set folder to `felix-gallery`
   - Enable auto-optimization

2. **Update environment variables** with your Cloudinary credentials

### Email Configuration

For Gmail:
1. Enable 2-factor authentication
2. Generate app password
3. Use app password in `SMTP_PASS`

### MongoDB Setup

1. **Create MongoDB Atlas cluster**
2. **Create database user**
3. **Whitelist your IP**
4. **Get connection string**

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Import your GitHub repository
   - Set environment variables
   - Deploy

3. **Environment Variables for Production**
   ```env
   NEXT_PUBLIC_BASE_URL=https://your-domain.vercel.app
   NEXTAUTH_URL=https://your-domain.vercel.app
   # ... other variables
   ```

### Railway

1. **Connect GitHub repository**
2. **Set environment variables**
3. **Deploy with one click**

### Docker

```bash
# Build image
docker build -t felix-gallery .

# Run container
docker run -p 3000:3000 --env-file .env.local felix-gallery
```

## 🔒 Security Considerations

### Production Checklist

- [ ] Change all default passwords
- [ ] Update `NEXTAUTH_SECRET` with secure random string
- [ ] Use environment variables for all secrets
- [ ] Enable HTTPS in production
- [ ] Set up proper CORS policies
- [ ] Configure CSP headers
- [ ] Regular security updates

### Environment Variables

**Never commit sensitive data:**
- Database credentials
- API keys
- Email passwords
- Admin secrets

## 🎨 Customization

### Styling

- **Colors**: Edit `tailwind.config.js` for custom color schemes
- **Animations**: Modify animation classes in `globals.css`
- **Layout**: Adjust grid layouts in gallery components

### Features

- **Add social sharing**: Implement share buttons
- **User registration**: Enable public user signup
- **Comments system**: Add photo comments
- **Favorites**: Allow users to favorite photos

## 🐛 Troubleshooting

### Common Issues

1. **Images not loading**
   - Check Cloudinary configuration
   - Verify image URLs are accessible
   - Check Next.js image domains in `next.config.js`

2. **Authentication errors**
   - Verify NextAuth configuration
   - Check environment variables
   - Ensure database connection

3. **Upload failures**
   - Check Cloudinary upload preset
   - Verify file size limits
   - Check network connectivity

### Debug Mode

Enable debug logging:
```env
NODE_ENV=development
DEBUG=1
```

## 📚 API Reference

### Photos API

```typescript
// GET /api/photos
// Query parameters: limit, skip, category, search, featured

// POST /api/photos
// Body: { title, description, imageUrl, publicId, tags, location, ... }
```

### Authentication API

```typescript
// POST /api/auth/register (Admin only)
// Body: { username, email, password, secret, role }

// POST /api/forgot
// Body: { email }

// POST /api/reset
// Body: { token, password }
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License. See [LICENSE](LICENSE) file for details.

## 👨‍💻 Developer

**Felix**
- GitHub: [@20039888aB](https://github.com/20039888aB)

## 🙏 Acknowledgments

- **Next.js Team** for the amazing framework
- **Cloudinary** for image management services
- **Vercel** for hosting platform
- **Tailwind CSS** for utility-first styling
- **Framer Motion** for smooth animations

---

Made with ❤️ by Felix | © 2024 Felix Life Gallery