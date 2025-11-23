import { NextResponse } from "next/server";

export async function POST(req) {
  const { isAdmin } = await req.json();

  const res = NextResponse.json({ success: true });

  res.cookies.set("isAdmin", isAdmin ? "true" : "", {
    httpOnly: true,
    path: "/",
  });

  return res;
}
