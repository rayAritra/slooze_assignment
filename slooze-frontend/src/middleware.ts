import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  // Protect all /app routes
  if (pathname.startsWith('/dashboard') || pathname.startsWith('/restaurants') || pathname.startsWith('/orders') || pathname.startsWith('/payments')) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
    
    // We cannot easily decode JWT without external libs in edge runtime or doing manual base64.
    // Basic route protection by checking if token exists. The layout and components handle role-based logic.
    // For a strict middleware, we'd decode the JWT here to check roles for /payments.
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      const payload = JSON.parse(jsonPayload);
      
      if (pathname.startsWith('/payments') && payload.role !== 'ADMIN') {
        return NextResponse.redirect(new URL('/dashboard', request.url));
      }

      if (pathname.includes('/checkout') && payload.role === 'MEMBER') {
        return NextResponse.redirect(new URL('/orders', request.url));
      }
    } catch (e) {
      // Ignore if decoding fails, context will handle it.
    }
  }

  // Redirect authenticated users away from auth pages
  if ((pathname === '/login' || pathname === '/register' || pathname === '/') && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
