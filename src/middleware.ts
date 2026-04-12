import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/request';
import { auth } from '@/auth';

/**
 * SECURITY MIDDLEWARE
 * Handles:
 * 1. Security Headers (CSP, HSTS, etc.)
 * 2. Route Protection (Admin area)
 */

export default async function middleware(request: NextRequest) {
  // 1. Get Authentication State
  const session = await auth();
  const { pathname } = request.nextUrl;

  // 2. Auth Guard: Protect /admin routes
  if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/login')) {
    if (!session?.user) {
      const loginUrl = new URL('/admin/login', request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // 3. Apply Security Headers
  const response = NextResponse.next();
  
  // X-Frame-Options: Prevent clickjacking
  response.headers.set('X-Frame-Options', 'DENY');
  
  // X-Content-Type-Options: Prevent MIME snifing
  response.headers.set('X-Content-Type-Options', 'nosniff');
  
  // Referrer-Policy: Control referral info
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  
  // Permissions-Policy: Control browser features
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

  // Content-Security-Policy: Mitigate XSS and data injection
  // Note: Adjust scripts based on needs (e.g. Google Fonts, Analytics)
  const cspHeader = `
    default-src 'self';
    script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com;
    style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
    img-src 'self' blob: data: https://images.unsplash.com;
    font-src 'self' https://fonts.gstatic.com;
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    block-all-mixed-content;
    upgrade-insecure-requests;
  `.replace(/\s{2,}/g, ' ').trim();
  
  response.headers.set('Content-Security-Policy', cspHeader);

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
