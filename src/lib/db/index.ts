import { drizzle } from "drizzle-orm/d1";
import * as schema from "./schema";
import { getRequestContext } from "@cloudflare/next-on-pages";

export function getDb() {
  const env = getRequestContext().env as { DB?: D1Database };
  if (!env?.DB) {
    throw new Error("Database binding is unavailable in the request context. Ensure your D1 binding is configured for this environment.");
  }
  return drizzle(env.DB, { schema });
}
