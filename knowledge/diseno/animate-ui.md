# Animate UI

En su versión 2 cambió de modelo: ya no es principalmente un registro para copiar, sino un **paquete npm (`@animate-ui/react`) con primitivas animadas que reemplazan a Radix UI, Base UI o React Aria**. Un CLI cambia los imports de tus componentes shadcn ya instalados y quedan animados. El registro shadcn `@animate-ui` hoy trae sobre todo íconos animados (773) y algunos fondos y botones.

Verificado el 30-nov-2026 con animate-ui.com (`/docs/installation`), npm (`@animate-ui/react` 2.4.6, `@animate-ui/cli` 2.4.0), el repo `imskyleen/animate-ui` y `https://animate-ui.com/r/registry.json`.

## Resumen

| Ítem | Valor |
|---|---|
| Sitio / repo | https://animate-ui.com · https://github.com/imskyleen/animate-ui |
| Licencia | **MIT + Commons Clause**: uso libre en cualquier producto, incluso comercial; prohibido vender o redistribuir los componentes tal cual |
| Pro | No encontré oferta de pago |
| Instalación | npm `@animate-ui/react` + `motion`; CLI `@animate-ui/cli`; registro `@animate-ui/<slug>` para íconos y fondos |
| Compatibilidad | Peer deps: `react` ^19, `react-dom` ^19, `motion` ^14. Primitivas opcionales: `radix-ui`, `@base-ui/react`, `react-aria-components`. El paquete publica código fuente `.tsx`; si Next no lo compila, agregar `transpilePackages: ["@animate-ui/react"]` en `next.config` [sin verificar] |
| Animación | `motion` v14 |
| Riesgo de abuso | Bajo (anima los componentes que ya tienes) |

## Instalación

```bash
pnpm add @animate-ui/react motion
npx @animate-ui/cli@latest animate accordion --dry-run   # ver qué cambiaría
npx @animate-ui/cli@latest animate all                   # anima todos los componentes shadcn instalados
```

El CLI lee `components.json`, cambia los imports de primitivas y quita las clases de animación CSS que Motion reemplaza. Hacer commit antes de correrlo.

A mano:

```tsx
// antes
import { Accordion as AccordionPrimitive } from 'radix-ui';
// después
import { Accordion as AccordionPrimitive } from '@animate-ui/react/primitives/radix-ui';
```

Ajuste global de velocidad: `AnimateUIProvider` de `@animate-ui/react/provider` con la prop `tempo`.

Íconos y fondos del registro:

```bash
pnpm dlx shadcn@latest add @animate-ui/icons-lucide-loader-circle
pnpm dlx shadcn@latest add @animate-ui/backgrounds-hexagon
```

## Componentes útiles para una demo de agentes

| Pieza | Import / slug | Para qué |
|---|---|---|
| shadcn animado completo | `animate all` | Tabs, dialog, dropdown, accordion, tooltip, switch, progress con movimiento coherente sin cambiar diseño |
| Typing | `@animate-ui/react/primitives/texts/typing` | Respuesta que se escribe |
| Sliding / Counting Number | `.../primitives/texts/sliding-number`, `.../texts/counting-number` | KPIs |
| Shimmering | `.../primitives/texts/shimmering` | "Pensando…" |
| Code Block | `@animate-ui/react/primitives/code-block` | Código que se escribe (usa `shiki`) |
| Pinned List | `@animate-ui/react/primitives/pinned-list` | Lista de tareas o agentes fijables |
| Íconos animados | `@animate-ui/icons-lucide-<nombre>` | Íconos Lucide con animación al hover (loader, terminal, check…) |

Textos disponibles en `primitives/texts/`: counting-number, gradient, highlight, morphing, rolling, rotating, scrolling-number, shimmering, sliding, sliding-number, splitting, swapping, typing.

## Cómo usarlo bien / riesgo de abuso

- Profesional: correr `animate all` al inicio y olvidarse; todo el producto gana transiciones consistentes. Íconos animados solo en acciones principales.
- Genérico: fondos `backgrounds-stars`, `backgrounds-gravity-stars`, `backgrounds-fireworks`, `backgrounds-hole` detrás de pantallas de trabajo; texto `gradient` en títulos.

## Opinión de Vicente

Pendiente.
