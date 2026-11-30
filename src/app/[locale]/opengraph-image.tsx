import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { ImageResponse } from "next/og";

import { logoSvgMarkup } from "@/components/shared/logo";
import { routing } from "@/i18n/routing";

/** Imagen para compartir en WhatsApp y redes: el logo y el mensaje central, con el sistema de diseño. */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const LOGO = `data:image/svg+xml;base64,${Buffer.from(logoSvgMarkup("inverse")).toString("base64")}`;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Es un Route Handler: aquí no hay root params, así que el idioma sale de `params`.
export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const requested = (await params).locale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const [t, tc] = await Promise.all([
    getTranslations({ locale, namespace: "home.hero" }),
    getTranslations({ locale, namespace: "common" }),
  ]);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#0b3328",
        color: "#ffffff",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -170,
          right: -120,
          width: 520,
          height: 520,
          borderRadius: 999,
          border: "90px solid rgba(255, 255, 255, 0.04)",
          display: "flex",
        }}
      />
      <img src={LOGO} width={410} height={65} alt={tc("brand")} />
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 700, lineHeight: 1.08, maxWidth: 980 }}>
          {t.markup("title", { em: (chunks) => chunks })}
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#c5d6cf" }}>{t("subtitle")}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ display: "flex", width: 160, height: 14, borderRadius: 999, background: "#e96b3a" }} />
        <div
          style={{
            display: "flex",
            padding: "8px 18px",
            borderRadius: 999,
            background: "#f2b84b",
            color: "#0b3328",
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          {t("badge")}
        </div>
      </div>
    </div>,
    size,
  );
}
