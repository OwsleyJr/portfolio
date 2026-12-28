import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { spawnSync } from "node:child_process";
import { checkOutput } from "../../scripts/check-output.mjs";

const marker = "Synthetic example sentence used only for private output tests.";
const body = "# Example\n\n" + marker + "\n\nSecond sentence of this test.";
function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "twin-output-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  function put(path, value) {
    const f = join(root, path);
    mkdirSync(dirname(f), { recursive: true });
    writeFileSync(f, value);
  }
  put(".next/static/browser.js", "public");
  put(
    ".next/server/app/api/ask/route.js",
    "const example=" + JSON.stringify(body),
  );
  return { root, put };
}
test("require full compiled text in the ask route", (t) => {
  const { root, put } = fixture(t);
  checkOutput(body, root);
  put(".next/server/app/api/ask/route.js", marker);
  assert.throws(() => checkOutput(body, root), /missing/);
});
for (const path of [
  "public/test.txt",
  ".next/static/chunks/app.js",
  ".next/server/app/index.html",
  ".next/server/app/index.rsc",
  ".next/server/app/llms.txt.body",
]) {
  test(`reject profile fragments in ${path}`, (t) => {
    const { root, put } = fixture(t);
    put(path, marker);
    assert.throws(() => checkOutput(body, root), /exposure/);
  });
}
test("direct Next preview builds reject compiler input before checking pin", () => {
  const out = spawnSync(
    process.execPath,
    [
      "-e",
      `require('./next.config.js')(require('next/constants').PHASE_PRODUCTION_BUILD)`,
    ],
    {
      env: {
        TWIN_MODE: "required",
        TWIN_COMPILER_INPUT: "example",
        VERCEL_ENV: "preview",
      },
      encoding: "utf8",
    },
  );
  assert.equal(out.status, 1);
  assert.match(out.stderr, /preview forbidden/);
});
