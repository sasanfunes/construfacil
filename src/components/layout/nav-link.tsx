"use client";

import type { ReactNode } from "react";

import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import type { NAV_ITEMS } from "./nav-items";

/**
 * Enlace del menú principal. Marca la sección actual (aria-current) como pide el sistema de
 * diseño: texto Verde Pino y una línea Naranja Teja debajo (en el menú del celular, fondo Cielo).
 */
export function NavLink({
  href,
  children,
  variant,
}: {
  href: (typeof NAV_ITEMS)[number]["href"];
  children: ReactNode;
  variant: "bar" | "menu";
}) {
  const pathname = usePathname();
  const current = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={cn(
        variant === "bar"
          ? "relative inline-flex min-h-11 items-center px-3 text-[0.9375rem] font-semibold text-muted-foreground transition-colors after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-teja after:opacity-0 hover:text-brand aria-[current=page]:text-brand aria-[current=page]:after:opacity-100"
          : "flex min-h-12 items-center rounded-lg px-3 text-lg font-semibold hover:bg-accent aria-[current=page]:bg-accent aria-[current=page]:text-brand",
      )}
    >
      {children}
    </Link>
  );
}
