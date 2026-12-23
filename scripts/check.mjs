// Checks what `claude plugin validate` does not: that the files each client reads agree.
//   node scripts/check.mjs
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const read = (path) => readFileSync(fileURLToPath(new URL(`../${path}`, import.meta.url)), "utf8");
const json = (path) => JSON.parse(read(path));
const problems = [];
const same = (label, expected, actual) => {
  if (JSON.stringify(expected) !== JSON.stringify(actual)) problems.push(`${label} differs from the Claude Code file`);
};

const claude = json(".claude-plugin/plugin.json");
const servers = json("agents/claude/.mcp.json");
for (const client of ["cursor", "grok"]) {
  const manifest = json(`.${client}-plugin/plugin.json`);
  for (const field of ["name", "version", "description", "license", "homepage", "repository", "keywords"]) {
    same(`.${client}-plugin/plugin.json ${field}`, claude[field], manifest[field]);
  }
  same(`agents/${client}/mcp.json`, servers, json(`agents/${client}/mcp.json`));
}

const [entry] = json(".claude-plugin/marketplace.json").plugins;
same("marketplace.json name", claude.name, entry.name);
same("marketplace.json description", claude.description, entry.description);

if (!read("CHANGELOG.md").includes(`\n## ${claude.version}\n`)) {
  problems.push(`CHANGELOG.md has no "## ${claude.version}" entry`);
}

if (problems.length > 0) {
  console.error(problems.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`${claude.name} ${claude.version}: manifests, MCP files and changelog agree`);
}
