"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { navigation, routes } from "@/constants/strings";

const links = [
  { name: navigation.home, href: routes.home },
  { name: navigation.collection, href: routes.products },
  { name: navigation.customPrinting, href: routes.customPrinting },
];

export function LinksDesktop() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-6">
      {links.map((link) => {
        const isActive =
          link.href === "/"
            ? pathname === link.href
            : pathname.startsWith(link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "text-sm font-semibold transition-all duration-200",
              isActive
                ? "text-accent underline decoration-accent/20 underline-offset-8"
                : "text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
            )}
          >
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
}
