import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  // 🔧 Gerenciamento manual de cookies (mais confiável)
  const cookies: Record<string, string> = {}
  const cookieHeader = request.headers.get('cookie') || ''
  cookieHeader.split(';').forEach((cookie) => {
    const [name, value] = cookie.trim().split('=')
    if (name && value) cookies[name] = value
  })

  console.log('🍪 Cookies recebidos (nomes):', Object.keys(cookies))

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(key: string) {
          return cookies[key]
        },
        set(key: string, value: string, options: any) {
          // Ao definir um cookie, também o adicionamos à resposta
          supabaseResponse.cookies.set(key, value, options)
        },
        remove(key: string, options: any) {
          supabaseResponse.cookies.set(key, '', { ...options, maxAge: 0 })
        },
      },
    }
  )

  const { data: { session } } = await supabase.auth.getSession()

  console.log('🔍 [proxy] session existe?', !!session)
  console.log('🔍 [proxy] path:', request.nextUrl.pathname)

  if (request.nextUrl.pathname.startsWith('/admin') && !session) {
    console.log('🚫 Redirecionando para /login')
    const redirectUrl = new URL('/login', request.url)
    return NextResponse.redirect(redirectUrl)
  }

  return supabaseResponse
}

export const config = {
  matcher: ['/admin/:path*'],
}