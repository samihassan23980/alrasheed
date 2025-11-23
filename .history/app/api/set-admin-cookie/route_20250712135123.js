import { NextResponse } from "next/server";

export async function GET() {
  const response = NextResponse.json({ message: "Admin cookie set" });
  response.cookies.set("isAdmin", "true", { path: "/" });
  return response;
}
