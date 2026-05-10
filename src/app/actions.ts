"use server";

import { getDb } from "@/lib/db";
import {
  categories,
  products,
  productImages,
  productSizes,
  orders,
  inquiries,
  siteSettings,
} from "@/lib/db/schema";
import { eq, desc, and } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSession, deleteSession, verifyAdmin, requireAdminSession } from "@/lib/auth";
import { uploadToR2 } from "@/lib/r2";
import { getRequestContext } from "@cloudflare/next-on-pages";
import { z } from "zod";

const MAX_PRODUCT_IMAGE_BYTES = 10 * 1024 * 1024; // 10MB
const MAX_PRODUCT_IMAGES_PER_SAVE = 8;
const MAX_INQUIRY_UPLOAD_BYTES = 50 * 1024 * 1024; // 50MB
const ALLOWED_INQUIRY_EXTENSIONS = new Set(["stl", "obj", "step", "stp", "iges", "igs"]);

function sanitizeFilename(name: string) {
  return name
    .replace(/\\/g, "_")
    .replace(/\//g, "_")
    .replace(/\s+/g, "_")
    .replace(/[^\w.\-()]/g, "_")
    .slice(0, 160);
}

function getFileExtension(name: string) {
  const match = name.toLowerCase().match(/\.([a-z0-9]+)$/);
  return match?.[1] ?? "";
}

// --- AUTH ACTIONS ---

export async function loginAction(password: string) {
  if (!password || typeof password !== "string") return { error: "Password is required" };
  const isValid = await verifyAdmin(password);
  if (!isValid) return { error: "Invalid password" };

  const token = crypto.randomUUID();
  await createSession(token);
  return { success: true };
}

export async function logoutAction() {
  const { cookies } = await import("next/headers");
  const cookieStore = await cookies();
  cookieStore.delete("admin_session");

  // We don't await the DB deletion to prevent the 15s timeout from blocking the UI
  deleteSession().catch(console.error);

  redirect("/admin/login");
}

// --- STORE ACTIONS ---

export async function handleWhatsAppOrder(data: {
  productId: string;
  sizeId?: string;
  quantity: number;
  finalPrice: number;
  productName: string;
}) {
  const parsed = z
    .object({
      productId: z.string().min(1),
      sizeId: z.string().min(1).optional(),
      quantity: z.number().int().min(1).max(999),
      finalPrice: z.number().finite().nonnegative(),
      productName: z.string().min(1).max(200),
    })
    .safeParse(data);
  if (!parsed.success) {
    throw new Error("Invalid order payload.");
  }
  data = parsed.data;

  const env = getRequestContext().env as { WHATSAPP_NUMBER: string };
  if (!env?.WHATSAPP_NUMBER) {
    throw new Error("Missing WHATSAPP_NUMBER env binding.");
  }
  const db = getDb();
  const id = crypto.randomUUID();

  // Get size label if sizeId is provided
  let sizeLabel = "";
  if (data.sizeId) {
    const size = await db
      .select()
      .from(productSizes)
      .where(eq(productSizes.id, data.sizeId))
      .get();
    sizeLabel = size?.sizeLabel || "";
  }

  // Save order to DB
  await db.insert(orders).values({
    id,
    productId: data.productId,
    sizeLabel,
    quantity: data.quantity,
    finalPrice: data.finalPrice,
    status: "pending",
  });

  const { headers } = await import("next/headers");
  const host = (await headers()).get("host");
  const protocol = host?.includes("localhost") ? "http" : "https";
  const productUrl = host ? `${protocol}://${host}/products/all/${data.productId}` : `/products/all/${data.productId}`;

  const { getWhatsAppOrderUrl } = await import("@/lib/whatsapp");
  return getWhatsAppOrderUrl({
    productName: data.productName,
    sizeLabel,
    quantity: data.quantity,
    finalPrice: data.finalPrice,
    productUrl,
    whatsappNumber: env.WHATSAPP_NUMBER,
  });
}

export async function createOrderAction(data: {
  productId: string;
  sizeLabel?: string;
  quantity: number;
  finalPrice: number;
  customerPhone?: string;
}) {
  const db = getDb();
  const id = crypto.randomUUID();
  await db.insert(orders).values({
    id,
    ...data,
    status: "pending",
  });
  return id;
}

export async function createInquiryAction(formData: FormData) {
  const db = getDb();
  const id = crypto.randomUUID();

  const name = (formData.get("name") ?? "").toString();
  const email = (formData.get("email") ?? "").toString();
  const phone = (formData.get("phone") ?? "").toString();
  const notes = (formData.get("notes") ?? "").toString();
  const file = formData.get("file");

  const validated = z
    .object({
      name: z.string().trim().min(1).max(120),
      email: z.string().trim().email().max(254),
      phone: z.string().trim().min(6).max(30),
      notes: z.string().trim().max(2000).optional(),
    })
    .safeParse({ name, email, phone, notes: notes || undefined });

  if (!validated.success) {
    return { error: "Please fill all required fields correctly." };
  }

  let fileR2Key: string | null = null;
  let filePublicUrl: string | null = null;

  const { headers } = await import("next/headers");
  const host = (await headers()).get("host");
  const protocol = host?.includes("localhost") ? "http" : "https";

  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_INQUIRY_UPLOAD_BYTES) {
      return { error: "File is too large (max 50MB)." };
    }
    const ext = getFileExtension(file.name);
    if (ext && !ALLOWED_INQUIRY_EXTENSIONS.has(ext)) {
      return { error: "Unsupported file type. Please upload STL/OBJ/STEP/IGES." };
    }
    // Save to public bucket so link works in WhatsApp
    const safeName = sanitizeFilename(file.name);
    fileR2Key = `inquiries/${id}/${safeName || "upload"}`;
    const storedKey = await uploadToR2(file, fileR2Key, "R2_PUBLIC");
    filePublicUrl = host ? `${protocol}://${host}/api/storage/${storedKey}` : `/api/storage/${storedKey}`;
  }

  await db.insert(inquiries).values({
    id,
    name: validated.data.name,
    email: validated.data.email,
    phone: validated.data.phone,
    notes: validated.data.notes,
    fileR2Key,
    status: "pending",
  });

  const env = getRequestContext().env as { WHATSAPP_NUMBER: string };
  if (!env?.WHATSAPP_NUMBER) {
    return { error: "Missing WHATSAPP_NUMBER env binding." };
  }
  const { getWhatsAppInquiryUrl } = await import("@/lib/whatsapp");

  return getWhatsAppInquiryUrl({
    name: validated.data.name,
    email: validated.data.email,
    phone: validated.data.phone,
    notes: validated.data.notes ?? "",
    fileUrl: filePublicUrl || undefined,
    whatsappNumber: env.WHATSAPP_NUMBER,
  });
}

