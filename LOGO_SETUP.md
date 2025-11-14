# 🎨 Logo Setup Instructions

## Logo File Location

Place your logo file in the `public` folder with one of these names:
- `public/logo.png` (recommended)
- `public/logo.jpg`
- `public/logo.webp`
- `public/logo.svg`

## Current Setup

The navbar has been updated to:
- ✅ Display your logo in the navigation bar
- ✅ Show "Mng's AI Gallery" as the title
- ✅ Fallback to camera icon if logo doesn't exist
- ✅ Support both desktop and mobile views

## Logo Specifications

**Recommended:**
- Format: PNG with transparency (or SVG)
- Size: 200x200px to 400x400px
- Background: Transparent (for best results)
- File size: Under 500KB

## How It Works

1. The navbar looks for `/logo.png` in the public folder
2. If the logo exists, it displays it
3. If the logo doesn't exist, it shows a camera icon as fallback
4. The logo has a hover animation (rotation and scale)

## Testing

1. Place your logo at `public/logo.png`
2. Start the dev server: `npm run dev`
3. Check the navbar - your logo should appear
4. If you see the camera icon instead, check:
   - File name is exactly `logo.png` (case-sensitive)
   - File is in the `public` folder (not `public/images`)
   - File extension matches (`.png`, `.jpg`, etc.)

## Customization

If your logo has a different name or location, update `components/Navbar.tsx`:

```tsx
<Image
  src="/your-logo-name.png"  // Change this path
  alt="Mng's AI Gallery Logo"
  fill
  className="object-contain"
  priority
  unoptimized
/>
```

---

**Note**: The logo will automatically appear once you place it in the `public` folder with the correct name.

