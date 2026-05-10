import { getFromR2 } from "@/lib/r2";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ key: string[] }> }
) {
  const segments = (await params).key;
  if (segments.some((segment) => segment === ".." || segment.includes(".."))) {
    return new Response("Bad Request", { status: 400 });
  }
  const key = segments.join("/");
  const object = await getFromR2(key, "R2_PUBLIC");

  if (!object) {
    return new Response("Not Found", { status: 404 });
  }

  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set("etag", object.httpEtag);

  return new Response(object.body, {
    headers,
  });
}
