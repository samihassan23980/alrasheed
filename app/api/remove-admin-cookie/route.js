import { NextResponse } from "next/server";

export async function GET(request) {
  const response = NextResponse.json({ message: "Admin cookie removed" });
  response.cookies.set("isAdmin", "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}
