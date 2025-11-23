import { NextResponse } from "next/server";

export function middleware(request) {
  const isAdmin = request.cookies.get("isAdmin")?.value;

  console.log("🧪 Middleware check - isAdmin:", isAdmin);

  if (request.nextUrl.pathname.startsWith("/admin")) {
    if (isAdmin !== "true") {
      console.log("❌ Not admin, redirecting...");
      return NextResponse.redirect(new URL("/account", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
