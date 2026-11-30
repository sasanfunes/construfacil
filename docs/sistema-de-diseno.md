# Sistema de diseño de marca (v1.0)

Resumen del sistema que entregó el dueño del producto (export de Figma Make, 30 nov 2026) y de cómo se aplica en el código. Los logos originales están en `docs/marca/`. Las decisiones y los ajustes de contraste están en `docs/decisiones.md`.

## Idea rectora

> "Cada pantalla debe responder: ¿Qué sigue?"
> Claridad antes que decoración. Acompañamiento antes que presión.

Tres principios: **humana** (hablamos como familia), **transparente** (cada precio, proceso y siguiente paso se dice con claridad) y **esperanzadora** (una decisión compleja se siente posible).

## Color: regla 60 / 30 / 10

| Nombre          | Hex       | Rol              | Token en `globals.css`                                                        |
| --------------- | --------- | ---------------- | ----------------------------------------------------------------------------- |
| Crema Hogar     | `#F7F3E9` | Fondo (60 %)     | `muted`; el lienzo de la página es `#FBFAF6` (`background`)                   |
| Verde Pino      | `#164B3A` | Principal (30 %) | `brand`                                                                       |
| Bosque Profundo | `#0B3328` | Texto, portadas  | `brand-deep`; el texto usa `#15332A` (`foreground`)                           |
| Naranja Teja    | `#E96B3A` | Acento (10 %)    | `teja` (sin texto); botones: `primary` `#C65027`; texto: `teja-ink` `#B4471F` |
| Sol Catracho    | `#F2B84B` | Apoyo            | `sun` (foco y etiquetas destacadas)                                           |
| Hoja            | `#2E725A` | Secundario       | `secondary`, `success`                                                        |
| Cielo           | `#DCECE6` | Info suave       | `accent` (selección y realces)                                                |
| Arcilla         | `#9F3D27` | Error            | `destructive`                                                                 |

Avisos: `success-soft`, `info-soft`, `warning-soft`, `destructive-soft`, cada uno con su color de texto.

## Tipografía

- **Sora** (títulos, 700; h3 y h4 en 600), con interletrado de −0.035em.
- **Outfit** (texto), cuerpo de 16 / 26.
- Escala: H1 48 / 52, H2 36 / 42, cuerpo 16 / 26, etiqueta 12 / 16 en mayúsculas (utilidad `eyebrow`).

## Forma, espacio y movimiento

- Espaciado con base 4.
- Radios: 4 (detalles), 8 (botones y campos, `rounded-lg`), 16 (tarjetas, `rounded-2xl`), 24 (bloques, `rounded-3xl`) y píldora (etiquetas).
- Elevación: `shadow-card`, `shadow-raised`, `shadow-overlay`; el botón principal lleva `shadow-cta`.
- Íconos de 24 × 24, trazo 1.8 y extremos redondos (Lucide, ajustado en `globals.css`).
- Movimiento natural y breve: 120 ms para hover, foco y selección; 240 ms para paneles. Se respeta `prefers-reduced-motion`.

## Componentes

- **Botones:** una acción primaria por contexto. Naranja Teja solo para el siguiente paso. Variantes: principal, `brand` (Verde Pino), `outline` (secundario blanco con borde), `outline-on-brand`, `tertiary` (Cielo), `ghost` y `link`.
- **Etiquetas:** píldoras con fondo suave (`Badge`: neutral, sun, success, warning, info…).
- **Campos:** 44 px de alto, radio 8, borde con 3:1 de contraste.
- **Navegación:** encabezado crema con el logo; la sección actual en Verde Pino con una línea Naranja Teja.
- **Bloques verdes:** `BrandBlock` (radio 24 y el círculo tenue).

## Voz y formatos

| Contexto     | Haz esto                               | Evita esto         |
| ------------ | -------------------------------------- | ------------------ |
| Botón        | Continuar                              | Proceder           |
| Error        | Revisa el número e inténtalo de nuevo. | Entrada inválida.  |
| Vacío        | Todavía no tienes proyectos.           | No hay datos.      |
| Confirmación | Listo, recibimos tu solicitud.         | Operación exitosa. |

- Fecha: "24 de mayo de 2025".
- Moneda: "US$ 12,450" (código, espacio y valor).
- Teléfono: "+1 (305) 555-0142".
- Imágenes: personas reales, luz natural y contextos hondureños.

## Accesibilidad (mínimo WCAG 2.2 AA)

- Contraste de 4.5:1 para texto normal y 3:1 para texto grande e interfaz. Algunos colores del sistema no lo cumplen tal cual; los ajustes están en `docs/decisiones.md`.
- Foco siempre visible: anillo Sol Catracho de 3 px con separación, más una línea interior oscura para que se vea sobre crema.
- Área táctil de 44 × 44 y navegación completa por teclado.
