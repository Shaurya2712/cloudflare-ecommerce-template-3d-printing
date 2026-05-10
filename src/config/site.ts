export const siteConfig = {
  name: "Cloudflare Ecommerce",
  description:
    "A premium Cloudflare-first ecommerce starter with Next.js, Tailwind CSS, Drizzle ORM, Cloudflare D1/R2, and a built-in admin interface.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  currency: "USD",
  defaultCountry: "US",
  adminEmail: process.env.ADMIN_EMAIL ?? "admin@example.com",
  emailFrom: process.env.EMAIL_FROM ?? "noreply@example.com",
  supportedCurrencies: ["USD"],
  defaultCategories: ["custom-printing", "apparel", "accessories"],
  brand: {
    logo: "/logo.svg",
    favicon: "/favicon.ico",
  },
};
