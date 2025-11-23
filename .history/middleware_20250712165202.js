import { NextResponse } from "next/server";

export function middleware(request) {
  const isAdminCookie = request.cookies.get("isAdmin");
  const isAdmin = isAdminCookie?.value;

  // Block access to /admin routes for non-admins
  if (request.nextUrl.pathname.startsWith("/admin")) {
    if (isAdmin !== "true") {
      // Redirect to /account if not admin
      return NextResponse.redirect(new URL("/account", request.url));
    }
  }

  // Allow the request to proceed
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"], // apply middleware to all /admin routes
};