// --- ADMIN ACTIONS ---

export async function upsertProductAction(data: any, images: File[], sizes: any[]) {
  await requireAdminSession();
  const db = getDb();
  const productId = data.id || crypto.randomUUID();

  const validated = z
    .object({
      id: z.string().optional(),
      name: z.string().trim().min(1).max(200),
      description: z.string().trim().max(5000).optional().nullable(),
      categoryId: z.string().min(1),
      basePrice: z.number().finite().nonnegative(),
      discountPct: z.number().finite().min(0).max(100).optional(),
      isFavorite: z.number().int().min(0).max(1).optional(),
    })
    .safeParse(data);
  if (!validated.success) {
    throw new Error("Invalid product payload.");
  }

  const normalizedSizes = z
    .array(
      z.object({
        sizeLabel: z.string().trim().min(1).max(80),
        priceModifier: z.number().finite().optional().default(0),
        stock: z.number().int().min(0).max(1_000_000).optional().default(0),
      })
    )
    .safeParse(sizes);
  if (!normalizedSizes.success) {
    throw new Error("Invalid product variants.");
  }

  if (data.id) {
    await db.update(products).set(validated.data).where(eq(products.id, productId));
  } else {
    await db.insert(products).values({ ...validated.data, id: productId });
  }

  // Handle sizes
  await db.delete(productSizes).where(eq(productSizes.productId, productId));
  if (normalizedSizes.data.length > 0) {
    await db.insert(productSizes).values(
      normalizedSizes.data.map((s) => ({
        id: crypto.randomUUID(),
        productId,
        ...s,
      }))
    );
  }

  // Handle images (simplified: always add new)
  if (images.length > MAX_PRODUCT_IMAGES_PER_SAVE) {
    throw new Error(`Too many images (max ${MAX_PRODUCT_IMAGES_PER_SAVE}).`);
  }
  for (const file of images) {
    if (!(file instanceof File)) {
      throw new Error("Invalid image upload.");
    }
    if (!file.type?.startsWith("image/")) {
      throw new Error("Only image uploads are allowed for products.");
    }
    if (file.size > MAX_PRODUCT_IMAGE_BYTES) {
      throw new Error("Image is too large (max 10MB).");
    }
    const safeName = sanitizeFilename(file.name);
    const r2Key = `products/${productId}/${safeName || crypto.randomUUID()}`;
    const storedKey = await uploadToR2(file, r2Key, "R2_PUBLIC");
    await db.insert(productImages).values({
      id: crypto.randomUUID(),
      productId,
      r2Key: storedKey,
      publicUrl: `/api/storage/${storedKey}`,
    });
  }

  revalidatePath("/products");
  revalidatePath("/admin/products");
  return productId;
}

