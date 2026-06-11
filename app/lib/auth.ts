import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

interface CustomUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

/**
 * Get the current authenticated session in API routes
 * Returns null if user is not authenticated
 */
export async function getAuthSession() {
  try {
    const session = await getServerSession(authOptions);
    return session;
  } catch (error) {
    console.error("Error getting session:", error);
    return null;
  }
}

/**
 * Verify that a request is authenticated
 * Returns session if authenticated, null if not
 */
export async function verifyAuth(_request: NextRequest) {
  const session = await getServerSession(authOptions);
  return session;
}

/**
 * Middleware for protecting API routes - requires authentication
 * Returns 401 if not authenticated
 */
export async function requireAuth(_request: NextRequest) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return NextResponse.json(
      { success: false, error: "Unauthorized: Please log in" },
      { status: 401 }
    );
  }

  return null; // No error, continue processing
}

/**
 * Middleware for protecting API routes - requires admin role
 * Returns 403 if not admin
 */
export async function requireAdmin(_request: NextRequest) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return NextResponse.json(
      { success: false, error: "Unauthorized: Please log in" },
      { status: 401 }
    );
  }

  const user = session.user as CustomUser;
  if (user.role !== "Admin") {
    return NextResponse.json(
      { success: false, error: "Forbidden: Admin access required" },
      { status: 403 }
    );
  }

  return null; // No error, continue processing
}

/**
 * Extract user ID from session
 */
export async function getUserId() {
  const session = await getServerSession(authOptions);
  return (session?.user as CustomUser)?.id || null;
}

/**
 * Extract user role from session
 */
export async function getUserRole() {
  const session = await getServerSession(authOptions);
  return (session?.user as CustomUser)?.role || "User";
}

/**
 * Check if user is authenticated and return user info
 */
export async function getAuthUser() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    return null;
  }

  const user = session.user as CustomUser;
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  };
}
