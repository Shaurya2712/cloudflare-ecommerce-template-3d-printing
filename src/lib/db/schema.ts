import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const categories = sqliteTable("categories", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  isFavorite: integer("is_favorite").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
});

export const products = sqliteTable("products", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  categoryId: text("category_id").references(() => categories.id),
  basePrice: real("base_price").notNull(),
  discountPct: real("discount_pct").default(0),
  isFavorite: integer("is_favorite").notNull().default(0),
  rating: real("rating").default(0),
  createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
});

export const siteSettings = sqliteTable("site_settings", {
  id: text("id").primaryKey(),
  livePrintQueueTitle: text("live_print_queue_title").notNull().default("Next batch processing"),
  livePrintQueueTime: text("live_print_queue_time").notNull().default("18:30"),
  livePrintQueueProgressPct: integer("live_print_queue_progress_pct").notNull().default(58),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
});

export const productImages = sqliteTable("product_images", {
  id: text("id").primaryKey(),
  productId: text("product_id").notNull().references(() => products.id),
  r2Key: text("r2_key").notNull(),
  publicUrl: text("public_url").notNull(),
  sortOrder: integer("sort_order").default(0),
});

export const productSizes = sqliteTable("product_sizes", {
  id: text("id").primaryKey(),
  productId: text("product_id").notNull().references(() => products.id),
  sizeLabel: text("size_label").notNull(),
  priceModifier: real("price_modifier").default(0),
  stock: integer("stock").notNull().default(0),
});

export const inquiries = sqliteTable("inquiries", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  notes: text("notes"),
  fileR2Key: text("file_r2_key"),
  status: text("status").notNull().default("pending"), // pending, reviewed, closed
  createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
  updatedAt: integer("updated_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
});

export const orders = sqliteTable("orders", {
  id: text("id").primaryKey(),
  productId: text("product_id").notNull().references(() => products.id),
  sizeLabel: text("size_label"),
  quantity: integer("quantity").notNull().default(1),
  finalPrice: real("final_price").notNull(),
  customerPhone: text("customer_phone"),
  status: text("status").notNull().default("pending"), // pending, completed, cancelled
  createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
});

export const adminSessions = sqliteTable("admin_sessions", {
  id: text("id").primaryKey(),
  sessionTokenHash: text("session_token_hash").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).default(sql`(strftime('%s', 'now'))`),
  expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
});
