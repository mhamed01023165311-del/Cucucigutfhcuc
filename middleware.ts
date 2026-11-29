import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('stayluxe_token')?.value || request.headers.get('authorization');
  const isManagerRoute = request.nextUrl.pathname.startsWith('/manager');
  const isLoginRoute = request.nextUrl.pathname.startsWith('/login');

  if (!token && !isLoginRoute) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (isManagerRoute && token) {
    const isManager = token.includes('manager_token');
    if (!isManager) {
      return NextResponse.redirect(new URL('/', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
