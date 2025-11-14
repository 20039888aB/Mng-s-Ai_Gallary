import { Suspense } from 'react'
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '../lib/auth'
import GalleryContent from '../components/GalleryContent'
import HeroSection from '../components/HeroSection'
import LoadingSpinner from '../components/LoadingSpinner'

export default async function HomePage() {
  // Protect page - only admin can access
  const session = await getServerSession(authOptions)
  
  if (!session || session.user?.role !== 'admin') {
    redirect('/login')
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section with buttons */}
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