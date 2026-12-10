---
name: sync
description: Sincroniza el trabajo con el compañero de equipo por git (traer sus cambios, unir la memoria .hack/ sin perder líneas de nadie, verificar que todo compile y subir lo propio). Usar al terminar cada tarea verificada, antes de cada ronda del juez y cada ~45 minutos cuando son dos personas.
---

# Sincronizar con el equipo

Dos personas, dos máquinas, un repo. La memoria `.hack/` está en el repo: es lo que mantiene alineados a ambos equipos de agentes.

## Pasos
1. **Guarda lo tuyo:** `git add <tus rutas> .hack/` y commit (nunca `git add -A` si hay agentes trabajando).
2. **Trae lo del compañero:** `git pull --rebase origin main`. La memoria compartida vive en `main`; en Conductor cada workspace tiene su propia rama, así que siempre sincroniza contra `main`.
3. **Conflictos en `.hack/`:** casi siempre son líneas agregadas por ambos. Resuélvelos **conservando las líneas de los dos** (PROGRESS, DECISIONS, VERIFY, SECURITY y JUDGE son de solo agregar). En `PLAN.md` y `CLAIMS.md` manda el dueño del plan (EQUIPO.md); si no eres tú, deja su versión y anota tu propuesta en PROGRESS.md. En `BRIEF.md`, `ONBOARDING.md` y `EQUIPO.md`, nunca resuelvas solo: pregúntale a tu humano.
4. **Conflictos en código:** si el archivo es de tu carril (EQUIPO.md), resuelve; si es del carril del otro, deja su versión y avisa a tu humano qué se perdió de lo tuyo.
5. **Comprueba:** tipos, lint y build en la carpeta aparte (`NEXT_DIST_DIR=.next-verify pnpm build`). Si falla por cambios del otro, no lo arregles en su carril: anótalo en PROGRESS.md (`HH:MM sync — roto en <archivo> por <commit>`) y avisa.
6. **Sube:** `git push origin HEAD:main` (si lo rechaza porque el otro subió algo, repite desde el paso 2).
7. **Lee lo nuevo:** las líneas nuevas de PROGRESS.md y DECISIONS.md del compañero. Si algo afecta tu trabajo, díselo a tu humano en 2 líneas.
