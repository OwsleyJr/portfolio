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
for (const key of ["VERCEL", "VERCEL_ENV", "RESUME_LOCAL_TEST"])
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
test("production throttles per IP without an external service", async (t) => {
  Object.assign(process.env, {
    VERCEL: "1",
    VERCEL_ENV: "preview",
    RESUME_PRIVATE_TOKEN: token,
  });
  const original = global.fetch;
  let outbound = 0;
  t.mock.method(global, "fetch", async (url, options) => {
    // React PDF loads Yoga's embedded WebAssembly via a data URL.
    if (String(url).startsWith("data:")) return original(url, options);
    outbound++;
    throw Error("unexpected network");
  });
  assert.equal((await submit(live)).status, 503);
  process.env.VERCEL_ENV = "production";
  assert.equal((await submit()).status, 403);
  const attempt = (ip) => submit(live, "password=invalid", { "x-real-ip": ip });
  assert.equal((await attempt("")).status, 503);
  assert.equal((await attempt("invalid")).status, 503);
  const clock = t.mock.method(Date, "now", () => 1000000);
  const batch = await Promise.all(
    Array.from({ length: 6 }, () => attempt("192.0.2.1")),
  );
  assert.deepEqual(
    batch.map((r) => r.status),
    [401, 401, 401, 401, 401, 429],
  );
  assert.equal(batch[5].headers.get("retry-after"), "60");
  assert.equal((await submit(live)).status, 429);
  assert.equal((await attempt("2001:db8::1")).status, 401);
  clock.mock.mockImplementation(() => 1059999);
  assert.equal((await attempt("192.0.2.1")).status, 429);
  clock.mock.mockImplementation(() => 1060000);
  assert.equal((await attempt("192.0.2.1")).status, 401);
  clock.mock.restore();
  assert.equal((await submit(live)).status, 200);
  assert.equal(outbound, 0);
});
