<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Proyecto Yunta (reglas para cualquier agente, incluido Devin)

- Lee primero `.hack/BRIEF.md`, `.hack/PLAN.md` y `.hack/DECISIONS.md`. El plan dice qué tarea es tuya y qué archivos puedes tocar.
- Español neutro en toda la interfaz. Mobile-first.
- Secretos solo en `.env.local` o en los secretos de Supabase/Vercel. Nunca `NEXT_PUBLIC_` con claves privadas; la IA se llama solo desde el servidor o Edge Functions.
- Toda tabla con RLS. Las reglas (match, equipo máx. 5, contacto) viven en Postgres.
- Commits pequeños con mensajes claros en español; un PR por tarea.
