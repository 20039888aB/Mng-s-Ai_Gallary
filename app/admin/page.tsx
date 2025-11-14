'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import PageTemplate from '../../components/PageTemplate'
import AdminDashboard from '../../components/AdminDashboard'
import LoadingSpinner from '../../components/LoadingSpinner'

export default function AdminPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === 'unauthenticated' || (session && session.user?.role !== 'admin')) {
      router.push('/login')
    }
  }, [session, status, router])

  if (status === 'loading') {
    return <LoadingSpinner text="Loading dashboard..." />
  }

  if (!session || session.user?.role !== 'admin') {
    return null
  }

  return (
    <PageTemplate
      title="Admin Dashboard"
      subtitle={`Welcome back, ${session.user.username}`}
      backgroundImage="/images/AI Chatbot Mobile App - Sakib Al Hasan.jpeg"
    >
      <AdminDashboard user={session.user} />
    </PageTemplate>
  )
}