export async function deleteProductAction(id: string) {
  await requireAdminSession();
  const db = getDb();
  // In a real app, delete from R2 first
  await db.delete(productSizes).where(eq(productSizes.productId, id));
  await db.delete(productImages).where(eq(productImages.productId, id));
  await db.delete(products).where(eq(products.id, id));
  revalidatePath("/products");
  revalidatePath("/admin/products");
}

export async function updateInquiryStatusAction(id: string, status: string) {
  await requireAdminSession();
  const db = getDb();
  await db.update(inquiries).set({ status, updatedAt: new Date() }).where(eq(inquiries.id, id));
  revalidatePath("/admin/inquiries");
}

export async function upsertCategoryAction(data: { id?: string; name: string; slug: string }) {
  await requireAdminSession();
  const db = getDb();
  if (data.id) {
    await db.update(categories).set(data).where(eq(categories.id, data.id));
  } else {
    await db.insert(categories).values({ ...data, id: crypto.randomUUID() });
  }
  revalidatePath("/admin/categories");
}

export async function setCategoryFavoriteAction(categoryId: string, isFavorite: boolean) {
  await requireAdminSession();
  const db = getDb();
  await db.update(categories).set({ isFavorite: isFavorite ? 1 : 0 }).where(eq(categories.id, categoryId));
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/admin/categories");
}

export async function deleteCategoryAction(categoryId: string) {
  await requireAdminSession();
  const db = getDb();

  // Check if category has products
  const productCount = await db.$count(products, eq(products.categoryId, categoryId));
  if (productCount > 0) {
    throw new Error("Cannot delete category with existing products. Please move or delete products first.");
  }

  await db.delete(categories).where(eq(categories.id, categoryId));
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/admin/categories");
}

export async function updateLivePrintQueueAction(data: {
  title: string;
  time: string;
  progressPct: number;
}) {
  await requireAdminSession();
  const parsed = z
    .object({
      title: z.string().trim().min(1).max(80),
      time: z.string().trim().min(1).max(20),
      progressPct: z.number().int().min(0).max(100),
    })
    .safeParse(data);
  if (!parsed.success) {
    throw new Error("Invalid live print queue settings.");
  }

  const db = getDb();
  await db
    .insert(siteSettings)
    .values({
      id: "default",
      livePrintQueueTitle: parsed.data.title,
      livePrintQueueTime: parsed.data.time,
      livePrintQueueProgressPct: parsed.data.progressPct,
      updatedAt: new Date(),
    })
    .onConflictDoUpdate({
      target: siteSettings.id,
      set: {
        livePrintQueueTitle: parsed.data.title,
        livePrintQueueTime: parsed.data.time,
        livePrintQueueProgressPct: parsed.data.progressPct,
        updatedAt: new Date(),
      },
    });

  revalidatePath("/");
  revalidatePath("/search");
  revalidatePath("/admin");
}
