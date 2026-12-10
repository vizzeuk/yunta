#!/usr/bin/env node
// Pilar 6: bloquea acciones peligrosas antes de que ocurran (PreToolUse).
// Desactivar en un caso puntual: HACK_KIT_GUARD=off
import fs from "node:fs";
import path from "node:path";
import { readStdinJson, baseEvent, appendEvent, summarizeTool, projectDirOf } from "./lib.mjs";
import { evaluate, checkJudgeAccess, checkOnboarding, checkNight, checkGuardrails } from "./guard-rules.mjs";

if (process.env.HACK_KIT_GUARD === "off") process.exit(0);

const input = await readStdinJson();
const verdict =
  evaluate(input.tool_name, input.tool_input) ||
  checkGuardrails(input.tool_name, input.tool_input) ||
  // El juez evalúa desde fuera: no puede leer el razonamiento interno del equipo.
  (input.agent_type === "judge" ? checkJudgeAccess(input.tool_name, input.tool_input) : null) ||
  onboardingGate() ||
  (process.env.HACK_KIT_NOCHE === "1" ? checkNight(input.tool_name, input.tool_input) : null);

// Lee .hack/ONBOARDING.md solo si la herramienta escribe; si no existe, el onboarding está pendiente.
function onboardingGate() {
  if (!["Write", "Edit", "MultiEdit", "NotebookEdit"].includes(input.tool_name)) return null;
  const root = projectDirOf(input);
  let text = null;
  try {
    text = fs.readFileSync(path.join(root, ".hack", "ONBOARDING.md"), "utf8");
  } catch {}
  return checkOnboarding(input.tool_name, input.tool_input, root, text);
}

if (!verdict) process.exit(0);

appendEvent(
  baseEvent(input, {
    event: "GuardBlock",
    kind: "guard",
    tool: input.tool_name,
    toolUseId: input.tool_use_id,
    summary: `${verdict.rule}: ${summarizeTool(input.tool_name, input.tool_input, projectDirOf(input))}`,
    ok: false,
    detail: { rule: verdict.rule, reason: verdict.reason },
  }),
);

process.stdout.write(
  JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "deny",
      permissionDecisionReason: `[Hack Kit guard · ${verdict.rule}] ${verdict.reason}`,
    },
  }),
);
process.exit(0);
