import { Suspense } from 'react'
import GalleryContent from '../components/GalleryContent'
import HeroSection from '../components/HeroSection'
import LoadingSpinner from '../components/LoadingSpinner'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />
      
      {/* Main Gallery */}
      <section className="container mx-auto px-4 py-12">
        <Suspense fallback={<LoadingSpinner />}>
          <GalleryContent />
        </Suspense>
      </section>
    </div>
  )
}