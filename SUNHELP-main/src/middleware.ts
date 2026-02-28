import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'
import { Role } from '@/types/roles'

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token
    const path = req.nextUrl.pathname

    // Headers de sécurité
    const requestHeaders = new Headers(req.headers)
    requestHeaders.set('x-pathname', req.nextUrl.pathname)

    const response = NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    })

    // Security headers
    response.headers.set('X-Frame-Options', 'DENY')
    response.headers.set('X-Content-Type-Options', 'nosniff')
    response.headers.set('X-XSS-Protection', '1; mode=block')
    response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
    response.headers.set(
      'Content-Security-Policy',
      "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline';"
    )
    response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')

    // Protection des routes par rôle
    const roleRoutes: Record<string, Role[]> = {
      '/admin': [Role.ADMIN],
      '/manager': [Role.ADMIN, Role.MANAGER],
      '/developer': [Role.ADMIN, Role.MANAGER, Role.DEVELOPER],
      '/accountant': [Role.ADMIN, Role.ACCOUNTANT],
      '/client': [Role.ADMIN, Role.MANAGER, Role.CLIENT],
    }

    for (const [route, roles] of Object.entries(roleRoutes)) {
      if (path.startsWith(route) && token?.role && !roles.includes(token.role as Role)) {
        return NextResponse.redirect(new URL('/dashboard', req.url))
      }
    }

    return response
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
    pages: {
      signIn: '/login',
      error: '/login',
    },
  }
)

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/admin/:path*',
    '/manager/:path*',
    '/developer/:path*',
    '/accountant/:path*',
    '/client/:path*',
    '/profile/:path*',
    '/api/:path*',
  ],
}