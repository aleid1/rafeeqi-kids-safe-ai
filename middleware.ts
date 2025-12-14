/**
 * Middleware for route protection and session management
 */

import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const isParent = token?.role === 'PARENT';
    const pathname = req.nextUrl.pathname;

    // Protect parent routes
    if (pathname.startsWith('/parent') && !isParent) {
      return NextResponse.redirect(new URL('/chat', req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

// Protected routes
export const config = {
  matcher: ['/chat/:path*', '/parent/:path*', '/api/chat/:path*'],
};
