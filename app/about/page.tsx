import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '../../lib/auth'
import AboutContent from '../../components/AboutContent'

export const metadata = {
  title: 'About | Mng\'s AI Gallery',
}

export default async function AboutPage() {
  // Protect page - only admin can access
  const session = await getServerSession(authOptions)
  
  if (!session || session.user?.role !== 'admin') {
    redirect('/login')
  }
  return <AboutContent />
}
