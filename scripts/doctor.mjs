import { existsSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const requiredFiles = [
  "AGENTS.md",
  "package.json",
  "apps/web/package.json",
  "apps/mobile/package.json",
  "apps/worker/package.json",
  ".agents/skills/start-product/SKILL.md",
  "packages/api/package.json",
  "packages/ai/package.json",
  "packages/auth/package.json",
  "packages/db/package.json",
  "packages/ui/package.json",
];

function commandVersion(command, args = ["--version"]) {
  const result = spawnSync(command, args, { encoding: "utf8" });
  if (result.status !== 0) return null;
  return result.stdout.trim() || result.stderr.trim();
}

function major(version) {
  const match = version?.match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function report(ok, label, detail) {
  console.log(`${ok ? "✓" : "✗"} ${label}${detail ? `: ${detail}` : ""}`);
}

console.log("Idea Starter doctor\n");

const nodeVersion = process.version;
const pnpmVersion = commandVersion("pnpm");
const gitVersion = commandVersion("git");
const bunVersion = commandVersion("bun");

let failed = false;

const nodeOk = major(nodeVersion) >= 22;
report(nodeOk, "Node.js", nodeVersion);
failed ||= !nodeOk;

const pnpmOk = major(pnpmVersion) >= 10;
report(pnpmOk, "pnpm", pnpmVersion ?? "missing; run `corepack enable`");
failed ||= !pnpmOk;

const gitOk = Boolean(gitVersion);
report(gitOk, "Git", gitVersion ?? "missing");
failed ||= !gitOk;

report(
  Boolean(bunVersion),
  "Bun worker runtime",
  bunVersion ?? "optional; `pnpm install` provides it",
);

for (const file of requiredFiles) {
  const ok = existsSync(file);
  report(ok, file);
  failed ||= !ok;
}

if (existsSync(".env")) {
  const env = readFileSync(".env", "utf8");
  const configured = [
    "DATABASE_URL",
    "BETTER_AUTH_SECRET",
    "AI_MODEL",
    "AI_GATEWAY_API_KEY",
    "WORKER_SECRET",
  ].filter((key) => new RegExp(`^${key}=(?!["']?["']?$).+`, "m").test(env));
  report(
    true,
    "Configured provider values",
    configured.length ? configured.join(", ") : "none configured",
  );
} else {
  report(
    true,
    "Provider configuration",
    "inactive; all code batteries are installed and the starter screens still run",
  );
}

console.log(
  failed
    ? "\nFix the failed checks, then run `pnpm run doctor` again."
    : [
        "\nTechnical preflight passed; product setup is not complete yet.",
        "Agent next action: read `.agents/skills/start-product/SKILL.md` and ask the first product decision question.",
        "Run `pnpm dev` for web, `pnpm dev:mobile` for Expo, or `pnpm dev:worker` for long work after scope approval.",
      ].join("\n"),
);

process.exitCode = failed ? 1 : 0;
