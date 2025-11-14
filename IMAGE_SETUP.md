# Hero Background Images Setup

## Overview
Your hero section now has a dynamic slideshow background that cycles through 4 images every 3 seconds. The images are optimized for web performance and fully responsive.

## Image Files to Add
Replace the placeholder files in `public/images/` with your actual images:

1. **hero-bg-1.jpg** - Abstract digital data/code visualization with orange and blue glowing elements
2. **hero-bg-2.jpg** - Young boy coding on laptop with blue-green glow  
3. **hero-bg-3.jpg** - Hexagonal tessellation with orange-red glowing outlines
4. **hero-bg-4.jpg** - Gaming peripherals flat lay with orange/red and blue LED lighting

## Image Requirements
- **Format**: JPG or WebP (recommended for better compression)
- **Dimensions**: 1920x1080px minimum (will scale responsively)
- **File Size**: Under 500KB each for optimal loading
- **Quality**: High quality but web-optimized

## Features Implemented
✅ **Dynamic Slideshow**: Images change every 3 seconds with smooth transitions
✅ **Responsive Design**: Works perfectly on all screen sizes (mobile, tablet, desktop)
✅ **Text Overlay**: Enhanced text shadows and backdrop blur for readability
✅ **Interactive Controls**: Click dots to manually navigate between images
✅ **Performance Optimized**: Uses Next.js Image component with lazy loading
✅ **Smooth Animations**: Framer Motion transitions between images
✅ **Accessibility**: Proper alt text for all images

## How It Works
- The `HeroBackgroundSlideshow` component manages the image rotation
- Each image has a custom overlay gradient that matches its color scheme
- Text content is enhanced with shadows and backdrop blur for better readability
- The slideshow is fully responsive and adapts to all screen sizes

## Customization
You can modify the slideshow by editing `components/HeroBackgroundSlideshow.tsx`:
- Change timing: Modify the `3000` value in the `setInterval`
- Add more images: Add to the `heroImages` array
- Adjust overlays: Modify the `overlay` property for each image
- Change transition effects: Modify the `motion.div` animation properties

## Testing
1. Start the dev server: `npm run dev`
2. Visit `http://localhost:3000`
3. Watch the hero section cycle through images every 3 seconds
4. Test responsiveness by resizing your browser window
5. Click the dots at the bottom to manually navigate

The slideshow will work immediately once you replace the placeholder files with your actual images!
