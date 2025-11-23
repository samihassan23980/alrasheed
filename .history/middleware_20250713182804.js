import { NextResponse } from "next/server";

export function middleware(request) {
  const isAdmin = request.cookies.get("isAdmin")?.value;

  // Agar /admin se start horaha path
  if (request.nextUrl.pathname.startsWith("/admin")) {
    if (isAdmin !== "true") {
      return NextResponse.redirect(new URL("/account", request.url));
    }
  }

  return NextResponse.next();
}

// Jo routes pe lagani hai uski list
export const config = {
  matcher: ["/admin/:path*"],
};
