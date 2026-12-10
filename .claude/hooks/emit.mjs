#!/usr/bin/env node
// Permite a los agentes emitir eventos propios para la interfaz.
// Uso: node "$CLAUDE_PROJECT_DIR/.claude/hooks/emit.mjs" <tipo> <estado> "resumen" [--as <agente>] [--score <0-10>]
//   tipo:   verify | security | judge | milestone | claim
//   estado: pass | fail | ok
//   --score solo para judge: bajo 7 cuenta como "no gana aún" (ok: false)
import fs from "node:fs";
import { baseEvent, appendEvent, truncate, scriptProjectDir, EVENTS_FILE } from "./lib.mjs";

const args = process.argv.slice(2);
function takeFlag(name) {
  const i = args.indexOf(name);
  if (i === -1) return undefined;
  const value = args[i + 1];
  args.splice(i, 2);
  return value;
}
const agent = takeFlag("--as");
const rawScore = takeFlag("--score");
const parsedScore = rawScore === undefined ? NaN : Number(rawScore);
const score = Number.isFinite(parsedScore) && parsedScore >= 0 && parsedScore <= 10 ? parsedScore : null;
const [type = "milestone", status = "ok", ...rest] = args;
const summary = truncate(rest.join(" ") || type, 200);

const MAP = {
  verify: { event: "Verify", kind: "verify" },
  security: { event: "SecurityReview", kind: "guard" },
  judge: { event: "JudgeReview", kind: "judge" },
  milestone: { event: "Milestone", kind: "milestone" },
  claim: { event: "Claim", kind: "memory" },
};
const target = MAP[type] || MAP.milestone;

// Bash no recibe el session_id: lo tomamos del último evento de este proyecto.
function real(p) {
  try {
    return fs.realpathSync(p);
  } catch {
    return p;
  }
}

function lastSessionFor(projectDir) {
  const target = real(projectDir);
  try {
    const fd = fs.openSync(EVENTS_FILE, "r");
    const size = fs.fstatSync(fd).size;
    const len = Math.min(size, 128 * 1024);
    const buf = Buffer.alloc(len);
    fs.readSync(fd, buf, 0, len, size - len);
    fs.closeSync(fd);
    const lines = buf.toString("utf8").split("\n").reverse();
    for (const line of lines) {
      try {
        const ev = JSON.parse(line);
        if (ev.projectDir && real(ev.projectDir) === target && ev.session && ev.session !== "unknown") return ev.session;
      } catch {}
    }
  } catch {}
  return undefined;
}

const projectDir = scriptProjectDir();
appendEvent(
  baseEvent(
    {
      hook_event_name: target.event,
      cwd: projectDir,
      agent_type: agent || process.env.HACK_KIT_AGENT,
      session_id: process.env.CLAUDE_SESSION_ID || lastSessionFor(projectDir),
    },
    {
      kind: target.kind,
      summary,
      ok: status !== "fail" && (type !== "judge" || score === null || score >= 7),
      detail: type === "judge" ? { status, score } : { status },
    },
  ),
);
console.log(`evento ${target.event} (${status}) registrado`);
