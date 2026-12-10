#!/usr/bin/env node
// Entrega la memoria compartida (.hack/) a cada chat al empezar, al reanudar y después de compactar.
// Así varios chats y agentes trabajan sobre el mismo plan sin pisarse.
import fs from "node:fs";
import path from "node:path";
import { readStdinJson, projectDirOf, baseEvent, appendEvent } from "./lib.mjs";

const MAX = 9000; // el límite de Claude Code es 10.000 caracteres

const input = await readStdinJson();
const root = projectDirOf(input);
const dir = path.join(root, ".hack");

function read(name) {
  try {
    return fs.readFileSync(path.join(dir, name), "utf8").trim();
  } catch {
    return "";
  }
}
function tail(text, lines) {
  const arr = text.split("\n");
  return arr.length <= lines ? text : "…\n" + arr.slice(-lines).join("\n");
}
function head(text, lines) {
  const arr = text.split("\n");
  return arr.length <= lines ? text : arr.slice(0, lines).join("\n") + "\n…";
}

let out;
if (!fs.existsSync(dir)) {
  out = [
    "## Hack Kit",
    "Este proyecto aún no tiene memoria compartida (.hack/).",
    "Si es el inicio de la hackathon, usa la skill /kickoff con el texto del track: empieza con el onboarding con Vicente.",
    "Nada se construye antes de que .hack/ONBOARDING.md diga \"Estado: confirmado\" (el guard lo bloquea).",
  ].join("\n");
} else {
  const sections = [
    ["TRACK.md (el reto y los criterios del jurado)", head(read("TRACK.md"), 30)],
    ["ONBOARDING.md (estado)", (read("ONBOARDING.md").match(/^Estado:.*$/m) || [""])[0] || (fs.existsSync(path.join(dir, "ONBOARDING.md")) ? "Estado: sin definir" : "Estado: no iniciado — empieza con /onboarding antes de construir")],
    ["EQUIPO.md (personas, carriles y quién decide)", head(read("EQUIPO.md"), 14)],
    ["BRIEF.md (qué construimos y por qué; confirmado por Vicente)", head(read("BRIEF.md"), 12)],
    ["PLAN.md", head(read("PLAN.md"), 80)],
    ["CLAIMS.md (archivos tomados: no los edites si no son tuyos)", read("CLAIMS.md")],
    ["PROGRESS.md (últimas entradas)", tail(read("PROGRESS.md"), 25)],
    ["DECISIONS.md (últimas)", tail(read("DECISIONS.md"), 15)],
    ["VERIFY.md (última verificación)", head(read("VERIFY.md"), 15)],
    ["JUDGE.md (último juicio del producto)", head(read("JUDGE.md"), 20)],
  ].filter(([, body]) => body);

  out = [
    "## Memoria compartida del proyecto (.hack/)",
    `Origen: ${input.source || "startup"}. Léela antes de actuar y actualízala según el protocolo de CLAUDE.md.`,
    ...sections.map(([title, body]) => `### ${title}\n${body}`),
  ].join("\n\n");
}

if (out.length > MAX) out = out.slice(0, MAX) + "\n…(recortado: lee los archivos completos en .hack/)";

appendEvent(
  baseEvent(input, {
    event: "MemoryInjected",
    kind: "memory",
    summary: fs.existsSync(dir) ? `${out.length} caracteres de .hack/ (${input.source || "startup"})` : "sin .hack/",
    ok: true,
  }),
);

process.stdout.write(
  JSON.stringify({ hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: out } }),
);
