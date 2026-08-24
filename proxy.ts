import { NextResponse, type NextRequest } from 'next/server'

const COOKIE_NAME = 'boutique_role'

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const role = request.cookies.get(COOKIE_NAME)?.value

  // The passcode gate itself is always reachable.
  if (pathname === '/enter') {
    return NextResponse.next()
  }

  // No passcode yet → send everyone to the gate.
  if (role !== 'admin' && role !== 'customer') {
    const url = request.nextUrl.clone()
    url.pathname = '/enter'
    return NextResponse.redirect(url)
  }

  // Only the owner may reach the admin area.
  if (pathname.startsWith('/admin') && role !== 'admin') {
    const url = request.nextUrl.clone()
    url.pathname = '/'
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|gif|webp|ico)).*)'],
}
