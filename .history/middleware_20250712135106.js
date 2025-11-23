import { NextResponse } from "next/server";

export function middleware(req) {
  const isAdmin = req.cookies.get("isAdmin")?.value;
  const url = req.nextUrl;

  if (url.pathname.startsWith("/admin")) {
    if (isAdmin !== "true") {
      return NextResponse.redirect(new URL("/account", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
