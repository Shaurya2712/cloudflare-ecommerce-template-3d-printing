import Link from "next/link";
import { getRequestContext } from "@cloudflare/next-on-pages";
import { brand, footer, navigation, routes } from "@/constants/strings";

export const Footer = () => {
  const env = getRequestContext()?.env as { WHATSAPP_NUMBER: string; SUPPORT_EMAIL: string } || {
    WHATSAPP_NUMBER: "1234567890",
    SUPPORT_EMAIL: "support@demo.com",
  };

  return (
    <footer className="border-t border-white/10 bg-slate-950/90 px-6 py-20 text-gray-300 backdrop-blur-2xl sm:px-12">
     
      <div className="mx-auto max-w-6xl flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-xl space-y-3">
             <Link href="/" className="flex items-center gap-3 rounded-2xl pr-3 py-2 transition hover:opacity-90">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black shadow-lg shadow-black/20">
              {brand.logoText}
            </div>
            <div className="hidden flex-col leading-tight sm:flex">
              <span className="text-md font-semibold text-white">{brand.name}</span>
              <span className="text-[11px] uppercase tracking-[0.32em] text-gray-500 dark:text-gray-400">{brand.tagline}</span>
            </div>
          </Link>
       
          <p className="text-sm leading-7 text-gray-400">
            {footer.description}
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-gray-500">{footer.quickLinks}</p>
            <ul className="mt-6 space-y-3 text-sm text-gray-300">
              <li>
                <Link href={routes.home} className="transition hover:text-white">{navigation.home}</Link>
              </li>
              <li>
                <Link href={routes.products} className="transition hover:text-white">{navigation.catalog}</Link>
              </li>
              <li>
                <Link href={routes.customPrinting} className="transition hover:text-white">{navigation.customPrinting}</Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-gray-500">{footer.connect}</p>
            <ul className="mt-6 space-y-3 text-sm text-gray-300">
              <li>
                <a href={`https://wa.me/${env.WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
                  WhatsApp: +91 {env.WHATSAPP_NUMBER}
                </a>
              </li>
              <li>
                <a href={`mailto:${env.SUPPORT_EMAIL}`} className="transition hover:text-white">
                  {env.SUPPORT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-16 border-t border-white/10 pt-8 text-sm text-gray-500">
        <div className="mx-auto max-w-6xl flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p>{brand.copyright}</p>
          <div className="flex flex-wrap gap-6">
            <Link href="#" className="transition hover:text-white">{footer.privacy}</Link>
            <Link href="#" className="transition hover:text-white">{footer.terms}</Link>
          </div>
        </div>
      </div>

    </footer>
  );
};
