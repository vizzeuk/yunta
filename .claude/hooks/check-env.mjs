#!/usr/bin/env node
// Dice si las variables de entorno existen, SIN mostrar sus valores.
// Uso: node "$CLAUDE_PROJECT_DIR/.claude/hooks/check-env.mjs" ANTHROPIC_API_KEY [OTRA_VAR ...]
// Busca en el entorno del proceso y en .env.local y .env del proyecto.
import fs from "node:fs";
import path from "node:path";
import { scriptProjectDir } from "./lib.mjs";

const root = scriptProjectDir();
const names = process.argv.slice(2);
if (!names.length) names.push("ANTHROPIC_API_KEY");

function definedIn(file) {
  try {
    const set = new Set();
    for (const line of fs.readFileSync(path.join(root, file), "utf8").split("\n")) {
      const m = line.match(/^\s*(?:export\s+)?([A-Z0-9_]+)\s*=\s*(.*)$/i);
      if (m && m[2].replace(/^["']|["']$/g, "").trim()) set.add(m[1]);
    }
    return set;
  } catch {
    return new Set();
  }
}

const files = [".env.local", ".env"].map((f) => [f, definedIn(f)]);
let missing = 0;
for (const name of names) {
  const where = [];
  if (process.env[name]) where.push("entorno");
  for (const [f, set] of files) if (set.has(name)) where.push(f);
  if (where.length) console.log(`${name}: presente (${where.join(", ")})`);
  else {
    console.log(`${name}: AUSENTE`);
    missing++;
  }
}
process.exit(missing ? 1 : 0);
