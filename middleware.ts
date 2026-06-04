import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Since Zustand stores to localStorage (client-side only), we can't check auth in middleware
  // Middleware runs on the server where localStorage is not available
  // Instead, we'll let the pages handle auth checks on the client side

  // For now, just allow all requests through
  // Each protected page will check auth on mount and redirect if needed
  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/profile/:path*', '/applications/:path*', '/qa-inbox/:path*', '/login', '/signup'],
};
