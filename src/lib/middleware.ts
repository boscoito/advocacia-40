import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  console.log("🔥 Middleware executou");

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};