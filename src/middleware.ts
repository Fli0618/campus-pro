import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(_request: NextRequest) {
  // 临时演示模式：不做任何重定向，允许所有访问
  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
