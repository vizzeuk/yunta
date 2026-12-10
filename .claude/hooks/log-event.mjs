#!/usr/bin/env node
// Registra cada evento de Claude Code en ~/.hack-kit/events.jsonl para la interfaz.
// Corre en modo async: no agrega latencia ni gasta tokens.
import {
  readStdinJson,
  baseEvent,
  appendEvent,
  summarizeTool,
  projectDirOf,
  firstLine,
  truncate,
  compact,
} from "./lib.mjs";

const input = await readStdinJson();
const name = input.hook_event_name || "Unknown";
const base = projectDirOf(input);
const e = baseEvent(input);

switch (name) {
  case "SessionStart":
    Object.assign(e, {
      kind: "session",
      summary: input.source || "startup",
      transcript: input.transcript_path,
      model: input.model,
    });
    break;
  case "SessionEnd":
    Object.assign(e, { kind: "session", summary: input.reason || "fin", transcript: input.transcript_path });
    break;
  case "UserPromptSubmit":
    Object.assign(e, { kind: "prompt", summary: firstLine(input.prompt), transcript: input.transcript_path });
    break;
  case "PreToolUse":
    Object.assign(e, {
      kind: "tool",
      tool: input.tool_name,
      toolUseId: input.tool_use_id,
      summary: summarizeTool(input.tool_name, input.tool_input, base),
    });
    break;
  case "PostToolUse": {
    const resp = input.tool_response;
    const failed = typeof resp === "string" && /error/i.test(resp.slice(0, 80));
    Object.assign(e, {
      kind: "tool",
      tool: input.tool_name,
      toolUseId: input.tool_use_id,
      summary: summarizeTool(input.tool_name, input.tool_input, base),
      ok: !failed,
      durationMs: input.duration_ms,
    });
    if (input.tool_name === "Bash" && resp && typeof resp === "object") {
      const stderr = resp.stderr ? truncate(resp.stderr, 300) : undefined;
      if (stderr || resp.interrupted) e.detail = { stderr, interrupted: resp.interrupted || undefined };
    }
    break;
  }
  case "PostToolUseFailure":
    Object.assign(e, {
      kind: "tool",
      tool: input.tool_name,
      toolUseId: input.tool_use_id,
      summary: summarizeTool(input.tool_name, input.tool_input, base),
      ok: false,
      durationMs: input.duration_ms,
      detail: { error: truncate(input.error, 400), interrupted: input.is_interrupt || undefined },
    });
    break;
  case "SubagentStart":
    Object.assign(e, { kind: "agent", agent: input.agent_type || "subagente", summary: `inicia ${input.agent_type || ""}`.trim() });
    break;
  case "SubagentStop":
    Object.assign(e, {
      kind: "agent",
      agent: input.agent_type || "subagente",
      summary: firstLine(input.last_assistant_message) || "terminó",
      ok: true,
      transcript: input.agent_transcript_path,
    });
    break;
  case "Stop":
    Object.assign(e, { kind: "session", summary: firstLine(input.last_assistant_message) || "turno terminado", transcript: input.transcript_path });
    break;
  case "PreCompact":
    Object.assign(e, { kind: "compact", summary: input.trigger || "auto" });
    break;
  case "Notification":
    Object.assign(e, { kind: "session", summary: truncate(input.message), detail: compact({ type: input.notification_type }) });
    break;
  default:
    Object.assign(e, { summary: name });
}

appendEvent(e);
process.exit(0);
