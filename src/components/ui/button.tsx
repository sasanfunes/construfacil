import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

/**
 * Botón base (patrón shadcn/ui, estilos del sistema de diseño). 44 px de alto como mínimo.
 * `default` es la acción principal en Naranja Teja: solo una por pantalla, para el siguiente
 * paso. El texto puede pasar a dos líneas: en un celular angosto, un botón largo no debe
 * empujar la página hacia los lados.
 */
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-transparent text-center font-bold transition duration-150 ease-out hover:not-disabled:-translate-y-px disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        /** Principal: el siguiente paso. */
        default: "bg-primary text-primary-foreground shadow-cta hover:bg-primary-hover",
        /** Verde Pino: acción firme que no es el siguiente paso (enviar una solicitud). */
        brand: "bg-brand text-brand-foreground hover:bg-brand-deep",
        /** Secundario del sistema: superficie blanca con borde. */
        outline: "border-border bg-card text-foreground hover:border-brand hover:text-brand",
        /** Secundario sobre un bloque verde. */
        "outline-on-brand": "border-white/25 bg-white/10 text-white hover:bg-white/15",
        /** Terciario: fondo Cielo. */
        tertiary: "bg-accent text-accent-foreground hover:bg-accent/70",
        ghost: "text-brand hover:bg-accent",
        link: "min-h-11 px-0 text-secondary underline underline-offset-4 hover:text-brand hover:not-disabled:translate-y-0",
      },
      size: {
        default: "min-h-11 px-[1.125rem] py-2 text-[0.9375rem] [&_svg]:size-[1.125rem]",
        lg: "min-h-12 px-6 py-2.5 text-base leading-snug [&_svg]:size-5",
        icon: "size-11 [&_svg]:size-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    /** Renderiza el hijo (por ejemplo un enlace) con el estilo de botón. */
    asChild?: boolean;
  };

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
