# 21st.dev

Catálogo comunitario (más de 12.000 componentes, plantillas y temas React + Tailwind), no una librería única. Sirve para buscar algo muy específico ("log viewer", "bash tool card") cuando las librerías de esta carpeta no lo tienen. Incluye 21st AI (generador de componentes, antes "Magic Chat") y el 21st MCP (antes "Magic MCP").

Verificado el 30-nov-2026 con `https://21st.dev/llms.txt`, `https://21st.dev/pricing.md`, `https://21st.dev/mcp.md` y páginas `.md` de componentes.

## Resumen

| Ítem | Valor |
|---|---|
| Sitio / repo | https://21st.dev · https://github.com/serafimcloud/21st (repo MIT, último push mayo 2025) |
| Licencia | **Por componente** (cada página la indica; ej.: Agent Elements es MIT) |
| Gratis | Navegar todo y **2 copias gratis por día**; 5 revisiones gratis del Design Bug Bot |
| Pago | Builder **USD 6/mes** (anual) o USD 8/mes (trimestral): instalaciones ilimitadas y MCP ilimitado. Builder + AI desde USD 15/mes (500 créditos). Team USD 7,50 por asiento |
| Instalación | shadcn CLI con URL y **API key**: `npx shadcn@latest add "https://21st.dev/r/<autor>/<slug>?api_key=$API_KEY_21ST"` |
| MCP / CLI | `npx @21st-dev/cli@latest init --client claude` |
| Compatibilidad | Varía por autor. Revisar en cada componente las dependencias, si usa `framer-motion` o `motion` y si es Tailwind v3 o v4 |
| Riesgo de abuso | Variable (mucho contenido con glow y gradientes) |

## Instalación

```bash
# API key en https://21st.dev/mcp; exportarla en la terminal, nunca escribirla en archivos
pnpm dlx shadcn@latest add "https://21st.dev/r/serafimcloud/bash-tool?api_key=$API_KEY_21ST"
```

Para leer un componente sin la app: agregar `.md` a la URL (`https://21st.dev/@<autor>/components/<slug>.md`). Muestra licencia, dependencias npm e instalación.

## Componentes útiles para una demo de agentes

Librería **Agent Elements** (https://21st.dev/@21st/library/agent-elements, MIT, 22 componentes, deps `clsx` y `tailwind-merge`):

| Componente | Página | Para qué |
|---|---|---|
| Bash Tool | `@21st/components/bash-tool` | Tarjeta de comando con estado idle/running, output y aprobación (Skip / Run) |
| Plan Tool / Todo Tool | `plan-tool`, `todo-tool` | Plan y lista de tareas del agente |
| Thinking Tool | `thinking-tool` | Razonamiento plegable |
| Subagent Tool | `subagent-tool` | Llamada a subagente |
| Search Tool / MCP Tool / Edit Tool / Generic Tool | `search-tool`, `mcp-tool`, `edit-tool`, `generic-tool` | Tool calls por tipo |
| Text Shimmer / Spiral Loader | `text-shimmer`, `spiral-loader` | Estados de carga |
| Agent Chat / Input Bar / Suggestions | `agent-chat`, `input-bar`, `suggestions` | Chat completo |

Búsqueda por categoría (ej. terminales): `https://21st.dev/community/components/s/terminal.md`. Ejemplos: "Log Viewer" (`@mohammadshehadeh`), "Ansi Output" (`@aadixc0de`), "CLI Spinner Loader" (`@elements-`).

## Cómo usarlo bien / riesgo de abuso

- Profesional: usarlo como buscador para una pieza puntual, y re-estilizarla con los tokens del proyecto.
- Genérico: armar la app con diez autores distintos; cada uno trae su propio estilo, radios y colores.
- Antes de instalar: abrir la `.md` del componente y revisar licencia, dependencias y si importa `framer-motion` (cambiar a `motion/react`).
- Con 2 copias diarias gratis, no conviene depender de 21st en la hackathon sin el plan Builder (preguntar a Vicente antes de pagar).

## Opinión de Vicente

Pendiente.
