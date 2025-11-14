import { getServerSession } from 'next-auth'

/**
 * Check if user is authenticated and is an admin
 * Returns { isAdmin: boolean, session: object | null }
 */
export async function requireAdmin() {
  const session = await getServerSession()
  
  if (!session) {
    return { isAdmin: false, session: null }
  }
  
  // Only admin users can access
  const isAdmin = session.user?.role === 'admin'
  
  return { isAdmin, session }
}

/**
 * Middleware helper to protect routes
 * Use in server components to check admin access
 */
export async function withAdminAuth(callback) {
  const { isAdmin, session } = await requireAdmin()
  
  if (!isAdmin) {
    return { 
      error: 'Unauthorized', 
      message: 'This is a personal portfolio accessible only by the admin.',
      redirect: '/login'
    }
  }
  
  return callback(session)
}

