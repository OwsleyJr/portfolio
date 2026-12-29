// Run in a dedicated node --test process; no outbound network or real secrets.
const { test } = require("node:test"),
  assert = require("node:assert/strict"),
  ts = require("typescript"),
  fs = require("node:fs");
for (const ext of [".ts", ".tsx"])
  require.extensions[ext] = (m, file) =>
    m._compile(
      ts.transpileModule(fs.readFileSync(file, "utf8"), {
        fileName: file,
        compilerOptions: {
          target: ts.ScriptTarget.ES2022,
          module: ts.ModuleKind.CommonJS,
          jsx: ts.JsxEmit.ReactJSX,
          esModuleInterop: true,
        },
      }).outputText,
      file,
    );
const token = "synthetic-only-test-data";
Object.assign(process.env, {
  NODE_ENV: "production",
  RESUME_PHONE: "2025550142",
  RESUME_PRIVATE_TOKEN: token,
});
for (const key of [
  "VERCEL",
  "VERCEL_ENV",
  "RESUME_LOCAL_TEST",
  "VERCEL_AUTOMATION_BYPASS_SECRET",
  "RATE_LIMIT_SECRET",
])
  delete process.env[key];
const { POST } = require("../../src/app/resume/private/route.ts");
const local = "http://127.0.0.1:3131",
  live = "https://z3hn.dev";
function submit(origin = local, body = "password=" + token, headers = {}) {
  return POST(
    new Request(origin + "/resume/private", {
      method: "POST",
      headers: {
        host: new URL(origin).host,
        origin,
        "content-length": String(body.length),
        "content-type": "application/x-www-form-urlencoded",
        "x-real-ip": "192.0.2.1",
        cookie: "ignore=this",
        ...headers,
      },
      body,
    }),
  );
}
test("loopback requires explicit test opt-in", async () =>
  assert.equal((await submit()).status, 503));
test("reject short configuration", async () => {
  process.env.RESUME_LOCAL_TEST = "1";
  process.env.RESUME_PRIVATE_TOKEN = "short";
  assert.equal((await submit(local, "password=short")).status, 503);
});
test("bound the actual stream before parsing", async () => {
  process.env.RESUME_LOCAL_TEST = "1";
  process.env.RESUME_PRIVATE_TOKEN = token;
  assert.equal(
    (
      await submit(local, "password=" + token + "&extra=" + "a".repeat(4096), {
        "content-length": "30",
      })
    ).status,
    400,
  );
});
test("check production SDK contract without sending credentials", async () => {
  Object.assign(process.env, {
    VERCEL: "1",
    VERCEL_ENV: "preview",
    RESUME_PRIVATE_TOKEN: token,
  });
  let checks = [];
  let status;
  global.fetch = async (url, options) => {
    checks.push([url, JSON.stringify([...options.headers]), options.signal]);
    if (!status) throw Error("offline");
    return new Response(null, { status });
  };
  assert.equal((await submit(live)).status, 503);
  process.env.VERCEL_ENV = "production";
  assert.equal((await submit()).status, 403);
  assert.equal(checks.length, 0);
  for (const [code, expected] of [
    [204, 200],
    [429, 429],
    [404, 503],
    [403, 503],
    [500, 503],
    [0, 503],
  ]) {
    status = code;
    assert.equal((await submit(live)).status, expected);
    const [url, h, signal] = checks.pop();
    assert.equal(
      url,
      "https://z3hn.dev/.well-known/vercel/rate-limit-api/resume-private",
    );
    assert(signal instanceof AbortSignal);
    assert(!/synthetic-only|ignore=this|2025550142/.test(h));
  }
});
