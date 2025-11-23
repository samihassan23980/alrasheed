import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export function middleware(request) {
  const cookieStore = cookies();
  const isAdmin = cookieStore.get("isAdmin")?.value;

  if (request.nextUrl.pathname.startsWith("/admin") && isAdmin !== "true") {
    return NextResponse.redirect(new URL("/account", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
