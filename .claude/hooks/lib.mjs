// Utilidades compartidas por los hooks de Hack Kit. Sin dependencias.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const KIT_HOME = process.env.HACK_KIT_HOME || path.join(os.homedir(), ".hack-kit");
export const EVENTS_FILE = path.join(KIT_HOME, "events.jsonl");

export async function readStdinJson() {
  if (process.stdin.isTTY) return {};
  const chunks = [];
  for await (const c of process.stdin) chunks.push(c);
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

// Raíz del proyecto deducida desde la ubicación de los hooks: <proyecto>/.claude/hooks/lib.mjs.
// Sirve cuando un agente corre emit.mjs o check-env.mjs sin CLAUDE_PROJECT_DIR o desde una subcarpeta.
export const HOOKS_PROJECT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

export function projectDirOf(input = {}) {
  return process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
}

// Para scripts que corren los agentes (no hooks de Claude Code, que sí reciben CLAUDE_PROJECT_DIR).
export function scriptProjectDir() {
  return process.env.CLAUDE_PROJECT_DIR || HOOKS_PROJECT_DIR;
}

export function truncate(value, max = 200) {
  if (value == null) return "";
  const s = typeof value === "string" ? value : JSON.stringify(value);
  const oneLine = s.replace(/\s+/g, " ").trim();
  return oneLine.length > max ? oneLine.slice(0, max - 1) + "…" : oneLine;
}

export function firstLine(value, max = 200) {
  if (!value) return "";
  const line = String(value).split("\n").find((l) => l.trim()) || "";
  return truncate(line, max);
}

export function relPath(p, base) {
  if (!p) return "";
  try {
    const r = path.relative(base, p);
    return r && !r.startsWith("..") ? r : p;
  } catch {
    return p;
  }
}

// Texto corto y legible de lo que hace una herramienta.
export function summarizeTool(toolName = "", input = {}, base = "") {
  const i = input || {};
  switch (toolName) {
    case "Bash":
      return truncate(i.command);
    case "Read":
    case "Write":
    case "Edit":
    case "MultiEdit":
    case "NotebookEdit":
      return relPath(i.file_path || i.notebook_path, base);
    case "Glob":
      return truncate(i.pattern);
    case "Grep":
      return truncate(`${i.pattern}${i.path ? "  en " + relPath(i.path, base) : ""}`);
    case "Task":
    case "Agent":
      return truncate(`${i.subagent_type || "agente"}: ${i.description || i.prompt || ""}`);
    case "WebFetch":
      return truncate(i.url);
    case "WebSearch":
      return truncate(i.query);
    case "Skill":
      return truncate(`${i.skill || i.name || ""} ${i.args || ""}`);
    case "TodoWrite":
      return `${(i.todos || []).length} tareas`;
    default:
      return truncate(Object.keys(i).length ? i : toolName);
  }
}

// Recorta un objeto para que el evento no pese más de ~2 KB.
export function compact(obj, max = 2000) {
  if (obj == null) return undefined;
  const s = typeof obj === "string" ? obj : JSON.stringify(obj);
  if (s.length <= max) return typeof obj === "string" ? obj : obj;
  return { truncated: true, preview: s.slice(0, max) };
}

export function baseEvent(input = {}, overrides = {}) {
  const projectDir = projectDirOf(input);
  return {
    v: 1,
    ts: new Date().toISOString(),
    event: input.hook_event_name || "Unknown",
    kind: "session",
    session: input.session_id || process.env.CLAUDE_SESSION_ID || "unknown",
    project: path.basename(projectDir),
    projectDir,
    cwd: input.cwd || process.cwd(),
    agent: input.agent_type || "main",
    agentId: input.agent_id || null,
    ok: null,
    ...overrides,
  };
}

export function appendEvent(event) {
  try {
    fs.mkdirSync(KIT_HOME, { recursive: true });
    fs.appendFileSync(EVENTS_FILE, JSON.stringify(event) + "\n");
  } catch {
    // Nunca romper la sesión por no poder registrar.
  }
}
