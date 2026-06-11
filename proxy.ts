import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function proxy(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET || process.env.JWT_SECRET });

  const { pathname } = req.nextUrl;

  // Protect admin routes — require Admin role
  if (pathname.startsWith("/admin")) {
    if (!token || token.role !== "Admin") {
      return NextResponse.redirect(new URL("/", req.url));
    }
  }

  // Protect profile routes — require authentication
  if (pathname.startsWith("/profile")) {
    if (!token) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  // Protect bookings routes — require authentication
  if (pathname.startsWith("/bookings")) {
    if (!token) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/profile/:path*",
    "/admin/:path*",
    "/bookings/:path*",
  ],
};
