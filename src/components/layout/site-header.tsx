import { getTranslations } from "next-intl/server";

import { Logo } from "@/components/shared/logo";
import { Link } from "@/i18n/navigation";

import { LocaleSwitcher } from "./locale-switcher";
import { MobileMenu } from "./mobile-menu";
import { NAV_ITEMS } from "./nav-items";
import { NavLink } from "./nav-link";

export async function SiteHeader() {
  const t = await getTranslations("common");

  const links = NAV_ITEMS.map(({ href, key }) => ({ href, label: t(`nav.${key}`) }));

  return (
    <header className="relative z-30 border-b bg-muted">
      <div className="container-page flex min-h-[4.5rem] items-center justify-between gap-3">
        <Link
          href="/"
          aria-label={t("header.homeLabel")}
          className="inline-flex min-h-11 shrink-0 items-center rounded-lg"
        >
          <Logo className="h-7 sm:h-8" />
        </Link>

        <nav aria-label={t("header.mainNav")} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <NavLink href={link.href} variant="bar">
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <LocaleSwitcher
            label={t("localeSwitcher.label")}
            names={{
              es: { short: t("localeSwitcher.esShort"), full: t("localeSwitcher.es") },
              en: { short: t("localeSwitcher.enShort"), full: t("localeSwitcher.en") },
            }}
          />
          <MobileMenu openLabel={t("header.menu")} closeLabel={t("header.closeMenu")}>
            <nav aria-label={t("header.mainNav")} className="container-page py-3">
              <ul className="flex flex-col">
                {links.map((link) => (
                  <li key={link.href}>
                    <NavLink href={link.href} variant="menu">
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
