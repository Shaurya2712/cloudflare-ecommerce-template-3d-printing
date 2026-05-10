import { siteConfig } from "@/config/site";

// Central strings and labels for easy customization.
// Update these values to rebrand the app without touching component code.

export const brand = {
  name: siteConfig.name,
  tagline: "Precision Fabrication",
  logoText: "3D",
  description: siteConfig.description,
  copyright: `© ${new Date().getFullYear()} ${siteConfig.name}. All rights reserved.`,
};

export const navigation = {
  home: "Home",
  collection: "Catalog",
  customPrinting: "Custom Printing",
  catalog: "Catalog",
  startPrinting: "Start Printing",
  uploadModel: "Upload Your Model",
  browseParts: "Browse Premium Parts",
  search: "Search products",
  menu: "Menu",
};

export const routes = {
  home: "/",
  products: "/products",
  customPrinting: "/custom-printing",
  search: "/search",
};

export const hero = {
  title: `${siteConfig.name}. Precision 3D Fabrication`,
  subtitle: "Designer-grade 3D printing, tailored manufacturing workflows, and instant WhatsApp ordering for high-end custom parts.",
  features: [
    {
      title: "Micro-detail accuracy",
      value: "0.05 mm",
      subtitle: "Fine textures, crisp edges.",
    },
    {
      title: "Material labs",
      value: "PLA, Resin, Nylon",
      subtitle: "Engineered for function.",
    },
    {
      title: "Fast turnarounds",
      value: "48-72 hrs",
      subtitle: "Optimized production flow.",
    },
  ],
  cards: [
    {
      label: "Rapid prototyping",
      detail: "Precision layering for concept-ready models.",
    },
    {
      label: "Custom engineering",
      detail: "Industrial-grade prints for functional assemblies.",
    },
  ],
  livePrintQueue: {
    label: "Live Print Queue",
    defaultTitle: "Next batch processing",
    defaultTime: "18:30",
  },
};

export const sections = {
  materialsApplications: {
    title: "Materials & applications",
    subtitle: "Navigate precision-ready models, functional assemblies, and designer-grade prototypes.",
    viewCollection: "View Collection",
    explore: "Explore tailored 3D prints for your next high-end application.",
  },
  featuredBuilds: {
    title: "Featured precision builds",
    subtitle: "Browse the top custom prints that highlight material fidelity and engineering refinement.",
    shopAll: "Shop All Products",
  },
};

export const footer = {
  description: "Your premium 3D printing studio for high-fidelity prototypes, industrial components, and custom manufacturing workflows.",
  quickLinks: "Quick Links",
  connect: "Connect",
  privacy: "Privacy",
  terms: "Terms",
};

export const admin = {
  stats: {
    products: "Products",
    categories: "Categories",
    inquiries: "Inquiries",
    orders: "Orders",
  },
  actions: {
    markAsFavorite: "Mark as favourite (featured)",
    featured: "Featured",
    add: "Add",
  },
  livePrintQueue: {
    description: "Updates the \"Live Print Queue\" card shown on the homepage hero.",
  },
};

export const meta = {
  title: siteConfig.name,
  description: "Modern storefront powered by Cloudflare Pages and D1.",
};