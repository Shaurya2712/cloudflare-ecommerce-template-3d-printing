import { getSession } from "@/lib/auth";
import AdminShell from "@/components/admin/AdminShell";

export const runtime = "edge";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let session = null;

  try {
    session = await getSession();
  } catch (error) {
    console.error("Admin layout failed to retrieve session:", error);
  }

  if (!session) {
    return <main className="min-h-screen bg-background">{children}</main>;
  }

  return <AdminShell>{children}</AdminShell>;
}
