import { getRequestContext } from "@cloudflare/next-on-pages";

function normalizeR2Key(key: string) {
  const normalized = key
    .replace(/\\/g, "/")
    .replace(/\0/g, "")
    .split("/")
    .filter((segment) => segment && segment !== "." && segment !== "..")
    .join("/");
  if (!normalized) {
    throw new Error("Invalid R2 key.");
  }
  return normalized;
}

export async function uploadToR2(
  file: File | Blob,
  key: string,
  bucketBinding: "R2_PUBLIC" | "R2_PRIVATE"
) {
  const env = getRequestContext().env as any;
  const bucket = env[bucketBinding] as R2Bucket;
  if (!bucket) {
    throw new Error(`R2 binding ${bucketBinding} is unavailable in the request context.`);
  }

  const safeKey = normalizeR2Key(key);

  await bucket.put(safeKey, file, {
    httpMetadata: {
      contentType: (file as File).type || "application/octet-stream",
    },
  });

  return safeKey;
}

export async function deleteFromR2(key: string, bucketBinding: "R2_PUBLIC" | "R2_PRIVATE") {
  const env = getRequestContext().env as any;
  const bucket = env[bucketBinding] as R2Bucket;
  if (!bucket) {
    throw new Error(`R2 binding ${bucketBinding} is unavailable in the request context.`);
  }
  await bucket.delete(normalizeR2Key(key));
}

export async function getFromR2(key: string, bucketBinding: "R2_PUBLIC" | "R2_PRIVATE") {
  const env = getRequestContext().env as any;
  const bucket = env[bucketBinding] as R2Bucket;
  if (!bucket) {
    throw new Error(`R2 binding ${bucketBinding} is unavailable in the request context.`);
  }
  return await bucket.get(normalizeR2Key(key));
}

export function getR2PublicUrl(key: string) {
  // In Cloudflare Pages, you usually set up a custom domain or use the public bucket URL
  // For this template, we'll assume a public bucket URL is provided via env or convention
  // Alternatively, you can create a proxy route /api/images/[key]
  return `/api/storage/${key}`;
}
