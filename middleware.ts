import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token
    const pathname = req.nextUrl.pathname

    // If user is authenticated and trying to access login/forgot/reset, redirect to home
    if ((pathname === '/login' || pathname === '/forgot' || pathname === '/reset' || pathname === '/signup') && token) {
      return NextResponse.redirect(new URL('/', req.url))
    }
    
    // If user is not authenticated and trying to access protected routes, redirect to login
    if (!token && !pathname.startsWith('/api/auth') && 
        pathname !== '/login' && pathname !== '/forgot' && pathname !== '/reset' && pathname !== '/signup') {
      return NextResponse.redirect(new URL('/login', req.url))
    }
    
    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const pathname = req.nextUrl.pathname
        
        // Allow access to login page, auth API routes, and public assets
        if (pathname.startsWith('/api/auth') || 
            pathname === '/login' ||
            pathname === '/forgot' ||
            pathname === '/reset' ||
            pathname === '/signup' ||
            pathname.startsWith('/_next') ||
            pathname.startsWith('/images') ||
            pathname.startsWith('/favicon')) {
          return true
        }
        
        // Require authentication and admin role for all other routes
        return !!token && token.role === 'admin'
      },
    },
  }
)

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    '/((?!_next/static|_next/image|favicon.ico|images|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}

