import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { deleteSession } from "@/lib/auth";

export const runtime = "edge";

export async function GET() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_session");

  // Clean up DB in background
  deleteSession().catch(console.error);

  redirect("/");
}
