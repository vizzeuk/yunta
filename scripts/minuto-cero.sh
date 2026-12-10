#!/usr/bin/env bash
# Minuto 0 del Builder Day: crea el repo público en GitHub con un historial que parte ahora.
# Crea una rama sin pasado con el estado actual (harness, contexto y plan; sin código del producto),
# la sube como main del repo nuevo y deja configurado origin para seguir haciendo commits.
# Uso: scripts/minuto-cero.sh <nombre-del-repo>
set -euo pipefail
NAME="${1:?Uso: scripts/minuto-cero.sh <nombre-del-repo>}"
cd "$(git rev-parse --show-toplevel)"
command -v gh >/dev/null || { echo "Falta gh (GitHub CLI)." >&2; exit 1; }
gh auth status >/dev/null 2>&1 || { echo "gh no está autenticado: gh auth login" >&2; exit 1; }

git checkout --orphan evento
git add -A
git commit -q -m "minuto 0: harness, contexto y plan (sin código del producto)"
gh repo create "$NAME" --public --description "Supabase Builder Day Santiago 2026" >/dev/null
URL="$(gh repo view "$NAME" --json url -q .url)"
git remote remove origin 2>/dev/null || true
git remote add origin "$URL.git"
git push -q -u origin evento:main
git branch --set-upstream-to=origin/main evento >/dev/null
echo "Listo: $URL"
echo "Sigue en la rama 'evento'; cada push va a main: git push origin evento:main"
