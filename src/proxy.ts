import { NextResponse, type NextRequest } from 'next/server'
import { updateSession } from '@/utils/supabase/middleware'
import { ACCOUNT_ROUTE_PREFIXES, publicDemoMode } from '@/lib/liveAudits'

/**
 * Next.js 16 renamed the `middleware` file convention to `proxy`. Runs on the
 * Node.js runtime by default, so `node:crypto` session verification is safe here.
 */
export async function proxy(request: NextRequest) {
  if (publicDemoMode()) {
    const { pathname } = request.nextUrl
    // Account and auth endpoints are closed on the public demo.
    if (pathname === '/api/auth' || pathname.startsWith('/api/auth/') || pathname.startsWith('/api/catalog/')) {
      return NextResponse.json({ error: 'Not available on the public demo.' }, { status: 404 })
    }
    if (ACCOUNT_ROUTE_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
      return NextResponse.redirect(new URL('/demo', request.url))
    }
    // No sessions exist in demo mode, so there is nothing to refresh.
    return NextResponse.next()
  }
  return updateSession(request)
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - static image assets
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
