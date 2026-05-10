import { getDb } from "./db";
import { adminSessions } from "./db/schema";
import { eq, and, gt } from "drizzle-orm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getRequestContext } from "@cloudflare/next-on-pages";

// Admin authentication helpers for session-based admin auth.
// This file centralizes how admin passwords are verified, sessions are created,
// refreshed, validated, and cleared.
export const SESSION_COOKIE_NAME = "admin_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;
export const SESSION_REFRESH_WINDOW_SECONDS = 60 * 60 * 24;

export async function verifyAdmin(password: string): Promise<boolean> {
  const env = getRequestContext().env as { ADMIN_PASSWORD_HASH: string };
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashHex = Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  return hashHex === env.ADMIN_PASSWORD_HASH;
}

export async function hashToken(token: string) {
  const encoder = new TextEncoder();
  const data = encoder.encode(token);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function createSession(token: string) {
  const db = getDb();
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE_SECONDS * 1000);
  const tokenHash = await hashToken(token);

  await db.insert(adminSessions).values({
    id: crypto.randomUUID(),
    sessionTokenHash: tokenHash,
    expiresAt,
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export async function verifySessionToken(token: string) {
  const db = getDb();
  const tokenHash = await hashToken(token);

  const [session] = await db
    .select()
    .from(adminSessions)
    .where(
      and(
        eq(adminSessions.sessionTokenHash, tokenHash),
        gt(adminSessions.expiresAt, new Date())
      )
    )
    .limit(1);

  return session || null;
}

export async function refreshSessionIfNeeded(token: string) {
  try {
    const db = getDb();
    const tokenHash = await hashToken(token);
    const nextExpiry = new Date(Date.now() + SESSION_MAX_AGE_SECONDS * 1000);

    const [session] = await db
      .select()
      .from(adminSessions)
      .where(
        and(
          eq(adminSessions.sessionTokenHash, tokenHash),
          gt(adminSessions.expiresAt, new Date())
        )
      )
      .limit(1);

    if (!session) return null;

    const remaining = Math.floor((session.expiresAt.getTime() - Date.now()) / 1000);
    if (remaining <= SESSION_REFRESH_WINDOW_SECONDS) {
      await db.update(adminSessions).set({ expiresAt: nextExpiry }).where(eq(adminSessions.sessionTokenHash, tokenHash));
      const cookieStore = await cookies();
      cookieStore.set(SESSION_COOKIE_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: SESSION_MAX_AGE_SECONDS,
      });
    }

    return session;
  } catch (error) {
    console.error("Unable to refresh admin session:", error);
    return null;
  }
}

export async function getSession() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!token) return null;

    return await refreshSessionIfNeeded(token);
  } catch (error) {
    console.error("Unable to get admin session:", error);
    return null;
  }
}

export async function requireAdminSession() {
  const session = await getSession();
  if (!session) {
    redirect("/admin/login");
  }
  return session;
}

export async function deleteSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  cookieStore.delete(SESSION_COOKIE_NAME);

  if (token) {
    try {
      const db = getDb();
      const tokenHash = await hashToken(token);
      await db.delete(adminSessions).where(eq(adminSessions.sessionTokenHash, tokenHash));
    } catch (error) {
      console.error("Error deleting session from DB:", error);
    }
  }
}
