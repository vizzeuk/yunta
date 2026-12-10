# Devin (respaldo, en segundo plano)

1. app.devin.ai → Settings → Devin API → pestaña Service users → Provision service user (rol Member). Copia la key `cog_...` (se ve una sola vez). El org ID está arriba en esa misma página.
2. Settings → Connections → GitHub → Connect → elige "All repositories" (o agrega `vizzeuk/yunta`). Si no aparece: Manage en GitHub y "Refetch repo list".
3. En TU terminal (la key nunca va al chat):
   claude mcp add -s local -t http devin https://mcp.devin.ai/mcp -H "Authorization: Bearer cog_..." -H "X-Org-Id: <ORG_ID>"
4. Abre un chat nuevo en este workspace. El líder crea sesiones con `devin_session_create` (repo vizzeuk/yunta, una tarea del PLAN, "abre un PR"), las sigue con `devin_session_interact` y revisa/une el PR.
5. Devin lee `AGENTS.md` del repo automáticamente (ya está con las reglas del proyecto). No usa nuestro harness (guard, verifier): sus PR pasan por el verifier antes de unirse.
