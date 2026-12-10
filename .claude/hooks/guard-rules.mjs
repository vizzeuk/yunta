// Reglas de seguridad de Hack Kit. Funciones puras para poder testearlas.
// Devuelven null si la acción está permitida, o { rule, reason } si se bloquea.
import path from "node:path";

const ENV_FILE = /(^|\/)\.env(\.[\w-]+)?$/;
const ENV_ALLOWED = /(^|\/)\.env\.(example|sample|template)$/;

export function isSecretEnvFile(p = "") {
  return ENV_FILE.test(p) && !ENV_ALLOWED.test(p);
}

// Patrones de secretos conocidos. Se buscan en el contenido que un agente quiere escribir.
export const SECRET_PATTERNS = [
  ["anthropic-key", /sk-ant-[A-Za-z0-9_-]{20,}/],
  ["openai-key", /sk-(proj-)?[A-Za-z0-9_-]{32,}/],
  ["aws-access-key", /\bAKIA[0-9A-Z]{16}\b/],
  ["github-token", /\b(ghp|gho|ghs|ghu)_[A-Za-z0-9]{36}\b|github_pat_[A-Za-z0-9_]{40,}/],
  ["slack-token", /\bxox[abprs]-[A-Za-z0-9-]{10,}/],
  ["google-api-key", /\bAIza[0-9A-Za-z_-]{35}\b/],
  ["stripe-live-key", /\b(sk|rk)_live_[A-Za-z0-9]{20,}/],
  ["private-key", /-----BEGIN (RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/],
  ["elevenlabs-key", /\bsk_[a-f0-9]{48}\b/],
];

// Variables públicas en el navegador que nunca deberían llevar un secreto.
const PUBLIC_SECRET = /NEXT_PUBLIC_[A-Z0-9_]*(SECRET|SERVICE_ROLE|PRIVATE|API_KEY_SECRET|ANTHROPIC|OPENAI)[A-Z0-9_]*/;

const BASH_RULES = [
  ["rm-root", /\brm\s+(-[a-zA-Z]*[rf][a-zA-Z]*\s+)+(\/|~|\$HOME|\.\.)(\s|\/?$|\/\*)/, "Borrado recursivo de la raíz, el home o el directorio padre."],
  ["rm-git", /\brm\s+(-[a-zA-Z]*\s+)*\S*\.git(\s|\/|$)/, "Borrar .git destruye el historial del proyecto."],
  ["force-push", /\bgit\s+push\b(?!.*--force-with-lease).*\s(--force|-f)(\s|$)/, "git push --force reescribe historial remoto. Usa --force-with-lease o pídeselo al humano."],
  // Bloquea ejecutar lo descargado como código (| sh, | bash -s, | python3, | node).
  // Permite usar el intérprete para leer datos (| python3 -c "...", | python3 -m json.tool, | node -e "...").
  ["pipe-to-shell", /\b(curl|wget)\b[^|]*\|\s*(sudo\s+)?((sh|bash|zsh)\b(?!\s+-c\b)|(node|python3?)\s*(-\s*)?($|[;&|]))/, "Ejecutar un script descargado sin revisarlo."],
  ["chmod-777", /\bchmod\s+(-R\s+)?777\b/, "Permisos 777 abren el sistema a cualquiera."],
  ["disk-wipe", /\b(mkfs(\.\w+)?|dd\s+if=)|:\(\)\s*\{/, "Comando que puede destruir el disco o colgar la máquina."],
  ["print-env-file", /\b(cat|less|more|head|tail|bat|nl|strings|xxd|grep|rg|awk|sed)\b[^|;&]*(^|\s|\/|["'])\.env(\.(?!example|sample|template)[\w-]+)?(?=\s|$|[;&|"'])/, "Leer un archivo .env imprime secretos en el contexto y en los logs. Usa .env.example para ver los nombres."],
  ["dump-env", /(^|[;&|]\s*)(printenv|env)\s*($|[;&|>])/, "Imprimir todas las variables de entorno expone secretos."],
  ["echo-secret", /\becho\s+["']?\$\{?[A-Z0-9_]*(KEY|TOKEN|SECRET|PASSWORD)[A-Z0-9_]*/, "Imprimir un secreto lo deja en el contexto y en los logs."],
  ["git-add-env", /\bgit\s+add\b[^;&|]*\.env(?!\.(example|sample|template))/, "Nunca se commitea un .env."],
  ["git-add-force", /\bgit\s+add\s+(-f|--force)\b/, "git add --force salta el .gitignore (posibles secretos)."],
  ["no-verify", /\bgit\s+(commit|push)\b.*--no-verify/, "Saltarse los hooks de git."],
  ["kill-by-name", /\b(pkill|killall)\b/, "Matar procesos por nombre (pkill/killall) mata también los servidores de otros chats y la interfaz de Hack Kit. Mata solo el tuyo, por puerto: lsof -ti:<puerto> | xargs kill"],
];

export function checkBash(command = "") {
  for (const [rule, re, reason] of BASH_RULES) {
    if (re.test(command)) return { rule, reason };
  }
  return null;
}

export function checkRead(filePath = "") {
  if (isSecretEnvFile(filePath)) {
    return { rule: "read-env", reason: "Leer un .env mete secretos en el contexto. Lee .env.example para ver los nombres de las variables." };
  }
  return null;
}

export function checkWrite(filePath = "", content = "") {
  const base = path.basename(filePath);
  // Escribir secretos en un .env local está bien: ahí deben vivir (y está en .gitignore).
  if (isSecretEnvFile(filePath)) return null;
  for (const [name, re] of SECRET_PATTERNS) {
    if (re.test(content)) {
      return { rule: `secret-${name}`, reason: `El contenido de ${base} parece incluir un secreto (${name}). Ponlo en .env.local y léelo con process.env / os.environ.` };
    }
  }
  if (PUBLIC_SECRET.test(content)) {
    return { rule: "public-secret", reason: `Una variable NEXT_PUBLIC_ con un secreto se publica en el navegador (${base}). Úsala solo en el servidor.` };
  }
  return null;
}

export function evaluate(toolName, toolInput = {}) {
  const i = toolInput || {};
  switch (toolName) {
    case "Bash":
      return checkBash(i.command);
    case "Read":
      return checkRead(i.file_path);
    case "Write":
      return checkWrite(i.file_path, i.content);
    case "Edit":
      return checkWrite(i.file_path, i.new_string);
    case "MultiEdit":
      return checkWrite(i.file_path, (i.edits || []).map((e) => e.new_string).join("\n"));
    case "NotebookEdit":
      return checkWrite(i.notebook_path, i.new_source);
    default:
      return null;
  }
}

// El agente judge evalúa el producto como el jurado: no lee el razonamiento interno del equipo,
// para no terminar dándole la razón.
const INTERNAL = /\.hack\/(PLAN|DECISIONS|PROGRESS|VERIFY|SECURITY|CLAIMS)\.md/;
const HACK_DIR = /\.hack\/?$/;

export function checkJudgeAccess(toolName, toolInput = {}) {
  const i = toolInput || {};
  const deny = { rule: "judge-blind", reason: "El juez evalúa como el jurado: no lee plan, decisiones, progreso ni verificaciones del equipo. Usa TRACK.md, PITCH.md, las capturas y el producto." };
  const targets = [i.file_path, i.path, i.pattern, i.command].filter(Boolean).map(String);
  if (targets.some((t) => INTERNAL.test(t))) return deny;
  if (toolName === "Grep" && i.path && HACK_DIR.test(i.path)) return deny;
  return null;
}

// Onboarding obligatorio: mientras .hack/ONBOARDING.md no diga "Estado: confirmado" (u "omitido por Vicente"),
// no se escribe código del producto. Solo se permite trabajar en la memoria y la configuración.
const WRITE_TOOLS = new Set(["Write", "Edit", "MultiEdit", "NotebookEdit"]);
const ALWAYS_ALLOWED = /^(\.hack|\.claude|knowledge|\.context)(\/|$)/;
const UNLOCKED = /^Estado:\s*(confirmado|omitido por Vicente)/im;

export function checkOnboarding(toolName, toolInput = {}, projectDir = "", onboardingText = null) {
  if (!WRITE_TOOLS.has(toolName) || !projectDir) return null;
  const target = (toolInput || {}).file_path || (toolInput || {}).notebook_path;
  if (!target) return null;
  const rel = path.relative(projectDir, target);
  if (!rel || rel.startsWith("..") || path.isAbsolute(rel)) return null; // fuera del proyecto
  if (ALWAYS_ALLOWED.test(rel)) return null;
  if (onboardingText && UNLOCKED.test(onboardingText)) return null;
  return {
    rule: "onboarding-pendiente",
    reason: "Todavía no hay onboarding confirmado (.hack/ONBOARDING.md). Nada se construye antes: usa /onboarding con Vicente. Mientras tanto solo se puede trabajar en .hack/.",
  };
}

// Modo noche (HACK_KIT_NOCHE=1): Vicente duerme. Solo trabajo reversible; nada que publique,
// borre historial o cambie lo que él decidió.
const NIGHT_BASH = [
  ["noche-deploy", /\bvercel\b[^;&|]*\s--prod\b|\bvercel\s+(deploy\s+)?--prod\b/, "Modo noche: nada se publica en producción sin Vicente. Deja el deploy anotado para la mañana."],
  ["noche-push", /(^|[;&|(]\s*|\bthen\s+|\bdo\s+)git\s+push\b/, "Modo noche: no se sube nada al remoto. Haz commit y tag local."],
  ["noche-git-destructivo", /\bgit\s+(reset\s+--hard\b|clean\s+-[a-z]*f|checkout\s+--\s|restore\s+\.|branch\s+-D\b|tag\s+-d\b)/, "Modo noche: nada que borre trabajo o historial. Si algo salió mal, crea una rama nueva desde el último tag."],
  ["noche-memoria", /\brm\s+(-[a-zA-Z]*\s+)*\S*\.hack(\s|\/|$)/, "Modo noche: la memoria compartida no se borra."],
];

export function checkNight(toolName, toolInput = {}) {
  const i = toolInput || {};
  if (toolName === "Bash") {
    for (const [rule, re, reason] of NIGHT_BASH) if (re.test(i.command || "")) return { rule, reason };
    return null;
  }
  if (["Write", "Edit", "MultiEdit"].includes(toolName) && /\.hack\/(BRIEF|ONBOARDING)\.md$/.test(i.file_path || "")) {
    return { rule: "noche-brief", reason: "Modo noche: el brief y el onboarding son decisiones de Vicente. Anota la propuesta en .hack/MANANA.md." };
  }
  return null;
}

// Los agentes no cambian sus propias reglas de seguridad: hooks y settings del kit son de Vicente.
const GUARDRAILS = /(^|\/)\.claude\/(hooks\/|settings(\.local)?\.json$)/;
const GUARDRAILS_BASH = /(\bsed\s+-i\b|\bcp\b|\bmv\b|\btee\b|>{1,2}|\brm\b|\bchmod\b|\bln\b)[^;&|]*\.claude\/(hooks\/|settings(\.local)?\.json)/;

export function checkGuardrails(toolName, toolInput = {}) {
  const i = toolInput || {};
  const deny = { rule: "guardrails", reason: "Los hooks y settings del kit (.claude/hooks, .claude/settings.json) son las reglas de seguridad del equipo: ningún agente los modifica. Si una regla te bloquea por error, anótalo en .hack/PROGRESS.md (o en MANANA.md de noche) para Vicente y sigue por otro camino." };
  if (["Write", "Edit", "MultiEdit", "NotebookEdit"].includes(toolName) && GUARDRAILS.test(i.file_path || i.notebook_path || "")) return deny;
  if (toolName === "Bash" && GUARDRAILS_BASH.test(i.command || "")) return deny;
  return null;
}
