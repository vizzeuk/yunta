# shadcn/ui

La base de todo. No es un paquete: el CLI copia el código del componente a `components/ui/` y desde ahí es tuyo. También es el **sistema de registros** que usan casi todas las demás librerías de esta carpeta (`pnpm dlx shadcn@latest add @<registro>/<componente>`).

Verificado el 30-nov-2026 con ui.shadcn.com, `https://ui.shadcn.com/r/index.json`, `https://ui.shadcn.com/r/registries.json` y el repo `shadcn-ui/ui`.

## Resumen

| Ítem | Valor |
|---|---|
| Sitio / repo | https://ui.shadcn.com · https://github.com/shadcn-ui/ui |
| Licencia | MIT. Todo gratis |
| CLI | `shadcn` (versión 4.23.1 al 30-nov-2026) |
| Compatibilidad | Tailwind v4 y React 19 oficiales ("all components are updated for Tailwind v4 and React 19"). El propio sitio corre en Next 16.4.5, React 19.2.3, Tailwind 4.3. Next 16: no lo dice la página de instalación, pero el sitio lo usa |
| Primitivas | `radix-ui` por defecto; el CLI ofrece la opción `--base` (Base UI) [detalle sin verificar] |
| Animaciones CSS | `tw-animate-css` (reemplazó a `tailwindcss-animate`, deprecado desde mar-2025) |
| Deprecado | `toast` → usar `sonner`. Estilo `default` → `new-york` |
| Riesgo de abuso | Bajo. Sin efectos decorativos |

## Instalación

```bash
pnpm create next-app@latest          # Tailwind v4 viene por defecto
pnpm dlx shadcn@latest init          # o: pnpm dlx shadcn@latest init -t next
pnpm dlx shadcn@latest add button card input table badge dialog tabs skeleton sonner
```

Registros de terceros (los namespaces vienen en el índice oficial, no hace falta tocar `components.json` con CLI ≥ 3.0):

```bash
pnpm dlx shadcn@latest add @magicui/number-ticker
pnpm dlx shadcn@latest search @aceternity -q "card"
pnpm dlx shadcn@latest view @cult-ui/prompt-composer
pnpm dlx shadcn@latest mcp init --client claude   # MCP de shadcn para Claude Code
```

Índice de registros con su "salud" (útil antes de instalar): `https://ui.shadcn.com/r/registries.json`.

## Componentes útiles para una demo de agentes

| Necesidad | Componente (`add <slug>`) | Nota |
|---|---|---|
| Traza de pasos del agente | `trace` | Nuevo. Lista de pasos con ícono, título, descripción y estado (`running`, `error`, `pending`); líneas que se expanden. Pensado para razonamiento, tool calls, fuentes, comandos y edits |
| Respuesta del agente | `message`, `message-scroller`, `marker`, `bubble`, `attachment` | `message` = la respuesta; `trace` = los pasos; `marker` = separadores entre turnos. `message-scroller` anuncia líneas nuevas a lectores de pantalla |
| Código / logs | `code-block` | Usado por `trace` para mostrar output expandido |
| Carga | `spinner`, `skeleton`, `progress` | Skeleton + texto de qué hace el agente |
| Notificaciones | `sonner` | No usar `toast` (deprecado) |
| Command palette | `command` | Usa `cmdk` |
| Gráficos | `chart` | Usa `recharts` 3 |
| Tablas | `table` (+ guía "Data Table" con TanStack Table) | |
| Vacío / filas | `empty`, `item`, `kbd` | `empty` para estados vacíos con acción |
| Layout de app | `sidebar`, `resizable`, `sheet`, `drawer` | |

Lista completa de `registry:ui` al 30-nov-2026: accordion, alert, alert-dialog, aspect-ratio, attachment, avatar, badge, breadcrumb, bubble, button, button-group, calendar, card, carousel, chart, checkbox, code-block, collapsible, combobox, command, context-menu, dialog, direction, drawer, dropdown-menu, empty, field, form, hover-card, input, input-group, input-otp, item, kbd, label, marker, menubar, message, message-scroller, native-select, navigation-menu, pagination, popover, progress, questionnaire, radio-group, resizable, scroll-area, select, separator, sheet, sidebar, skeleton, slider, sonner, spinner, switch, table, tabs, textarea, toast, toggle, toggle-group, tooltip, trace.

## Complemento: AI Elements (Vercel)

Registro `@ai-elements` (https://ai-sdk.dev/elements), componentes shadcn para chats y agentes hechos para el AI SDK (`ai`). Slugs verificados: `conversation`, `message`, `prompt-input`, `reasoning`, `tool`, `chain-of-thought`, `task`, `sources`, `loader`, `shimmer`, `plan`, `queue`, `confirmation`.

```bash
pnpm dlx shadcn@latest add @ai-elements/tool
```

Úsalo solo si el backend usa AI SDK (`tool` depende de `ai`). Si no, `trace` + `message` de shadcn bastan.

## Cómo usarlo bien / riesgo de abuso

- Profesional: cambiar las variables CSS (`--background`, `--primary`, `--radius`…) a la paleta del producto antes de construir pantallas. Un solo acento.
- Genérico: dejar el tema gris por defecto sin tocar; se nota "plantilla shadcn".

## Opinión de Vicente

Pendiente.
