import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getDb } from "@/lib/db";
import { adminSessions } from "@/lib/db/schema";
import { eq, gt, and } from "drizzle-orm";
import { hashToken } from "@/lib/auth";

const SESSION_COOKIE_NAME = "admin_session";

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const sessionToken = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const isLoginPage = pathname === "/admin/login";
  const isAdminArea = pathname === "/admin" || pathname.startsWith("/admin/");

  if (!isAdminArea) {
    return NextResponse.next();
  }

  if (!sessionToken) {
    if (isLoginPage) {
      return NextResponse.next();
    }

    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  let session: typeof adminSessions.$inferSelect | undefined;
  try {
    const db = getDb();
    const tokenHash = await hashToken(sessionToken);
    [session] = await db
      .select()
      .from(adminSessions)
      .where(
        and(
          eq(adminSessions.sessionTokenHash, tokenHash),
          gt(adminSessions.expiresAt, new Date())
        )
      )
      .limit(1);
  } catch (error) {
    console.error("Middleware failed to verify admin session:", error);
    session = undefined;
  }

  if (!session) {
    const response = NextResponse.redirect(new URL("/admin/login", request.url));
    response.cookies.set(SESSION_COOKIE_NAME, "", {
      path: "/",
      maxAge: 0,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });
    return response;
  }

  if (isLoginPage) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/admin"],
};
