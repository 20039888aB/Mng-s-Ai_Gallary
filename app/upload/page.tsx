'use client'

import { Suspense } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import PageTemplate from '../../components/PageTemplate'
import UploadForm from '../../components/UploadForm'
import LoadingSpinner from '../../components/LoadingSpinner'

export default function UploadPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === 'unauthenticated' || (session && session.user?.role !== 'admin')) {
      router.push('/login')
    }
  }, [session, status, router])

  if (status === 'loading') {
    return <LoadingSpinner text="Loading upload form..." />
  }

  if (!session || session.user?.role !== 'admin') {
    return null
  }

  return (
    <PageTemplate
      title="Upload Photos"
      subtitle="Share your beautiful moments with the world"
      backgroundImage="/images/download (9).jpeg"
    >
      <div className="max-w-4xl mx-auto">
        <Suspense fallback={<LoadingSpinner text="Loading upload form..." />}>
          <UploadForm />
        </Suspense>
      </div>
    </PageTemplate>
  )
}