import { NextResponse } from "next/server";

export async function GET(request) {
  const response = NextResponse.json({ message: "Admin cookie set" });
  response.cookies.set("isAdmin", "true", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
  return response;
}
