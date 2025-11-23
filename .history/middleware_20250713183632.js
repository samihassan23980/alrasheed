import { NextResponse } from "next/server";

function middleware(request) {
  const isAdmin = request.cookies.get("isAdmin")?.value;

  if (request.nextUrl.pathname.startsWith("/admin")) {
    if (isAdmin !== "true") {
      console.log("🚫 Not admin, redirecting...");
      return NextResponse.redirect(new URL("/account", request.url));
    }
  }

  return NextResponse.next();
}

export default middleware;

export const config = {
  matcher: ["/admin/:path*"],
};
