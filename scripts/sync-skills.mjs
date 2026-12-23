// Regenerates skills/ from a thirdfy-mcp checkout, where the skill text is written.
// The checkout needs its dependencies installed. Node 22.18 or later runs its TypeScript directly.
//   node scripts/sync-skills.mjs ../thirdfy-mcp          write the files
//   node scripts/sync-skills.mjs ../thirdfy-mcp --check  exit 1 when a file here differs
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const args = process.argv.slice(2);
const check = args.includes("--check");
const checkout = args.find((arg) => !arg.startsWith("--"));
if (!checkout) {
  console.error("Usage: node scripts/sync-skills.mjs <thirdfy-mcp checkout> [--check]");
  process.exit(2);
}

const source = pathToFileURL(resolve(checkout, "src/mcp/skills/skillDocs.ts")).href;
const { skillDocsFor } = await import(source);
const docs = skillDocsFor("signed_in");
const skillsDir = fileURLToPath(new URL("../skills/", import.meta.url));
let stale = false;

for (const { name, markdown } of docs) {
  const file = resolve(skillsDir, name, "SKILL.md");
  if (existsSync(file) && readFileSync(file, "utf8") === markdown) {
    console.log(`${name}: up to date`);
  } else if (check) {
    stale = true;
    console.error(`${name}: differs from thirdfy-mcp`);
  } else {
    mkdirSync(resolve(skillsDir, name), { recursive: true });
    writeFileSync(file, markdown);
    console.log(`${name}: updated`);
  }
}

// A skill removed from the MCP is reported, never deleted here.
const served = new Set(docs.map((doc) => doc.name));
for (const name of readdirSync(skillsDir)) {
  if (!name.startsWith(".") && !served.has(name)) {
    stale = true;
    console.error(`${name}: thirdfy-mcp no longer has this skill`);
  }
}
if (stale) process.exitCode = 1;
