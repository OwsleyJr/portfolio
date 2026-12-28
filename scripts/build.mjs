import { checkOutput } from "./check-output.mjs";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { loadTwin } from "./prepare-twin.mjs";

// Pass only the verified body to the compiler, never the GitHub credential.
// No staging file: a failed or interrupted build cannot seed a later checkout.
const env = { ...process.env };
delete env.TWIN_TOKEN;
delete env.TWIN_COMPILER_INPUT;
try {
  const body = await loadTwin(process.env);
  if (body) env.TWIN_COMPILER_INPUT = body;
  const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
  const result = spawnSync(
    process.execPath,
    [next, "build", ...process.argv.slice(2)],
    { env, stdio: "inherit" },
  );
  if (body && result.status === 0) checkOutput(body);
  process.exitCode = result.status ?? 1;
} catch {
  console.error(
    "Build stopped: check twin configuration, access, reviewed pin and output isolation.",
  );
  process.exitCode = 1;
}
