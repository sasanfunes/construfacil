import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Bloque Verde Pino del sistema de diseño (portadas y cierres): dentro del ancho de la página,
 * esquinas de 24 px y el círculo tenue arriba a la derecha. `deep` usa Bosque Profundo, el de
 * las portadas. Lleva `on-brand` para el anillo de foco y el texto secundario.
 */
export function BrandBlock({
  deep = false,
  className,
  children,
  ...props
}: ComponentProps<"section"> & { deep?: boolean; children: ReactNode }) {
  return (
    <section className="container-page py-4 md:py-6" {...props}>
      <div
        className={cn(
          "on-brand relative isolate overflow-hidden rounded-3xl px-6 py-10 text-brand-foreground md:px-14 md:py-16",
          "before:pointer-events-none before:absolute before:-top-32 before:-right-24 before:-z-10 before:size-96 before:rounded-full before:border-[4.5rem] before:border-white/[0.04]",
          deep ? "bg-brand-deep" : "bg-brand",
          className,
        )}
      >
        {children}
      </div>
    </section>
  );
}
