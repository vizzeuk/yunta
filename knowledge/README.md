# Conocimiento · índice

Busca aquí antes de ir a la web. Lee solo el archivo que necesitas.

| Área | Índice | Qué tiene |
|---|---|---|
| Datos y sistemas públicos de Chile | [gobierno-cl/README.md](gobierno-cl/README.md) | Mercado Público, datos.gob.cl, SII, Registro de Empresas, Ley Chile, Cámara, Senado, Contraloría, Banco Central, CMF, mindicador, Croma (sponsor), transporte (GTFS, buses, Metro), INE, salud, educación, geodatos, MCP comunitarios |
| Diseño: librerías de UI y animación | [diseno/README.md](diseno/README.md) | shadcn/ui, Magic UI, Aceternity, React Bits, Motion Primitives, Cult UI, Animate UI, libraries.dev, affectUI, Bencho, 21st.dev: instalación, compatibilidad, mejores componentes para demos de agentes y cómo usarlos bien |
| Sponsors del evento | [sponsors/README.md](sponsors/README.md) | Payku, Buk, CChC, ElevenLabs, Firecrawl, Croma, Wallbit, CENIA, Markip, Wispr Flow, Smart Plus Robotics: API, acceso, créditos, track donde calza, snippets Next.js, qué registrar antes, e ideas de producto que combinan track + sponsors |
| Credenciales que hay que pedir antes | [gobierno-cl/checklist-antes-del-evento.md](gobierno-cl/checklist-antes-del-evento.md) | Keys con espera, cómo probarlas, datos para descargar antes |
| Ideas de Vicente (bandeja) | [ideas-vicente/INBOX.md](ideas-vicente/INBOX.md) | Links, librerías, animaciones e ideas que Vicente juntó: menú de opciones para `/brand`, no decisiones |
| Cómo se ganan las hackathons | [como-ganan.md](como-ganan.md) | 15 casos reales 2024-2026 (Affaan/Zenith, hackathons de Claude, ElevenLabs, ADK, AgentPay), qué premian los jueces, por qué pierden proyectos buenos y playbook para ganar solo: pitch de 3 min, primeras 2 h y últimas 4 h |
| Jurado, rúbrica y ángulos | [jurado-y-angulos.md](jurado-y-angulos.md) | Rúbrica oficial del kickoff (Impacto 35 %, Creatividad 25 %, Funcionalidad 25 %, Técnica 15 %), 5 tracks con selección por orden de llegada, evaluación en formato torneo, qué valoran Velum e indies, qué es "agent-ready", qué ya existe en Chile, ángulos por track y 10 preguntas del jurado |
| Recetas del stack | [stack/README.md](stack/README.md) | Deploy en Vercel (con clave de demo), agente con herramientas y traza por SSE, servidor MCP en TypeScript, Supabase con RLS (o SQLite/JSON), video de respaldo de la demo |

## Para construir los agentes del producto

- **LLM del producto con o sin API key** (modo sesión para pruebas, loop de agente en JSON): [agentes/llm-modo-sesion.md](agentes/llm-modo-sesion.md).
- API de Claude (tool use, streaming, structured outputs, Agent SDK, MCP): skill integrada `claude-api`.
- Servidores MCP existentes para datos chilenos: [gobierno-cl/mcp-existentes.md](gobierno-cl/mcp-existentes.md).

## Pendiente

- Tu opinión sobre cada librería de diseño (campo "Opinión de Vicente" en `diseno/`).
