import { Suspense } from 'react'
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import UploadForm from '../../components/UploadForm'
import LoadingSpinner from '../../components/LoadingSpinner'

export default async function UploadPage() {
  const session = await getServerSession()

  if (!session) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <Suspense fallback={<LoadingSpinner text="Loading upload form..." />}>
            <UploadForm />
          </Suspense>
        </div>
      </div>
    </div>
  )
}